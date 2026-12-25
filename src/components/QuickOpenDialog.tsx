import React, { useState } from 'react';
import type { MailboxId } from '../types';
import { locale, t } from '../i18n';

export interface BoxOption {
  id: MailboxId;
  label: string;
}

const plain = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLocaleLowerCase(locale());

/** Elenco di caselle con filtro: «Apri rapidamente» e «Aggiungi casella preferita». */
export const QuickOpenDialog: React.FC<{
  title: string;
  boxes: BoxOption[];
  onPick: (id: MailboxId) => void;
  onClose: () => void;
}> = ({ title, boxes, onPick, onClose }) => {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const found = boxes.filter((b) => plain(b.label).includes(plain(query)));
  const pick = (box?: BoxOption) => {
    if (!box) return;
    onPick(box.id);
    onClose();
  };
  return (
    <div className="compose-overlay" onMouseDown={onClose}>
      <div
        className="assistant-window"
        role="dialog"
        aria-label={title}
        onMouseDown={(e) => e.stopPropagation()}
        onKeyDown={(e) => {
          if (e.key === 'Escape') onClose();
          if (e.key === 'Enter') pick(found[active]);
          if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            e.preventDefault();
            const by = e.key === 'ArrowDown' ? 1 : -1;
            setActive((i) => Math.min(found.length - 1, Math.max(0, i + by)));
          }
        }}
      >
        <div className="assistant-body">
          <div className="assistant-heading">{title}</div>
          <input
            className="mac-input"
            autoFocus
            placeholder={t('app.mailboxName')}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
          />
          <div className="pick-list">
            {found.map((box, i) => (
              <button
                key={box.id}
                type="button"
                className={`pick-row ${i === active ? 'active' : ''}`}
                onMouseEnter={() => setActive(i)}
                onClick={() => pick(box)}
              >
                {box.label}
              </button>
            ))}
            {found.length === 0 && <p>{t('app.noMailboxes')}</p>}
          </div>
        </div>
      </div>
    </div>
  );
};
