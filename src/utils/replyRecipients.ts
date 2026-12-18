import type { EmailMessage } from '../types';

/** L'indirizzo in «Nome <indirizzo>» o in «indirizzo», in minuscolo. */
const address = (entry: string) => (entry.match(/<([^>]+)>/)?.[1] ?? entry).trim().toLowerCase();

/**
 * I destinatari di «Rispondi a tutti»: il mittente e gli altri destinatari in A restano in A, quelli
 * in Cc restano in Cc. I propri indirizzi e i doppioni si tolgono.
 */
export function replyAllRecipients(msg: EmailMessage, own: string[]): { to: string[]; cc: string[] } {
  const seen = new Set(own.map((a) => a.trim().toLowerCase()));
  const take = (entries: string[]) =>
    entries.filter((entry) => {
      const key = address(entry);
      if (!key || seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  // Il mittente va per primo, così non finisce in Cc se è anche tra i destinatari.
  const to = take([msg.fromEmail, ...msg.to]);
  const cc = take(msg.cc ?? []);
  return { to, cc };
}
