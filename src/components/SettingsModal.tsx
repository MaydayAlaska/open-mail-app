import React, { useState } from 'react';
import {
  AtSign,
  Eye,
  FileSignature,
  Filter,
  Lock,
  PenLine,
  Settings,
  ShieldAlert,
  Type,
} from 'lucide-react';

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
  theme: 'dark' | 'light';
}

interface SettingsModalProps {
  settings: MailSettings;
  onChange: (next: MailSettings) => void;
  onClose: () => void;
}

type PrefTab =
  | 'generali'
  | 'account'
  | 'indesiderata'
  | 'font'
  | 'vista'
  | 'composizione'
  | 'firme'
  | 'regole'
  | 'privacy';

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
];

export const SettingsModal: React.FC<SettingsModalProps> = ({
  settings,
  onChange,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<PrefTab>('generali');
  const currentTab = TABS.find((t) => t.id === activeTab)!;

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
                <select
                  className="settings-select"
                  value={settings.checkFrequency}
                  onChange={(e) => update('checkFrequency', e.target.value)}
                >
                  <option value="auto">Automaticamente</option>
                  <option value="1m">Ogni minuto</option>
                  <option value="5m">Ogni 5 minuti</option>
                  <option value="30m">Ogni 30 minuti</option>
                  <option value="1h">Ogni ora</option>
                </select>
              </div>
              <div className="settings-row">
                <span className="settings-label">Aspetto interfaccia:</span>
                <select
                  className="settings-select"
                  value={settings.theme}
                  onChange={(e) => update('theme', e.target.value as 'dark' | 'light')}
                >
                  <option value="dark">Scuro</option>
                  <option value="light">Chiaro</option>
                </select>
              </div>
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
                <select
                  className="settings-select"
                  value={settings.previewLines}
                  onChange={(e) => update('previewLines', Number(e.target.value) as 0 | 1 | 2 | 3)}
                >
                  <option value={0}>Nessuna</option>
                  <option value={1}>1 linea</option>
                  <option value={2}>2 linee</option>
                  <option value={3}>3 linee</option>
                </select>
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
                <select
                  className="settings-select"
                  value={settings.messageFont}
                  onChange={(e) => update('messageFont', e.target.value)}
                >
                  <option value="SF Pro / Inter">SF Pro Text / Inter (13 pt)</option>
                  <option value="Helvetica Neue">Helvetica Neue (13 pt)</option>
                  <option value="System">Sistema</option>
                </select>
              </div>
              <div className="settings-row">
                <span className="settings-label">Font a spaziatura fissa:</span>
                <select
                  className="settings-select"
                  value={settings.monoFont}
                  onChange={(e) => update('monoFont', e.target.value)}
                >
                  <option value="SF Mono / Menlo">SF Mono / Menlo (12 pt)</option>
                  <option value="Monaco">Monaco (12 pt)</option>
                </select>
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
                <select
                  className="settings-select"
                  value={settings.composeFormat}
                  onChange={(e) => update('composeFormat', e.target.value as 'rtf' | 'plain')}
                >
                  <option value="rtf">Testo RTF</option>
                  <option value="plain">Solo testo</option>
                </select>
              </div>
              <div className="settings-row">
                <span className="settings-label">Ritardo annullamento invio:</span>
                <select
                  className="settings-select"
                  value={settings.undoSendDelay}
                  onChange={(e) => update('undoSendDelay', e.target.value)}
                >
                  <option value="off">Non attivo</option>
                  <option value="10s">10 secondi</option>
                  <option value="30s">30 secondi</option>
                </select>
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
            <div className="settings-group">
              <div className="settings-account-card">
                <div style={{ fontWeight: 600 }}>iCloud</div>
                <div style={{ color: 'var(--text-secondary)', fontSize: 12 }}>
                  loris@icloud.com • Online
                </div>
              </div>
              <div className="settings-row">
                <span className="settings-label">Descrizione:</span>
                <span style={{ color: 'var(--text-secondary)' }}>iCloud</span>
              </div>
              <div className="settings-row">
                <span className="settings-label">Indirizzo e-mail:</span>
                <span style={{ color: 'var(--text-secondary)' }}>loris@icloud.com</span>
              </div>
            </div>
          )}

          {(activeTab === 'indesiderata' ||
            activeTab === 'firme' ||
            activeTab === 'regole' ||
            activeTab === 'privacy') && (
            <div className="settings-group">
              <div style={{ color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                {activeTab === 'indesiderata' &&
                  'Filtro posta indesiderata attivo. I messaggi contrassegnati vengono spostati in Indesiderata.'}
                {activeTab === 'firme' &&
                  'Nessuna firma configurata per l’account iCloud (loris@icloud.com).'}
                {activeTab === 'regole' &&
                  'Nessuna regola personalizzata attiva. Puoi creare regole per spostare o contrassegnare i messaggi.'}
                {activeTab === 'privacy' &&
                  'Protezione della privacy in Mail: nascondi indirizzo IP e blocca contenuti remoti.'}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
