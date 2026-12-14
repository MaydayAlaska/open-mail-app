import React from 'react';
import type { EmailMessage } from '../types';
import { listLabel } from '../utils/dates';

/** «Visualizza messaggi correlati»: la conversazione in tutte le caselle. */
export const RelatedDialog: React.FC<{
  messages: EmailMessage[];
  boxName: (message: EmailMessage) => string;
  onOpen: (message: EmailMessage) => void;
  onClose: () => void;
}> = ({ messages, boxName, onOpen, onClose }) => (
  <div className="compose-overlay" onMouseDown={onClose}>
    <div
      className="assistant-window doc-window"
      role="dialog"
      aria-label="Messaggi correlati"
      onMouseDown={(e) => e.stopPropagation()}
      onKeyDown={(e) => e.key === 'Escape' && onClose()}
    >
      <div className="assistant-body">
        <div className="assistant-heading">Messaggi correlati</div>
        <div className="doc-body pick-list">
          {messages.map((m) => (
            <button
              key={m.id}
              type="button"
              className="pick-row"
              onClick={() => {
                onOpen(m);
                onClose();
              }}
            >
              <span>{m.fromName}: {m.subject}</span>
              <span className="pick-note">{boxName(m)} · {listLabel(m.date)}</span>
            </button>
          ))}
        </div>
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
