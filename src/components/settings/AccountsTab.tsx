import React, { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { MailAccount } from '../AddAccountModal';

interface AccountsTabProps {
  accounts: MailAccount[];
  onOpenAddAccount: () => void;
  onRemoveAccount: (id: string) => void;
}

export const AccountsTab: React.FC<AccountsTabProps> = ({
  accounts,
  onOpenAddAccount,
  onRemoveAccount,
}) => {
  const [selectedId, setSelectedId] = useState(accounts[0]?.id ?? '');
  const selected = accounts.find((a) => a.id === selectedId) ?? accounts[0];

  return (
    <div className="accounts-split">
      <div className="accounts-list-col">
        <div className="accounts-list-scroll">
          {accounts.map((acc) => (
            <div
              key={acc.id}
              className={`accounts-list-item ${selected?.id === acc.id ? 'active' : ''}`}
              onClick={() => setSelectedId(acc.id)}
            >
              <div style={{ fontWeight: 600, fontSize: 12.5 }}>{acc.description}</div>
              <div style={{ fontSize: 11, opacity: 0.75 }}>{acc.accountType}</div>
            </div>
          ))}
        </div>
        <div className="accounts-list-footer">
          <button
            type="button"
            className="accounts-pm-btn"
            onClick={onOpenAddAccount}
            title="Aggiungi account…"
          >
            <Plus size={13} />
          </button>
          <button
            type="button"
            className="accounts-pm-btn"
            disabled={!selected}
            onClick={() => selected && onRemoveAccount(selected.id)}
            title="Rimuovi account"
          >
            <Minus size={13} />
          </button>
        </div>
      </div>

      <div className="accounts-detail-col">
        {!selected && (
          <div className="settings-group" style={{ color: 'var(--text-secondary)' }}>
            Nessun account configurato. Usa il pulsante + per aggiungerne uno.
          </div>
        )}
        {selected && (
          <div className="settings-group">
            <div className="settings-account-card">
              <div style={{ fontWeight: 600 }}>{selected.description}</div>
              <div style={{ color: 'var(--text-secondary)', fontSize: 12 }}>
                {selected.email} • Non connesso
              </div>
            </div>
            <div className="settings-row">
              <span className="settings-label">Descrizione:</span>
              <span style={{ color: 'var(--text-secondary)' }}>{selected.description}</span>
            </div>
            <div className="settings-row">
              <span className="settings-label">Indirizzo e-mail:</span>
              <span style={{ color: 'var(--text-secondary)' }}>{selected.email}</span>
            </div>
            <div className="settings-row">
              <span className="settings-label">Server in entrata:</span>
              <span style={{ color: 'var(--text-secondary)' }}>{selected.incomingServer}</span>
            </div>
            <div className="settings-row">
              <span className="settings-label">Server in uscita:</span>
              <span style={{ color: 'var(--text-secondary)' }}>{selected.outgoingServer}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
