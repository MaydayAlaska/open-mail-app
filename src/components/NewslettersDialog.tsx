import React from 'react';
import type { Newsletter } from '../utils/newsletters';

export interface NewslettersProps {
  list: Newsletter[];
  autoRead: string[];
  onUnsubscribe: (newsletter: Newsletter) => void;
  onArchive: (newsletter: Newsletter) => void;
  onAutoRead: (newsletter: Newsletter, on: boolean) => void;
}

/** «Newsletter»: chi riempie la posta, e cosa farne. */
export const NewslettersDialog: React.FC<NewslettersProps & { onClose: () => void }> = ({
  list,
  autoRead,
  onUnsubscribe,
  onArchive,
  onAutoRead,
  onClose,
}) => (
  <div className="compose-overlay" onMouseDown={onClose}>
    <div
      className="assistant-window newsletters-window"
      role="dialog"
      aria-label="Newsletter"
      onMouseDown={(e) => e.stopPropagation()}
      onKeyDown={(e) => e.key === 'Escape' && onClose()}
    >
      <div className="assistant-body">
        <div className="assistant-heading">Newsletter</div>
        <div className="recipients-list newsletters-list">
          {list.length === 0 && <div className="recipients-empty">Nessuna newsletter nella posta.</div>}
          {list.map((n) => (
            <div key={n.address} className="newsletters-row">
              <div className="newsletters-who">
                <strong>{n.name}</strong>
                <span>
                  {n.address} · {n.count === 1 ? '1 messaggio' : `${n.count} messaggi`}
                  {n.unread.length > 0 && `, ${n.unread.length} da leggere`}
                </span>
              </div>
              <label className="settings-check">
                <input
                  type="checkbox"
                  checked={autoRead.includes(n.address)}
                  onChange={(e) => onAutoRead(n, e.target.checked)}
                />
                <span>Sempre letta</span>
              </label>
              <button type="button" className="mac-btn" disabled={n.inbox.length === 0} onClick={() => onArchive(n)}>
                Archivia
              </button>
              <button type="button" className="mac-btn" onClick={() => onUnsubscribe(n)}>
                Disiscrivi
              </button>
            </div>
          ))}
        </div>
        <div className="assistant-footer">
          <div />
          <button type="button" className="mac-btn primary" autoFocus onClick={onClose}>
            Chiudi
          </button>
        </div>
      </div>
    </div>
  </div>
);
