import React, { useState } from 'react';
import {
  AtSign,
  Eye,
  FileSignature,
  Filter,
  Lock,
  Minus,
  PenLine,
  Plus,
  RefreshCw,
  Settings,
  ShieldAlert,
  Type,
} from 'lucide-react';
import { MacSelect } from './MacSelect';
import { MailAccount } from './AddAccountModal';
import { IconPack } from './SidebarIcon';
import { MailboxId } from '../types';
import { parseFontPackage, parseIconPackZip } from '../utils/packageLoader';
import { findUpdate, GithubRelease } from '../utils/updates';

export interface MailSignature {
  id: string;
  accountId: string | 'all';
  name: string;
  content: string;
}

export interface MailSettings {
  checkFrequency: string;
  followUpSuggestions: boolean;
  mailDrop: boolean;
  boldUnread: boolean;
  smartAddresses: boolean;
  previewLines: 0 | 1 | 2 | 3;
  newestOnTop: boolean;
  messageFont: string;
  monoFont: string;
  useMonoForPlain: boolean;
  colorQuotedText: boolean;
  composeFormat: 'rtf' | 'plain';
  undoSendDelay: string;
  linkPreviews: boolean;
  theme: 'system' | 'dark' | 'light';
  windowControlsStyle: 'apple' | 'standard';
  iconPack: IconPack;
  customIcons: Partial<Record<MailboxId, string>>;
  customFontName?: string;
  includeBetaUpdates: boolean;
  signatures: MailSignature[];
  defaultSignatureMode: string;
  signatureUseDefaultFont: boolean;
  signatureBeforeQuote: boolean;
}

export const APP_VERSION = '0.0.2b';
const GITHUB_RELEASES_API =
  'https://api.github.com/repos/MaydayAlaska/open-mail-app/releases';

interface SettingsModalProps {
  settings: MailSettings;
  initialTab?: PrefTab;
  onChange: (next: MailSettings) => void;
  accounts: MailAccount[];
  onOpenAddAccount: () => void;
  onRemoveAccount: (id: string) => void;
  onClose: () => void;
}

export type PrefTab =
  | 'generali'
  | 'account'
  | 'indesiderata'
  | 'font'
  | 'vista'
  | 'composizione'
  | 'firme'
  | 'regole'
  | 'privacy'
  | 'aggiornamenti';

const TABS: { id: PrefTab; label: string; icon: React.ReactNode }[] = [
  { id: 'generali', label: 'Generali', icon: <Settings size={18} /> },
  { id: 'account', label: 'Account', icon: <AtSign size={18} /> },
  { id: 'indesiderata', label: 'Indesiderata', icon: <ShieldAlert size={18} /> },
  { id: 'font', label: 'Font e colori', icon: <Type size={18} /> },
  { id: 'vista', label: 'Vista', icon: <Eye size={18} /> },
  { id: 'composizione', label: 'Composizione', icon: <PenLine size={18} /> },
  { id: 'firme', label: 'Firme', icon: <FileSignature size={18} /> },
  { id: 'regole', label: 'Regole', icon: <Filter size={18} /> },
  { id: 'privacy', label: 'Privacy', icon: <Lock size={18} /> },
  { id: 'aggiornamenti', label: 'Aggiornamenti', icon: <RefreshCw size={18} /> },
];

export const SettingsModal: React.FC<SettingsModalProps> = ({
  settings,
  initialTab = 'generali',
  onChange,
  accounts,
  onOpenAddAccount,
  onRemoveAccount,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<PrefTab>(initialTab);
  const [selectedAccountId, setSelectedAccountId] = useState<string>(accounts[0]?.id ?? '');
  const [sigAccountFilter, setSigAccountFilter] = useState<string>('all');
  const [selectedSigId, setSelectedSigId] = useState<string>(
    settings.signatures[0]?.id ?? ''
  );
  const [packMessage, setPackMessage] = useState<string>('');
  const [fontMessage, setFontMessage] = useState<string>('');
  const iconInputRef = React.useRef<HTMLInputElement>(null);
  const fontInputRef = React.useRef<HTMLInputElement>(null);

  const handleCustomIconsUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const { name, icons } = await parseIconPackZip(file);
      onChange({ ...settings, iconPack: 'custom', customIcons: icons });
      setPackMessage(`Pacchetto “${name}” caricato (${Object.keys(icons).length}/9 icone).`);
    } catch (err) {
      setPackMessage(err instanceof Error ? err.message : 'Errore nel caricamento del pacchetto .zip.');
    } finally {
      e.target.value = '';
    }
  };

  const handleCustomFontUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const { displayName, fontFamily, buffer } = await parseFontPackage(file);
      const face = new FontFace(fontFamily, buffer);
      await face.load();
      document.fonts.add(face);
      document.documentElement.style.setProperty(
        '--font-sans',
        `'${fontFamily}', 'SF Pro Text', 'Inter Variable', sans-serif`
      );
      onChange({ ...settings, customFontName: displayName, messageFont: displayName });
      setFontMessage(`Font “${displayName}” applicato.`);
    } catch (err) {
      setFontMessage(err instanceof Error ? err.message : 'Errore nel caricamento del font.');
    } finally {
      e.target.value = '';
    }
  };
  const [otaStatus, setOtaStatus] = useState<{
    state: 'idle' | 'checking' | 'up-to-date' | 'available' | 'error';
    message: string;
    url?: string;
  }>({ state: 'idle', message: '' });

  const checkForUpdates = async () => {
    setOtaStatus({ state: 'checking', message: 'Controllo aggiornamenti su GitHub…' });
    try {
      const res = await fetch(GITHUB_RELEASES_API);
      if (res.status === 404) {
        setOtaStatus({ state: 'error', message: 'Nessuna release pubblica disponibile.' });
        return;
      }
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const releases: GithubRelease[] = await res.json();
      const latest = findUpdate(releases, APP_VERSION, settings.includeBetaUpdates);
      if (!latest) {
        setOtaStatus({
          state: 'up-to-date',
          message: `Nessun aggiornamento disponibile (versione ${APP_VERSION}).`,
        });
        return;
      }
      setOtaStatus({
        state: 'available',
        message: `Nuova versione disponibile: ${latest.tag_name}`,
        url: latest.html_url,
      });
    } catch {
      setOtaStatus({
        state: 'error',
        message: 'Impossibile contattare GitHub Releases. Verifica la connessione.',
      });
    }
  };
  const currentTab = TABS.find((t) => t.id === activeTab)!;
  const selectedAccount = accounts.find((a) => a.id === selectedAccountId) ?? accounts[0];

  const update = <K extends keyof MailSettings>(key: K, val: MailSettings[K]) => {
    onChange({ ...settings, [key]: val });
  };

  return (
    <div className="compose-overlay" onClick={onClose}>
      <div className="settings-window" onClick={(e) => e.stopPropagation()}>
        <div className="settings-titlebar">
          <div className="traffic-lights">
            <button className="traffic-btn traffic-close" onClick={onClose} title="Chiudi" />
            <button className="traffic-btn traffic-min" onClick={onClose} title="Riduci" />
            <button className="traffic-btn traffic-max" title="Espandi" />
          </div>
          <div className="settings-title">{currentTab.label}</div>
          <div style={{ width: 52 }} />
        </div>

        <div className="settings-tabs">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              className={`settings-tab-btn ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        <div className="settings-body">
          {activeTab === 'generali' && (
            <div className="settings-group">
              <div className="settings-row">
                <span className="settings-label">Verifica la presenza di nuovi messaggi:</span>
                <MacSelect
                  value={settings.checkFrequency}
                  onChange={(v) => update('checkFrequency', v)}
                  options={[
                    { value: 'auto', label: 'Automaticamente' },
                    { value: '1m', label: 'Ogni minuto' },
                    { value: '5m', label: 'Ogni 5 minuti' },
                    { value: '30m', label: 'Ogni 30 minuti' },
                    { value: '1h', label: 'Ogni ora' },
                  ]}
                />
              </div>
              <div className="settings-row">
                <span className="settings-label">Aspetto interfaccia:</span>
                <MacSelect
                  value={settings.theme}
                  onChange={(v) => update('theme', v)}
                  options={[
                    { value: 'system', label: 'Sistema' },
                    { value: 'light', label: 'Chiaro' },
                    { value: 'dark', label: 'Scuro' },
                  ]}
                />
              </div>
              <div className="settings-row">
                <span className="settings-label">Stile pulsanti finestra:</span>
                <MacSelect
                  value={settings.windowControlsStyle}
                  onChange={(v) => update('windowControlsStyle', v)}
                  options={[
                    { value: 'apple', label: 'Stile Apple (cerchi colorati)' },
                    { value: 'standard', label: 'Icone standard (X, quadretti, linea)' },
                  ]}
                />
              </div>
              <div className="settings-row">
                <span className="settings-label">Set di icone:</span>
                <MacSelect
                  value={settings.iconPack}
                  onChange={(v) => update('iconPack', v)}
                  options={[
                    ...(import.meta.env.VITE_ENABLE_SF_SYMBOLS === 'true'
                      ? [{ value: 'sf' as const, label: 'SF Symbols' }]
                      : []),
                    { value: 'lucide', label: 'Lucide-react' },
                    { value: 'tabler', label: 'Tabler Icons' },
                    { value: 'custom', label: 'Pacchetto personalizzato…' },
                  ]}
                />
              </div>
              <div className="settings-row">
                <span className="settings-label">
                  Icone personalizzate ({Object.keys(settings.customIcons).length} caricate):
                </span>
                <div style={{ display: 'flex', gap: 6 }}>
                  <input
                    ref={iconInputRef}
                    type="file"
                    accept=".zip"
                    style={{ display: 'none' }}
                    onChange={handleCustomIconsUpload}
                  />
                  <button
                    type="button"
                    className="mac-btn"
                    onClick={() => iconInputRef.current?.click()}
                  >
                    Carica pacchetto (.zip)…
                  </button>
                </div>
              </div>
              {packMessage && (
                <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{packMessage}</div>
              )}
              <label className="settings-check">
                <input
                  type="checkbox"
                  checked={settings.followUpSuggestions}
                  onChange={(e) => update('followUpSuggestions', e.target.checked)}
                />
                <span>Suggerisci di ricontattare</span>
              </label>
              <label className="settings-check">
                <input
                  type="checkbox"
                  checked={settings.mailDrop}
                  onChange={(e) => update('mailDrop', e.target.checked)}
                />
                <span>Invia allegati grandi usando Mail Drop</span>
              </label>
            </div>
          )}

          {activeTab === 'vista' && (
            <div className="settings-group">
              <label className="settings-check">
                <input
                  type="checkbox"
                  checked={settings.boldUnread}
                  onChange={(e) => update('boldUnread', e.target.checked)}
                />
                <span>Mostra messaggi non letti in grassetto</span>
              </label>
              <label className="settings-check">
                <input
                  type="checkbox"
                  checked={settings.smartAddresses}
                  onChange={(e) => update('smartAddresses', e.target.checked)}
                />
                <span>Usa indirizzi smart</span>
              </label>
              <div className="settings-row">
                <span className="settings-label">Anteprima elenco:</span>
                <MacSelect
                  value={settings.previewLines}
                  onChange={(v) => update('previewLines', v)}
                  options={[
                    { value: 0, label: 'Nessuna' },
                    { value: 1, label: '1 linea' },
                    { value: 2, label: '2 linee' },
                    { value: 3, label: '3 linee' },
                  ]}
                />
              </div>
              <label className="settings-check">
                <input
                  type="checkbox"
                  checked={settings.newestOnTop}
                  onChange={(e) => update('newestOnTop', e.target.checked)}
                />
                <span>Mostra messaggio più recente in alto</span>
              </label>
            </div>
          )}

          {activeTab === 'font' && (
            <div className="settings-group">
              <div className="settings-row">
                <span className="settings-label">Font messaggio:</span>
                <MacSelect
                  value={settings.messageFont}
                  onChange={(v) => update('messageFont', v)}
                  options={[
                    { value: 'SF Pro / Inter', label: 'SF Pro Text / Inter (13 pt)' },
                    { value: 'Helvetica Neue', label: 'Helvetica Neue (13 pt)' },
                    { value: 'System', label: 'Sistema' },
                    ...(settings.customFontName
                      ? [{ value: settings.customFontName, label: settings.customFontName }]
                      : []),
                  ]}
                />
              </div>
              <div className="settings-row">
                <span className="settings-label">Pacchetto font (.zip / .ttf / .woff2):</span>
                <div style={{ display: 'flex', gap: 6 }}>
                  <input
                    ref={fontInputRef}
                    type="file"
                    accept=".zip,.ttf,.otf,.woff,.woff2"
                    style={{ display: 'none' }}
                    onChange={handleCustomFontUpload}
                  />
                  <button
                    type="button"
                    className="mac-btn"
                    onClick={() => fontInputRef.current?.click()}
                  >
                    Carica pacchetto (.zip)…
                  </button>
                  {settings.customFontName && (
                    <button
                      type="button"
                      className="mac-btn"
                      onClick={() => {
                        document.documentElement.style.removeProperty('--font-sans');
                        setFontMessage('');
                        onChange({
                          ...settings,
                          customFontName: undefined,
                          messageFont: 'SF Pro / Inter',
                        });
                      }}
                    >
                      Ripristina
                    </button>
                  )}
                </div>
              </div>
              {fontMessage && (
                <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{fontMessage}</div>
              )}
              <div className="settings-row">
                <span className="settings-label">Font a spaziatura fissa:</span>
                <MacSelect
                  value={settings.monoFont}
                  onChange={(v) => update('monoFont', v)}
                  options={[
                    { value: 'SF Mono / Menlo', label: 'SF Mono / Menlo (12 pt)' },
                    { value: 'Monaco', label: 'Monaco (12 pt)' },
                  ]}
                />
              </div>
              <label className="settings-check">
                <input
                  type="checkbox"
                  checked={settings.useMonoForPlain}
                  onChange={(e) => update('useMonoForPlain', e.target.checked)}
                />
                <span>Utilizza font a spaziatura fissa per i messaggi di solo testo</span>
              </label>
              <label className="settings-check">
                <input
                  type="checkbox"
                  checked={settings.colorQuotedText}
                  onChange={(e) => update('colorQuotedText', e.target.checked)}
                />
                <span>Colora testo citato</span>
              </label>
            </div>
          )}

          {activeTab === 'composizione' && (
            <div className="settings-group">
              <div className="settings-row">
                <span className="settings-label">Formato messaggio:</span>
                <MacSelect
                  value={settings.composeFormat}
                  onChange={(v) => update('composeFormat', v)}
                  options={[
                    { value: 'rtf', label: 'Testo RTF' },
                    { value: 'plain', label: 'Solo testo' },
                  ]}
                />
              </div>
              <div className="settings-row">
                <span className="settings-label">Ritardo annullamento invio:</span>
                <MacSelect
                  value={settings.undoSendDelay}
                  onChange={(v) => update('undoSendDelay', v)}
                  options={[
                    { value: 'off', label: 'Non attivo' },
                    { value: '10s', label: '10 secondi' },
                    { value: '30s', label: '30 secondi' },
                  ]}
                />
              </div>
              <label className="settings-check">
                <input
                  type="checkbox"
                  checked={settings.linkPreviews}
                  onChange={(e) => update('linkPreviews', e.target.checked)}
                />
                <span>Aggiungi anteprime link</span>
              </label>
            </div>
          )}

          {activeTab === 'account' && (
            <div className="accounts-split">
              <div className="accounts-list-col">
                <div className="accounts-list-scroll">
                  {accounts.map((acc) => (
                    <div
                      key={acc.id}
                      className={`accounts-list-item ${
                        selectedAccount?.id === acc.id ? 'active' : ''
                      }`}
                      onClick={() => setSelectedAccountId(acc.id)}
                    >
                      <div style={{ fontWeight: 600, fontSize: 12.5 }}>{acc.description}</div>
                      <div style={{ fontSize: 11, opacity: 0.75 }}>{acc.accountType}</div>
                    </div>
                  ))}
                </div>
                <div className="accounts-list-footer">
                  <button
                    type="button"
                    className="accounts-pm-btn"
                    onClick={onOpenAddAccount}
                    title="Aggiungi account…"
                  >
                    <Plus size={13} />
                  </button>
                  <button
                    type="button"
                    className="accounts-pm-btn"
                    disabled={!selectedAccount || accounts.length <= 1}
                    onClick={() => selectedAccount && onRemoveAccount(selectedAccount.id)}
                    title="Rimuovi account"
                  >
                    <Minus size={13} />
                  </button>
                </div>
              </div>

              <div className="accounts-detail-col">
                {selectedAccount && (
                  <div className="settings-group">
                    <div className="settings-account-card">
                      <div style={{ fontWeight: 600 }}>{selectedAccount.description}</div>
                      <div style={{ color: 'var(--text-secondary)', fontSize: 12 }}>
                        {selectedAccount.email} • Demo, non connesso
                      </div>
                    </div>
                    <div className="settings-row">
                      <span className="settings-label">Descrizione:</span>
                      <span style={{ color: 'var(--text-secondary)' }}>
                        {selectedAccount.description}
                      </span>
                    </div>
                    <div className="settings-row">
                      <span className="settings-label">Indirizzo e-mail:</span>
                      <span style={{ color: 'var(--text-secondary)' }}>
                        {selectedAccount.email}
                      </span>
                    </div>
                    <div className="settings-row">
                      <span className="settings-label">Server in entrata:</span>
                      <span style={{ color: 'var(--text-secondary)' }}>
                        {selectedAccount.incomingServer}
                      </span>
                    </div>
                    <div className="settings-row">
                      <span className="settings-label">Server in uscita:</span>
                      <span style={{ color: 'var(--text-secondary)' }}>
                        {selectedAccount.outgoingServer}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'firme' && (() => {
            const visibleSigs = settings.signatures.filter(
              (s) => sigAccountFilter === 'all' || s.accountId === sigAccountFilter
            );
            const activeSig =
              visibleSigs.find((s) => s.id === selectedSigId) ?? visibleSigs[0] ?? null;

            const addSignature = () => {
              const newSig: MailSignature = {
                id: `sig-${Date.now()}`,
                accountId: sigAccountFilter,
                name: `Firma ${settings.signatures.length + 1}`,
                content: 'Cordiali saluti,\nLoris',
              };
              update('signatures', [...settings.signatures, newSig]);
              setSelectedSigId(newSig.id);
            };

            const removeSignature = () => {
              if (!activeSig) return;
              const next = settings.signatures.filter((s) => s.id !== activeSig.id);
              update('signatures', next);
              setSelectedSigId(next[0]?.id ?? '');
            };

            const updateSig = (patch: Partial<MailSignature>) => {
              if (!activeSig) return;
              update(
                'signatures',
                settings.signatures.map((s) =>
                  s.id === activeSig.id ? { ...s, ...patch } : s
                )
              );
            };

            return (
              <div className="settings-group">
                <div className="signatures-3col">
                  <div className="accounts-list-col" style={{ width: 155 }}>
                    <div className="accounts-list-scroll">
                      <div
                        className={`accounts-list-item ${
                          sigAccountFilter === 'all' ? 'active' : ''
                        }`}
                        onClick={() => setSigAccountFilter('all')}
                      >
                        Tutti gli account
                      </div>
                      {accounts.map((acc) => (
                        <div
                          key={acc.id}
                          className={`accounts-list-item ${
                            sigAccountFilter === acc.id ? 'active' : ''
                          }`}
                          onClick={() => setSigAccountFilter(acc.id)}
                        >
                          {acc.description}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="accounts-list-col" style={{ width: 175 }}>
                    <div className="accounts-list-scroll">
                      {visibleSigs.map((sig) => (
                        <div
                          key={sig.id}
                          className={`accounts-list-item ${
                            activeSig?.id === sig.id ? 'active' : ''
                          }`}
                          onClick={() => setSelectedSigId(sig.id)}
                        >
                          {sig.name}
                        </div>
                      ))}
                      {visibleSigs.length === 0 && (
                        <div style={{ padding: 8, fontSize: 11.5, opacity: 0.6 }}>
                          Nessuna firma
                        </div>
                      )}
                    </div>
                    <div className="accounts-list-footer">
                      <button
                        type="button"
                        className="accounts-pm-btn"
                        onClick={addSignature}
                        title="Nuova firma"
                      >
                        <Plus size={13} />
                      </button>
                      <button
                        type="button"
                        className="accounts-pm-btn"
                        disabled={!activeSig}
                        onClick={removeSignature}
                        title="Elimina firma"
                      >
                        <Minus size={13} />
                      </button>
                    </div>
                  </div>

                  <div className="sig-editor-col">
                    {activeSig ? (
                      <>
                        <input
                          className="mac-input"
                          style={{ width: '100%' }}
                          value={activeSig.name}
                          onChange={(e) => updateSig({ name: e.target.value })}
                          placeholder="Nome firma"
                        />
                        <textarea
                          className="sig-textarea"
                          value={activeSig.content}
                          onChange={(e) => updateSig({ content: e.target.value })}
                          placeholder="Contenuto della firma…"
                        />
                      </>
                    ) : (
                      <div style={{ color: 'var(--text-muted)', fontSize: 12.5, padding: 12 }}>
                        Seleziona o crea una firma con il tasto +.
                      </div>
                    )}
                  </div>
                </div>

                <div className="settings-row">
                  <span className="settings-label">Scegli firma:</span>
                  <MacSelect
                    value={settings.defaultSignatureMode}
                    onChange={(v) => update('defaultSignatureMode', v)}
                    options={[
                      { value: 'none', label: 'Nessuna' },
                      ...settings.signatures.map((s) => ({ value: s.id, label: s.name })),
                      { value: 'random', label: 'In ordine casuale' },
                      { value: 'sequential', label: 'In ordine sequenziale' },
                    ]}
                  />
                </div>

                <label className="settings-check">
                  <input
                    type="checkbox"
                    checked={settings.signatureUseDefaultFont}
                    onChange={(e) => update('signatureUseDefaultFont', e.target.checked)}
                  />
                  <span>Usa sempre il mio font di default</span>
                </label>

                <label className="settings-check">
                  <input
                    type="checkbox"
                    checked={settings.signatureBeforeQuote}
                    onChange={(e) => update('signatureBeforeQuote', e.target.checked)}
                  />
                  <span>Firma prima del testo citato</span>
                </label>
              </div>
            );
          })()}

          {(activeTab === 'indesiderata' ||
            activeTab === 'regole' ||
            activeTab === 'privacy') && (
            <div className="settings-group">
              <div style={{ color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                {activeTab === 'indesiderata' &&
                  'Il filtro automatico della posta indesiderata non è ancora disponibile. Puoi spostare i messaggi in Indesiderata a mano.'}
                {activeTab === 'regole' &&
                  'Nessuna regola personalizzata attiva. Puoi creare regole per spostare o contrassegnare i messaggi.'}
                {activeTab === 'privacy' &&
                  'Le protezioni della privacy (indirizzo IP nascosto, blocco dei contenuti remoti) non sono ancora disponibili.'}
              </div>
            </div>
          )}

          {activeTab === 'aggiornamenti' && (
            <div className="settings-group">
              <div className="settings-account-card">
                <div style={{ fontWeight: 600 }}>Open Mail App — Versione {APP_VERSION} (Beta)</div>
                <div style={{ color: 'var(--text-secondary)', fontSize: 12, marginTop: 2 }}>
                  Origine OTA: github.com/MaydayAlaska/open-mail-app
                </div>
              </div>

              <label className="settings-check">
                <input
                  type="checkbox"
                  checked={settings.includeBetaUpdates}
                  onChange={(e) => update('includeBetaUpdates', e.target.checked)}
                />
                <span>Includi anche le versioni Beta (es. 0.0.x b)</span>
              </label>

              <div className="settings-row">
                <button
                  type="button"
                  className="mac-btn primary"
                  onClick={checkForUpdates}
                  disabled={otaStatus.state === 'checking'}
                >
                  {otaStatus.state === 'checking' ? 'Controllo…' : 'Controlla aggiornamenti'}
                </button>
                {otaStatus.url && (
                  <a
                    href={otaStatus.url}
                    target="_blank"
                    rel="noreferrer"
                    style={{ color: 'var(--accent)', fontSize: 12.5, fontWeight: 500 }}
                  >
                    Scarica release →
                  </a>
                )}
              </div>

              {otaStatus.message && (
                <div
                  style={{
                    fontSize: 12.5,
                    color:
                      otaStatus.state === 'error'
                        ? '#ff453a'
                        : otaStatus.state === 'available'
                        ? 'var(--accent)'
                        : 'var(--text-secondary)',
                  }}
                >
                  {otaStatus.message}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
