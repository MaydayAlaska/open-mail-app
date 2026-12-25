import type { EmailMessage, MailboxId } from '../types';
import { addressKey } from './rules';
import { locale } from '../i18n';

const words = (subject: string) =>
  subject.toLocaleLowerCase(locale()).match(/[\p{L}\p{N}]{4,}/gu) ?? [];

/**
 * La casella in cui probabilmente va il messaggio, guardando dove sono già finiti quelli dello
 * stesso mittente o con parole simili nell'oggetto. `null` se non c'è un indizio chiaro.
 */
export function suggestMailbox(
  msg: EmailMessage,
  messages: EmailMessage[],
  candidates: MailboxId[]
): MailboxId | null {
  const sender = addressKey(msg.fromEmail);
  const domain = sender.split('@')[1] ?? '';
  const subject = new Set(words(msg.subject));
  const scores = new Map<MailboxId, number>();
  for (const m of messages) {
    if (m.id === msg.id || m.accountId !== msg.accountId || !candidates.includes(m.mailbox)) continue;
    const from = addressKey(m.fromEmail);
    const score =
      (from === sender ? 5 : from.endsWith(`@${domain}`) ? 2 : 0) +
      words(m.subject).filter((w) => subject.has(w)).length;
    if (score) scores.set(m.mailbox, (scores.get(m.mailbox) ?? 0) + score);
  }
  const [best, second] = [...scores].sort((a, b) => b[1] - a[1]);
  if (!best || best[1] < 5 || best[0] === msg.mailbox) return null;
  return second && second[1] * 1.5 > best[1] ? null : best[0];
}
