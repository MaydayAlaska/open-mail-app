import type { EmailMessage } from '../types';
import { addressKey } from './rules';

/** Un mittente da cui ci si può disiscrivere. */
export interface Newsletter {
  address: string;
  name: string;
  /** Il messaggio più recente: la disiscrizione si fa da lui. */
  latest: EmailMessage;
  count: number;
  unread: EmailMessage[];
  inbox: EmailMessage[];
}

const OUTSIDE = ['sent', 'drafts', 'trash', 'junk'];

/** Chi manda newsletter, da chi scrive di più. */
export function newsletters(messages: EmailMessage[]): Newsletter[] {
  const found = new Map<string, Newsletter>();
  const received = messages.filter((m) => !OUTSIDE.includes(m.mailbox));
  for (const m of received) {
    if (!m.unsubscribe) continue;
    const address = addressKey(m.fromEmail);
    const known = found.get(address);
    if (!known) found.set(address, { address, name: m.fromName, latest: m, count: 0, unread: [], inbox: [] });
    else if (m.date > known.latest.date) Object.assign(known, { latest: m, name: m.fromName });
  }
  // Anche i numeri senza intestazione di disiscrizione sono dello stesso mittente.
  for (const m of received) {
    const one = found.get(addressKey(m.fromEmail));
    if (!one) continue;
    one.count += 1;
    if (m.unread) one.unread.push(m);
    if (m.mailbox === 'inbox') one.inbox.push(m);
  }
  return [...found.values()].sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}
