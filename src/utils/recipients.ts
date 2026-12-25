import type { EmailMessage } from '../types';
import { addressKey } from './rules';

export interface Recipient {
  name: string;
  email: string;
  /** Data dell'ultimo messaggio inviato, in millisecondi. */
  lastUsed: number;
}

/** "Anna Verdi <anna@example.com>" → nome e indirizzo. */
export const parseAddress = (address: string) => {
  const found = address.match(/^\s*(.*?)\s*<([^>]*)>\s*$/);
  return found
    ? { name: found[1].replace(/^"|"$/g, ''), email: found[2] }
    : { name: '', email: address.trim() };
};

/**
 * Chi ha ricevuto posta da noi, dal più recente. `forgotten` dice quando un indirizzo è stato
 * tolto dall'elenco: ricompare solo se poi gli si scrive di nuovo.
 */
export function previousRecipients(
  messages: EmailMessage[],
  forgotten: Record<string, number>
): Recipient[] {
  const found = new Map<string, Recipient>();
  for (const m of messages) {
    if (m.mailbox !== 'sent') continue;
    const date = Date.parse(m.date) || 0;
    for (const address of [...m.to, ...(m.cc ?? []), ...(m.bcc ?? [])]) {
      const { name, email } = parseAddress(address);
      if (!email) continue;
      const key = addressKey(email);
      const known = found.get(key);
      found.set(key, {
        email,
        name: name || known?.name || '',
        lastUsed: Math.max(date, known?.lastUsed ?? 0),
      });
    }
  }
  return [...found.values()]
    .filter((r) => !(r.lastUsed <= (forgotten[addressKey(r.email)] ?? -1)))
    .sort((a, b) => b.lastUsed - a.lastUsed);
}
