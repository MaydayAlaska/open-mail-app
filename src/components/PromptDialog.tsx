import React, { useState } from 'react';

export interface Prompt {
  title: string;
  message?: string;
  /** Se presente si chiede un testo, con questo valore iniziale. */
  input?: string;
  confirmLabel: string;
  onConfirm: (value: string) => void;
  /** Una seconda strada, al posto di «Annulla». */
  alternative?: { label: string; run: () => void };
}

/** Richiesta di un nome o di una conferma, con lo stile dell'assistente account. */
export const PromptDialog: React.FC<Prompt & { onClose: () => void }> = ({
  title,
  message,
  input,
  confirmLabel,
  onConfirm,
  onClose,
  alternative,
}) => {
  const [value, setValue] = useState(input ?? '');
  const asks = input !== undefined;

  return (
    <div className="compose-overlay" onMouseDown={onClose}>
      <form
        className="assistant-window"
        onMouseDown={(e) => e.stopPropagation()}
        onKeyDown={(e) => e.key === 'Escape' && onClose()}
        onSubmit={(e) => {
          e.preventDefault();
          if (asks && !value.trim()) return;
          onClose();
          onConfirm(value);
        }}
      >
        <div className="assistant-body">
          <div className="assistant-heading">{title}</div>
          {message && (
            <div style={{ color: 'var(--text-secondary)', fontSize: 12, lineHeight: 1.5 }}>
              {message}
            </div>
          )}
          {asks && (
            <input
              className="mac-input"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              autoFocus
            />
          )}
          <div className="assistant-footer">
            <div />
            <div className="assistant-actions">
              <button
                type="button"
                className="mac-btn"
                onClick={() => {
                  onClose();
                  alternative?.run();
                }}
              >
                {alternative?.label ?? 'Annulla'}
              </button>
              <button type="submit" className="mac-btn primary" autoFocus={!asks}>
                {confirmLabel}
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};
