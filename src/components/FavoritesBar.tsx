import React from 'react';
import type { MailboxId } from '../types';
import type { BoxOption } from './QuickOpenDialog';

/** La barra delle caselle preferite, sopra l'elenco. */
export const FavoritesBar: React.FC<{
  boxes: BoxOption[];
  active: MailboxId;
  counts: Record<string, number>;
  onSelect: (id: MailboxId) => void;
}> = ({ boxes, active, counts, onSelect }) => (
  <nav className="favorites-bar">
    {boxes.map((box) => (
      <button
        key={box.id}
        type="button"
        className={active === box.id ? 'active' : ''}
        onClick={() => onSelect(box.id)}
      >
        {box.label}
        {counts[box.id] ? <span>{counts[box.id]}</span> : null}
      </button>
    ))}
  </nav>
);
