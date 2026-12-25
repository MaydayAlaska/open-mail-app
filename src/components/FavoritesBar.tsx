import React from 'react';
import type { MailboxId } from '../types';
import type { BoxOption } from './QuickOpenDialog';

/**
 * La barra sopra l'elenco: caselle preferite e categorie. Se le voci hanno un'icona, nelle colonne
 * strette resta il nome solo di quella attiva.
 */
export const FavoritesBar: React.FC<{
  boxes: (BoxOption & { icon?: React.ReactNode })[];
  active: MailboxId;
  counts: Record<string, number>;
  onSelect: (id: MailboxId) => void;
}> = ({ boxes, active, counts, onSelect }) => (
  <nav className={boxes.every((b) => b.icon) ? 'favorites-bar with-icons' : 'favorites-bar'}>
    {boxes.map((box) => (
      <button
        key={box.id}
        type="button"
        className={active === box.id ? 'active' : ''}
        aria-label={box.label}
        aria-pressed={active === box.id}
        title={box.label}
        onClick={() => onSelect(box.id)}
      >
        {box.icon}
        <span className="fav-label">{box.label}</span>
        {counts[box.id] ? <span>{counts[box.id]}</span> : null}
      </button>
    ))}
  </nav>
);
