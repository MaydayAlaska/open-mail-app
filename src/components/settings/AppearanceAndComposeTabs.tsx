import React, { useRef, useState } from 'react';
import { MacSelect } from '../MacSelect';
import { MailSettings } from '../SettingsModal';
import { parseFontPackage } from '../../utils/packageLoader';
import { savePackage } from '../../utils/packageStore';
import { dropFont, selectFontPackage, withoutPackage } from '../../utils/packageSelection';
import { PackageList } from './PackageList';

interface TabProps {
  settings: MailSettings;
  onChange: (next: MailSettings) => void;
}

export const ViewerTab: React.FC<TabProps> = ({ settings, onChange }) => {
  const update = <K extends keyof MailSettings>(key: K, val: MailSettings[K]) =>
    onChange({ ...settings, [key]: val });

  return (
    <div className="settings-group">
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
      <div className="settings-heading gap-above">Visualizza conversazioni:</div>
      <label className="settings-check">
        <input
          type="checkbox"
          checked={settings.threaded}
          onChange={(e) => update('threaded', e.target.checked)}
        />
        <span>Organizza per conversazione</span>
      </label>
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
      <div className="settings-note nested">Disabilita questa opzione per mostrare sempre nomi e indirizzi.</div>
      <label className="settings-check">
        <input
          type="checkbox"
          checked={settings.newestOnTop}
          onChange={(e) => update('newestOnTop', e.target.checked)}
        />
        <span>Mostra messaggio più recente in alto</span>
      </label>
      <label className="settings-check">
        <input
          type="checkbox"
          checked={settings.darkMessages}
          onChange={(e) => update('darkMessages', e.target.checked)}
        />
        <span>Usa sfondi scuri per i messaggi</span>
      </label>
    </div>
  );
};

export const FontsTab: React.FC<TabProps> = ({ settings, onChange }) => {
  const [fontMessage, setFontMessage] = useState('');
  const [revision, setRevision] = useState(0);
  const fontInputRef = useRef<HTMLInputElement>(null);

  const update = <K extends keyof MailSettings>(key: K, val: MailSettings[K]) =>
    onChange({ ...settings, [key]: val });

  const handleCustomFontUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const { displayName, fontFamily, buffer } = await parseFontPackage(file);
      // Si controlla che il file sia un font valido prima di archiviarlo.
      await new FontFace(fontFamily, buffer).load();
      const pkg = await savePackage({ kind: 'font', name: displayName, data: buffer });
      onChange(selectFontPackage(settings, pkg));
      setRevision((r) => r + 1);
      setFontMessage(`Font “${displayName}” applicato.`);
    } catch (err) {
      setFontMessage(err instanceof Error ? err.message : 'Errore nel caricamento del font.');
    } finally {
      e.target.value = '';
    }
  };

  return (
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
                setFontMessage('');
                onChange(dropFont(settings));
              }}
            >
              Ripristina
            </button>
          )}
        </div>
      </div>
      <PackageList
        kind="font"
        selectedId={settings.customFontId}
        revision={revision}
        onSelect={(pkg) => onChange(selectFontPackage(settings, pkg))}
        onDeleted={(pkg) => {
          setFontMessage('');
          onChange(withoutPackage(settings, pkg));
        }}
      />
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
  );
};

export const ComposeTab: React.FC<TabProps> = ({ settings, onChange }) => {
  const update = <K extends keyof MailSettings>(key: K, val: MailSettings[K]) =>
    onChange({ ...settings, [key]: val });

  return (
    <div className="settings-group">
      <div className="settings-heading">Scrittura:</div>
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
      <div className="settings-heading gap-above">Invio:</div>
      <div className="settings-row">
        <span className="settings-label">Tempo per annullare l’invio:</span>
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
  );
};
