import React, { useEffect, useState } from 'react';
import { t } from '../i18n';

/** «Formato sorgente» e «Tutte le intestazioni» del messaggio. */
export const SourceDialog: React.FC<{
  headersOnly: boolean;
  /** Il messaggio originale, in base64. */
  load: () => Promise<string>;
  onClose: () => void;
}> = ({ headersOnly, load, onClose }) => {
  const [text, setText] = useState(t('app.downloadingMessageEllipsis'));
  useEffect(() => {
    let current = true;
    load().then(
      (data) => {
        if (!current) return;
        const raw = new TextDecoder().decode(Uint8Array.from(atob(data), (c) => c.charCodeAt(0)));
        setText(headersOnly ? raw.split(/\r?\n\r?\n/)[0] : raw);
      },
      (err) => current && setText(err instanceof Error ? err.message : String(err))
    );
    return () => {
      current = false;
    };
  }, []);
  const title = headersOnly ? t('app.allHeaders') : t('app.rawSource');
  return (
    <div className="compose-overlay" onMouseDown={onClose}>
      <div
        className="assistant-window doc-window"
        role="dialog"
        aria-label={title}
        onMouseDown={(e) => e.stopPropagation()}
        onKeyDown={(e) => e.key === 'Escape' && onClose()}
      >
        <div className="assistant-body">
          <div className="assistant-heading">{title}</div>
          <pre className="doc-body source-text">{text}</pre>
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
};
