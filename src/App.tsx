import React, { useEffect, useMemo, useState, useRef } from 'react';
import { getCurrentWindow } from '@tauri-apps/api/window';
import { mailboxes } from './data/mailboxes';
import { withContentScheme } from './utils/contentSchemes';
import { AppIconsProvider } from './components/AppIcon';
import { WindowControlsSideProvider } from './components/WindowControls';
import { isRtl } from './utils/direction';
import { replyAllRecipients } from './utils/replyRecipients';
import { DEFAULT_SETTINGS } from './data/defaults';
import { attachmentKey, toggleKey } from './utils/collapsedAttachments';
import { Onboarding, OnboardingResult } from './components/Onboarding';
import { DEMO_ACCOUNTS, demoMessages, demoSignatures, loadDemoFile } from './data/demoMail';
import { demoFilePath } from './data/demoTexts';
import { DEMO_BLOCKED_SENDERS } from './data/demoSuspicious';
import { loadProfile, Profile, saveProfile, SCHEMA_VERSION } from './utils/storage';
import { clearPackages } from './utils/packageStore';
import { useCustomPackages } from './hooks/useCustomPackages';
import { useMailSync } from './hooks/useMailSync';
import {
  backendAvailable,
  cancelOutbox,
  deleteMail,
  exportMail,
  importMail,
  inviteReply,
  pgpOpen,
  notify,
  FolderAction,
  folderOp,
  forgetPassword,
  clearPhotos,
  storeWarning,
  loadContent,
  openAttachment,
  attachmentPreview,
  saveAttachmentAs,
  demoAttachment,
  diagnose,
  openLink,
  queueMail,
  retryOutbox,
  saveDraft,
  sendJob,
  SendJob,
  sendMail,
} from './utils/mailBackend';
import { useUiStyle } from './hooks/useUiStyle';
import { useOutbox } from './hooks/useOutbox';
import { useDesktop, useShortcuts } from './hooks/useDesktop';
import { ThreadMessage } from './components/ThreadMessage';
import { threadKeys } from './utils/threads';
import { addressKey, matches, reminderKey, SmartMailbox } from './utils/rules';
import { junkClassifier } from './utils/spam';
import { useSafeLinks } from './hooks/useSafeLinks';
import { useBlocklists } from './hooks/useBlocklists';
import { useUnsubscribe } from './hooks/useUnsubscribe';
import { useApplyRule } from './hooks/useApplyRule';
import { useNewsletters } from './hooks/useNewsletters';
import { SenderTrust, senderTrust } from './hooks/useSenderTrust';
import { useSenderLearning } from './hooks/useSenderLearning';
import { SmartMailboxDialog } from './components/SmartMailboxDialog';
import { fromFile, fromRemote } from './utils/attachments';
import { Prompt, PromptDialog } from './components/PromptDialog';
import { usePersistedProfile } from './hooks/usePersistedProfile';
import { Attachment, EmailMessage, MailboxId } from './types';
import { ComposeModal } from './components/ComposeModal';
import { useUpdater } from './hooks/useUpdater';
import { UpdateCard } from './components/UpdateCard';
import { APP_VERSION, SettingsModal, MailSettings, PrefTab } from './components/SettingsModal';
import { ContextMenu, ContextMenuEntry } from './components/ContextMenu';
import { SearchToken } from './components/SearchBar';
import { AddAccountModal, MailAccount } from './components/AddAccountModal';
import { Sidebar } from './components/Sidebar';
import { MessageList } from './components/MessageList';
import { MessageViewer } from './components/MessageViewer';
import { useActivity } from './hooks/useActivity';
import { useTheme } from './hooks/useTheme';
import { useMaximized } from './hooks/useMaximized';
import { useMailFilter } from './hooks/useMailFilter';
import { useMailActions } from './hooks/useMailActions';
import { useMessageSelection } from './hooks/useMessageSelection';
import { resolveActionTargets, shouldMarkRead } from './utils/selection';
import { isToday } from './utils/dates';
import { useLanguage } from './hooks/useLanguage';
import {
  buildMailboxContextMenu,
  buildMessageContextMenu,
  buildMultiMessageContextMenu,
  buildViewOptionsMenu,
} from './utils/contextMenuBuilders';
import { MENUS } from './data/menus';
import { menuShortcuts, typingKeys } from './utils/menu';
import { prepareLink } from './utils/editor';
import { sortRows } from './utils/sortRows';
import { useExtendedCommands } from './hooks/useExtendedCommands';
import { ExtendedDialogs } from './components/ExtendedDialogs';
import { TabBar } from './components/TabBar';
import { FavoritesBar } from './components/FavoritesBar';
import { SmartFolders } from './components/SmartFolders';
import type { BoxOption } from './components/QuickOpenDialog';
import { Category, withPriority } from './utils/categories';
import { AddressBookPanel } from './components/AddressBookPanel';
import { useAddressBookManager } from './hooks/useAddressBookManager';
import { ContactDialog } from './components/ContactDialog';
import { useSaveContact } from './hooks/useSaveContact';
import { LOCAL_BOOK, withoutAccountBook } from './utils/addressBooks';
import type { Contact } from './utils/mailBackend';
import { backendsOf } from './data/photoSources';
import { SenderPhotos } from './hooks/useSenderPhoto';
import { forgetPhotoCache } from './utils/photoCache';
import { categoryBoxes } from './components/categoryBoxes';
import { listView } from './utils/listView';
import { ReplyDraft, replyWithAttachments } from './utils/replyAttachments';
import { MenuDialog, MenuDialogs } from './components/MenuDialogs';
import { helpTopics } from './data/help';
import { useMenuCommands } from './hooks/useMenuCommands';
import { emlAttachment } from './utils/forward';
import { previousRecipients } from './utils/recipients';
import { recipientCandidates } from './utils/recipientSuggestions';
import { canBeFavorite, favoriteBoxes } from './utils/favorites';
import { useFixedMenu, useHoverMenu, useNativeMenu } from './hooks/useMenuBar';
import { MenuBar } from './components/MenuBar';
import { parseMailto } from './utils/mailto';
import { markTrayNewMail, quitApp, setAutostart } from './utils/appWindow';
import { useCloseBehavior } from './hooks/useCloseBehavior';
import { realSubject, subjectLabel } from './utils/subject';
import { forwardBody, forwardSubject, replyBody, replySubject, type Quote } from './utils/quoting';
import { t } from './i18n';

const errorText = (err: unknown) => (err instanceof Error ? err.message : String(err));

const handleWindowControl = (action: 'close' | 'minimize' | 'maximize') => {
  try {
    const win = getCurrentWindow();
    if (action === 'close') win.close();
    else if (action === 'minimize') win.minimize();
    else if (action === 'maximize') win.toggleMaximize();
  } catch {
    // Fallback when running in browser preview
  }
};

const NO_ICONS: Record<string, string> = {};

function MailApp({ initial }: { initial: Profile }) {
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [menuDialog, setMenuDialog] = useState<MenuDialog | null>(null);
  const [lastMove, setLastMove] = useState<MailboxId | null>(null);
  const [category, setCategory] = useState<Category | null>(null);
  const [settingsTab, setSettingsTab] = useState<PrefTab>('generali');
  const [addAccountOpen, setAddAccountOpen] = useState(false);
  const [accounts, setAccounts] = useState<MailAccount[]>(initial.accounts);
  const [activeAccountId, setActiveAccountId] = useState<string | null>(null);
  const [settings, setSettings] = useState<MailSettings>(initial.settings);
  const [onboardingCompleted, setOnboardingCompleted] = useState(initial.onboardingCompleted);
  // In modalità demo nulla viene scritto su disco: al riavvio si torna alla configurazione.
  const [demoMode, setDemoMode] = useState(false);
  usePersistedProfile({ accounts, settings, onboardingCompleted }, 400, !demoMode);

  useLanguage(settings.language);
  const theme = useTheme(settings.theme);
  const maximized = useMaximized();
  useEffect(() => {
    document.documentElement.toggleAttribute('data-maximized', maximized);
  }, [maximized]);
  useUiStyle(settings.uiStyle);
  useCustomPackages(settings, setSettings);
  useEffect(() => {
    document.documentElement.setAttribute('data-dark-messages', settings.darkMessages ? 'on' : 'off');
  }, [settings.darkMessages]);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [contextMenu, setContextMenu] = useState<{
    x: number;
    y: number;
    items: ContextMenuEntry[];
  } | null>(null);
  const { activity, runActivity } = useActivity();

  React.useEffect(() => {
    const preventDefaultContext = (e: MouseEvent) => e.preventDefault();
    window.addEventListener('contextmenu', preventDefaultContext);
    return () => window.removeEventListener('contextmenu', preventDefaultContext);
  }, []);

  const [activeMailbox, setActiveMailbox] = useState<MailboxId>('inbox');
  const [messages, setMessages] = useState<EmailMessage[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [filterUnread, setFilterUnread] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchTokens, setSearchTokens] = useState<SearchToken[]>([]);
  const [searchScope, setSearchScope] = useState<'current' | 'all'>('current');
  const [composeState, setComposeState] = useState<{
    open: boolean;
    to?: string;
    subject?: string;
    body?: string;
    cc?: string;
    bcc?: string;
    draftId?: string;
    accountId?: string;
    html?: string;
    attachments?: Attachment[];
    replyTo?: string;
    inReplyTo?: string;
    references?: string[];
    pgp?: { sign: boolean; encrypt: boolean };
    /** Inoltro di un messaggio cifrato: gli allegati sono stati decifrati. */
    fromEncrypted?: boolean;
    /** La firma è già nel testo. */
    signed?: boolean;
    recipientAttachments?: ReplyDraft['recipientAttachments'];
    /** Il messaggio citato: le sue intestazioni seguono la lingua in cui si scrive. */
    quote?: Quote;
  }>({ open: false });
  const [pendingUndo, setPendingUndo] = useState<{ id: string; until: number } | null>(null);
  React.useEffect(() => {
    if (!pendingUndo) return;
    const t = window.setTimeout(() => setPendingUndo(null), pendingUndo.until - Date.now());
    return () => window.clearTimeout(t);
  }, [pendingUndo]);
  const [actionError, setActionError] = useState('');
  React.useEffect(() => {
    if (backendAvailable()) void storeWarning().then((w) => w && setActionError(w), () => {});
  }, []);
  const [prompt, setPrompt] = useState<Prompt | null>(null);
  const outbox = useOutbox(accounts, setActionError);
  const [smartDraft, setSmartDraft] = useState<SmartMailbox | null>(null);

  const arrivedRef = useRef<(incoming: EmailMessage[]) => void>(() => {});
  const vip = useMemo(() => new Set(settings.vipSenders), [settings.vipSenders]);
  const pickSender = useRef<(name: string, email: string) => void>(() => {});
  const [editingSender, setEditingSender] = useState<Contact | null>(null);
  const senderPhotos = useMemo(
    () => ({
      backends: backendsOf(settings.photoSource),
      demoAccounts: new Set(accounts.filter((a) => a.demo).map((a) => a.id)),
      onPick: (name: string, email: string) => pickSender.current(name, email),
    }),
    [settings.photoSource, accounts]
  );

  const {
    status: syncStatus,
    folders,
    syncNow,
    apply: applyDelta,
    reload,
  } = useMailSync({
    accounts,
    setMessages,
    frequency: settings.checkFrequency,
    onArrived: (incoming) => arrivedRef.current(incoming),
  });
  const updater = useUpdater({
    currentVersion: APP_VERSION,
    includeBeta: settings.includeBetaUpdates,
    autoCheck: onboardingCompleted,
    busy: composeState.open,
  });
  const syncFailure = Object.values(syncStatus).find((s) => s.state === 'error')?.message;
  const banner =
    actionError || (syncFailure ? t('app.synchronizationFailed', { syncFailure }) : undefined);

  const recipients = useMemo(
    () => previousRecipients(messages, settings.forgottenRecipients),
    [messages, settings.forgottenRecipients]
  );

  /** Rubrica e persone a cui si è già scritto, dalla più vicina. */
  const contacts = useMemo(
    () => recipientCandidates(settings.contacts, recipients, messages, Date.now()),
    [settings.contacts, recipients, messages]
  );

  const saveContact = useSaveContact(settings, setSettings, accounts);
  const addressBookManager = useAddressBookManager(settings, setSettings, accounts);
  // Il cerchio del mittente: se è già tra i contatti locali si modifica, altrimenti si aggiunge.
  pickSender.current = (name, email) => {
    const known = settings.contacts.find((c) => !c.book && addressKey(c.email) === addressKey(email));
    if (known) setEditingSender(known);
    else saveContact.ask(name, email);
  };

  const allMessages = useMemo(
    () => [
      ...messages.map((m) => (vip.has(addressKey(m.fromEmail)) ? { ...m, isVip: true } : m)),
      ...outbox.messages,
    ],
    [messages, outbox.messages, vip]
  );
  const { unreadCounts, visibleMessages, isSearching } = useMailFilter({
    messages: allMessages,
    activeMailbox,
    activeAccountId,
    filterUnread,
    searchQuery,
    searchTokens,
    searchScope,
    smartMailboxes: settings.smartMailboxes,
  });

  const {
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
  } = useMailActions({
    accounts,
    setMessages,
    setSelectedId,
    runActivity,
    applyDelta,
    reload,
    onError: setActionError,
  });

  /**
   * Cosa fare della posta: mittenti bloccati, poi regole, poi filtro antispam.
   * Contrassegni e letto vanno al server prima dello spostamento, che cambia gli id.
   */
  const organize = async (incoming: EmailMessage[], filterJunk: boolean) => {
    const blocked = new Set(settings.blockedSenders);
    const isJunk = filterJunk ? junkClassifier(messages) : () => false;
    const moves = new Map<MailboxId, EmailMessage[]>();
    const move = (target: MailboxId, m: EmailMessage) =>
      moves.set(target, [...(moves.get(target) ?? []), m]);
    const read: EmailMessage[] = [];
    const flag: EmailMessage[] = [];

    for (const m of incoming) {
      if (blocked.has(addressKey(m.fromEmail))) {
        move('junk', m);
        continue;
      }
      if (settings.autoReadSenders.includes(addressKey(m.fromEmail)) && m.unread) read.push(m);
      let ruled = false;
      for (const rule of settings.rules) {
        if (!matches(m, rule)) continue;
        ruled = true;
        if (rule.markRead && m.unread && !read.includes(m)) read.push(m);
        if (rule.flag && !m.flagged) flag.push(m);
        // Una casella personale esiste solo nel suo account.
        const target = rule.moveTo;
        if (target && (!target.startsWith('folder:') || target.startsWith(`folder:${m.accountId}:`))) {
          move(target, m);
          break;
        }
      }
      if (!ruled && !vip.has(addressKey(m.fromEmail)) && isJunk(m)) move('junk', m);
    }

    await Promise.all([
      read.length > 0 ? setRead(read, true) : undefined,
      ...flag.map((m) => setFlagColor({ ...m, unread: m.unread && !read.includes(m) }, '#ff9f0a')),
    ]);
    moves.forEach((msgs, target) => moveMessages(msgs, target));
  };
  const announce = (msgs: EmailMessage[]) => {
    if (!settings.notifications || settings.focusMode || msgs.length === 0 || !backendAvailable()) return;
    const [first] = msgs;
    const [title, body] =
      msgs.length === 1
        ? [first.fromName, subjectLabel(first.subject)]
        : [t('app.newMessages', { count: msgs.length }), msgs.map((m) => m.fromName).slice(0, 4).join(', ')];
    void notify(title, body).catch(() => {});
  };

  arrivedRef.current = (incoming) => {
    // Chi è bloccato non si annuncia.
    const wanted = incoming.filter(
      (m) => !m.muted && !settings.blockedSenders.includes(addressKey(m.fromEmail))
    );
    announce(wanted);
    if (wanted.length > 0 && !settings.focusMode) void markTrayNewMail().catch(() => {});
    void organize(incoming, settings.junkFilter);
  };

  // Alla scadenza il messaggio torna non letto e in cima.
  React.useEffect(() => {
    const check = () => {
      const due = messages.filter((m) => {
        const r = settings.reminders[reminderKey(m)];
        return r && !r.done && r.at <= Date.now();
      });
      if (due.length === 0) return;
      void setRead(due, false);
      if (settings.notifications && backendAvailable()) {
        void notify(t('app.remindMe'), due.map((m) => subjectLabel(m.subject)).join(', ')).catch(() => {});
      }
      setSettings((s) => ({
        ...s,
        reminders: {
          ...s.reminders,
          ...Object.fromEntries(
            due.map((m) => [reminderKey(m), { ...s.reminders[reminderKey(m)], done: true }])
          ),
        },
      }));
    };
    check();
    const timer = window.setInterval(check, 30_000);
    return () => window.clearInterval(timer);
  }, [messages, settings.reminders, settings.notifications, setRead]);

  const remind = (msg: EmailMessage, at: number | null) =>
    setSettings((s) => {
      const reminders = { ...s.reminders };
      if (at === null) delete reminders[reminderKey(msg)];
      else reminders[reminderKey(msg)] = { at, done: false };
      return { ...s, reminders };
    });

  const toggleAddress = (list: 'vipSenders' | 'blockedSenders', email: string) =>
    setSettings((s) => {
      const key = addressKey(email);
      const next = s[list].includes(key) ? s[list].filter((e) => e !== key) : [...s[list], key];
      return { ...s, [list]: next };
    });

  const keys = useMemo(() => threadKeys(messages), [messages]);
  const grouped = settings.threaded && !isSearching;

  /** Il messaggio con gli altri della sua conversazione che stanno nella stessa casella. */
  const members = (msg: EmailMessage) => {
    const key = grouped ? keys.get(msg.id) : undefined;
    return key
      ? messages.filter((m) => keys.get(m.id) === key && m.mailbox === msg.mailbox)
      : [msg];
  };

  /** Una riga per conversazione: il messaggio più recente, non letto se uno lo è. */
  const grouping = useMemo(() => {
    if (!grouped) return visibleMessages;
    const size = new Map<string, number>();
    for (const m of messages) {
      const key = keys.get(m.id)!;
      if (m.mailbox !== 'trash' && m.mailbox !== 'junk') size.set(key, (size.get(key) ?? 0) + 1);
    }
    const seen = new Map<string, EmailMessage>();
    for (const m of visibleMessages) {
      const key = keys.get(m.id) ?? m.id;
      const row = seen.get(key);
      if (!row) {
        const count = m.mailbox === 'trash' || m.mailbox === 'junk' ? 1 : size.get(key) ?? 1;
        seen.set(key, { ...m, threadCount: m.folder ? count : m.threadCount });
      } else if (m.unread) {
        row.unread = true;
      }
    }
    return [...seen.values()];
  }, [grouped, visibleMessages, messages, keys]);

  /** I promemoria scaduti stanno in cima. */
  const rows = useMemo(() => {
    const due = (m: EmailMessage) => {
      const r = settings.reminders[reminderKey(m)];
      return r?.done ? r.at : 0;
    };
    // La riga di una conversazione resta il messaggio più recente: si ordinano solo le righe.
    return sortRows(grouping, settings.sortBy, settings.newestOnTop)
      .map((m) => (due(m) ? { ...m, scheduledLabel: t('app.remindMe') } : m))
      .sort((a, b) => due(b) - due(a));
  }, [grouping, settings.sortBy, settings.newestOnTop, settings.reminders]);

  const shownRows = useMemo(
    () => listView(rows, settings, category),
    [rows, settings.priorities, settings.notUrgent, settings.categoryOverrides, settings.showCategories,
      settings.priorityFirst, category]
  );

  const selection = useMessageSelection({
    visible: shownRows,
    onSingleSelect: (msg) => {
      setSelectedId(msg.id);
    },
  });

  const selectedMessage = useMemo(
    // Con la Rubrica aperta i messaggi non si vedono: i comandi non devono toccarli.
    () =>
      addressBookManager.open
        ? null
        : shownRows.find((m) => m.id === selectedId) ?? (filterUnread ? null : shownRows[0]) ?? null,
    [shownRows, selectedId, filterUnread, addressBookManager.open]
  );

  const effectiveSelectedIds = useMemo(() => {
    if (selection.selectedIds.size > 0) return selection.selectedIds;
    return selectedMessage ? new Set([selectedMessage.id]) : new Set<string>();
  }, [selection.selectedIds, selectedMessage]);

  const activeSelection = useMemo(
    () =>
      addressBookManager.open
        ? []
        : resolveActionTargets(shownRows, selection.selectedIds, selectedMessage ?? undefined),
    [shownRows, selection.selectedIds, selectedMessage, addressBookManager.open]
  );

  /** La conversazione in tutte le caselle, per «messaggi correlati» ed evidenziazione. */
  const related = useMemo(() => {
    const key = selectedMessage && keys.get(selectedMessage.id);
    return key ? messages.filter((m) => keys.get(m.id) === key) : [];
  }, [selectedMessage, messages, keys]);

  /** La conversazione da mostrare, dal messaggio più vecchio. */
  const thread = useMemo(() => {
    if (!selectedMessage) return [];
    const key = keys.get(selectedMessage.id);
    const found = settings.threaded && key
      ? messages.filter(
          (m) =>
            keys.get(m.id) === key &&
            (m.mailbox === selectedMessage.mailbox ||
              (m.mailbox !== 'trash' && m.mailbox !== 'junk' && m.mailbox !== 'drafts'))
        )
      : [];
    if (found.length === 0) return [selectedMessage];
    return found.sort((a, b) => (Date.parse(a.date) || 0) - (Date.parse(b.date) || 0));
  }, [selectedMessage, settings.threaded, messages, keys]);

  const allFolders = Object.values(folders).flat();
  /** «Casella - Account», come nell'intestazione di Mail.app. */
  const locateMessage = (m: EmailMessage) => {
    const box =
      folders[m.accountId ?? '']?.find((f) => f.mailbox === m.mailbox)?.name ??
      mailboxes().find((b) => b.id === m.mailbox)?.label;
    const acc = accounts.find((a) => a.id === m.accountId);
    return [box, acc && (acc.description || acc.name)].filter(Boolean).join(' - ');
  };
  const activeFolder = allFolders.find((f) => f.mailbox === activeMailbox);
  const activeSmart = settings.smartMailboxes.find((b) => `smart:${b.id}` === activeMailbox);
  const activeMailboxItem = mailboxes().find((b) => b.id === activeMailbox) ?? {
    id: activeMailbox,
    label:
      activeMailbox === 'outbox'
        ? t('box.outbox')
        : activeSmart?.name ?? activeFolder?.path ?? t('box.generic'),
    section: 'icloud' as const,
  };
  const activeAccount = accounts.find((a) => a.id === activeAccountId) ?? null;
  const activeMailboxTitle = activeAccount
    ? `${activeMailboxItem.label} – ${activeAccount.description}`
    : activeMailboxItem.label;

  const finishOnboarding = ({ accounts: added, signature }: OnboardingResult) => {
    setAccounts(added);
    if (signature) {
      const id = `sig-${Date.now()}`;
      setSettings((s) => ({
        ...s,
        signatures: [{ id, accountId: 'all', name: 'Personale', content: signature }],
        defaultSignatureMode: id,
      }));
    }
    setOnboardingCompleted(true);
  };

  const startDemo = () => {
    setDemoMode(true);
    setAccounts(DEMO_ACCOUNTS);
    setMessages(demoMessages());
    setSelectedId('msg-sus-0');
    setSettings((s) => ({
      ...s,
      blockedSenders: DEMO_BLOCKED_SENDERS,
      signatures: demoSignatures(),
      defaultSignatureMode: demoSignatures()[0].id,
    }));
    setOnboardingCompleted(true);
  };

  const removeAccount = (id: string) => {
    const removed = accounts.find((a) => a.id === id);
    if (removed && !removed.demo && backendAvailable()) {
      void forgetPassword(id).catch(() => {});
      void forgetPassword(`carddav-${id}`).catch(() => {});
      void clearPhotos(id).catch(() => {});
      forgetPhotoCache();
    }
    setSettings((s) => withoutAccountBook(s, id));
    if (!demoMode && accounts.every((a) => a.id === id)) {
      // Rimosso l'ultimo account: si riparte dalla configurazione guidata.
      setSettingsOpen(false);
      setOnboardingCompleted(false);
    }
    setAccounts((prev) => prev.filter((a) => a.id !== id));
    setMessages((prev) => prev.filter((m) => m.accountId !== id));
    if (activeAccountId === id) setActiveAccountId(null);
    setSettings((s) => {
      const signatures = s.signatures.filter((sig) => sig.accountId !== id);
      const defaultGone = !signatures.some((sig) => sig.id === s.defaultSignatureMode);
      return {
        ...s,
        signatures,
        defaultSignatureMode:
          defaultGone && !['random', 'sequential', 'none'].includes(s.defaultSignatureMode)
            ? 'none'
            : s.defaultSignatureMode,
      };
    });
  };

  const resetAllData = () => {
    if (backendAvailable()) {
      accounts.filter((a) => !a.demo).forEach((a) => void forgetPassword(a.id).catch(() => {}));
      // La password della rubrica non appartiene a un account.
      // Le password delle rubriche hanno voci a parte; "carddav" è quella delle versioni precedenti.
      void forgetPassword('carddav').catch(() => {});
      accounts.forEach((a) => void forgetPassword(`carddav-${a.id}`).catch(() => {}));
      void clearPhotos().catch(() => {});
      forgetPhotoCache();
    }
    setAccounts([]);
    setMessages([]);
    setSettings(DEFAULT_SETTINGS);
    if (backendAvailable()) void setAutostart(false).catch(() => {});
    void clearPackages().catch((err) => console.error('Impossibile eliminare i pacchetti', err));
    setActiveAccountId(null);
    setActiveMailbox('inbox');
    setSelectedId(null);
    setDemoMode(false);
    setOnboardingCompleted(false);
    setSettingsOpen(false);
  };

  const openCompose = (state: Omit<typeof composeState, 'open'> = {}) => {
    if (accounts.length === 0) {
      setAddAccountOpen(true);
      return;
    }
    setComposeState({ open: true, ...state });
  };

  /** Restituisce un messaggio d'errore se l'invio non è riuscito, altrimenti null. */
  const handleSend: React.ComponentProps<typeof ComposeModal>['onSend'] = async (payload) => {
    const acc = payload.fromAccount;
    if (!acc.demo) {
      if (!backendAvailable()) return t('app.sendingIsOnlyAvailableIn');
      const { draftId, accountId } = composeState;
      const sameAccount = accountId === acc.id;
      const job = sendJob(payload, sameAccount ? draftId : undefined);
      const delay = (parseInt(settings.undoSendDelay, 10) || 0) * 1000;
      try {
        if (payload.scheduledAt || delay > 0) {
          const until = payload.scheduledAt ?? Date.now() + delay;
          const id = await queueMail(job, until);
          if (!payload.scheduledAt) setPendingUndo({ id, until });
        } else {
          const result = await sendMail(job);
          if (result.delta) applyDelta(result.delta);
          if (result.warning) setActionError(result.warning);
          if (!sameAccount) dropDraft(accountId, draftId);
        }
      } catch (err) {
        return errorText(err);
      }
    } else {
      sendMessage(payload);
    }
    setComposeState({ open: false });
    return null;
  };

  /** Riapre nella finestra di scrittura un messaggio tolto da "In uscita". */
  const composeFrom = (job: SendJob) => {
    const { mail } = job;
    openCompose({
      accountId: job.account.accountId,
      draftId: job.draftId ?? undefined,
      to: mail.to.join(', '),
      cc: mail.cc.join(', '),
      bcc: mail.bcc.join(', '),
      replyTo: mail.replyTo ?? '',
      subject: realSubject(mail.subject),
      body: mail.body,
      html: mail.html ?? undefined,
      attachments: mail.attachments.map(fromRemote),
      inReplyTo: mail.inReplyTo ?? undefined,
      references: mail.references,
      pgp: mail.pgp ?? undefined,
      signed: true,
    });
  };

  const takeBack = (id: string, edit: boolean) => {
    setPendingUndo(null);
    cancelOutbox(id).then(
      (job) => edit && composeFrom(job),
      (err) => setActionError(errorText(err))
    );
  };

  /** Toglie la bozza rimasta nell'account da cui era stata aperta. */
  const dropDraft = (accountId?: string, draftId?: string) => {
    const acc = accounts.find((a) => a.id === accountId);
    if (!acc || !draftId) return;
    deleteMail(acc, [draftId]).then(applyDelta, (err) => setActionError(errorText(err)));
  };

  const handleSaveDraft: React.ComponentProps<typeof ComposeModal>['onSaveDraft'] = async (
    payload
  ) => {
    const { draftId, accountId } = composeState;
    const sameAccount = accountId === payload.fromAccount.id;
    try {
      applyDelta(await saveDraft(payload, sameAccount ? draftId : undefined));
    } catch (err) {
      return errorText(err);
    }
    if (!sameAccount) dropDraft(accountId, draftId);
    setComposeState({ open: false });
    return null;
  };

  const realAccount = (id?: string) => accounts.find((a) => a.id === id && !a.demo);

  /** Doppio clic o "Modifica": riapre una bozza o un messaggio in uscita. */
  const editDraft = (msg: EmailMessage) => {
    if (msg.mailbox === 'outbox') {
      takeBack(msg.id, true);
      return;
    }
    const acc = realAccount(msg.accountId);
    if (msg.mailbox !== 'drafts' || !msg.folder || !acc) return;
    loadContent(acc, msg.id).then(
      (content) =>
        openCompose({
          to: msg.to.join(', '),
          cc: msg.cc?.join(', '),
          bcc: msg.bcc?.join(', '),
          subject: realSubject(msg.subject),
          body: msg.body,
          html: content.html ?? undefined,
          attachments: content.attachments.map(fromRemote),
          inReplyTo: msg.inReplyTo ?? undefined,
          references: msg.references,
          draftId: msg.id,
          accountId: msg.accountId,
          signed: true,
        }),
      (err) => setActionError(errorText(err))
    );
  };

  const handleAttachment = (msg: EmailMessage, index: number, save: boolean) => {
    const acc = realAccount(msg.accountId);
    const sample = demoMode && backendAvailable() ? msg.attachments?.[index]?.name : undefined;
    if (!acc && !sample) return;
    runActivity(t('app.downloadingAttachmentEllipsis'), 2);
    const job = acc
      ? openAttachment(acc, msg.id, index, save)
      : demoAttachment(demoFilePath(sample!), save ? 'download' : 'open');
    job.then(
      (path) => save && setPrompt({
        title: t('app.attachmentSaved'),
        message: path ?? '',
        confirmLabel: 'OK',
        onConfirm: () => {},
      }),
      (err) => setActionError(errorText(err))
    );
  };

  const pdfPreviews = {
    demo: demoMode,
    isCollapsed: (m: EmailMessage, index: number) =>
      Boolean(settings.collapsedPdfs?.includes(attachmentKey(m, index))),
    onToggle: (m: EmailMessage, index: number) =>
      setSettings((s) => ({ ...s, collapsedPdfs: toggleKey(s.collapsedPdfs, attachmentKey(m, index)) })),
    saveAs: (m: EmailMessage, index: number) => {
      const acc = realAccount(m.accountId);
      const sample = demoMode ? m.attachments?.[index]?.name : undefined;
      const job = acc
        ? saveAttachmentAs(acc, m.id, index)
        : sample && demoAttachment(demoFilePath(sample), 'saveAs');
      if (job) job.catch((err) => setActionError(errorText(err)));
    },
    load: (m: EmailMessage, index: number) => {
      const acc = realAccount(m.accountId);
      if (acc) return attachmentPreview(acc, m.id, index);
      const name = m.attachments?.[index]?.name;
      return demoMode && name ? loadDemoFile(name) : Promise.reject(new Error(t('app.accountNotAvailable')));
    },
  };

  const messageServices = {
    open: (m: EmailMessage) => {
      const acc = realAccount(m.accountId);
      return acc ? pgpOpen(acc, m.id) : Promise.reject(new Error(t('app.accountNotAvailable')));
    },
    reply: async (m: EmailMessage, status: 'ACCEPTED' | 'TENTATIVE' | 'DECLINED') => {
      const acc = realAccount(m.accountId);
      if (!acc) throw new Error(t('app.accountNotAvailable'));
      const result = await inviteReply(acc, m.id, status);
      if (result.delta) applyDelta(result.delta);
      if (result.warning) setActionError(result.warning);
    },
  };

  const handleLink = (url: string) => {
    if (url.toLowerCase().startsWith('mailto:')) {
      openCompose(parseMailto(url));
    } else if (/^https?:/i.test(url)) {
      openLink(url).catch((err) => setActionError(errorText(err)));
    }
  };

  const applyRule = useApplyRule(messages, { setRead, setFlagColor, moveMessages });
  const followLink = useSafeLinks(handleLink, setPrompt);
  const unsubscribe = useUnsubscribe(handleLink, setPrompt);
  const newsletterPage = useNewsletters(messages, settings, setSettings, { setRead, moveMessages, unsubscribe });
  const lesson = useSenderLearning(messages, accounts.map((a) => a.email));
  const blocklists = useBlocklists(
    settings.blocklists,
    (next) => setSettings((s) => ({ ...s, blocklists: next })),
    setPrompt,
    handleLink
  );

  const [openedFile, setOpenedFile] = useState<EmailMessage | null>(null);
  const [savedPath, setSavedPath] = useState<string | null>(null);
  const showSaved = setSavedPath;
  useEffect(() => {
    if (!savedPath) return;
    const timer = setTimeout(() => setSavedPath(null), 8000);
    return () => clearTimeout(timer);
  }, [savedPath]);

  const saveEml = (msg: EmailMessage) => {
    const acc = realAccount(msg.accountId);
    if (!acc) return;
    exportMail(acc, [msg.id], msg.subject, false).then(showSaved, (err) =>
      setActionError(errorText(err))
    );
  };

  const exportBox = async (msgs: EmailMessage[], name: string) => {
    try {
      const paths: string[] = [];
      for (const acc of accounts.filter((a) => !a.demo)) {
        const ids = msgs.filter((m) => m.accountId === acc.id && m.folder).map((m) => m.id);
        if (ids.length === 0) continue;
        runActivity(t('app.exportingMailboxEllipsis'), 2);
        paths.push(await exportMail(acc, ids, `${name} ${acc.description}`, true));
      }
      if (paths.length === 0) setActionError(t('app.theMailboxIsEmptyThere'));
      else showSaved(paths.join('\n'));
    } catch (err) {
      setActionError(errorText(err));
    }
  };

  const importInto = (acc: MailAccount, mailbox: MailboxId) => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.eml,.mbox';
    input.onchange = async () => {
      const file = input.files?.[0];
      if (!file) return;
      runActivity(t('app.importingMessagesEllipsis'), 2);
      try {
        const { data } = await fromFile(file);
        applyDelta(await importMail(acc, mailbox, data!));
      } catch (err) {
        setActionError(errorText(err));
      }
    };
    input.click();
  };

  /** Sposta più righe (ciascuna con la propria conversazione). */
  const moveRows = (msgs: EmailMessage[], target: MailboxId, label?: string) => {
    const outbox = msgs.filter((m) => m.mailbox === 'outbox');
    if (target === 'trash') outbox.forEach((m) => takeBack(m.id, false));
    const regular = msgs.filter((m) => m.mailbox !== 'outbox');
    if (regular.length === 0) return;
    if (target !== 'trash') setLastMove(target);
    const expanded = regular.flatMap((m) => members(m));
    const unique = Array.from(new Map(expanded.map((m) => [m.id, m])).values());
    moveMessages(unique, target, label);
  };

  /** Elimina più righe: per quelle nel Cestino chiede conferma e rimuove definitivamente (come Mail.app). */
  const deleteRows = (msgs: EmailMessage[]) => {
    if (msgs.length === 0) return;
    const toTrash = msgs.filter((m) => m.mailbox !== 'trash');
    const inTrash = msgs.filter((m) => m.mailbox === 'trash');
    if (inTrash.length === 0) {
      moveRows(toTrash, 'trash', t('app.deletingMessages'));
      return;
    }
    const expanded = inTrash.flatMap((m) => members(m));
    const doomed = Array.from(new Map(expanded.map((m) => [m.id, m])).values());
    setPrompt({
      title:
        doomed.length === 1
          ? t('app.areYouSureYouWant')
          : t('app.areYouSureYouWant2', { count: doomed.length }),
      message: t('app.cannotBeUndone'),
      confirmLabel: t('account.delete'),
      onConfirm: () => {
        if (toTrash.length > 0) moveRows(toTrash, 'trash', t('app.deletingMessages'));
        runActivity(t('app.deletingMessagesEllipsis'), 2);
        deleteForever(doomed);
      },
    });
  };

  /** Sposta la riga selezionata, cioè tutta la sua parte di conversazione. */
  const moveRow = (msg: EmailMessage, target: MailboxId, label?: string) =>
    moveRows([msg], target, label);

  /** Elimina la riga: nel Cestino chiede conferma e rimuove definitivamente (come Mail.app). */
  const deleteRow = (msg: EmailMessage) => deleteRows([msg]);

  const runFolderOp = (acc: MailAccount, action: FolderAction) => {
    folderOp(acc, action).catch((err) => setActionError(errorText(err)));
  };

  const newFolder = (accountId: string) => {
    const acc = accounts.find((a) => a.id === accountId);
    if (!acc || acc.demo) return;
    setPrompt({
      title: t('app.newMailboxIn', { description: acc.description }),
      input: '',
      confirmLabel: t('app.create'),
      onConfirm: (name) => runFolderOp(acc, { op: 'create', name }),
    });
  };

  const renameFolder = (acc: MailAccount, folder: { name: string; path: string }) =>
    setPrompt({
      title: t('app.rename2', { path: folder.path }),
      input: folder.path.split('/').pop() ?? '',
      confirmLabel: t('app.rename'),
      onConfirm: (name) => {
        setActiveMailbox('inbox');
        runFolderOp(acc, { op: 'rename', folder: folder.name, name });
      },
    });

  const deleteFolder = (acc: MailAccount, folder: { name: string; path: string }) =>
    setPrompt({
      title: t('app.delete', { path: folder.path }),
      message: t('app.theMailboxItsSubMailboxes'),
      confirmLabel: t('account.delete'),
      onConfirm: () => {
        setActiveMailbox('inbox');
        runFolderOp(acc, { op: 'delete', folder: folder.name });
      },
    });

  const newSmartMailbox = () =>
    setSmartDraft({
      id: `${Date.now()}`,
      name: '',
      match: 'all',
      conditions: [{ field: 'from', value: '' }],
    });

  const confirmEmpty = (box: 'junk' | 'trash', accountId: string | null) => {
    const doomed = messages.filter(
      (m) => m.mailbox === box && (!accountId || m.accountId === accountId)
    );
    if (doomed.length === 0) return;
    setPrompt({
      title: box === 'junk' ? t('app.eraseJunkMail') : t('app.emptyTheTrash'),
      message: t('app.willBeDeletedFromServer', { count: doomed.length }),
      confirmLabel: t('account.delete'),
      onConfirm: () => {
        runActivity(box === 'junk' ? t('app.erasingJunkMailEllipsis') : t('app.emptyingTrashEllipsis'), 2);
        deleteForever(doomed);
      },
    });
  };

  const quoteHeaders = (msg: EmailMessage) => ({
    accountId: msg.accountId,
    inReplyTo: msg.messageId ?? undefined,
    references: msg.messageId ? [...(msg.references ?? []), msg.messageId] : msg.references,
  });

  const handleReply = (msg: EmailMessage, all: boolean) => {
    const everyone = all ? replyAllRecipients(msg, accounts.map((a) => a.email)) : null;
    replyWithAttachments(settings.replyAttachments, msg, realAccount(msg.accountId), setPrompt, setActionError, openCompose, {
      ...quoteHeaders(msg),
      // A un messaggio cifrato si risponde cifrando.
      pgp: msg.pgp === 'encrypted' ? { sign: true, encrypt: true } : undefined,
      to: everyone ? everyone.to.join(', ') : msg.fromEmail,
      cc: everyone?.cc.join(', ') || undefined,
      subject: replySubject(msg),
      body: replyBody(msg),
      quote: { kind: 'reply' as const, message: msg },
    });
  };

  const handleForward = (msg: EmailMessage, extra: Attachment[] = []) => {
    const forward = (attachments: Attachment[] = []) =>
      openCompose({
        accountId: msg.accountId,
        to: '',
        // Gli allegati di un messaggio cifrato arrivano decifrati: di norma si ricifrano.
        ...(msg.pgp === 'encrypted' ? { pgp: { sign: true, encrypt: true }, fromEncrypted: true } : {}),
        subject: forwardSubject(msg),
        body: forwardBody(msg),
        quote: { kind: 'forward', message: msg },
        attachments: [...attachments, ...extra],
      });
    const acc = realAccount(msg.accountId);
    if (acc && msg.folder && msg.attachments?.length) {
      loadContent(acc, msg.id).then(
        (content) => forward(content.attachments.map(fromRemote)),
        (err) => setActionError(errorText(err))
      );
    } else {
      forward();
    }
  };

  const handleForwardAsAttachment = (msg: EmailMessage) => {
    const acc = realAccount(msg.accountId);
    if (!acc) return;
    emlAttachment(acc, msg).then(
      (attachment) =>
        openCompose({
          accountId: msg.accountId,
          to: '',
          subject: forwardSubject(msg),
          attachments: [attachment],
        }),
      (err) => setActionError(errorText(err))
    );
  };

  // Con «Filtra non letti» attivo la mail aperta resta in elenco e viene
  // segnata come letta solo quando si passa a un'altra mail.
  const [heldUnreadId, setHeldUnreadId] = useState<string | null>(null);
  const flushHeldUnread = (exceptId?: string) => {
    if (!heldUnreadId || heldUnreadId === exceptId) return;
    const held = allMessages.find((m) => m.id === heldUnreadId);
    setHeldUnreadId(null);
    if (held?.unread) setRead([held], true);
  };
  useEffect(() => {
    // Accesa: nessuna mail si apre da sola.
    if (filterUnread) setSelectedId(null);
  }, [filterUnread]);
  useEffect(() => {
    // Spenta, o uscita dalla casella dove era stata aperta: ora è letta.
    if (!filterUnread || (heldUnreadId && !visibleMessages.some((m) => m.id === heldUnreadId))) {
      flushHeldUnread();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filterUnread, activeMailbox, activeAccountId]);

  const openRow = (msg: EmailMessage, e?: React.MouseEvent) => {
    if (e && (e.metaKey || e.ctrlKey || e.shiftKey)) {
      selection.handleRowClick(msg, e);
      return;
    }
    selection.handleRowClick(msg);
    if (filterUnread) {
      flushHeldUnread(msg.id);
      if (msg.unread) {
        setSelectedId(msg.id);
        setHeldUnreadId(msg.id);
        return;
      }
    }
    selectMessage(msg);
    const unread = members(msg).filter((m) => m.unread && m.id !== msg.id);
    if (msg.folder && unread.length > 0) setRead(unread, true);
  };

  const handleListKeyDown = (e: React.KeyboardEvent) => {
    const mod = e.metaKey || e.ctrlKey;
    if (mod && e.key.toLowerCase() === 'a') {
      e.preventDefault();
      selection.selectAll();
      return;
    }
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      selection.moveSelection(e.key === 'ArrowDown' ? 'down' : 'up', e.shiftKey);
      return;
    }
    if (e.key === 'Escape') {
      e.preventDefault();
      selection.clearSelection();
      return;
    }
    if (e.key === 'Delete' || e.key === 'Backspace') {
      e.preventDefault();
      deleteRows(activeSelection);
    }
  };

  /** "Invia di nuovo": riapre in scrittura un messaggio spedito da un proprio account. */
  const resend = (msg: EmailMessage, accountId: string) => {
    const compose = (html?: string, attachments: Attachment[] = []) =>
      openCompose({
        accountId,
        to: msg.to.join(', '),
        cc: msg.cc?.join(', '),
        bcc: msg.bcc?.join(', '),
        subject: realSubject(msg.subject),
        body: msg.body,
        html,
        attachments,
        signed: true,
      });
    const acc = realAccount(msg.accountId);
    if (acc && msg.folder) {
      loadContent(acc, msg.id).then(
        (content) => compose(content.html ?? undefined, content.attachments.map(fromRemote)),
        (err) => setActionError(errorText(err))
      );
    } else {
      compose(msg.html ?? undefined);
    }
  };

  const openMessageContextMenu = (e: React.MouseEvent, msg: EmailMessage) => {
    e.preventDefault();
    const targets = resolveActionTargets(shownRows, selection.selectedIds, msg);
    if (targets.length > 1) {
      setContextMenu({
        x: e.clientX,
        y: e.clientY,
        items: buildMultiMessageContextMenu(
          targets,
          {
            onSetRead: (msgs, seen) => {
              const all = Array.from(
                new Map(msgs.flatMap((m) => members(m)).map((m) => [m.id, m])).values()
              );
              setRead(all, seen);
            },
            onToggleMuted: toggleMuted,
            onSetFlag: setFlagColor,
            onMove: moveRows,
            onDelete: deleteRows,
            onCopy: copyMessages,
            onApplyRules: () => void organize(targets, false),
          },
          folders[msg.accountId ?? '']
        ),
      });
      return;
    }
    flushHeldUnread(msg.id);
    setSelectedId(msg.id);
    selection.setPrimaryId(msg.id);
    if (msg.mailbox === 'outbox') {
      setContextMenu({
        x: e.clientX,
        y: e.clientY,
        items: [
          ...(outbox.items.find((i) => i.id === msg.id)?.state === 'failed'
            ? [{
                label: t('outbox.retry'),
                onClick: () => void retryOutbox(msg.id).catch((err) => setActionError(errorText(err))),
              }]
            : []),
          { label: t('outbox.edit'), onClick: () => takeBack(msg.id, true) },
          { label: t('outbox.cancel'), danger: true, onClick: () => takeBack(msg.id, false) },
        ],
      });
      return;
    }
    const sender = accounts.find((a) => a.email.toLowerCase() === msg.fromEmail.toLowerCase());
    setContextMenu({
      x: e.clientX,
      y: e.clientY,
      items: buildMessageContextMenu(msg, {
        onResend: sender && msg.mailbox !== 'drafts' ? () => resend(msg, sender.id) : undefined,
        onRedirect:
          msg.folder && realAccount(msg.accountId) && backendAvailable()
            ? () => extra.redirectMessage(msg)
            : undefined,
        onOpen: openRow,
        onReply: (all) => handleReply(msg, all),
        onForward: () => handleForward(msg),
        onForwardAsAttachment:
          msg.folder && realAccount(msg.accountId) ? () => handleForwardAsAttachment(msg) : undefined,
        onToggleUnread: (m) => (m.unread ? setRead(members(m), true) : toggleUnread(m)),
        onToggleMuted: toggleMuted,
        onSetFlag: setFlagColor,
        onMove: moveRow,
        onDelete: deleteRow,
        onCopy: copyMessage,
        onApplyRules: () => void organize([msg], false),
        onEditDraft: editDraft,
        onRemind: remind,
        hasReminder: Boolean(settings.reminders[reminderKey(msg)]),
        onToggleVip: (m) => toggleAddress('vipSenders', m.fromEmail),
        isVip: vip.has(addressKey(msg.fromEmail)),
        onPrint: (m) => {
          openRow(m);
          window.setTimeout(() => window.print(), 300);
        },
        onSaveEml: msg.folder && realAccount(msg.accountId) ? saveEml : undefined,
        onToggleBlocked: (m) => {
          const blocking = !settings.blockedSenders.includes(addressKey(m.fromEmail));
          toggleAddress('blockedSenders', m.fromEmail);
          if (blocking) moveRow(m, 'junk', t('action.movingToJunk'));
        },
        isBlocked: settings.blockedSenders.includes(addressKey(msg.fromEmail)),
      }, folders[msg.accountId ?? '']),
    });
  };

  const toggleFavorite = (boxId: MailboxId) =>
    setSettings((s) => ({
      ...s,
      favoriteMailboxes: s.favoriteMailboxes.includes(boxId)
        ? s.favoriteMailboxes.filter((id) => id !== boxId)
        : [...s.favoriteMailboxes, boxId],
    }));

  const openMailboxContextMenu = (
    e: React.MouseEvent,
    boxId: MailboxId,
    accountId: string | null
  ) => {
    e.preventDefault();
    const smart = settings.smartMailboxes.find((b) => `smart:${b.id}` === boxId);
    if (smart) {
      setContextMenu({
        x: e.clientX,
        y: e.clientY,
        items: [
          { label: t('smart.edit'), onClick: () => setSmartDraft(smart) },
          ...[...settings.smartFolders, { id: undefined, name: '' }]
            .filter((f) => f.id !== smart.folderId && (f.id || smart.folderId))
            .map((f) => ({
              label: f.id ? t('smart.moveToFolder', { name: f.name }) : t('smart.removeFromFolder'),
              onClick: () =>
                setSettings((s) => ({
                  ...s,
                  smartMailboxes: s.smartMailboxes.map((b) =>
                    b.id === smart.id ? { ...b, folderId: f.id } : b
                  ),
                })),
            })),
          {
            label: t('smart.delete'),
            danger: true,
            onClick: () => {
              setSettings((s) => ({
                ...s,
                smartMailboxes: s.smartMailboxes.filter((b) => b.id !== smart.id),
              }));
              if (activeMailbox === boxId) setActiveMailbox('inbox');
            },
          },
        ],
      });
      return;
    }
    const acc = accounts.find((a) => a.id === accountId && !a.demo);
    const folder = acc && folders[acc.id]?.find((f) => f.mailbox === boxId && !f.kind);
    const inBox = (m: EmailMessage) => {
      if (accountId && m.accountId !== accountId) return false;
      if (boxId === 'vip') return Boolean(m.isVip);
      if (boxId === 'flagged') return m.flagged;
      if (boxId === 'smart_today') return isToday(m.date);
      return m.mailbox === boxId;
    };
    // Si importa in una casella vera; in quella unificata, nel primo account.
    const importTarget =
      boxId.startsWith('folder:') || ['inbox', 'archive', 'sent', 'junk', 'trash', 'drafts'].includes(boxId)
        ? accounts.find((a) => !a.demo && (!accountId || a.id === accountId))
        : undefined;
    const unread = messages.filter((m) => m.unread && inBox(m));
    const has = (box: 'junk' | 'trash') =>
      messages.some((m) => m.mailbox === box && (!accountId || m.accountId === accountId));
    const owner = accounts.find((a) => a.id === accountId);
    setContextMenu({
      x: e.clientX,
      y: e.clientY,
      items: buildMailboxContextMenu(boxId, {
        onMarkAllRead: unread.length > 0 ? () => setRead(unread, true) : undefined,
        accountName: owner?.description,
        onEditAccount:
          owner &&
          (() => {
            setSettingsTab('account');
            setSettingsOpen(true);
          }),
        onSync: () => {
          const name = accounts.find((a) => a.id === accountId)?.description ?? t('app.allAccounts');
          runActivity(t('app.synchronizing', { name }), 4);
          setActionError('');
          syncNow(accountId);
        },
        onExport: () =>
          void exportBox(
            messages.filter(inBox),
            mailboxes().find((b) => b.id === boxId)?.label ?? folder?.name ?? t('box.mail')
          ),
        onImport: importTarget && (() => importInto(importTarget, boxId)),
        onEmptyJunk: has('junk') ? () => confirmEmpty('junk', accountId) : undefined,
        onEmptyTrash: has('trash') ? () => confirmEmpty('trash', accountId) : undefined,
        onOpenSettings: () => setSettingsOpen(true),
        onOpenAddAccount: () => setAddAccountOpen(true),
        onNewFolder: acc && (() => newFolder(acc.id)),
        onRenameFolder: acc && folder ? () => renameFolder(acc, folder) : undefined,
        onDeleteFolder: acc && folder ? () => deleteFolder(acc, folder) : undefined,
        onToggleFavorite: canBeFavorite(boxId) ? () => toggleFavorite(boxId) : undefined,
        isFavorite: settings.favoriteMailboxes.includes(boxId),
      }),
    });
  };

  /** Clic destro sull'intestazione di una sezione: solo la voce per aggiungere. */
  const openSectionContextMenu = (e: React.MouseEvent, label: string, onClick: () => void) => {
    e.preventDefault();
    setContextMenu({ x: e.clientX, y: e.clientY, items: [{ label, onClick }] });
  };

  const step = (by: number) => {
    const index = shownRows.findIndex((m) => m.id === selectedMessage?.id);
    const next = shownRows[Math.min(shownRows.length - 1, Math.max(0, index + by))];
    if (next) openRow(next);
  };
  const onSelected = (run: (m: EmailMessage) => void) => () => {
    if (selectedMessage) run(selectedMessage);
  };

  /** Tutte le caselle, con il nome con cui si cercano. */
  const boxOptions = [
    ...mailboxes().map((b) => ({ id: b.id, label: b.label })),
    ...allFolders.filter((f) => !f.kind && f.selectable).map((f) => ({ id: f.mailbox, label: f.path })),
    ...settings.smartMailboxes.map((b) => ({ id: `smart:${b.id}` as MailboxId, label: b.name })),
  ];
  const openBox = (mailbox: MailboxId) => {
    addressBookManager.hide();
    setActiveMailbox(mailbox);
    setActiveAccountId(null);
  };
  const extra = useExtendedCommands({
    composing: composeState.open,
    selected: selectedMessage,
    messages,
    related,
    settings,
    setSettings,
    accounts,
    folders,
    place: { mailbox: activeMailbox, accountId: activeAccountId, messageId: selectedMessage?.id ?? null },
    go: (place) => {
      setActiveMailbox(place.mailbox);
      setActiveAccountId(place.accountId);
      setSelectedId(place.messageId);
    },
    category,
    setCategory,
    toggleFavorite,
    setError: setActionError,
    setPrompt,
    applyDelta,
    runActivity,
    forward: handleForward,
    moveRow,
    openHere: setOpenedFile,
  });

  const { commands, menus, checked } = useMenuCommands({
    extra,
    state: {
      composing: composeState.open,
      selectedMessage,
      accounts,
      folders,
      activeAccountId,
      activeMailbox,
      activeMailboxTitle,
      activeSmart,
      visibleMessages,
      settings,
      sidebarOpen,
      filterUnread,
      unreadCounts,
      lastMove,
    },
    actions: {
      setSettings,
      setSidebarOpen,
      setFilterUnread,
      setActiveMailbox,
      setActiveAccountId,
      openSettings: (tab) => {
        setSettingsTab(tab);
        setSettingsOpen(true);
      },
      addAccount: () => setAddAccountOpen(true),
      openDialog: setMenuDialog,
      addLink: () => {
        const apply = prepareLink();
        if (!apply) return setActionError(t('app.placeTheCursorInThe'));
        setPrompt({ title: t('app.addLink'), input: '', confirmLabel: 'OK', onConfirm: apply });
      },
      addContact: saveContact.ask,
      windowControl: handleWindowControl,
      quit: () => void quitApp().catch(() => {}),
      setError: setActionError,
      compose: () => openCompose(),
      reply: handleReply,
      forward: handleForward,
      forwardAsAttachment: handleForwardAsAttachment,
      saveEml,
      handleAttachment,
      importInto,
      exportBox,
      moveRow,
      deleteRow,
      copyMessage,
      remind,
      toggleUnread,
      toggleMuted,
      toggleFlag,
      setFlagColor,
      setRead,
      organize,
      sync: () => syncNow(),
      confirmEmpty,
      newFolder,
      renameFolder,
      deleteFolder,
      newSmartMailbox,
      editSmartMailbox: setSmartDraft,
    },
  });

  // Il CSS specchia le barre dei titoli delle finestre secondarie.
  useEffect(() => {
    document.documentElement.dataset.controls = settings.windowControlsSide ?? 'left';
  }, [settings.windowControlsSide]);

  const menuMode = onboardingCompleted ? settings.menuBar : 'hover';
  const hoverMenu = useHoverMenu(onboardingCompleted && menuMode === 'hover');
  const fixedMenu = useFixedMenu(menuMode);
  useNativeMenu(menus, commands, checked);
  const menuBar = fixedMenu.visible ? fixedMenu : hoverMenu.view ? { ...hoverMenu, close: hoverMenu.hide } : null;

  useShortcuts(
    {
      ...menuShortcuts(MENUS, commands),
      delete: () => commands.delete && commands.delete(),
      backspace: () => commands.delete && commands.delete(),
      arrowdown: () => step(1),
      arrowup: () => step(-1),
    },
    onboardingCompleted,
    typingKeys(MENUS)
  );

  useCloseBehavior({
    behavior: settings.closeBehavior,
    enabled: onboardingCompleted,
    ask: setPrompt,
    // Salvataggio immediato: l'app può chiudersi prima di quello ritardato.
    remember: async (closeBehavior) => {
      const next: MailSettings = { ...settings, closeBehavior };
      setSettings(next);
      if (!demoMode) {
        await saveProfile({ schemaVersion: SCHEMA_VERSION, accounts, settings: next, onboardingCompleted });
      }
    },
  });

  useDesktop(
    settings.focusMode ? 0 : unreadCounts.inbox ?? 0,
    (target) => {
      if (target.mailto) handleLink(`mailto:${target.mailto.slice(7)}`);
      else if (target.message) setOpenedFile(target.message);
      else if (target.error) setActionError(target.error);
    },
    onboardingCompleted
  );

  // Un'icona che il pacchetto personalizzato non ha torna a quella di serie (Lucide).
  const packIcons = settings.iconPack === 'custom' ? settings.customIcons : NO_ICONS;

  if (!onboardingCompleted) {
    return (
      <AppIconsProvider value={packIcons}>
    <WindowControlsSideProvider value={settings.windowControlsSide ?? 'left'}>
      <div className="mail-shell" data-theme={theme}>
        <Onboarding
          theme={settings.theme}
          onThemeChange={(t) => setSettings((s) => ({ ...s, theme: t }))}
          language={settings.language}
          onLanguageChange={(language) => setSettings((s) => ({ ...s, language }))}
          windowControlsStyle={settings.windowControlsStyle}
          onWindowControl={handleWindowControl}
          onFinish={finishOnboarding}
          onSkip={() => setOnboardingCompleted(true)}
          onStartDemo={startDemo}
        />
      </div>
      </WindowControlsSideProvider>
    </AppIconsProvider>
    );
  }

  return (
    <AppIconsProvider value={packIcons}>
    <WindowControlsSideProvider value={settings.windowControlsSide ?? 'left'}>
    <SenderPhotos.Provider value={senderPhotos}>
    <div
      className={`mail-shell ${
        fixedMenu.visible
          ? 'menu-fixed'
          : hoverMenu.view
            ? `menu-${hoverMenu.view.kind} ${hoverMenu.view.shown ? 'menu-in' : ''}`
            : ''
      }`}
      style={
        hoverMenu.view ? ({ '--menu-base': hoverMenu.view.base } as React.CSSProperties) : undefined
      }
      data-theme={theme}
    >
      {menuBar && (
        <MenuBar
          fixed={fixedMenu.visible}
          menus={menus}
          commands={commands}
          checked={checked}
          openMenu={menuBar.openMenu}
          onOpenMenu={menuBar.setOpenMenu}
          onClose={menuBar.close}
          topics={helpTopics().map((topic) => topic.title)}
          onOpenTopic={(topic) => {
            menuBar.close();
            setMenuDialog({ kind: 'help', topic });
          }}
        />
      )}
      {demoMode && (
        <div className="demo-badge">
          {t('app.demoMode')}
          <button type="button" className="mac-btn" onClick={resetAllData}>
            {t('app.leaveTheDemo')}
          </button>
        </div>
      )}
      {sidebarOpen && (
        <Sidebar
          onOpenAddressBook={addressBookManager.show}
          accounts={accounts}
          messages={messages}
          unreadCounts={unreadCounts}
          // Con la Rubrica aperta nessuna casella risulta scelta.
          activeMailbox={addressBookManager.open ? ('' as MailboxId) : activeMailbox}
          activeAccountId={activeAccountId}
          windowControlsStyle={settings.windowControlsStyle}
          iconPack={settings.iconPack}
          customIcons={settings.customIcons}
          activity={activity}
          onWindowControl={handleWindowControl}
          onCollapseSidebar={() => setSidebarOpen(false)}
          addressBookOpen={addressBookManager.open}
          onSelectMailbox={(mailbox, accountId) => {
            addressBookManager.hide();
            setActiveMailbox(mailbox);
            setActiveAccountId(accountId);
          }}
          onMailboxContextMenu={openMailboxContextMenu}
          folders={folders}
          onNewFolder={newFolder}
          onSectionContextMenu={openSectionContextMenu}
          outboxCount={outbox.messages.length}
          smartMailboxes={settings.smartMailboxes.filter(
            (b) => !settings.smartFolders.some((f) => f.id === b.folderId)
          )}
          smartFolders={
            <SmartFolders
              folders={settings.smartFolders}
              boxes={settings.smartMailboxes}
              active={activeMailbox}
              onSelect={openBox}
              onBoxMenu={(e, id) => openMailboxContextMenu(e, id, null)}
              onFolderMenu={(e, folderId) => {
                e.preventDefault();
                setContextMenu({
                  x: e.clientX,
                  y: e.clientY,
                  items: [
                    {
                      label: t('smart.deleteFolder'),
                      danger: true,
                      onClick: () =>
                        setSettings((s) => ({
                          ...s,
                          smartFolders: s.smartFolders.filter((f) => f.id !== folderId),
                          smartMailboxes: s.smartMailboxes.map((b) =>
                            b.folderId === folderId ? { ...b, folderId: undefined } : b
                          ),
                        })),
                    },
                  ],
                });
              }}
            />
          }
          onNewSmartMailbox={newSmartMailbox}
            extraFavorites={favoriteBoxes(settings.favoriteMailboxes, allFolders)}
            onAddFavorite={
              canBeFavorite(activeMailbox) && !settings.favoriteMailboxes.includes(activeMailbox)
                ? () => toggleFavorite(activeMailbox)
                : undefined
            }
        />
      )}

      <div className="main-area">
        {extra.tabs.tabs.length > 1 && (
          <TabBar
            tabs={extra.tabs.tabs.map((t) => ({
              id: t.id,
              label: boxOptions.find((b) => b.id === t.place.mailbox)?.label ?? 'Casella',
            }))}
            active={extra.tabs.active}
            onSelect={extra.tabs.select}
            onClose={extra.tabs.close}
          />
        )}
        <div
          className={`content-panes ${settings.columnLayout ? 'columns' : ''} ${
            settings.columnLayout && settings.sidePreview ? 'side' : ''
          }`}
        >
          {addressBookManager.open ? (
            <AddressBookPanel
              sidebarOpen={sidebarOpen}
              onExpandSidebar={() => setSidebarOpen(true)}
              windowControlsStyle={settings.windowControlsStyle}
              onWindowControl={handleWindowControl}
              contacts={settings.contacts}
              books={saveContact.destinations}
              onAdd={saveContact.save}
              onUpdate={addressBookManager.update}
              onRemove={addressBookManager.remove}
              onClose={addressBookManager.hide}
            />
          ) : (
            <>
          <MessageList
            title={activeMailboxTitle}
            messages={shownRows}
            selectedIds={effectiveSelectedIds}
            sidebarOpen={sidebarOpen}
            windowControlsStyle={settings.windowControlsStyle}
            filterUnread={filterUnread}
            boldUnread={settings.boldUnread}
            previewLines={settings.previewLines}
          details={{
            dateTime: settings.listDateTime,
            toCc: settings.listToCc,
            size: settings.listSize,
            photo: settings.listPhoto,
          }}
          ownAddresses={new Set(accounts.map((a) => addressKey(a.email)))}
          highlighted={settings.highlightThreads ? new Set(related.map((m) => m.id)) : undefined}
          bar={
            <>
              {settings.favoritesBar && (
                <FavoritesBar
                  boxes={[
                    ...mailboxes().filter((b) => b.section === 'favorites'),
                    ...favoriteBoxes(settings.favoriteMailboxes, allFolders),
                  ]}
                  active={activeMailbox}
                  counts={unreadCounts}
                  onSelect={openBox}
                />
              )}
              {settings.showCategories && (
                <FavoritesBar
                  boxes={categoryBoxes()}
                  active={(category ?? 'all') as MailboxId}
                  counts={{}}
                  onSelect={(id) => setCategory((id as string) === 'all' ? null : (id as unknown as Category))}
                />
              )}
            </>
          }
            onWindowControl={handleWindowControl}
            onExpandSidebar={() => setSidebarOpen(true)}
            onToggleFilter={() => setFilterUnread((v) => !v)}
            onViewOptions={(e) => {
              // Senza, il clic arriverebbe a window e chiuderebbe subito il menu.
              e.stopPropagation();
              const { left, right, bottom } = e.currentTarget.getBoundingClientRect();
              const items = buildViewOptionsMenu(commands, checked);
              setContextMenu((open) => (open ? null : { x: isRtl() ? right : left, y: bottom + 6, items }));
            }}
            hasAccounts={accounts.length > 0}
            syncError={banner}
            syncing={Object.values(syncStatus).some((s) => s.state === 'syncing')}
            onRetrySync={() => {
              setActionError('');
              syncNow();
            }}
            onOpenMessage={editDraft}
            onAddAccount={() => setAddAccountOpen(true)}
            onOpenCompose={() => openCompose()}
            onSelectMessage={openRow}
            onListKeyDown={handleListKeyDown}
            onMessageContextMenu={openMessageContextMenu}
          />

          <SenderTrust.Provider
            value={{
              ...senderTrust(settings, setSettings, (m) => moveRow(m, 'junk', t('action.movingToJunk'))),
              // Entrambi solo crescono: la somma cambia quando cambia uno dei due.
              lesson: lesson + blocklists.revision,
            }}
          >
            <MessageViewer
              windowControlsStyle={settings.windowControlsStyle}
              onWindowControl={handleWindowControl}
              hiddenTools={settings.toolbarVisible ? settings.toolbarHidden : null}
              selectedMessage={selectedMessage}
              selectedCount={activeSelection.length}
              bulkMarkReadLabel={
                shouldMarkRead(activeSelection) ? t('action.markAllRead') : t('action.markAllUnread')
              }
              onBulkMarkRead={() => {
                const seen = shouldMarkRead(activeSelection);
                const all = Array.from(
                  new Map(activeSelection.flatMap((m) => members(m)).map((m) => [m.id, m])).values()
                );
                setRead(all, seen);
              }}
              onBulkArchive={() => moveRows(activeSelection, 'archive', t('action.archivingMessages'))}
              onBulkDelete={() => deleteRows(activeSelection)}
              thread={thread.map((m) => withPriority(m, settings.priorities))}
              onAttachment={handleAttachment}
              onLink={followLink}
              onUnsubscribe={unsubscribe}
              services={backendAvailable() ? messageServices : undefined}
              pdf={backendAvailable() || demoMode ? pdfPreviews : undefined}
              onExpand={(m) => m.unread && setRead([m], true)}
              locate={locateMessage}
              contentSchemes={settings.contentSchemes}
              onContentScheme={(id, scheme) =>
                setSettings((s) => ({ ...s, contentSchemes: withContentScheme(s.contentSchemes, id, scheme) }))
              }
              allMessages={messages}
              searchQuery={searchQuery}
              searchTokens={searchTokens}
              searchScope={searchScope}
              currentMailboxLabel={activeMailboxItem.label}
              onQueryChange={setSearchQuery}
              onTokensChange={setSearchTokens}
              onScopeChange={setSearchScope}
              onSelectSearchResult={(m) => {
                setActiveMailbox(m.mailbox);
                setFilterUnread(false);
                openRow(m);
              }}
              onReply={(all) => selectedMessage && handleReply(selectedMessage, all)}
              onForward={() => selectedMessage && handleForward(selectedMessage)}
              folders={folders[selectedMessage?.accountId ?? ''] ?? []}
              onMoveTo={(target) => activeSelection.length > 0 && moveRows(activeSelection, target)}
              onDelete={() => activeSelection.length > 0 && deleteRows(activeSelection)}
              onToggleFlag={() => activeSelection.length > 0 && toggleFlag(activeSelection)}
              onSetFlagColor={(hex) => activeSelection.length > 0 && setFlagColor(activeSelection, hex)}
            />
          </SenderTrust.Provider>
            </>
          )}
        </div>
      </div>

      {composeState.open && (
        <ComposeModal
          accounts={accounts}
          signatures={settings.signatures}
          defaultSignatureId={
            // Una bozza ha già la firma nel testo.
            composeState.signed
              ? 'none'
              : settings.defaultSignatureMode === 'random' && settings.signatures.length > 0
              ? settings.signatures[0].id
              : settings.defaultSignatureMode
          }
          defaultAccountId={composeState.accountId ?? activeAccountId}
          windowControlsStyle={settings.windowControlsStyle}
          initialTo={composeState.to}
          initialSubject={composeState.subject}
          initialBody={composeState.body}
          initialCc={composeState.cc}
          initialHtml={composeState.html}
          initialAttachments={composeState.attachments}
          initialReplyTo={composeState.replyTo}
          inReplyTo={composeState.inReplyTo}
          references={composeState.references}
          richText={settings.composeFormat !== 'plain'}
          contacts={contacts}
          initialPgp={composeState.pgp}
          fromEncrypted={composeState.fromEncrypted}
          initialBcc={composeState.bcc}
          typing={settings.typing}
          spellLanguage={settings.spellLanguage}
          quote={composeState.quote}
          recipientAttachments={composeState.recipientAttachments}
          onSaveDraft={handleSaveDraft}
          onOpenSignaturesSettings={() => {
            setSettingsTab('firme');
            setSettingsOpen(true);
          }}
          templates={settings.templates}
          onOpenTemplatesSettings={() => {
            setSettingsTab('modelli');
            setSettingsOpen(true);
          }}
          onClose={() => setComposeState({ open: false })}
          onSend={handleSend}
        />
      )}

      {settingsOpen && (
        <SettingsModal
          settings={settings}
          blocklists={blocklists}
          initialTab={settingsTab}
          onChange={setSettings}
          accounts={accounts}
          messages={messages}
          onApplyRule={(rule) => void applyRule(rule)}
          onOpenAddAccount={() => setAddAccountOpen(true)}
          onRemoveAccount={(id) => {
            const acc = accounts.find((a) => a.id === id);
            if (acc?.accountType !== 'POP' || acc.demo) return removeAccount(id);
            // La posta POP può esistere solo qui: serve una conferma.
            setPrompt({
              title: t('app.remove', { description: acc.description }),
              message:
                t('app.messagesOfAPopAccount'),
              confirmLabel: t('settings.remove'),
              onConfirm: () => removeAccount(id),
            });
          }}
          moveTargets={[
            ...(['inbox', 'archive', 'junk', 'trash'] as const).map((id) => ({
              value: id as MailboxId,
              label: mailboxes().find((b) => b.id === id)?.label ?? id,
            })),
            ...accounts.flatMap((a) =>
              (folders[a.id] ?? [])
                .filter((f) => !f.kind && f.selectable)
                .map((f) => ({ value: f.mailbox, label: `${a.description}: ${f.path}` }))
            ),
          ]}
          onUpdateAccount={(acc) =>
            setAccounts((prev) => prev.map((a) => (a.id === acc.id ? acc : a)))
          }
          updater={updater}
          onResetData={resetAllData}
          syncStatus={syncStatus}
          onClose={() => {
            setSettingsOpen(false);
            setSettingsTab('generali');
          }}
        />
      )}

      {addAccountOpen && (
        <AddAccountModal
          accounts={accounts}
          windowControlsStyle={settings.windowControlsStyle}
          onClose={() => setAddAccountOpen(false)}
          onAdd={(acc) => {
            setAccounts((prev) => [...prev, acc]);
            setAddAccountOpen(false);
            runActivity(t('app.addingAccountEllipsis', { description: acc.description }), 3);
          }}
        />
      )}

      {pendingUndo && (
        <div className="undo-bar" role="status">
          <span>{t('app.theMessageIsAboutTo')}</span>
          <button type="button" className="mac-btn" onClick={() => takeBack(pendingUndo.id, true)}>
            {t('app.cancelSending')}
          </button>
        </div>
      )}

      {savedPath && (
        <div className="update-card" role="status">
          <div className="update-card-title">{t('app.fileSaved')}</div>
          <div className="update-card-text">{savedPath}</div>
          <div className="update-card-actions">
            <button type="button" className="mac-btn" onClick={() => setSavedPath(null)}>
              {t('reader.close')}
            </button>
          </div>
        </div>
      )}

      {openedFile && (
        <div className="compose-overlay" onMouseDown={() => setOpenedFile(null)}>
          <div className="assistant-window opened-file" onMouseDown={(e) => e.stopPropagation()}>
            <ThreadMessage
              message={openedFile}
              open
              showSubject
              onLink={followLink}
              onUnsubscribe={unsubscribe}
            />
            <div className="assistant-footer">
              <button type="button" className="mac-btn primary" onClick={() => setOpenedFile(null)}>
                {t('reader.close')}
              </button>
            </div>
          </div>
        </div>
      )}

      {smartDraft && (
        <SmartMailboxDialog
          mailbox={smartDraft}
          onClose={() => setSmartDraft(null)}
          onSave={(box) => {
            setSettings((s) => ({
              ...s,
              smartMailboxes: s.smartMailboxes.some((b) => b.id === box.id)
                ? s.smartMailboxes.map((b) => (b.id === box.id ? box : b))
                : [...s.smartMailboxes, box],
            }));
            setSmartDraft(null);
          }}
        />
      )}

      <ExtendedDialogs
        dialog={extra.dialog}
        boxes={boxOptions}
        related={related}
        settings={settings}
        setSettings={setSettings}
        onOpenBox={openBox}
        onFavorite={toggleFavorite}
        onOpenMessage={(m) => {
          setActiveMailbox(m.mailbox);
          setFilterUnread(false);
          openRow(m);
        }}
        onClose={() => extra.setDialog(null)}
      />

      <MenuDialogs
        dialog={menuDialog}
        version={APP_VERSION}
        accounts={accounts}
        activity={activity}
        syncStatus={syncStatus}
        diagnose={diagnose}
        recipients={recipients}
        newsletters={newsletterPage}
        isContact={(email) => saveContact.destinations.every((d) => saveContact.isSaved(d.value, email))}
        onAddContact={(r) => saveContact.ask(r.name, r.email)}
        onForgetRecipient={(r) =>
          setSettings((s) => ({
            ...s,
            forgottenRecipients: { ...s.forgottenRecipients, [addressKey(r.email)]: Date.now() },
          }))
        }
        onRemind={remind}
        onClose={() => setMenuDialog(null)}
      />

      <UpdateCard updater={updater} />

      {prompt && <PromptDialog {...prompt} onClose={() => setPrompt(null)} />}

      {contextMenu && (
        <ContextMenu
          x={contextMenu.x}
          y={contextMenu.y}
          items={contextMenu.items}
          onClose={() => setContextMenu(null)}
        />
      )}

      {editingSender && (
        <ContactDialog
          heading={t('account.editContact')}
          initial={editingSender}
          book={LOCAL_BOOK}
          isSaved={saveContact.isSaved}
          onSave={async (_book, contact, photo) => {
            await addressBookManager.updateLocal(editingSender, contact, photo);
            setEditingSender(null);
          }}
          onClose={() => setEditingSender(null)}
        />
      )}

      {saveContact.pending && (
        <ContactDialog
          heading={t('app.addToContacts')}
          initial={saveContact.pending}
          destinations={saveContact.destinations}
          book={saveContact.destinations[0].value}
          isSaved={saveContact.isSaved}
          onSave={saveContact.save}
          onClose={saveContact.cancel}
        />
      )}
    </div>
    </SenderPhotos.Provider>
    </WindowControlsSideProvider>
    </AppIconsProvider>
  );
}

/** Carica il profilo salvato prima di montare l'interfaccia. */
export function App() {
  const [initial, setInitial] = useState<Profile | null>(null);
  useEffect(() => {
    loadProfile().then(setInitial);
  }, []);
  if (!initial) return <div className="mail-shell" />;
  return <MailApp initial={initial} />;
}

export default App;
