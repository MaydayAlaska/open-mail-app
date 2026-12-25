import React, { useState } from 'react';
import { MacSelect } from '../MacSelect';
import { MailSettings } from '../SettingsModal';
import { IconSetSetting } from './IconSetSetting';
import { useAutostart } from '../../hooks/useAutostart';
import { LanguageSetting } from './LanguageSetting';
import { TRANSLATIONS_READY } from '../../i18n';

interface GeneralTabProps {
  settings: MailSettings;
  onChange: (next: MailSettings) => void;
  onResetData: () => void;
}

export const GeneralTab: React.FC<GeneralTabProps> = ({ settings, onChange, onResetData }) => {
  const [confirmReset, setConfirmReset] = useState(false);
  const autostart = useAutostart();

  const update = <K extends keyof MailSettings>(key: K, val: MailSettings[K]) =>
    onChange({ ...settings, [key]: val });

  return (
    <div className="settings-group">
      <div className="settings-row">
        <span className="settings-label">Verifica la presenza di nuovi messaggi:</span>
        <MacSelect
          value={settings.checkFrequency}
          onChange={(v) => update('checkFrequency', v)}
          options={[
            { value: 'auto', label: 'Automaticamente' },
            { value: 'manual', label: 'Manualmente' },
            { value: '1m', label: 'Ogni minuto' },
            { value: '5m', label: 'Ogni 5 minuti' },
            { value: '15m', label: 'Ogni 15 minuti' },
            { value: '30m', label: 'Ogni 30 minuti' },
            { value: '1h', label: 'Ogni ora' },
          ]}
        />
      </div>
      <label className="settings-check in-col">
        <input
          type="checkbox"
          checked={settings.notifications}
          onChange={(e) => update('notifications', e.target.checked)}
        />
        <span>Notifica la posta in arrivo</span>
      </label>
      <label className="settings-check in-col">
        <input
          type="checkbox"
          checked={settings.closeBehavior === 'tray'}
          onChange={(e) => update('closeBehavior', e.target.checked ? 'tray' : 'quit')}
        />
        <span>Alla chiusura, resta attiva nell’area di notifica</span>
      </label>
      {autostart.enabled !== null && (
        <label className="settings-check in-col">
          <input
            type="checkbox"
            checked={autostart.enabled}
            onChange={(e) => autostart.set(e.target.checked)}
          />
          <span>Avvia Mail all’accesso</span>
        </label>
      )}
      {autostart.enabled && (
        <label className="settings-check in-col">
          <input
            type="checkbox"
            checked={settings.startMinimized}
            onChange={(e) => update('startMinimized', e.target.checked)}
          />
          <span>Avvia ridotta a icona</span>
        </label>
      )}
      {autostart.error && <div className="settings-note in-col">{autostart.error}</div>}
      {TRANSLATIONS_READY && (
        <LanguageSetting value={settings.language} onChange={(v) => update('language', v)} />
      )}
      <div className="settings-row gap-above">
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
        <span className="settings-label">Versione interfaccia:</span>
        <MacSelect
          value={settings.uiStyle}
          onChange={(v) => update('uiStyle', v as '12.7' | '27.2')}
          options={[
            { value: '12.7', label: 'macOS 12.7 (Monterey)' },
            { value: '27.2', label: 'macOS 27.2 (vetro)' },
          ]}
        />
      </div>
      <div className="settings-row">
        <span className="settings-label">Stile pulsanti finestra:</span>
        <MacSelect
          value={settings.windowControlsStyle}
          onChange={(v) => update('windowControlsStyle', v as 'apple' | 'standard')}
          options={[
            { value: 'apple', label: 'Stile Apple (cerchi colorati)' },
            { value: 'standard', label: 'Icone standard (X, quadretti, linea)' },
          ]}
        />
      </div>
      <div className="settings-row">
        <span className="settings-label">Posizione pulsanti finestra:</span>
        <MacSelect
          value={settings.windowControlsSide}
          onChange={(v) => update('windowControlsSide', v as 'left' | 'right')}
          options={[
            { value: 'left', label: 'A sinistra (come su Mac)' },
            { value: 'right', label: 'A destra' },
          ]}
        />
      </div>
      <div className="settings-row">
        <span className="settings-label">Barra dei menu:</span>
        <MacSelect
          value={settings.menuBar}
          onChange={(v) => update('menuBar', v as 'hover' | 'system')}
          options={[
            { value: 'hover', label: 'A comparsa, dal bordo superiore' },
            { value: 'system', label: 'Di sistema, sempre visibile' },
          ]}
        />
      </div>
      {settings.menuBar === 'hover' && /Linux/.test(navigator.userAgent) && (
        <div className="settings-note in-col">
          Su Wayland la barra a comparsa usa XWayland: altre applicazioni possono leggere il contenuto
          della finestra. Il cambio ha effetto al riavvio.
        </div>
      )}
      <IconSetSetting settings={settings} onChange={onChange} />
      <label className="settings-check gap-above">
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
      <div className="settings-row gap-above">
        <span className="settings-label">Dati dell’app:</span>
        {confirmReset ? (
          <div className="settings-confirm">
            <span className="settings-note">
              Verranno eliminati account, firme e impostazioni.
            </span>
            <button
              type="button"
              className="mac-btn"
              onClick={() => {
                setConfirmReset(false);
                onResetData();
              }}
            >
              Elimina tutto
            </button>
            <button type="button" className="mac-btn" onClick={() => setConfirmReset(false)}>
              Annulla
            </button>
          </div>
        ) : (
          <button type="button" className="mac-btn" onClick={() => setConfirmReset(true)}>
            Ripristina app…
          </button>
        )}
      </div>
    </div>
  );
};
