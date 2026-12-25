import type { EmailMessage } from '../types';
import { locale } from '../i18n';

export type SortKey =
  | 'date' | 'attachments' | 'flags' | 'from' | 'mailbox' | 'size' | 'subject' | 'to' | 'unread';

const text = (a: string, b: string) => a.localeCompare(b, locale(), { sensitivity: 'base' });
const bare = (subject: string) => subject.replace(/^((re|fwd?|r|i):\s*)+/i, '');

/** Confronti in ordine crescente. */
const COMPARE: Record<Exclude<SortKey, 'date'>, (a: EmailMessage, b: EmailMessage) => number> = {
  attachments: (a, b) => (a.attachments?.length ?? 0) - (b.attachments?.length ?? 0),
  flags: (a, b) => Number(a.flagged) - Number(b.flagged) || text(a.flagColor ?? '', b.flagColor ?? ''),
  from: (a, b) => text(a.fromName || a.fromEmail, b.fromName || b.fromEmail),
  mailbox: (a, b) => text(a.folder ?? a.mailbox, b.folder ?? b.mailbox),
  size: (a, b) => (a.size ?? 0) - (b.size ?? 0),
  subject: (a, b) => text(bare(a.subject), bare(b.subject)),
  to: (a, b) => text(a.to[0] ?? '', b.to[0] ?? ''),
  unread: (a, b) => Number(a.unread) - Number(b.unread),
};

/**
 * Ordina le righe, che arrivano dalla più recente. `descending` vale per ogni criterio;
 * a parità di valore resta in alto la più recente.
 */
export function sortRows(rows: EmailMessage[], key: SortKey, descending: boolean) {
  if (key === 'date') return descending ? rows : [...rows].reverse();
  const compare = COMPARE[key];
  return [...rows].sort((a, b) => (descending ? compare(b, a) : compare(a, b)));
}
