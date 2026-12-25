import React, { useState } from 'react';
import { AppIcon } from '../AppIcon';
import { MailAccount, REMOVE_AFTER } from '../AddAccountModal';
import { MacSelect } from '../MacSelect';
import { AccountEditForm } from './AccountEditForm';
import { backendAvailable, ConnectionCheck, diagnose } from '../../utils/mailBackend';
import type { SyncStatus } from '../../hooks/useMailSync';
import { locale } from '../../i18n';

interface AccountsTabProps {
  accounts: MailAccount[];
  onOpenAddAccount: () => void;
  onRemoveAccount: (id: string) => void;
  onUpdateAccount: (account: MailAccount) => void;
  status?: Record<string, SyncStatus>;
}

function describeStatus(acc: MailAccount, s?: SyncStatus): string {
  if (acc.demo) return 'Demo, non connesso';
  if (!s) return 'Non connesso';
  if (s.state === 'syncing') return 'Sincronizzazione in corso…';
  if (s.state === 'error') return `Errore: ${s.message ?? 'sconosciuto'}`;
  return s.at ? `Connesso, aggiornato alle ${new Date(s.at).toLocaleTimeString(locale(), { hour: '2-digit', minute: '2-digit' })}` : 'Connesso';
}

export const AccountsTab: React.FC<AccountsTabProps> = ({
  accounts,
  onOpenAddAccount,
  onRemoveAccount,
  onUpdateAccount,
  status = {},
}) => {
  const [selectedId, setSelectedId] = useState(accounts[0]?.id ?? '');
  const selected = accounts.find((a) => a.id === selectedId) ?? accounts[0];
  const [editingId, setEditingId] = useState<string | null>(null);
  const [checks, setChecks] = useState<{ id: string; list: ConnectionCheck[] | string } | null>(null);
  const runDiagnosis = async (acc: MailAccount) => {
    setChecks({ id: acc.id, list: 'Verifica in corso…' });
    try {
      setChecks({ id: acc.id, list: await diagnose(acc) });
    } catch (err) {
      setChecks({ id: acc.id, list: err instanceof Error ? err.message : String(err) });
    }
  };

  return (
    <div className="accounts-split">
      <div className="accounts-list-col">
        <div className="accounts-list-scroll">
          {accounts.map((acc) => (
            <div
              key={acc.id}
              className={`accounts-list-item ${selected?.id === acc.id ? 'active' : ''}`}
              onClick={() => {
                setSelectedId(acc.id);
                setEditingId(null);
              }}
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
            <AppIcon id="plus" size={13} />
          </button>
          <button
            type="button"
            className="accounts-pm-btn"
            disabled={!selected}
            onClick={() => selected && onRemoveAccount(selected.id)}
            title="Rimuovi account"
          >
            <AppIcon id="minus" size={13} />
          </button>
        </div>
      </div>

      <div className="accounts-detail-col">
        {!selected && (
          <div className="settings-group" style={{ color: 'var(--text-secondary)' }}>
            Nessun account configurato. Usa il pulsante + per aggiungerne uno.
          </div>
        )}
        {selected && editingId === selected.id && (
          <AccountEditForm
            key={selected.id}
            account={selected}
            onCancel={() => setEditingId(null)}
            onSave={(next) => {
              onUpdateAccount(next);
              setChecks(null);
              setEditingId(null);
            }}
          />
        )}
        {selected && editingId !== selected.id && (
          <div className="settings-group">
            <div className="settings-account-card">
              <div style={{ fontWeight: 600 }}>{selected.description}</div>
              <div style={{ color: 'var(--text-secondary)', fontSize: 12 }}>
                {selected.email} • {describeStatus(selected, status[selected.id])}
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
            <div className="settings-row">
              <span />
              <div style={{ display: 'flex', gap: 8 }}>
                <button type="button" className="mac-btn" onClick={() => setEditingId(selected.id)}>
                  Modifica…
                </button>
                {!selected.demo && backendAvailable() && (
                  <button type="button" className="mac-btn" onClick={() => runDiagnosis(selected)}>
                    Verifica connessione
                  </button>
                )}
              </div>
            </div>
            {checks?.id === selected.id &&
              (typeof checks.list === 'string' ? (
                <div style={{ color: 'var(--text-secondary)' }}>{checks.list}</div>
              ) : (
                checks.list.map((c) => (
                  <div className="settings-row" key={c.name}>
                    <span className="settings-label">
                      {c.ok ? '✓' : '✗'} {c.name}:
                    </span>
                    <span style={{ color: 'var(--text-secondary)' }}>{c.detail}</span>
                  </div>
                ))
              ))}
            {selected.accountType === 'POP' && (
              <div className="settings-row">
                <span className="settings-label">Rimuovi dal server:</span>
                <MacSelect
                  value={selected.removeAfter ?? 'never'}
                  onChange={(removeAfter) => onUpdateAccount({ ...selected, removeAfter })}
                  options={REMOVE_AFTER}
                />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
