import React from 'react';
import { t } from '../i18n';

export interface Toggle {
  label: string;
  on: boolean;
  toggle: () => void;
}

/** Elenco di voci da accendere e spegnere: barra strumenti e sostituzioni. */
export const TogglesDialog: React.FC<{ title: string; toggles: Toggle[]; onClose: () => void }> = ({
  title,
  toggles,
  onClose,
}) => (
  <div className="compose-overlay" onMouseDown={onClose}>
    <div
      className="assistant-window"
      role="dialog"
      aria-label={title}
      onMouseDown={(e) => e.stopPropagation()}
      onKeyDown={(e) => e.key === 'Escape' && onClose()}
    >
      <div className="assistant-body">
        <div className="assistant-heading">{title}</div>
        {toggles.map((t) => (
          <label key={t.label} className="toggle-row">
            <input type="checkbox" checked={t.on} onChange={t.toggle} />
            {t.label}
          </label>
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
