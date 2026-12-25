import { mailboxes } from '../data/mailboxes';
import type { MailboxId, MailboxItem, MailFolder } from '../types';

/** Si possono aggiungere le cartelle e le caselle che non stanno già nei Preferiti. */
export const canBeFavorite = (id: MailboxId) =>
  id.startsWith('folder:') || mailboxes().some((b) => b.id === id && b.section === 'icloud');

/** Le voci da aggiungere ai Preferiti; una cartella eliminata sparisce anche da qui. */
export function favoriteBoxes(ids: MailboxId[], folders: MailFolder[]): MailboxItem[] {
  return ids.flatMap((id): MailboxItem[] => {
    const fixed = canBeFavorite(id) && mailboxes().find((b) => b.id === id);
    if (fixed) return [{ ...fixed, section: 'favorites' }];
    const folder = folders.find((f) => f.mailbox === id);
    return folder ? [{ id, label: folder.name, section: 'favorites' }] : [];
  });
}
