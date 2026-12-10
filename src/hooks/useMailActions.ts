import { useCallback } from 'react';
import { Attachment, EmailMessage, MailboxId } from '../types';
import { MailAccount } from '../components/AddAccountModal';

interface UseMailActionsParams {
  setMessages: React.Dispatch<React.SetStateAction<EmailMessage[]>>;
  setSelectedId: React.Dispatch<React.SetStateAction<string | null>>;
  runActivity: (title: string, total?: number) => void;
}

/**
 * GoF Command Pattern: centralizes all email mutations so Toolbar, ContextMenu,
 * and future shortcuts/MCP tools invoke identical operations.
 */
export function useMailActions({
  setMessages,
  setSelectedId,
  runActivity,
}: UseMailActionsParams) {
  const selectMessage = useCallback(
    (msg: EmailMessage) => {
      setSelectedId(msg.id);
      if (msg.unread) {
        setMessages((prev) =>
          prev.map((m) => (m.id === msg.id ? { ...m, unread: false } : m))
        );
      }
    },
    [setMessages, setSelectedId]
  );

  const moveMessage = useCallback(
    (msg: EmailMessage, target: MailboxId, activityLabel?: string) => {
      const defaults: Record<string, string> = {
        archive: 'Archivio messaggi',
        trash: 'Elimino messaggi',
        junk: 'Sposto in Indesiderati',
      };
      runActivity(activityLabel || defaults[target] || 'Spostamento messaggi', 2);
      setMessages((prev) =>
        prev.map((m) => (m.id === msg.id ? { ...m, mailbox: target } : m))
      );
    },
    [runActivity, setMessages]
  );

  const copyMessage = useCallback(
    (msg: EmailMessage, target: MailboxId) => {
      runActivity('Copio messaggi', 2);
      setMessages((prev) => [
        { ...msg, id: `msg-${Date.now()}`, mailbox: target },
        ...prev,
      ]);
    },
    [runActivity, setMessages]
  );

  const toggleUnread = useCallback(
    (msg: EmailMessage) => {
      setMessages((prev) =>
        prev.map((m) => (m.id === msg.id ? { ...m, unread: !m.unread } : m))
      );
    },
    [setMessages]
  );

  const toggleMuted = useCallback(
    (msg: EmailMessage) => {
      setMessages((prev) =>
        prev.map((m) => (m.id === msg.id ? { ...m, muted: !m.muted } : m))
      );
    },
    [setMessages]
  );

  const toggleFlag = useCallback(
    (msg: EmailMessage) => {
      setMessages((prev) =>
        prev.map((m) => (m.id === msg.id ? { ...m, flagged: !m.flagged } : m))
      );
    },
    [setMessages]
  );

  const setFlagColor = useCallback(
    (msg: EmailMessage, hex: string | null) => {
      setMessages((prev) =>
        prev.map((m) =>
          m.id === msg.id
            ? { ...m, flagged: hex !== null, flagColor: hex ?? undefined }
            : m
        )
      );
    },
    [setMessages]
  );

  const sendMessage = useCallback(
    (payload: {
      fromAccount: MailAccount;
      to: string;
      cc: string;
      subject: string;
      body: string;
      attachments: Attachment[];
      scheduledLabel?: string;
    }) => {
      const splitAddresses = (list: string) =>
        list
          .split(',')
          .map((a) => a.trim())
          .filter(Boolean);

      runActivity(payload.scheduledLabel ? 'Programmo invio…' : 'Invio…', 3);
      const newMsg: EmailMessage = {
        id: `msg-${Date.now()}`,
        accountId: payload.fromAccount.id,
        mailbox: 'sent',
        fromName: payload.fromAccount.name,
        fromEmail: payload.fromAccount.email,
        to: splitAddresses(payload.to),
        cc: splitAddresses(payload.cc),
        subject: payload.subject,
        preview: payload.body.slice(0, 90),
        body: payload.body,
        dateLabel: payload.scheduledLabel ? 'Programmata' : 'Adesso',
        fullDate: payload.scheduledLabel || '11 dicembre 2026',
        unread: false,
        flagged: false,
        attachments: payload.attachments.length > 0 ? payload.attachments : undefined,
      };
      setMessages((prev) => [newMsg, ...prev]);
    },
    [runActivity, setMessages]
  );

  return {
    selectMessage,
    moveMessage,
    copyMessage,
    toggleUnread,
    toggleMuted,
    toggleFlag,
    setFlagColor,
    sendMessage,
  };
}
