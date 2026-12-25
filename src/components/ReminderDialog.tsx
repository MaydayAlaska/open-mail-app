import React, { useState } from 'react';
import { t } from '../i18n';

/** "AAAA-MM-GGThh:mm" nell'ora locale, come lo vuole il campo. */
const toField = (at: number) => {
  const d = new Date(at - new Date(at).getTimezoneOffset() * 60_000);
  return d.toISOString().slice(0, 16);
};

/** «Ricordamelo più tardi…»: giorno e ora a scelta. */
export const ReminderDialog: React.FC<{
  onConfirm: (at: number) => void;
  onClose: () => void;
}> = ({ onConfirm, onClose }) => {
  const [value, setValue] = useState(() => toField(Date.now() + 86_400_000));
  const at = new Date(value).getTime();
  const valid = at > Date.now();
  return (
    <div className="compose-overlay" onMouseDown={onClose}>
      <form
        className="assistant-window"
        onMouseDown={(e) => e.stopPropagation()}
        onKeyDown={(e) => e.key === 'Escape' && onClose()}
        onSubmit={(e) => {
          e.preventDefault();
          if (!valid) return;
          onConfirm(at);
          onClose();
        }}
      >
        <div className="assistant-body">
          <div className="assistant-heading">{t('app.remindMeLater')}</div>
          <div className="settings-row">
            <span className="settings-label">{t('app.when')}</span>
            <input
              type="datetime-local"
              className="mac-input"
              autoFocus
              value={value}
              onChange={(e) => setValue(e.target.value)}
            />
          </div>
          <div className="assistant-footer">
            <button type="button" className="mac-btn" onClick={onClose}>
              {t('account.cancel')}
            </button>
            <button type="submit" className="mac-btn primary" disabled={!valid}>
              OK
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};
