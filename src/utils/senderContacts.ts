import type { EmailMessage } from '../types';
import { addressKey } from './rules';

/** Una persona o un mittente dell'archivio, per il controllo del mittente. */
export interface SenderContact {
  name: string;
  address: string;
  sent: number;
  received: number;
}

/** A chi si è scritto e chi scrive. Indesiderata, Cestino e bozze non insegnano nulla. */
export function senderContacts(messages: EmailMessage[]): SenderContact[] {
  const found = new Map<string, SenderContact>();
  const contact = (email: string) => {
    const address = addressKey(email);
    let c = found.get(address);
    if (!c) found.set(address, (c = { name: '', address, sent: 0, received: 0 }));
    return c;
  };
  for (const m of messages) {
    if (m.mailbox === 'junk' || m.mailbox === 'trash' || m.mailbox === 'drafts') continue;
    if (m.mailbox === 'sent') {
      for (const to of [...m.to, ...(m.cc ?? []), ...(m.bcc ?? [])]) contact(to).sent += 1;
    } else {
      const c = contact(m.fromEmail);
      c.received += 1;
      if (m.fromName !== m.fromEmail) c.name = m.fromName;
    }
  }
  return [...found.values()].sort((a, b) => a.address.localeCompare(b.address));
}
