import React from 'react';
import { APP_VERSION, MailSettings } from '../SettingsModal';
import type { Updater } from '../../hooks/useUpdater';
import { UpdateActions } from '../UpdateActions';
import { t } from '../../i18n';

interface UpdatesTabProps {
  settings: MailSettings;
  onChange: (next: MailSettings) => void;
  updater: Updater;
}

export const UpdatesTab: React.FC<UpdatesTabProps> = ({ settings, onChange, updater }) => {
  const { phase, message, check, openRelease, release } = updater;

  return (
    <div className="settings-group">
      <div className="settings-account-card">
        <div style={{ fontWeight: 600 }}>{t('settings.mailVersion', { APP_VERSION })}{/b$/.test(APP_VERSION) ? ' (Beta)' : ''}</div>
        <div style={{ color: 'var(--text-secondary)', fontSize: 12, marginTop: 2 }}>
          {t('settings.otaSourceGithubComMaydayalaska')}
        </div>
      </div>

      <label className="settings-check">
        <input
          type="checkbox"
          checked={settings.includeBetaUpdates}
          onChange={(e) => onChange({ ...settings, includeBetaUpdates: e.target.checked })}
        />
        <span>{t('settings.alsoReportBetaVersionsE')}</span>
      </label>

      <div className="settings-row">
        <button
          type="button"
          className="mac-btn"
          onClick={check}
          disabled={phase === 'checking' || phase === 'downloading' || phase === 'installed'}
        >
          {phase === 'checking' ? t('settings.checkingEllipsis') : t('settings.checkForUpdates')}
        </button>
        <UpdateActions updater={updater} />
      </div>

      {message && (
        <div
          role="status"
          style={{
            fontSize: 12.5,
            color:
              phase === 'error'
                ? '#ff453a'
                : phase === 'up-to-date' || phase === 'checking'
                ? 'var(--text-secondary)'
                : 'var(--accent)',
          }}
        >
          {message}
        </div>
      )}

      {release && (
        <button type="button" className="update-notes-link" onClick={openRelease}>
          {t('settings.releasePage')}
        </button>
      )}
    </div>
  );
};
