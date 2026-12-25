import React from 'react';
import type { Newsletter } from '../utils/newsletters';
import { t } from '../i18n';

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
      aria-label={t('app.newsletters')}
      onMouseDown={(e) => e.stopPropagation()}
      onKeyDown={(e) => e.key === 'Escape' && onClose()}
    >
      <div className="assistant-body">
        <div className="assistant-heading">{t('app.newsletters')}</div>
        <div className="recipients-list newsletters-list">
          {list.length === 0 && <div className="recipients-empty">{t('app.noNewslettersInYourMail')}</div>}
          {list.map((n) => (
            <div key={n.address} className="newsletters-row">
              <div className="newsletters-who">
                <strong>{n.name}</strong>
                <span>
                  {n.address} · {t('app.messageCount', { count: n.count })}
                  {n.unread.length > 0 && t('app.unread', { count: n.unread.length })}
                </span>
              </div>
              <label className="settings-check">
                <input
                  type="checkbox"
                  checked={autoRead.includes(n.address)}
                  onChange={(e) => onAutoRead(n, e.target.checked)}
                />
                <span>{t('app.alwaysRead')}</span>
              </label>
              <button type="button" className="mac-btn" disabled={n.inbox.length === 0} onClick={() => onArchive(n)}>
                {t('app.archive')}
              </button>
              <button type="button" className="mac-btn" onClick={() => onUnsubscribe(n)}>
                {t('app.unsubscribe')}
              </button>
            </div>
          ))}
        </div>
        <div className="assistant-footer">
          <div />
          <button type="button" className="mac-btn primary" autoFocus onClick={onClose}>
            {t('reader.close')}
          </button>
        </div>
      </div>
    </div>
  </div>
);
