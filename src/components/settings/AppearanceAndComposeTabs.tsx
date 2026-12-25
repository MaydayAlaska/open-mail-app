import React from 'react';
import { MacSelect } from '../MacSelect';
import { MailSettings } from '../SettingsModal';
import { FontSetting } from './FontSetting';
import { backendsOf, PHOTO_SOURCES } from '../../data/photoSources';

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
      <div className="settings-row">
        <span className="settings-label">Foto dei mittenti:</span>
        <MacSelect value={settings.photoSource} onChange={(v) => update('photoSource', v)} options={PHOTO_SOURCES} />
      </div>
      {backendsOf(settings.photoSource).includes('gravatar') && (
        <div className="settings-note nested">
          Gravatar riceve un’impronta dell’indirizzo di chi ti scrive e il tuo IP. Non viene interrogato per la posta
          indesiderata o non autenticata.
        </div>
      )}
      {backendsOf(settings.photoSource).includes('carddav') && (
        <div className="settings-note nested">
          Le foto arrivano con la rubrica: premi “Aggiorna rubrica” nella scheda Scrittura. I contatti Google non sono
          supportati.
        </div>
      )}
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
  const update = <K extends keyof MailSettings>(key: K, val: MailSettings[K]) =>
    onChange({ ...settings, [key]: val });

  return (
    <div className="settings-group">
      <FontSetting settings={settings} onChange={onChange} />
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
