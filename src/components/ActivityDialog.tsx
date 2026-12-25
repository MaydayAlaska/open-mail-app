import React from 'react';
import type { ActivityState } from '../hooks/useActivity';
import type { SyncStatus } from '../hooks/useMailSync';
import type { MailAccount } from './AddAccountModal';
import { locale } from '../i18n';

const describe = (status?: SyncStatus) => {
  if (!status) return 'Ferma';
  if (status.state === 'syncing') return 'Scarico la posta…';
  if (status.state === 'error') return `Errore: ${status.message ?? 'sconosciuto'}`;
  return status.at
    ? `Aggiornata alle ${new Date(status.at).toLocaleTimeString(locale(), { hour: '2-digit', minute: '2-digit' })}`
    : 'Aggiornata';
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
      aria-label="Attività"
      onMouseDown={(e) => e.stopPropagation()}
      onKeyDown={(e) => e.key === 'Escape' && onClose()}
    >
      <div className="assistant-body">
        <div className="assistant-heading">Attività</div>
        <div>{activity ? `${activity.title} (${activity.current} di ${activity.total})` : 'Nessuna operazione in corso.'}</div>
        {accounts.map((account) => (
          <div className="settings-row" key={account.id}>
            <span className="settings-label">{account.description}:</span>
            <span style={{ color: 'var(--text-secondary)' }}>
              {account.demo ? 'Demo, non connesso' : describe(status[account.id])}
            </span>
          </div>
        ))}
        <div className="assistant-footer">
          <span />
          <button type="button" className="mac-btn primary" autoFocus onClick={onClose}>
            Chiudi
          </button>
        </div>
      </div>
    </div>
  </div>
);
