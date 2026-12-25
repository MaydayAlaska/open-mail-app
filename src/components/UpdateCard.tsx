import React from 'react';
import type { Updater } from '../hooks/useUpdater';
import { versionLabel } from '../utils/updates';
import { UpdateActions } from './UpdateActions';
import { t } from '../i18n';

/** Avviso in basso a destra: c'è una nuova versione. */
export const UpdateCard: React.FC<{ updater: Updater }> = ({ updater }) => {
  const { notify, release, phase, message, dismiss } = updater;
  if (!notify || !release) return null;
  return (
    <div className="update-card" role="status">
      <div className="update-card-title">{t('settings.newVersion', { versionLabel: versionLabel(release) })}</div>
      {phase !== 'available' && <div className="update-card-text">{message}</div>}
      <div className="update-card-actions">
        {phase !== 'downloading' && (
          <button type="button" className="mac-btn" onClick={dismiss}>
            {t('settings.installLater')}
          </button>
        )}
        <UpdateActions updater={updater} />
      </div>
    </div>
  );
};
