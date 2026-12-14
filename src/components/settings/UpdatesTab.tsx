import React, { useState } from 'react';
import { APP_VERSION, MailSettings } from '../SettingsModal';
import { findUpdate, GithubRelease } from '../../utils/updates';
import { backendAvailable, openLink } from '../../utils/mailBackend';

const GITHUB_RELEASES_API =
  'https://api.github.com/repos/MaydayAlaska/open-mail-app/releases';

interface UpdatesTabProps {
  settings: MailSettings;
  onChange: (next: MailSettings) => void;
}

export const UpdatesTab: React.FC<UpdatesTabProps> = ({ settings, onChange }) => {
  const [otaStatus, setOtaStatus] = useState<{
    state: 'idle' | 'checking' | 'up-to-date' | 'available' | 'error';
    message: string;
    url?: string;
  }>({ state: 'idle', message: '' });

  const checkForUpdates = async () => {
    setOtaStatus({ state: 'checking', message: 'Controllo aggiornamenti su GitHub…' });
    try {
      const res = await fetch(GITHUB_RELEASES_API);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const releases: GithubRelease[] = await res.json();
      const latest = findUpdate(releases, APP_VERSION, settings.includeBetaUpdates);
      if (!latest) {
        setOtaStatus({
          state: 'up-to-date',
          message: `Open Mail App è aggiornata (versione ${APP_VERSION}).`,
        });
      } else {
        setOtaStatus({
          state: 'available',
          message: `Nuova versione disponibile: ${latest.name?.split(' ').pop() ?? latest.tag_name}`,
          url: latest.html_url,
        });
      }
    } catch {
      setOtaStatus({
        state: 'error',
        message: 'Impossibile contattare GitHub Releases. Verifica la connessione.',
      });
    }
  };

  return (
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
          onChange={(e) => onChange({ ...settings, includeBetaUpdates: e.target.checked })}
        />
        <span>Segnala anche le versioni Beta (es. 0.0.6b)</span>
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
            onClick={(e) => {
              // Nell'app il collegamento va aperto dal browser di sistema.
              if (!backendAvailable()) return;
              e.preventDefault();
              const url = otaStatus.url!;
              openLink(url).catch(() =>
                setOtaStatus((s) => ({ ...s, message: `Non riesco ad aprire il browser. Scarica da ${url}` }))
              );
            }}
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
  );
};
