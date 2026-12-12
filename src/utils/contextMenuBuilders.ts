import { ContextMenuEntry } from '../components/ContextMenu';
import { MAILBOXES } from '../data/mailboxes';
import { EmailMessage, MailboxId } from '../types';

interface MessageMenuHandlers {
  onOpen: (msg: EmailMessage) => void;
  onReply: (all: boolean) => void;
  onForward: () => void;
  onToggleUnread: (msg: EmailMessage) => void;
  onToggleMuted: (msg: EmailMessage) => void;
  onSetFlag: (msg: EmailMessage, hex: string | null) => void;
  onMove: (msg: EmailMessage, target: MailboxId, activityLabel: string) => void;
  onCopy: (msg: EmailMessage, target: MailboxId) => void;
  onApplyRules: () => void;
}

export function buildMessageContextMenu(
  msg: EmailMessage,
  h: MessageMenuHandlers
): ContextMenuEntry[] {
  const moveTargets: MailboxId[] = ['inbox', 'archive', 'junk', 'trash', 'drafts'];

  return [
    { label: 'Apri', onClick: () => h.onOpen(msg) },
    { label: 'Rispondi', onClick: () => h.onReply(false) },
    { label: 'Rispondi a tutti', onClick: () => h.onReply(true) },
    { label: 'Inoltra', onClick: h.onForward },
    { label: 'Inoltra come allegato', onClick: h.onForward },
    { divider: true },
    {
      label: 'Ricordamelo',
      submenu: [
        { label: 'Tra un’ora', onClick: () => {} },
        { label: 'Stasera', onClick: () => {} },
        { label: 'Domani', onClick: () => {} },
        { label: 'Più tardi…', onClick: () => {} },
      ],
    },
    { divider: true },
    {
      label: msg.unread ? 'Segna come letto' : 'Segna come non letto',
      onClick: () => h.onToggleUnread(msg),
    },
    {
      label: 'Sposta in Indesiderati',
      onClick: () => h.onMove(msg, 'junk', 'Sposto in Indesiderati'),
    },
    {
      label: msg.muted ? 'Attiva notifiche' : 'Disattiva notifiche',
      onClick: () => h.onToggleMuted(msg),
    },
    {
      label: 'Elimina',
      danger: true,
      onClick: () => h.onMove(msg, 'trash', 'Elimino messaggi'),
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
      submenu: moveTargets.map((target) => ({
        label: MAILBOXES.find((b) => b.id === target)?.label || target,
        onClick: () => h.onMove(msg, target, 'Spostamento messaggi'),
      })),
    },
    {
      label: 'Copia in',
      submenu: moveTargets.map((target) => ({
        label: MAILBOXES.find((b) => b.id === target)?.label || target,
        onClick: () => h.onCopy(msg, target),
      })),
    },
    { divider: true },
    { label: 'Applica regole', onClick: h.onApplyRules },
  ];
}

interface MailboxMenuHandlers {
  onMarkAllRead: (boxId: MailboxId) => void;
  onSync: () => void;
  onExport: () => void;
  onEmptyJunk: () => void;
  onEmptyTrash: () => void;
  onOpenSettings: () => void;
  onOpenAddAccount: () => void;
}

export function buildMailboxContextMenu(
  boxId: MailboxId,
  h: MailboxMenuHandlers
): ContextMenuEntry[] {
  return [
    { label: 'Segna tutti i messaggi come letti', onClick: () => h.onMarkAllRead(boxId) },
    { label: 'Nuova casella…', onClick: () => {} },
    { label: 'Aggiungi ai preferiti', onClick: () => {} },
    { divider: true },
    { label: 'Sincronizza', onClick: h.onSync },
    { label: 'Esporta casella di posta…', onClick: h.onExport },
    { divider: true },
    { label: 'Cancella posta indesiderata…', onClick: h.onEmptyJunk },
    { label: 'Cancella elementi eliminati…', danger: true, onClick: h.onEmptyTrash },
    { divider: true },
    { label: 'Ottieni informazioni account', onClick: h.onOpenSettings },
    { label: 'Aggiungi account…', onClick: h.onOpenAddAccount },
    { label: 'Impostazioni…', onClick: h.onOpenSettings },
  ];
}
