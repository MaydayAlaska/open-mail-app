import { useMemo } from 'react';
import { EmailMessage, MailboxId } from '../types';
import { SearchToken } from '../components/SearchBar';
import { isToday } from '../utils/dates';

interface UseMailFilterParams {
  messages: EmailMessage[];
  activeMailbox: MailboxId;
  activeAccountId: string | null;
  filterUnread: boolean;
  searchQuery: string;
  searchTokens: SearchToken[];
  searchScope: 'current' | 'all';
}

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

  const isSearching = searchQuery.trim().length > 0 || searchTokens.length > 0;

  const visibleMessages = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return messages.filter((m) => {
      if (!(isSearching && searchScope === 'all')) {
        if (activeAccountId && m.accountId !== activeAccountId) return false;
        if (activeMailbox === 'vip' && !m.isVip) return false;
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
  }, [
    messages,
    activeMailbox,
    activeAccountId,
    filterUnread,
    searchQuery,
    searchTokens,
    searchScope,
    isSearching,
  ]);

  return { unreadCounts, visibleMessages, isSearching };
}
