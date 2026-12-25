import React from 'react';
import type { ActivityState } from '../hooks/useActivity';
import type { SyncStatus } from '../hooks/useMailSync';
import type { MailAccount } from './AddAccountModal';
import { locale, t } from '../i18n';

const describe = (status?: SyncStatus) => {
  if (!status) return t('app.stop');
  if (status.state === 'syncing') return t('app.downloadingMailEllipsis');
  if (status.state === 'error') return t('settings.error', { message: status.message ?? t('app.unknown') });
  return status.at
    ? t('app.updatedAt', { time: new Date(status.at).toLocaleTimeString(locale(), { hour: '2-digit', minute: '2-digit' }) })
    : t('app.updated');
};

/** «Attività»: ciò che l'app sta facendo, account per account. */
export const ActivityDialog: React.FC<{
  activity: ActivityState | null;
  accounts: MailAccount[];
  status: Record<string, SyncStatus>;
  onClose: () => void;
}> = ({ activity, accounts, status, onClose }) => (
  <div className="compose-overlay" onMouseDown={onClose}>
    <div
      className="assistant-window"
      role="dialog"
      aria-label={t('app.activity')}
      onMouseDown={(e) => e.stopPropagation()}
      onKeyDown={(e) => e.key === 'Escape' && onClose()}
    >
      <div className="assistant-body">
        <div className="assistant-heading">{t('app.activity')}</div>
        <div>{activity ? t('app.progress', { title: activity.title, current: activity.current, total: activity.total }) : t('app.noActivityInProgress')}</div>
        {accounts.map((account) => (
          <div className="settings-row" key={account.id}>
            <span className="settings-label">{account.description}:</span>
            <span style={{ color: 'var(--text-secondary)' }}>
              {account.demo ? t('app.demoNotConnected') : describe(status[account.id])}
            </span>
          </div>
        ))}
        <div className="assistant-footer">
          <span />
          <button type="button" className="mac-btn primary" autoFocus onClick={onClose}>
            {t('reader.close')}
          </button>
        </div>
      </div>
    </div>
  </div>
);
