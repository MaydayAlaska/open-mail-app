import { useCallback } from 'react';
import { Attachment, EmailMessage, MailboxId } from '../types';
import { MailAccount } from '../components/AddAccountModal';
import { deleteMail, MailDelta, setMailFlags, transferMail } from '../utils/mailBackend';
import { t } from '../i18n';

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
        archive: t('app.archivingMessages'),
        trash: t('app.deletingMessages'),
        junk: t('app.movingToJunk'),
      };
      runActivity(activityLabel || defaults[target] || t('app.movingMessages'), 2);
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

  const copyMessages = useCallback(
    (msgs: EmailMessage[], target: MailboxId) => {
      if (msgs.length === 0) return;
      runActivity(t('app.copyingMessages'), 2);
      const remote = msgs.filter((m) => m.folder);
      const local = msgs.filter((m) => !m.folder);
      if (remote.length > 0) {
        onServer(remote, (acc, mine) => transferMail(acc, mine.map((m) => m.id), target, true));
      }
      if (local.length > 0) {
        const now = Date.now();
        setMessages((prev) => [
          ...local.map((msg, i) => ({ ...msg, id: `msg-${now}-${i}`, mailbox: target })),
          ...prev,
        ]);
      }
    },
    [runActivity, onServer, setMessages]
  );

  const copyMessage = useCallback(
    (msg: EmailMessage, target: MailboxId) => copyMessages([msg], target),
    [copyMessages]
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
    (msgs: EmailMessage | EmailMessage[]) => {
      const list = Array.isArray(msgs) ? msgs : [msgs];
      if (list.length === 0) return;
      const mute = list.some((m) => !m.muted);
      patch(list, { muted: mute });
    },
    [patch]
  );

  const setFlaggedMany = useCallback(
    (msgs: EmailMessage[], flagged: boolean, flagColor?: string) => {
      if (msgs.length === 0) return undefined;
      patch(msgs, { flagged, flagColor });
      const changed = msgs.filter((m) => m.flagged !== flagged);
      if (changed.length === 0) return undefined;
      return onServer(changed, (acc, mine) =>
        setMailFlags(acc, mine.map((m) => m.id), { flagged })
      );
    },
    [patch, onServer]
  );

  const toggleFlag = useCallback(
    (msgs: EmailMessage | EmailMessage[]) => {
      const list = Array.isArray(msgs) ? msgs : [msgs];
      if (list.length === 0) return undefined;
      const flag = list.some((m) => !m.flagged);
      const color = list.length === 1 ? list[0].flagColor : undefined;
      return setFlaggedMany(list, flag, flag ? color : undefined);
    },
    [setFlaggedMany]
  );

  // Il colore resta solo qui: il server conosce soltanto contrassegnato o no.
  const setFlagColor = useCallback(
    (msgs: EmailMessage | EmailMessage[], hex: string | null) => {
      const list = Array.isArray(msgs) ? msgs : [msgs];
      return setFlaggedMany(list, hex !== null, hex ?? undefined);
    },
    [setFlaggedMany]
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

      runActivity(payload.scheduledLabel ? t('app.schedulingSendEllipsis') : t('app.sendingEllipsis'), 3);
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
    copyMessages,
    toggleUnread,
    toggleMuted,
    toggleFlag,
    setFlagColor,
    sendMessage,
  };
}
