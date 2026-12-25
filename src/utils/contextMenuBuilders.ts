import type { Commands } from './menu';
import { ContextMenuEntry } from '../components/ContextMenu';
import { mailboxes } from '../data/mailboxes';
import { EmailMessage, MailboxId, MailFolder } from '../types';
import { shouldMarkRead } from './selection';
import { t } from '../i18n';

interface MessageMenuHandlers {
  onOpen: (msg: EmailMessage) => void;
  onReply: (all: boolean) => void;
  onForward: () => void;
  /** Presente solo se il messaggio originale si può recuperare intero. */
  onForwardAsAttachment?: () => void;
  /** Presente solo per i messaggi inviati da uno dei propri account. */
  onResend?: () => void;
  /** Presente solo se il server può rispedire il messaggio. */
  onRedirect?: () => void;
  onToggleUnread: (msg: EmailMessage) => void;
  onToggleMuted: (msg: EmailMessage) => void;
  onSetFlag: (msg: EmailMessage, hex: string | null) => void;
  onMove: (msg: EmailMessage, target: MailboxId, activityLabel: string) => void;
  onDelete: (msg: EmailMessage) => void;
  onCopy: (msg: EmailMessage, target: MailboxId) => void;
  onApplyRules: () => void;
  onEditDraft: (msg: EmailMessage) => void;
  /** `null` toglie il promemoria. */
  onRemind: (msg: EmailMessage, at: number | null) => void;
  hasReminder: boolean;
  onToggleVip: (msg: EmailMessage) => void;
  isVip: boolean;
  onToggleBlocked: (msg: EmailMessage) => void;
  isBlocked: boolean;
  onPrint: (msg: EmailMessage) => void;
  /** Presente solo per i messaggi che stanno su un server o nell'archivio locale. */
  onSaveEml?: (msg: EmailMessage) => void;
}

export const at = (days: number, hour: number) => {
  const d = new Date();
  d.setDate(d.getDate() + days);
  d.setHours(hour, 0, 0, 0);
  return d.getTime();
};

/** Le voci del pulsante «Opzioni vista», nell'ordine di Mail. */
const VIEW_OPTIONS = [
  { id: 'showCategories', label: 'menu.showMailCategories', toggle: true },
  { id: 'priorityFirst', label: 'menu.showPriorityMessages', toggle: true },
  { id: 'showPhoto', label: 'menu.showContactPhotos', toggle: true },
  { id: 'categoryInfo', label: 'menu.aboutCategoriesEllipsis', toggle: false },
] as const;

export function buildViewOptionsMenu(commands: Commands, checked: Set<string>): ContextMenuEntry[] {
  return VIEW_OPTIONS.map(({ id, label, toggle }) => {
    const run = commands[id];
    return {
      label: t(label),
      checked: toggle ? checked.has(id) : undefined,
      disabled: !run,
      onClick: run || undefined,
    };
  });
}

export function buildMessageContextMenu(
  msg: EmailMessage,
  h: MessageMenuHandlers,
  folders: MailFolder[] = []
): ContextMenuEntry[] {
  const standard: MailboxId[] = ['inbox', 'archive', 'junk', 'trash', 'drafts'];
  const moveTargets = [
    ...standard.map((id) => ({ id, label: mailboxes().find((b) => b.id === id)?.label ?? id })),
    ...folders
      .filter((f) => !f.kind && f.selectable)
      .map((f) => ({ id: f.mailbox, label: f.path })),
  ].filter((target) => target.id !== msg.mailbox);

  return [
    { label: t('action.open'), onClick: () => h.onOpen(msg) },
    ...(msg.mailbox === 'drafts' && msg.folder
      ? [{ label: t('action.editDraft'), onClick: () => h.onEditDraft(msg) }]
      : []),
    ...(h.onResend ? [{ label: t('action.sendAgain'), onClick: h.onResend }] : []),
    { label: t('action.reply'), onClick: () => h.onReply(false) },
    { label: t('action.replyAll'), onClick: () => h.onReply(true) },
    { label: t('action.forward'), onClick: h.onForward },
    ...(h.onForwardAsAttachment
      ? [{ label: t('action.forwardAttachment'), onClick: h.onForwardAsAttachment }]
      : []),
    ...(h.onRedirect ? [{ label: t('action.redirect'), onClick: h.onRedirect }] : []),
    { divider: true },
    {
      label: t('action.remind'),
      submenu: [
        { label: t('action.inAnHour'), onClick: () => h.onRemind(msg, Date.now() + 3_600_000) },
        ...(at(0, 21) > Date.now()
          ? [{ label: t('action.tonight'), onClick: () => h.onRemind(msg, at(0, 21)) }]
          : []),
        { label: t('action.tomorrow'), onClick: () => h.onRemind(msg, at(1, 8)) },
        { label: t('action.inAWeek'), onClick: () => h.onRemind(msg, at(7, 8)) },
        ...(h.hasReminder
          ? [{ label: t('action.removeReminder'), onClick: () => h.onRemind(msg, null) }]
          : []),
      ],
    },
    { divider: true },
    {
      label: msg.unread ? t('action.markRead') : t('action.markUnread'),
      onClick: () => h.onToggleUnread(msg),
    },
    msg.mailbox === 'junk'
      ? { label: t('action.moveToInbox'), onClick: () => h.onMove(msg, 'inbox', t('action.movingToInbox')) }
      : { label: t('action.moveToJunk'), onClick: () => h.onMove(msg, 'junk', t('action.movingToJunk')) },
    {
      label: msg.muted ? t('action.unmute') : t('action.mute'),
      onClick: () => h.onToggleMuted(msg),
    },
    {
      label: t('action.delete'),
      danger: true,
      onClick: () => h.onDelete(msg),
    },
    {
      label: h.isBlocked ? t('action.unblockSender') : t('action.blockSender'),
      onClick: () => h.onToggleBlocked(msg),
    },
    { divider: true },
    {
      type: 'flags',
      label: t('flag.label'),
      activeFlagColor: msg.flagged ? msg.flagColor || '#ff9f0a' : undefined,
      onSelectFlag: (hex) => h.onSetFlag(msg, hex),
    },
    { divider: true },
    {
      label: t('action.archive'),
      onClick: () => h.onMove(msg, 'archive', t('action.archivingMessages')),
    },
    {
      label: t('action.moveTo'),
      submenu: moveTargets.map((target) => ({
        label: target.label,
        onClick: () => h.onMove(msg, target.id, t('action.movingMessages')),
      })),
    },
    {
      label: t('action.copyTo'),
      submenu: moveTargets.map((target) => ({
        label: target.label,
        onClick: () => h.onCopy(msg, target.id),
      })),
    },
    { divider: true },
    { label: t('action.applyRules'), onClick: h.onApplyRules },
    { divider: true },
    {
      label: h.isVip ? t('action.removeVip') : t('action.addVip'),
      onClick: () => h.onToggleVip(msg),
    },
    { label: t('action.print'), onClick: () => h.onPrint(msg) },
    ...(h.onSaveEml ? [{ label: t('action.saveEml'), onClick: () => h.onSaveEml!(msg) }] : []),
  ];
}

export interface MultiMessageMenuHandlers {
  onSetRead: (msgs: EmailMessage[], seen: boolean) => void;
  onToggleMuted: (msgs: EmailMessage[]) => void;
  onSetFlag: (msgs: EmailMessage[], hex: string | null) => void;
  onMove: (msgs: EmailMessage[], target: MailboxId, activityLabel: string) => void;
  onDelete: (msgs: EmailMessage[]) => void;
  onCopy: (msgs: EmailMessage[], target: MailboxId) => void;
  onApplyRules: () => void;
}

/** Menu contestuale per selezioni multiple (equivalente a `actionMessagesForOperation` con count > 1). */
export function buildMultiMessageContextMenu(
  msgs: EmailMessage[],
  h: MultiMessageMenuHandlers,
  folders: MailFolder[] = []
): ContextMenuEntry[] {
  const count = msgs.length;
  const markRead = shouldMarkRead(msgs);
  const allJunk = msgs.every((m) => m.mailbox === 'junk');
  const allMuted = msgs.every((m) => m.muted);
  const sameBox = msgs.every((m) => m.mailbox === msgs[0]?.mailbox) ? msgs[0]?.mailbox : null;
  const standard: MailboxId[] = ['inbox', 'archive', 'junk', 'trash', 'drafts'];
  const moveTargets = [
    ...standard.map((id) => ({ id, label: mailboxes().find((b) => b.id === id)?.label ?? id })),
    ...folders
      .filter((f) => !f.kind && f.selectable)
      .map((f) => ({ id: f.mailbox, label: f.path })),
  ].filter((target) => target.id !== sameBox);

  return [
    {
      label: markRead ? t('multi.markRead', { count }) : t('multi.markUnread', { count }),
      onClick: () => h.onSetRead(msgs, markRead),
    },
    allJunk
      ? { label: t('multi.moveToInbox', { count }), onClick: () => h.onMove(msgs, 'inbox', t('action.movingToInbox')) }
      : { label: t('multi.moveToJunk', { count }), onClick: () => h.onMove(msgs, 'junk', t('action.movingToJunk')) },
    {
      label: allMuted ? t('action.unmute') : t('action.mute'),
      onClick: () => h.onToggleMuted(msgs),
    },
    {
      label: t('multi.delete', { count }),
      danger: true,
      onClick: () => h.onDelete(msgs),
    },
    { divider: true },
    {
      type: 'flags',
      label: t('flag.label'),
      activeFlagColor: undefined,
      onSelectFlag: (hex) => h.onSetFlag(msgs, hex),
    },
    { divider: true },
    {
      label: t('multi.archive', { count }),
      onClick: () => h.onMove(msgs, 'archive', t('action.archivingMessages')),
    },
    {
      label: t('multi.moveTo', { count }),
      submenu: moveTargets.map((target) => ({
        label: target.label,
        onClick: () => h.onMove(msgs, target.id, t('action.movingMessages')),
      })),
    },
    {
      label: t('multi.copyTo', { count }),
      submenu: moveTargets.map((target) => ({
        label: target.label,
        onClick: () => h.onCopy(msgs, target.id),
      })),
    },
    { divider: true },
    { label: t('action.applyRules'), onClick: h.onApplyRules },
  ];
}

interface MailboxMenuHandlers {
  /** Assente se non c'è niente da segnare. */
  onMarkAllRead?: (boxId: MailboxId) => void;
  onSync: () => void;
  onExport?: () => void;
  onImport?: () => void;
  /** Assenti se non c'è niente da cancellare. */
  onEmptyJunk?: () => void;
  onEmptyTrash?: () => void;
  onOpenSettings: () => void;
  onOpenAddAccount: () => void;
  /** Presenti solo per le caselle di un account preciso. */
  accountName?: string;
  onEditAccount?: () => void;
  /** Presenti solo dove il server permette l'operazione. */
  onNewFolder?: () => void;
  onRenameFolder?: () => void;
  onDeleteFolder?: () => void;
  /** Assente per le caselle che stanno sempre nei Preferiti. */
  onToggleFavorite?: () => void;
  isFavorite?: boolean;
}

export function buildMailboxContextMenu(
  boxId: MailboxId,
  h: MailboxMenuHandlers
): ContextMenuEntry[] {
  const groups: ContextMenuEntry[][] = [
    h.onNewFolder ? [{ label: t('mailbox.new'), onClick: h.onNewFolder }] : [],
    [
      ...(h.onToggleFavorite
        ? [{
            label: h.isFavorite ? t('mailbox.removeFavorite') : t('mailbox.addFavorite'),
            onClick: h.onToggleFavorite,
          }]
        : []),
      ...(h.onRenameFolder ? [{ label: t('mailbox.rename'), onClick: h.onRenameFolder }] : []),
      ...(h.onDeleteFolder
        ? [{ label: t('mailbox.delete'), danger: true, onClick: h.onDeleteFolder }]
        : []),
      ...(h.onExport ? [{ label: t('mailbox.export'), onClick: h.onExport }] : []),
    ],
    [
      ...(h.onEmptyTrash
        ? [{ label: t('mailbox.emptyTrash'), danger: true, onClick: h.onEmptyTrash }]
        : []),
      ...(h.onEmptyJunk ? [{ label: t('mailbox.emptyJunk'), onClick: h.onEmptyJunk }] : []),
      ...(h.onMarkAllRead
        ? [{ label: t('mailbox.markAllRead'), onClick: () => h.onMarkAllRead!(boxId) }]
        : []),
    ],
    [
      { label: h.accountName ? t('mailbox.syncAccount', { name: h.accountName }) : t('mailbox.sync'), onClick: h.onSync },
      ...(h.onEditAccount
        ? [{ label: t('mailbox.editAccount', { name: h.accountName ?? '' }), onClick: h.onEditAccount }]
        : []),
    ],
    h.onEditAccount ? [{ label: t('mailbox.accountInfo'), onClick: h.onEditAccount }] : [],
    [
      ...(h.onImport ? [{ label: t('mailbox.import'), onClick: h.onImport }] : []),
      { label: t('mailbox.addAccount'), onClick: h.onOpenAddAccount },
      { label: t('mailbox.settings'), onClick: h.onOpenSettings },
    ],
  ];
  return groups
    .filter((g) => g.length > 0)
    .flatMap((g, i) => (i ? [{ divider: true }, ...g] : g));
}
