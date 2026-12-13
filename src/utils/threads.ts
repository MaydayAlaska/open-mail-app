import type { EmailMessage } from '../types';

/**
 * A quale conversazione appartiene ogni messaggio: si collegano quelli che si citano tramite
 * Message-ID, In-Reply-To e References. L'oggetto uguale non basta.
 */
export function threadKeys(messages: EmailMessage[]): Map<string, string> {
  const parent = new Map<string, string>();
  const find = (x: string): string => {
    let root = x;
    while (parent.has(root)) root = parent.get(root)!;
    // Accorcia il percorso per le ricerche successive.
    while (x !== root) {
      const next = parent.get(x)!;
      parent.set(x, root);
      x = next;
    }
    return root;
  };
  const node = (m: EmailMessage, id: string) => `${m.accountId} ${id}`;
  const own = (m: EmailMessage) => node(m, m.messageId || `#${m.id}`);

  for (const m of messages) {
    for (const ref of [...(m.references ?? []), ...(m.inReplyTo ? [m.inReplyTo] : [])]) {
      const a = find(own(m));
      const b = find(node(m, ref));
      if (a !== b) parent.set(a, b);
    }
  }
  return new Map(messages.map((m) => [m.id, find(own(m))]));
}
