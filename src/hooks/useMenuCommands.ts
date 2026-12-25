import type React from 'react';
import { getCurrentWindow } from '@tauri-apps/api/window';
import type { MailAccount } from '../components/AddAccountModal';
import { FLAG_COLORS } from '../components/ContextMenu';
import type { MailSettings, PrefTab } from '../components/SettingsModal';
import { MAILBOXES } from '../data/mailboxes';
import { MENUS, MenuNode } from '../data/menus';
import type { EmailMessage, MailboxId, MailFolder } from '../types';
import type { MenuDialog } from '../components/MenuDialogs';
import { at as atHour } from '../utils/contextMenuBuilders';
import {
  capitalize,
  lowerCase,
  removeList,
  setBlockDirection,
  setSelectionDirection,
  stepFontSize,
  transformSelection,
  upperCase,
} from '../utils/editor';
import type { SortKey } from '../utils/sortRows';
import { backendAvailable } from '../utils/mailBackend';
import { Commands, fillMenus } from '../utils/menu';
import { reminderKey, SmartMailbox } from '../utils/rules';
import { favoriteBoxes } from '../utils/favorites';

/** Ciò che decide quali voci sono attive e spuntate. */
interface MenuState {
  composing: boolean;
  selectedMessage: EmailMessage | null;
  accounts: MailAccount[];
  folders: Record<string, MailFolder[]>;
  activeAccountId: string | null;
  activeMailbox: MailboxId;
  activeMailboxTitle: string;
  activeSmart?: SmartMailbox;
  visibleMessages: EmailMessage[];
  settings: MailSettings;
  sidebarOpen: boolean;
  filterUnread: boolean;
  unreadCounts: Record<string, number>;
  /** L'ultima casella in cui si è spostato un messaggio. */
  lastMove: MailboxId | null;
}

/** Ciò che le voci possono fare. */
interface MenuActions {
  setSettings: React.Dispatch<React.SetStateAction<MailSettings>>;
  setSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setFilterUnread: React.Dispatch<React.SetStateAction<boolean>>;
  setActiveMailbox: (box: MailboxId) => void;
  setActiveAccountId: (id: string | null) => void;
  openSettings: (tab: PrefTab) => void;
  addAccount: () => void;
  openDialog: (dialog: MenuDialog) => void;
  addLink: () => void;
  addContact: (name: string, email: string) => void;
  windowControl: (action: 'close' | 'minimize' | 'maximize') => void;
  quit: () => void;
  setError: (message: string) => void;
  compose: () => void;
  reply: (msg: EmailMessage, all: boolean) => void;
  forward: (msg: EmailMessage) => void;
  forwardAsAttachment: (msg: EmailMessage) => void;
  saveEml: (msg: EmailMessage) => void;
  handleAttachment: (msg: EmailMessage, index: number, save: boolean) => void;
  importInto: (account: MailAccount, mailbox: MailboxId) => void;
  exportBox: (messages: EmailMessage[], name: string) => unknown;
  moveRow: (msg: EmailMessage, target: MailboxId) => void;
  deleteRow: (msg: EmailMessage) => void;
  copyMessage: (msg: EmailMessage, target: MailboxId) => void;
  remind: (msg: EmailMessage, at: number | null) => void;
  toggleUnread: (msg: EmailMessage) => void;
  toggleMuted: (msg: EmailMessage) => void;
  toggleFlag: (msg: EmailMessage) => void;
  setFlagColor: (msg: EmailMessage, hex: string | null) => void;
  setRead: (messages: EmailMessage[], seen: boolean) => void;
  organize: (messages: EmailMessage[], filterJunk: boolean) => unknown;
  sync: () => void;
  confirmEmpty: (box: 'junk' | 'trash', accountId: string | null) => void;
  newFolder: (accountId: string) => void;
  renameFolder: (account: MailAccount, folder: MailFolder) => void;
  deleteFolder: (account: MailAccount, folder: MailFolder) => void;
  newSmartMailbox: () => void;
  editSmartMailbox: (box: SmartMailbox) => void;
}

/** Comando alla finestra di composizione, che lo esegue se è aperta. */
const compose = (name: string) => () =>
  window.dispatchEvent(new CustomEvent('mail-compose', { detail: name }));

const exec = (name: string, value?: string) => () => void document.execCommand(name, false, value);

const toggleFullscreen = () => {
  const win = getCurrentWindow();
  void win.isFullscreen().then((on) => win.setFullscreen(!on));
};

/** Comandi della barra dei menu, con le voci riempite secondo caselle e account. */
export function useMenuCommands({
  state,
  actions,
  extra,
}: {
  state: MenuState;
  actions: MenuActions;
  /** Comandi, spunte ed etichette di lettura, organizzazione e aspetto. */
  extra: { commands: Commands; checked: string[]; labels: Record<string, string> };
}) {
  const { composing, accounts, folders, activeAccountId, activeMailbox, activeSmart, settings, visibleMessages } =
    state;
  const { setSettings } = actions;

  const msg = composing ? null : state.selectedMessage;
  const realAccount = (id?: string) => accounts.find((a) => a.id === id && !a.demo);
  const actionAccount = realAccount(activeAccountId ?? undefined) ?? accounts.find((a) => !a.demo);
  const folderAccount = accounts.find(
    (a) => !a.demo && folders[a.id]?.some((f) => f.mailbox === activeMailbox && !f.kind)
  );
  const ownFolder = folderAccount && folders[folderAccount.id].find((f) => f.mailbox === activeMailbox);
  const favorites = [
    ...MAILBOXES.filter((b) => b.section === 'favorites'),
    ...favoriteBoxes(settings.favoriteMailboxes, Object.values(folders).flat()),
    ...MAILBOXES.filter((b) => b.section === 'icloud'),
  ];
  const boxOrder: MailboxId[] = [
    ...MAILBOXES.map((b) => b.id),
    ...Object.values(folders).flat().filter((f) => !f.kind).map((f) => f.mailbox),
  ];
  const goTo = (box: MailboxId) => {
    actions.setActiveMailbox(box);
    actions.setActiveAccountId(null);
  };
  const stepBox = (by: number) =>
    goTo(boxOrder[(boxOrder.indexOf(activeMailbox) + by + boxOrder.length) % boxOrder.length]);
  const unreadBoxes = boxOrder.filter((box) => box === activeMailbox || state.unreadCounts[box] > 0);
  const stepUnread = (by: number) => {
    // La casella aperta fa da punto di partenza anche se non ha messaggi da leggere.
    const index = unreadBoxes.indexOf(activeMailbox);
    goTo(unreadBoxes[(index + by + unreadBoxes.length) % unreadBoxes.length]);
  };
  const open = (dialog: MenuDialog) => () => actions.openDialog(dialog);
  const sortBy = (key: SortKey) => () => setSettings((s) => ({ ...s, sortBy: key }));
  const toggle = (key: 'listDateTime' | 'listToCc' | 'listSize' | 'listPhoto') => () =>
    setSettings((s) => ({ ...s, [key]: !s[key] }));
  const pasteText = (quote: boolean) => () => {
    void navigator.clipboard.readText().then(
      (text) => {
        if (quote) document.execCommand('indent');
        document.execCommand('insertText', false, text);
      },
      () => actions.setError('Il sistema non permette di leggere gli appunti: usa Ctrl+V.')
    );
  };

  const commands: Commands = {
    about: () => actions.openSettings('aggiornamenti'),
    releaseNotes: open({ kind: 'releaseNotes' }),
    help: open({ kind: 'help' }),
    activity: open({ kind: 'activity' }),
    connection: open({ kind: 'connection' }),
    settings: () => actions.openSettings('generali'),
    accounts: () => actions.openSettings('account'),
    addAccount: actions.addAccount,
    minimize: () => actions.windowControl('minimize'),
    maximize: () => actions.windowControl('maximize'),
    quit: actions.quit,
    close: composing ? compose('close') : () => actions.windowControl('close'),
    fullscreen: backendAvailable() && toggleFullscreen,

    compose: () => actions.compose(),
    saveDraft: composing && compose('saveDraft'),
    send: composing && compose('send'),
    attach: composing && compose('attach'),
    showCc: composing && compose('showCc'),
    showBcc: composing && compose('showBcc'),
    showReplyTo: composing && compose('showReplyTo'),
    showPriority: composing && compose('showPriority'),

    saveAs: msg?.folder && realAccount(msg.accountId) && (() => actions.saveEml(msg)),
    saveAttachments: msg?.attachments?.length &&
      (() => msg.attachments?.forEach((_, i) => actions.handleAttachment(msg, i, true))),
    quickLook: msg?.attachments?.length && (() => actions.handleAttachment(msg, 0, false)),
    import: actionAccount && (() => actions.importInto(actionAccount, activeMailbox)),
    exportPdf: msg && (() => window.print()),
    print: msg && (() => window.print()),

    undo: exec('undo'),
    redo: exec('redo'),
    cut: exec('cut'),
    copy: exec('copy'),
    paste: pasteText(false),
    pasteQuote: composing && pasteText(true),
    selectAll: exec('selectAll'),
    delete: msg && (() => actions.deleteRow(msg)),
    unlink: composing && exec('unlink'),
    search: !composing &&
      (() => document.querySelector<HTMLInputElement>('.search-box input')?.focus()),

    filterUnread: () => actions.setFilterUnread((v) => !v),
    sortDate: sortBy('date'),
    sortAttachments: sortBy('attachments'),
    sortFlags: sortBy('flags'),
    sortFrom: sortBy('from'),
    sortMailbox: sortBy('mailbox'),
    sortSize: sortBy('size'),
    sortSubject: sortBy('subject'),
    sortTo: sortBy('to'),
    sortUnread: sortBy('unread'),
    showDateTime: toggle('listDateTime'),
    showToCc: toggle('listToCc'),
    showSize: toggle('listSize'),
    showPhoto: toggle('listPhoto'),
    ascending: () => setSettings((s) => ({ ...s, newestOnTop: false })),
    descending: () => setSettings((s) => ({ ...s, newestOnTop: true })),
    threaded: () => setSettings((s) => ({ ...s, threaded: !s.threaded })),
    sidebar: () => actions.setSidebarOpen((v) => !v),
    richText: () =>
      setSettings((s) => ({ ...s, composeFormat: s.composeFormat === 'plain' ? 'rtf' : 'plain' })),

    sync: actions.sync,
    markAllRead: () => actions.setRead(visibleMessages.filter((m) => m.unread), true),
    emptyTrash: () => actions.confirmEmpty('trash', activeAccountId),
    emptyJunk: () => actions.confirmEmpty('junk', activeAccountId),
    newFolder: actionAccount && (() => actions.newFolder(actionAccount.id)),
    newSmart: actions.newSmartMailbox,
    editSmart: activeSmart && (() => actions.editSmartMailbox(activeSmart)),
    duplicateSmart: activeSmart &&
      (() =>
        setSettings((s) => ({
          ...s,
          smartMailboxes: [
            ...s.smartMailboxes,
            { ...activeSmart, id: `${Date.now()}`, name: `${activeSmart.name} copia` },
          ],
        }))),
    renameFolder: folderAccount && ownFolder && (() => actions.renameFolder(folderAccount, ownFolder)),
    deleteFolder: folderAccount && ownFolder && (() => actions.deleteFolder(folderAccount, ownFolder)),
    exportBox: visibleMessages.length > 0 &&
      (() => void actions.exportBox(visibleMessages, state.activeMailboxTitle)),
    prevBox: () => stepBox(-1),
    nextBox: () => stepBox(1),

    reply: msg && (() => actions.reply(msg, false)),
    replyAll: msg && (() => actions.reply(msg, true)),
    forward: msg && (() => actions.forward(msg)),
    forwardAttachment: msg?.folder && realAccount(msg.accountId) && (() => actions.forwardAsAttachment(msg)),
    previousRecipients: open({ kind: 'recipients' }),
    newsletters: open({ kind: 'newsletters' }),
    remindLater: msg && (() => actions.openDialog({ kind: 'reminder', message: msg })),
    moveAgain: msg && state.lastMove && state.lastMove !== msg.mailbox &&
      (() => actions.moveRow(msg, state.lastMove!)),
    prevUnread: unreadBoxes.length > 1 && (() => stepUnread(-1)),
    nextUnread: unreadBoxes.length > 1 && (() => stepUnread(1)),
    remindHour: msg && (() => actions.remind(msg, Date.now() + 3_600_000)),
    remindTonight: msg && atHour(0, 21) > Date.now() && (() => actions.remind(msg, atHour(0, 21))),
    remindTomorrow: msg && (() => actions.remind(msg, atHour(1, 8))),
    remindClear: msg && settings.reminders[reminderKey(msg)] && (() => actions.remind(msg, null)),
    toggleRead: msg && (() => actions.toggleUnread(msg)),
    junk: msg && (() => actions.moveRow(msg, 'junk')),
    mute: msg && (() => actions.toggleMuted(msg)),
    flagClear: msg?.flagged && (() => actions.setFlagColor(msg, null)),
    flagToggle: msg && (() => actions.toggleFlag(msg)),
    archive: msg && (() => actions.moveRow(msg, 'archive')),
    applyRules: msg && (() => void actions.organize([msg], false)),
    addContact: msg && (() => actions.addContact(msg.fromName, msg.fromEmail)),

    pasteMatch: composing && pasteText(false),
    link: composing && actions.addLink,
    upperCase: composing && (() => transformSelection(upperCase)),
    lowerCase: composing && (() => transformSelection(lowerCase)),
    capitalize: composing && (() => transformSelection(capitalize)),
    showFonts: composing && compose('showFonts'),
    showColors: composing && compose('showColors'),
    removeList: composing && removeList,
    bigger: composing && (() => stepFontSize(1)),
    smaller: composing && (() => stepFontSize(-1)),
    quoteMore: composing && exec('indent'),
    quoteLess: composing && exec('outdent'),
    dirDefault: composing && (() => setBlockDirection(null)),
    dirLtr: composing && (() => setBlockDirection('ltr')),
    dirRtl: composing && (() => setBlockDirection('rtl')),
    selDirDefault: composing && (() => setSelectionDirection(null)),
    selDirLtr: composing && (() => setSelectionDirection('ltr')),
    selDirRtl: composing && (() => setSelectionDirection('rtl')),

    bulletList: composing && exec('insertUnorderedList'),
    numberList: composing && exec('insertOrderedList'),
    indent: composing && exec('indent'),
    outdent: composing && exec('outdent'),
    bold: composing && exec('bold'),
    italic: composing && exec('italic'),
    underline: composing && exec('underline'),
    removeFormat: composing && exec('removeFormat'),
    alignLeft: composing && exec('justifyLeft'),
    alignCenter: composing && exec('justifyCenter'),
    alignJustify: composing && exec('justifyFull'),
    alignRight: composing && exec('justifyRight'),
  };

  ['Arancio', 'Rosso', 'Viola', 'Blu', 'Giallo', 'Verde', 'Grigio'].forEach((name, i) => {
    commands[`flag${name}`] = msg && (() => actions.setFlagColor(msg, FLAG_COLORS[i].hex));
  });
  const menuLabels: Record<string, string> = {};
  favorites.slice(0, 9).forEach((box, i) => {
    menuLabels[`goto${i + 1}`] = box.label;
    menuLabels[`moveto${i + 1}`] = box.label;
    commands[`goto${i + 1}`] = () => goTo(box.id);
    commands[`moveto${i + 1}`] = msg && (() => actions.moveRow(msg, box.id));
  });

  // «Sposta in» e «Copia in» elencano le caselle dell'account del messaggio.
  const targets = folders[msg?.accountId ?? ''] ?? [];
  const targetItems = (prefix: 'moveTo' | 'copyTo'): MenuNode[] =>
    targets.map((folder) => {
      const id = `${prefix}:${folder.mailbox}`;
      commands[id] = msg &&
        (() => (prefix === 'moveTo' ? actions.moveRow(msg, folder.mailbox) : actions.copyMessage(msg, folder.mailbox)));
      return { label: folder.path, id };
    });
  Object.assign(commands, extra.commands);
  const menus = fillMenus(
    MENUS,
    { moveTo: targetItems('moveTo'), copyTo: targetItems('copyTo') },
    { ...menuLabels, ...extra.labels }
  );

  const checked = new Set(
    [
      state.sidebarOpen && 'sidebar',
      state.filterUnread && 'filterUnread',
      settings.threaded && 'threaded',
      `sort${settings.sortBy[0].toUpperCase()}${settings.sortBy.slice(1)}`,
      settings.listDateTime && 'showDateTime',
      settings.listToCc && 'showToCc',
      settings.listSize && 'showSize',
      settings.listPhoto && 'showPhoto',
      settings.newestOnTop ? 'descending' : 'ascending',
      settings.composeFormat !== 'plain' && 'richText',
      ...extra.checked,
    ].filter((id): id is string => Boolean(id))
  );

  return { commands, menus, checked };
}
