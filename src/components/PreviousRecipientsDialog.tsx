import React, { useState } from 'react';
import type { Recipient } from '../utils/recipients';
import { fullDate } from '../utils/dates';

interface PreviousRecipientsDialogProps {
  recipients: Recipient[];
  /** Vero se l'indirizzo è già tra i contatti. */
  isContact: (email: string) => boolean;
  onAddContact: (recipient: Recipient) => void;
  onForget: (recipient: Recipient) => void;
  onClose: () => void;
}

/** «Destinatari precedenti»: a chi si è già scritto. */
export const PreviousRecipientsDialog: React.FC<PreviousRecipientsDialogProps> = ({
  recipients,
  isContact,
  onAddContact,
  onForget,
  onClose,
}) => {
  const [selected, setSelected] = useState<string | null>(null);
  const current = recipients.find((r) => r.email === selected);
  return (
    <div className="compose-overlay" onMouseDown={onClose}>
      <div
        className="assistant-window recipients-window"
        role="dialog"
        aria-label="Destinatari precedenti"
        onMouseDown={(e) => e.stopPropagation()}
        onKeyDown={(e) => e.key === 'Escape' && onClose()}
      >
        <div className="assistant-body">
          <div className="assistant-heading">Destinatari precedenti</div>
          <div className="recipients-list" role="listbox">
            {recipients.length === 0 && <div className="recipients-empty">Nessun destinatario.</div>}
            {recipients.map((r) => (
              <button
                key={r.email}
                type="button"
                role="option"
                aria-selected={r.email === selected}
                className={`recipients-row ${r.email === selected ? 'active' : ''}`}
                onClick={() => setSelected(r.email)}
              >
                <span className={r.name ? undefined : 'recipients-wide'}>{r.name || r.email}</span>
                {r.name && <span>{r.email}</span>}
                <span>{r.lastUsed ? fullDate(new Date(r.lastUsed).toISOString()) : ''}</span>
              </button>
            ))}
          </div>
          <div className="assistant-footer">
            <button
              type="button"
              className="mac-btn"
              disabled={!current}
              onClick={() => current && onForget(current)}
            >
              Rimuovi dall’elenco
            </button>
            <button
              type="button"
              className="mac-btn"
              disabled={!current || isContact(current.email)}
              onClick={() => current && onAddContact(current)}
            >
              Aggiungi a Contatti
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
