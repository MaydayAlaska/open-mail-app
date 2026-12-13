import { useCallback } from 'react';
import { Attachment, EmailMessage, MailboxId } from '../types';
import { MailAccount } from '../components/AddAccountModal';
import { deleteMail, MailDelta, setMailFlags, transferMail } from '../utils/mailBackend';

interface UseMailActionsParams {
  accounts: MailAccount[];
  setMessages: React.Dispatch<React.SetStateAction<EmailMessage[]>>;
  setSelectedId: React.Dispatch<React.SetStateAction<string | null>>;
  runActivity: (title: string, total?: number) => void;
  applyDelta: (delta: MailDelta) => void;
  reload: (accountId: string) => Promise<void>;
  onError: (message: string) => void;
}

const sameMessage = (a: EmailMessage, b: EmailMessage) =>
  a.date === b.date && a.subject === b.subject && a.fromEmail === b.fromEmail;

/**
 * GoF Command Pattern: centralizes all email mutations so Toolbar, ContextMenu,
 * and future shortcuts/MCP tools invoke identical operations.
 * Per gli account reali la modifica si vede subito e va al server; se il server la rifiuta
 * si torna allo stato di prima.
 */
export function useMailActions({
  accounts,
  setMessages,
  setSelectedId,
  runActivity,
  applyDelta,
  reload,
  onError,
}: UseMailActionsParams) {
  /** Esegue sul server, account per account, ciò che riguarda messaggi reali. */
  const onServer = useCallback(
    (msgs: EmailMessage[], op: (acc: MailAccount, mine: EmailMessage[]) => Promise<MailDelta>) => {
      const running = accounts.map((acc) => {
        const mine = msgs.filter((m) => m.accountId === acc.id && m.folder);
        if (acc.demo || mine.length === 0) return undefined;
        return op(acc, mine).then(applyDelta, (err) => {
          onError(err instanceof Error ? err.message : String(err));
          return reload(acc.id);
        });
      });
      return Promise.all(running);
    },
    [accounts, applyDelta, reload, onError]
  );

  const patch = useCallback(
    (msgs: EmailMessage[], change: Partial<EmailMessage>) => {
      const ids = new Set(msgs.map((m) => m.id));
      setMessages((prev) => prev.map((m) => (ids.has(m.id) ? { ...m, ...change } : m)));
    },
    [setMessages]
  );

  const setRead = useCallback(
    (msgs: EmailMessage[], seen: boolean) => {
      patch(msgs, { unread: !seen });
      return onServer(msgs, (acc, mine) => setMailFlags(acc, mine.map((m) => m.id), { seen }));
    },
    [patch, onServer]
  );

  const selectMessage = useCallback(
    (msg: EmailMessage) => {
      setSelectedId(msg.id);
      if (msg.unread) setRead([msg], true);
    },
    [setRead, setSelectedId]
  );

  const moveMessages = useCallback(
    (msgs: EmailMessage[], target: MailboxId, activityLabel?: string) => {
      const moving = msgs.filter((m) => m.mailbox !== target);
      if (moving.length === 0) return;
      const defaults: Record<string, string> = {
        archive: 'Archivio messaggi',
        trash: 'Elimino messaggi',
        junk: 'Sposto in Indesiderati',
      };
      runActivity(activityLabel || defaults[target] || 'Spostamento messaggi', 2);
      patch(moving, { mailbox: target });
      onServer(moving, async (acc, mine) => {
        const delta = await transferMail(acc, mine.map((m) => m.id), target, false);
        // Spostato, il messaggio ha un id nuovo: colore, VIP e notifiche lo seguono.
        return {
          ...delta,
          upserted: delta.upserted.map((m) => {
            const old = mine.find((o) => sameMessage(m, o));
            return old
              ? { ...m, flagColor: old.flagColor, muted: old.muted, isVip: old.isVip }
              : m;
          }),
        };
      });
    },
    [runActivity, patch, onServer]
  );

  const copyMessage = useCallback(
    (msg: EmailMessage, target: MailboxId) => {
      runActivity('Copio messaggi', 2);
      if (msg.folder) {
        onServer([msg], (acc) => transferMail(acc, [msg.id], target, true));
      } else {
        setMessages((prev) => [{ ...msg, id: `msg-${Date.now()}`, mailbox: target }, ...prev]);
      }
    },
    [runActivity, onServer, setMessages]
  );

  /** Eliminazione definitiva, senza passare dal Cestino. */
  const deleteForever = useCallback(
    (msgs: EmailMessage[]) => {
      const ids = new Set(msgs.map((m) => m.id));
      setMessages((prev) => prev.filter((m) => !ids.has(m.id)));
      onServer(msgs, (acc, mine) => deleteMail(acc, mine.map((m) => m.id)));
    },
    [setMessages, onServer]
  );

  const toggleUnread = useCallback(
    (msg: EmailMessage) => setRead([msg], msg.unread),
    [setRead]
  );

  const toggleMuted = useCallback(
    (msg: EmailMessage) => {
      setMessages((prev) =>
        prev.map((m) => (m.id === msg.id ? { ...m, muted: !m.muted } : m))
      );
    },
    [setMessages]
  );

  const setFlagged = useCallback(
    (msg: EmailMessage, flagged: boolean, flagColor?: string) => {
      patch([msg], { flagged, flagColor });
      if (msg.flagged === flagged) return undefined;
      return onServer([msg], (acc) => setMailFlags(acc, [msg.id], { flagged }));
    },
    [patch, onServer]
  );

  const toggleFlag = useCallback(
    (msg: EmailMessage) => setFlagged(msg, !msg.flagged, msg.flagColor),
    [setFlagged]
  );

  // Il colore resta solo qui: il server conosce soltanto contrassegnato o no.
  const setFlagColor = useCallback(
    (msg: EmailMessage, hex: string | null) => setFlagged(msg, hex !== null, hex ?? undefined),
    [setFlagged]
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
        date: new Date().toISOString(),
        scheduledLabel: payload.scheduledLabel,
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
    setRead,
    deleteForever,
    moveMessages,
    copyMessage,
    toggleUnread,
    toggleMuted,
    toggleFlag,
    setFlagColor,
    sendMessage,
  };
}
