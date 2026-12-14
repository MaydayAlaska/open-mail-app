import React, { useState } from 'react';
import type { MailAccount } from './AddAccountModal';

export interface Check {
  name: string;
  ok: boolean;
  detail: string;
}

/** «Stato connessione»: prova i server di ogni account. */
export const ConnectionDialog: React.FC<{
  accounts: MailAccount[];
  diagnose: (account: MailAccount) => Promise<Check[]>;
  onClose: () => void;
}> = ({ accounts, diagnose, onClose }) => {
  const [results, setResults] = useState<Record<string, Check[] | string>>({});
  const real = accounts.filter((a) => !a.demo);
  const checking = Object.values(results).includes('Verifica in corso…');

  const run = () =>
    real.forEach((account) => {
      const save = (value: Check[] | string) => setResults((r) => ({ ...r, [account.id]: value }));
      save('Verifica in corso…');
      diagnose(account).then(save, (err) => save(err instanceof Error ? err.message : String(err)));
    });

  return (
    <div className="compose-overlay" onMouseDown={onClose}>
      <div
        className="assistant-window doc-window"
        role="dialog"
        aria-label="Stato connessione"
        onMouseDown={(e) => e.stopPropagation()}
        onKeyDown={(e) => e.key === 'Escape' && onClose()}
      >
        <div className="assistant-body">
          <div className="assistant-heading">Stato connessione</div>
          <div className="doc-body">
            {real.length === 0 && <p>Nessun account da verificare.</p>}
            {real.map((account) => {
              const result = results[account.id];
              return (
                <section key={account.id}>
                  <h3>{account.description}</h3>
                  {result === undefined && <p>Non ancora verificato.</p>}
                  {typeof result === 'string' && <p>{result}</p>}
                  {Array.isArray(result) &&
                    result.map((c) => (
                      <p key={c.name}>
                        {c.ok ? '✓' : '✗'} {c.name}: {c.detail}
                      </p>
                    ))}
                </section>
              );
            })}
          </div>
          <div className="assistant-footer">
            <button
              type="button"
              className="mac-btn"
              disabled={real.length === 0 || checking}
              onClick={run}
            >
              Verifica
            </button>
            <button type="button" className="mac-btn primary" autoFocus onClick={onClose}>
              Chiudi
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
