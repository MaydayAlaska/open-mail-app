import React, { useRef, useState } from 'react';
import { MacSelect } from '../MacSelect';
import { MailSettings } from '../SettingsModal';
import { parseIconPackZip } from '../../utils/packageLoader';
import { savePackage } from '../../utils/packageStore';
import { selectIconPackage, withoutPackage } from '../../utils/packageSelection';
import { PackageList } from './PackageList';

interface GeneralTabProps {
  settings: MailSettings;
  onChange: (next: MailSettings) => void;
  onResetData: () => void;
}

export const GeneralTab: React.FC<GeneralTabProps> = ({ settings, onChange, onResetData }) => {
  const [confirmReset, setConfirmReset] = useState(false);
  const [packMessage, setPackMessage] = useState('');
  const [revision, setRevision] = useState(0);
  const iconInputRef = useRef<HTMLInputElement>(null);

  const update = <K extends keyof MailSettings>(key: K, val: MailSettings[K]) =>
    onChange({ ...settings, [key]: val });

  const handleCustomIconsUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const { name, icons } = await parseIconPackZip(file);
      const pkg = await savePackage({ kind: 'icons', name, icons });
      onChange(selectIconPackage(settings, pkg));
      setRevision((r) => r + 1);
      setPackMessage(`Pacchetto “${name}” caricato (${Object.keys(icons).length}/9 icone).`);
    } catch (err) {
      setPackMessage(
        err instanceof Error ? err.message : 'Errore nel caricamento del pacchetto .zip.'
      );
    } finally {
      e.target.value = '';
    }
  };

  return (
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
      <label className="settings-check in-col">
        <input
          type="checkbox"
          checked={settings.notifications}
          onChange={(e) => update('notifications', e.target.checked)}
        />
        <span>Notifica la posta in arrivo</span>
      </label>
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
          Pacchetti icone:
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
      <PackageList
        kind="icons"
        selectedId={settings.iconPack === 'custom' ? settings.customIconPackId : undefined}
        revision={revision}
        onSelect={(pkg) => onChange(selectIconPackage(settings, pkg))}
        onDeleted={(pkg) => {
          setPackMessage('');
          onChange(withoutPackage(settings, pkg));
        }}
      />
      {packMessage && (
        <div className="settings-note in-col">{packMessage}</div>
      )}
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
