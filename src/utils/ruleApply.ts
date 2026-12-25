import type { EmailMessage } from '../types';
import { MailRule, matches } from './rules';

/** Ciò che una regola cambierebbe nella posta che c'è già. */
export interface RuleEffect {
  /** Messaggi ricevuti che soddisfano le condizioni. */
  found: EmailMessage[];
  read: EmailMessage[];
  flag: EmailMessage[];
  move: EmailMessage[];
}

/** Le regole riguardano la posta ricevuta: non Inviati, Bozze, Cestino o Indesiderata. */
const OUTSIDE = ['sent', 'drafts', 'trash', 'junk'];

export function ruleEffect(messages: EmailMessage[], rule: MailRule): RuleEffect {
  const found = messages.filter((m) => !OUTSIDE.includes(m.mailbox) && matches(m, rule));
  const target = rule.moveTo;
  return {
    found,
    read: rule.markRead ? found.filter((m) => m.unread) : [],
    flag: rule.flag ? found.filter((m) => !m.flagged) : [],
    // Una casella personale esiste solo nel suo account.
    move: target
      ? found.filter((m) => m.mailbox !== target && (!target.startsWith('folder:') || target.startsWith(`folder:${m.accountId}:`)))
      : [],
  };
}

/** Quanti messaggi cambierebbero. */
export const changed = ({ read, flag, move }: RuleEffect) => new Set([...read, ...flag, ...move].map((m) => m.id)).size;
