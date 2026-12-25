import type { Commands } from './menu';
import { ContextMenuEntry } from '../components/ContextMenu';
import { MAILBOXES } from '../data/mailboxes';
import { EmailMessage, MailboxId, MailFolder } from '../types';
import { shouldMarkRead } from './selection';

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
  { id: 'showCategories', label: 'Mostra categorie di Mail', toggle: true },
  { id: 'priorityFirst', label: 'Mostra i messaggi con priorità', toggle: true },
  { id: 'showPhoto', label: 'Mostra foto contatto', toggle: true },
  { id: 'categoryInfo', label: 'Informazioni sulle categorie…', toggle: false },
];

export function buildViewOptionsMenu(commands: Commands, checked: Set<string>): ContextMenuEntry[] {
  return VIEW_OPTIONS.map(({ id, label, toggle }) => {
    const run = commands[id];
    return {
      label,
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
    ...standard.map((id) => ({ id, label: MAILBOXES.find((b) => b.id === id)?.label ?? id })),
    ...folders
      .filter((f) => !f.kind && f.selectable)
      .map((f) => ({ id: f.mailbox, label: f.path })),
  ].filter((t) => t.id !== msg.mailbox);

  return [
    { label: 'Apri', onClick: () => h.onOpen(msg) },
    ...(msg.mailbox === 'drafts' && msg.folder
      ? [{ label: 'Modifica bozza', onClick: () => h.onEditDraft(msg) }]
      : []),
    ...(h.onResend ? [{ label: 'Invia di nuovo', onClick: h.onResend }] : []),
    { label: 'Rispondi', onClick: () => h.onReply(false) },
    { label: 'Rispondi a tutti', onClick: () => h.onReply(true) },
    { label: 'Inoltra', onClick: h.onForward },
    ...(h.onForwardAsAttachment
      ? [{ label: 'Inoltra come allegato', onClick: h.onForwardAsAttachment }]
      : []),
    ...(h.onRedirect ? [{ label: 'Reindirizza', onClick: h.onRedirect }] : []),
    { divider: true },
    {
      label: 'Ricordamelo',
      submenu: [
        { label: 'Tra un’ora', onClick: () => h.onRemind(msg, Date.now() + 3_600_000) },
        ...(at(0, 21) > Date.now()
          ? [{ label: 'Stasera', onClick: () => h.onRemind(msg, at(0, 21)) }]
          : []),
        { label: 'Domani', onClick: () => h.onRemind(msg, at(1, 8)) },
        { label: 'Tra una settimana', onClick: () => h.onRemind(msg, at(7, 8)) },
        ...(h.hasReminder
          ? [{ label: 'Rimuovi promemoria', onClick: () => h.onRemind(msg, null) }]
          : []),
      ],
    },
    { divider: true },
    {
      label: msg.unread ? 'Segna come letto' : 'Segna come non letto',
      onClick: () => h.onToggleUnread(msg),
    },
    msg.mailbox === 'junk'
      ? { label: 'Sposta in Entrata', onClick: () => h.onMove(msg, 'inbox', 'Sposto in Entrata') }
      : { label: 'Sposta in Indesiderati', onClick: () => h.onMove(msg, 'junk', 'Sposto in Indesiderati') },
    {
      label: msg.muted ? 'Attiva notifiche' : 'Disattiva notifiche',
      onClick: () => h.onToggleMuted(msg),
    },
    {
      label: 'Elimina',
      danger: true,
      onClick: () => h.onDelete(msg),
    },
    {
      label: h.isBlocked ? 'Sblocca mittente' : 'Blocca mittente',
      onClick: () => h.onToggleBlocked(msg),
    },
    { divider: true },
    {
      type: 'flags',
      label: 'Contrassegno:',
      activeFlagColor: msg.flagged ? msg.flagColor || '#ff9f0a' : undefined,
      onSelectFlag: (hex) => h.onSetFlag(msg, hex),
    },
    { divider: true },
    {
      label: 'Archivia',
      onClick: () => h.onMove(msg, 'archive', 'Archivio messaggi'),
    },
    {
      label: 'Sposta in',
      submenu: moveTargets.map((t) => ({
        label: t.label,
        onClick: () => h.onMove(msg, t.id, 'Spostamento messaggi'),
      })),
    },
    {
      label: 'Copia in',
      submenu: moveTargets.map((t) => ({
        label: t.label,
        onClick: () => h.onCopy(msg, t.id),
      })),
    },
    { divider: true },
    { label: 'Applica regole', onClick: h.onApplyRules },
    { divider: true },
    {
      label: h.isVip ? 'Rimuovi dai VIP' : 'Aggiungi ai VIP',
      onClick: () => h.onToggleVip(msg),
    },
    { label: 'Stampa…', onClick: () => h.onPrint(msg) },
    ...(h.onSaveEml ? [{ label: 'Salva come .eml', onClick: () => h.onSaveEml!(msg) }] : []),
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
    ...standard.map((id) => ({ id, label: MAILBOXES.find((b) => b.id === id)?.label ?? id })),
    ...folders
      .filter((f) => !f.kind && f.selectable)
      .map((f) => ({ id: f.mailbox, label: f.path })),
  ].filter((t) => t.id !== sameBox);

  return [
    {
      label: markRead ? `Segna ${count} come letti` : `Segna ${count} come non letti`,
      onClick: () => h.onSetRead(msgs, markRead),
    },
    allJunk
      ? { label: `Sposta ${count} in Entrata`, onClick: () => h.onMove(msgs, 'inbox', 'Sposto in Entrata') }
      : { label: `Sposta ${count} in Indesiderati`, onClick: () => h.onMove(msgs, 'junk', 'Sposto in Indesiderati') },
    {
      label: allMuted ? 'Attiva notifiche' : 'Disattiva notifiche',
      onClick: () => h.onToggleMuted(msgs),
    },
    {
      label: `Elimina ${count} messaggi`,
      danger: true,
      onClick: () => h.onDelete(msgs),
    },
    { divider: true },
    {
      type: 'flags',
      label: 'Contrassegno:',
      activeFlagColor: undefined,
      onSelectFlag: (hex) => h.onSetFlag(msgs, hex),
    },
    { divider: true },
    {
      label: `Archivia ${count} messaggi`,
      onClick: () => h.onMove(msgs, 'archive', 'Archivio messaggi'),
    },
    {
      label: `Sposta ${count} in`,
      submenu: moveTargets.map((t) => ({
        label: t.label,
        onClick: () => h.onMove(msgs, t.id, 'Spostamento messaggi'),
      })),
    },
    {
      label: `Copia ${count} in`,
      submenu: moveTargets.map((t) => ({
        label: t.label,
        onClick: () => h.onCopy(msgs, t.id),
      })),
    },
    { divider: true },
    { label: 'Applica regole', onClick: h.onApplyRules },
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
    h.onNewFolder ? [{ label: 'Nuova casella…', onClick: h.onNewFolder }] : [],
    [
      ...(h.onToggleFavorite
        ? [{
            label: h.isFavorite ? 'Rimuovi dai preferiti' : 'Aggiungi ai preferiti',
            onClick: h.onToggleFavorite,
          }]
        : []),
      ...(h.onRenameFolder ? [{ label: 'Rinomina casella…', onClick: h.onRenameFolder }] : []),
      ...(h.onDeleteFolder
        ? [{ label: 'Elimina casella…', danger: true, onClick: h.onDeleteFolder }]
        : []),
      ...(h.onExport ? [{ label: 'Esporta casella di posta…', onClick: h.onExport }] : []),
    ],
    [
      ...(h.onEmptyTrash
        ? [{ label: 'Cancella elementi eliminati…', danger: true, onClick: h.onEmptyTrash }]
        : []),
      ...(h.onEmptyJunk ? [{ label: 'Cancella posta indesiderata…', onClick: h.onEmptyJunk }] : []),
      ...(h.onMarkAllRead
        ? [{ label: 'Segna tutti i messaggi come letti', onClick: () => h.onMarkAllRead!(boxId) }]
        : []),
    ],
    [
      { label: h.accountName ? `Sincronizza “${h.accountName}”` : 'Sincronizza', onClick: h.onSync },
      ...(h.onEditAccount
        ? [{ label: `Modifica “${h.accountName}”…`, onClick: h.onEditAccount }]
        : []),
    ],
    h.onEditAccount ? [{ label: 'Ottieni informazioni account', onClick: h.onEditAccount }] : [],
    [
      ...(h.onImport ? [{ label: 'Importa messaggi…', onClick: h.onImport }] : []),
      { label: 'Aggiungi account…', onClick: h.onOpenAddAccount },
      { label: 'Impostazioni…', onClick: h.onOpenSettings },
    ],
  ];
  return groups
    .filter((g) => g.length > 0)
    .flatMap((g, i) => (i ? [{ divider: true }, ...g] : g));
}
