import { useMemo } from 'react';
import { EmailMessage, MailboxId } from '../types';
import { SearchToken } from '../components/SearchBar';
import { isToday } from '../utils/dates';
import { matches, SmartMailbox } from '../utils/rules';

interface UseMailFilterParams {
  messages: EmailMessage[];
  activeMailbox: MailboxId;
  activeAccountId: string | null;
  filterUnread: boolean;
  searchQuery: string;
  searchTokens: SearchToken[];
  searchScope: 'current' | 'all';
  smartMailboxes: SmartMailbox[];
}

const inSmart = (m: EmailMessage, box: SmartMailbox) =>
  m.mailbox !== 'trash' && m.mailbox !== 'junk' && m.mailbox !== 'outbox' && matches(m, box);

/**
 * Computes unread badge counts and filters visible messages by mailbox, account, tokens, and query.
 */
export function useMailFilter({
  messages,
  activeMailbox,
  activeAccountId,
  filterUnread,
  searchQuery,
  searchTokens,
  searchScope,
  smartMailboxes,
}: UseMailFilterParams) {
  const unreadCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const m of messages) {
      if (m.unread) {
        counts[m.mailbox] = (counts[m.mailbox] || 0) + 1;
        if (m.isVip) counts.vip = (counts.vip || 0) + 1;
        if (m.flagged) counts.flagged = (counts.flagged || 0) + 1;
      }
    }
    return counts;
  }, [messages]);

  for (const box of smartMailboxes) {
    unreadCounts[`smart:${box.id}`] = messages.filter(
      (m) => m.unread && inSmart(m, box)
    ).length;
  }

  const isSearching = searchQuery.trim().length > 0 || searchTokens.length > 0;

  const visibleMessages = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const found = messages.filter((m) => {
      if (!(isSearching && searchScope === 'all')) {
        if (activeAccountId && m.accountId !== activeAccountId) return false;
        const smart = smartMailboxes.find((b) => `smart:${b.id}` === activeMailbox);
        if (smart) {
          if (!inSmart(m, smart)) return false;
        } else if (activeMailbox === 'vip' && !m.isVip) return false;
        else if (activeMailbox === 'flagged' && !m.flagged) return false;
        else if (activeMailbox === 'smart_today' && !isToday(m.date)) return false;
        else if (
          activeMailbox !== 'vip' &&
          activeMailbox !== 'flagged' &&
          activeMailbox !== 'smart_today' &&
          m.mailbox !== activeMailbox
        ) {
          return false;
        }
      }

      if (filterUnread && !m.unread) return false;

      for (const tok of searchTokens) {
        if (tok.kind === 'from' && m.fromEmail !== tok.value) return false;
        if (tok.kind === 'subject' && !m.subject.toLowerCase().includes(tok.value.toLowerCase()))
          return false;
        if (tok.kind === 'attachment' && (!m.attachments || m.attachments.length === 0))
          return false;
        if (tok.kind === 'unread' && !m.unread) return false;
        if (tok.kind === 'flagged' && !m.flagged) return false;
      }

      if (q) {
        const attNames = m.attachments?.map((a) => a.name).join(' ') ?? '';
        const hay = `${m.fromName} ${m.fromEmail} ${m.to.join(' ')} ${m.subject} ${m.preview} ${m.body} ${attNames}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    // I più recenti in alto, anche tra cartelle e account diversi.
    return found.sort((a, b) => (Date.parse(b.date) || 0) - (Date.parse(a.date) || 0));
  }, [
    messages,
    activeMailbox,
    activeAccountId,
    filterUnread,
    searchQuery,
    searchTokens,
    searchScope,
    isSearching,
    smartMailboxes,
  ]);

  return { unreadCounts, visibleMessages, isSearching };
}
