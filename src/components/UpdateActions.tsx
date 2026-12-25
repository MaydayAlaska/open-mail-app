import React from 'react';
import type { Updater } from '../hooks/useUpdater';
import { t } from '../i18n';

/** Il passo successivo dell'aggiornamento: installa, scarica a mano o riavvia. */
export const UpdateActions: React.FC<{ updater: Updater }> = ({ updater }) => {
  const { phase, percent, release, canInstall, install, openRelease, restart } = updater;
  if (!release) return null;
  if (phase === 'installed') {
    return (
      <button type="button" className="mac-btn primary" onClick={restart}>
        {t('settings.restartNow')}
      </button>
    );
  }
  if (phase === 'downloading') {
    return <progress className="update-progress" max={100} value={percent} aria-label={t('settings.downloading')} />;
  }
  return (
    <button type="button" className="mac-btn primary" onClick={canInstall ? install : openRelease}>
      {canInstall ? t('settings.installNow') : t('settings.download')}
    </button>
  );
};
