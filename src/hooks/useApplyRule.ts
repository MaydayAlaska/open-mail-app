import type { EmailMessage, MailboxId } from '../types';
import type { MailRule } from '../utils/rules';
import { ruleEffect } from '../utils/ruleApply';

interface Actions {
  setRead: (messages: EmailMessage[], seen: boolean) => unknown;
  setFlagColor: (message: EmailMessage, color: string) => unknown;
  moveMessages: (messages: EmailMessage[], target: MailboxId) => unknown;
}

/** Applica una regola alla posta che c'è già. Letto e contrassegni prima dello spostamento, che cambia gli id. */
export function useApplyRule(messages: EmailMessage[], { setRead, setFlagColor, moveMessages }: Actions) {
  return async (rule: MailRule) => {
    const { read, flag, move } = ruleEffect(messages, rule);
    await Promise.all([
      read.length > 0 ? setRead(read, true) : undefined,
      ...flag.map((m) => setFlagColor({ ...m, unread: m.unread && !read.includes(m) }, '#ff9f0a')),
    ]);
    if (move.length > 0 && rule.moveTo) await moveMessages(move, rule.moveTo);
  };
}
