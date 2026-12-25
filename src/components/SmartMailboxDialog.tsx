import React, { useState } from 'react';
import { ConditionsEditor } from './ConditionsEditor';
import type { SmartMailbox } from '../utils/rules';
import { t } from '../i18n';

export const SmartMailboxDialog: React.FC<{
  mailbox: SmartMailbox;
  onSave: (mailbox: SmartMailbox) => void;
  onClose: () => void;
}> = ({ mailbox, onSave, onClose }) => {
  const [draft, setDraft] = useState(mailbox);
  return (
    <div className="compose-overlay" onMouseDown={onClose}>
      <form
        className="assistant-window"
        onMouseDown={(e) => e.stopPropagation()}
        onKeyDown={(e) => e.key === 'Escape' && onClose()}
        onSubmit={(e) => {
          e.preventDefault();
          if (draft.name.trim()) onSave({ ...draft, name: draft.name.trim() });
        }}
      >
        <div className="assistant-body">
          <div className="assistant-heading">{t('app.smartMailbox')}</div>
          <div className="assistant-form">
            <div className="settings-row">
              <span className="settings-label">{t('account.name')}</span>
              <input
                className="mac-input"
                autoFocus
                value={draft.name}
                onChange={(e) => setDraft({ ...draft, name: e.target.value })}
              />
            </div>
            <ConditionsEditor value={draft} onChange={(c) => setDraft({ ...draft, ...c })} />
          </div>
        </div>
        <div className="assistant-footer">
          <button type="button" className="mac-btn" onClick={onClose}>
            {t('account.cancel')}
          </button>
          <button type="submit" className="mac-btn primary" disabled={!draft.name.trim()}>
            OK
          </button>
        </div>
      </form>
    </div>
  );
};
