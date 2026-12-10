import React, { useMemo, useState } from 'react';
import { getCurrentWindow } from '@tauri-apps/api/window';
import { INITIAL_MESSAGES, MAILBOXES } from './data/mockMail';
import { EmailMessage, MailboxId } from './types';
import { ComposeModal } from './components/ComposeModal';
import { SettingsModal, MailSettings, PrefTab } from './components/SettingsModal';
import { ContextMenu, ContextMenuEntry } from './components/ContextMenu';
import { SearchToken } from './components/SearchBar';
import { AddAccountModal, MailAccount } from './components/AddAccountModal';
import { Sidebar } from './components/Sidebar';
import { MessageList } from './components/MessageList';
import { MessageViewer } from './components/MessageViewer';
import { useActivity } from './hooks/useActivity';
import {
  buildMailboxContextMenu,
  buildMessageContextMenu,
} from './utils/contextMenuBuilders';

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

export function App() {
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [settingsTab, setSettingsTab] = useState<PrefTab>('generali');
  const [addAccountOpen, setAddAccountOpen] = useState(false);
  const [accounts, setAccounts] = useState<MailAccount[]>([
    {
      id: 'acc-icloud',
      provider: 'icloud',
      name: 'Loris',
      email: 'loris@icloud.com',
      description: 'iCloud',
      accountType: 'IMAP',
      incomingServer: 'imap.mail.me.com',
      outgoingServer: 'smtp.mail.me.com',
    },
    {
      id: 'acc-google',
      provider: 'google',
      name: 'Loris',
      email: 'loris.work@gmail.com',
      description: 'Google',
      accountType: 'IMAP',
      incomingServer: 'imap.gmail.com',
      outgoingServer: 'smtp.gmail.com',
    },
  ]);
  const [activeAccountId, setActiveAccountId] = useState<string | null>(null);
  const [settings, setSettings] = useState<MailSettings>({
    checkFrequency: 'auto',
    followUpSuggestions: true,
    mailDrop: true,
    boldUnread: true,
    smartAddresses: true,
    previewLines: 2,
    newestOnTop: true,
    messageFont: 'SF Pro / Inter',
    monoFont: 'SF Mono / Menlo',
    useMonoForPlain: false,
    colorQuotedText: true,
    composeFormat: 'rtf',
    undoSendDelay: '10s',
    linkPreviews: true,
    theme: 'system',
    windowControlsStyle: 'apple',
    iconPack: 'lucide',
    customIcons: {},
    includeBetaUpdates: true,
    signatures: [
      {
        id: 'sig-1',
        accountId: 'all',
        name: 'Personale',
        content: 'Un saluto,\nLoris',
      },
    ],
    defaultSignatureMode: 'sig-1',
    signatureUseDefaultFont: false,
    signatureBeforeQuote: true,
  });

  const [systemPrefersDark, setSystemPrefersDark] = useState(() =>
    window.matchMedia('(prefers-color-scheme: dark)').matches
  );

  React.useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (e: MediaQueryListEvent) => setSystemPrefersDark(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const theme: 'dark' | 'light' =
    settings.theme === 'system' ? (systemPrefersDark ? 'dark' : 'light') : settings.theme;

  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [contextMenu, setContextMenu] = useState<{
    x: number;
    y: number;
    items: ContextMenuEntry[];
  } | null>(null);
  const { activity, runActivity } = useActivity();

  React.useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  React.useEffect(() => {
    const preventDefaultContext = (e: MouseEvent) => e.preventDefault();
    window.addEventListener('contextmenu', preventDefaultContext);
    return () => window.removeEventListener('contextmenu', preventDefaultContext);
  }, []);

  const [activeMailbox, setActiveMailbox] = useState<MailboxId>('inbox');
  const [messages, setMessages] = useState<EmailMessage[]>(INITIAL_MESSAGES);
  const [selectedId, setSelectedId] = useState<string | null>(INITIAL_MESSAGES[0].id);
  const [filterUnread, setFilterUnread] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchTokens, setSearchTokens] = useState<SearchToken[]>([]);
  const [searchScope, setSearchScope] = useState<'current' | 'all'>('current');
  const [composeState, setComposeState] = useState<{
    open: boolean;
    to?: string;
    subject?: string;
    body?: string;
  }>({ open: false });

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
        else if (activeMailbox === 'smart_today' && !m.dateLabel.includes(':')) return false;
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
  }, [messages, activeMailbox, activeAccountId, filterUnread, searchQuery, searchTokens, searchScope, isSearching]);

  const selectedMessage = useMemo(
    () => visibleMessages.find((m) => m.id === selectedId) ?? visibleMessages[0] ?? null,
    [visibleMessages, selectedId]
  );

  const activeAccount = accounts.find((a) => a.id === activeAccountId) ?? null;
  const sender = activeAccount ?? accounts[0];

  const activeMailboxItem = MAILBOXES.find((b) => b.id === activeMailbox)!;
  const activeMailboxTitle = activeAccount
    ? `${activeMailboxItem.label} – ${activeAccount.description}`
    : activeMailboxItem.label;

  const selectMessage = (msg: EmailMessage) => {
    setSelectedId(msg.id);
    if (msg.unread) {
      setMessages((prev) => prev.map((m) => (m.id === msg.id ? { ...m, unread: false } : m)));
    }
  };

  const moveSelectedTo = (target: MailboxId) => {
    if (!selectedMessage) return;
    const labelMap: Record<string, string> = {
      archive: 'Archivio messaggi',
      trash: 'Elimino messaggi',
      junk: 'Sposto in Indesiderati',
    };
    runActivity(labelMap[target] || 'Spostamento messaggi', 2);
    setMessages((prev) =>
      prev.map((m) => (m.id === selectedMessage.id ? { ...m, mailbox: target } : m))
    );
  };

  const toggleFlagSelected = () => {
    if (!selectedMessage) return;
    setMessages((prev) =>
      prev.map((m) => (m.id === selectedMessage.id ? { ...m, flagged: !m.flagged } : m))
    );
  };

  const handleReply = (all: boolean) => {
    if (!selectedMessage) return;
    setComposeState({
      open: true,
      to: all
        ? [selectedMessage.fromEmail, ...(selectedMessage.cc ?? [])].join(', ')
        : selectedMessage.fromEmail,
      subject: selectedMessage.subject.startsWith('Re:')
        ? selectedMessage.subject
        : `Re: ${selectedMessage.subject}`,
      body: `\n\nIl giorno ${selectedMessage.fullDate}, ${selectedMessage.fromName} ha scritto:\n> ${selectedMessage.body.replace(/\n/g, '\n> ')}`,
    });
  };

  const handleForward = () => {
    if (!selectedMessage) return;
    setComposeState({
      open: true,
      to: '',
      subject: `Fwd: ${selectedMessage.subject}`,
      body: `\n\n---------- Messaggio inoltrato ----------\nDa: ${selectedMessage.fromName} <${selectedMessage.fromEmail}>\nOggetto: ${selectedMessage.subject}\n\n${selectedMessage.body}`,
    });
  };

  const splitAddresses = (list: string) =>
    list.split(',').map((a) => a.trim()).filter(Boolean);

  const handleSend = (payload: {
    fromAccount: MailAccount;
    to: string;
    cc: string;
    bcc: string;
    replyTo: string;
    priority: 'normal' | 'high' | 'low';
    subject: string;
    body: string;
    attachments: { name: string; size: string; type: 'pdf' | 'image' | 'zip' | 'doc' }[];
    scheduledLabel?: string;
  }) => {
    runActivity(payload.scheduledLabel ? 'Salvo in Bozze…' : 'Invio…', 3);
    const newMsg: EmailMessage = {
      id: `msg-${Date.now()}`,
      accountId: payload.fromAccount.id,
      mailbox: payload.scheduledLabel ? 'drafts' : 'sent',
      fromName: payload.fromAccount.name,
      fromEmail: payload.fromAccount.email,
      to: splitAddresses(payload.to),
      cc: splitAddresses(payload.cc),
      bcc: splitAddresses(payload.bcc),
      replyTo: payload.replyTo || undefined,
      priority: payload.priority === 'normal' ? undefined : payload.priority,
      subject: payload.subject,
      preview: payload.body.slice(0, 90),
      body: payload.body,
      dateLabel: payload.scheduledLabel ? 'Non inviata' : 'Adesso',
      fullDate: payload.scheduledLabel
        ? `Non inviata · prevista: ${payload.scheduledLabel}`
        : '11 dicembre 2026',
      unread: false,
      flagged: false,
      attachments: payload.attachments.length > 0 ? payload.attachments : undefined,
    };
    setMessages((prev) => [newMsg, ...prev]);
    setComposeState({ open: false });
  };

  const openMessageContextMenu = (e: React.MouseEvent, msg: EmailMessage) => {
    e.preventDefault();
    setSelectedId(msg.id);
    setContextMenu({
      x: e.clientX,
      y: e.clientY,
      items: buildMessageContextMenu(msg, {
        onOpen: selectMessage,
        onReply: handleReply,
        onForward: handleForward,
        onToggleUnread: (m) =>
          setMessages((prev) =>
            prev.map((x) => (x.id === m.id ? { ...x, unread: !x.unread } : x))
          ),
        onToggleMuted: (m) =>
          setMessages((prev) =>
            prev.map((x) => (x.id === m.id ? { ...x, muted: !x.muted } : x))
          ),
        onSetFlag: (m, hex) =>
          setMessages((prev) =>
            prev.map((x) =>
              x.id === m.id ? { ...x, flagged: hex !== null, flagColor: hex ?? undefined } : x
            )
          ),
        onMove: (m, target, label) => {
          runActivity(label, 2);
          setMessages((prev) =>
            prev.map((x) => (x.id === m.id ? { ...x, mailbox: target } : x))
          );
        },
        onCopy: (m, target) => {
          runActivity('Copio messaggi', 2);
          setMessages((prev) => [{ ...m, id: `msg-${Date.now()}`, mailbox: target }, ...prev]);
        },
        onApplyRules: () => runActivity('Applico regole…', 3),
      }),
    });
  };

  const openMailboxContextMenu = (e: React.MouseEvent, boxId: MailboxId) => {
    e.preventDefault();
    setContextMenu({
      x: e.clientX,
      y: e.clientY,
      items: buildMailboxContextMenu(boxId, {
        onMarkAllRead: (id) =>
          setMessages((prev) =>
            prev.map((m) => (m.mailbox === id ? { ...m, unread: false } : m))
          ),
        onSync: () => runActivity('Sincronizzo “iCloud”', 4),
        onExport: () => runActivity('Esporto casella di posta…', 4),
        onEmptyJunk: () => {
          runActivity('Elimino posta indesiderata…', 2);
          setMessages((prev) => prev.filter((m) => m.mailbox !== 'junk'));
        },
        onEmptyTrash: () => {
          runActivity('Elimino Cestino per l’account “iCloud”', 3);
          setMessages((prev) => prev.filter((m) => m.mailbox !== 'trash'));
        },
        onOpenSettings: () => setSettingsOpen(true),
        onOpenAddAccount: () => setAddAccountOpen(true),
      }),
    });
  };

  return (
    <div className="mail-shell" data-theme={theme}>
      {sidebarOpen && (
        <Sidebar
          accounts={accounts}
          messages={messages}
          unreadCounts={unreadCounts}
          activeMailbox={activeMailbox}
          activeAccountId={activeAccountId}
          windowControlsStyle={settings.windowControlsStyle}
          iconPack={settings.iconPack}
          customIcons={settings.customIcons}
          activity={activity}
          onWindowControl={handleWindowControl}
          onCollapseSidebar={() => setSidebarOpen(false)}
          onSelectMailbox={(mailbox, accountId) => {
            setActiveMailbox(mailbox);
            setActiveAccountId(accountId);
          }}
          onMailboxContextMenu={openMailboxContextMenu}
          onRunActivity={runActivity}
        />
      )}

      <div className="main-area">
        <div className="content-panes">
          <MessageList
            title={activeMailboxTitle}
            messages={visibleMessages}
            selectedId={selectedMessage?.id ?? null}
            sidebarOpen={sidebarOpen}
            windowControlsStyle={settings.windowControlsStyle}
            filterUnread={filterUnread}
            boldUnread={settings.boldUnread}
            previewLines={settings.previewLines}
            onWindowControl={handleWindowControl}
            onExpandSidebar={() => setSidebarOpen(true)}
            onToggleFilter={() => setFilterUnread((v) => !v)}
            onOpenSettings={() => setSettingsOpen(true)}
            onOpenCompose={() => setComposeState({ open: true })}
            onSelectMessage={selectMessage}
            onMessageContextMenu={openMessageContextMenu}
          />

          <MessageViewer
            selectedMessage={selectedMessage}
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
              selectMessage(m);
            }}
            onReply={handleReply}
            onForward={handleForward}
            onMoveTo={moveSelectedTo}
            onToggleFlag={toggleFlagSelected}
            onSetFlagColor={(hex) => {
              if (!selectedMessage) return;
              setMessages((prev) =>
                prev.map((m) =>
                  m.id === selectedMessage.id
                    ? { ...m, flagged: hex !== null, flagColor: hex ?? undefined }
                    : m
                )
              );
            }}
          />
        </div>
      </div>

      {composeState.open && (
        <ComposeModal
          accounts={accounts}
          signatures={settings.signatures}
          defaultSignatureId={
            settings.defaultSignatureMode === 'random' && settings.signatures.length > 0
              ? settings.signatures[0].id
              : settings.defaultSignatureMode
          }
          defaultAccountId={activeAccountId}
          windowControlsStyle={settings.windowControlsStyle}
          initialTo={composeState.to}
          initialSubject={composeState.subject}
          initialBody={composeState.body}
          onOpenSignaturesSettings={() => {
            setSettingsTab('firme');
            setSettingsOpen(true);
          }}
          onClose={() => setComposeState({ open: false })}
          onSend={handleSend}
        />
      )}

      {settingsOpen && (
        <SettingsModal
          settings={settings}
          initialTab={settingsTab}
          onChange={setSettings}
          accounts={accounts}
          onOpenAddAccount={() => setAddAccountOpen(true)}
          onRemoveAccount={(id) =>
            setAccounts((prev) => (prev.length > 1 ? prev.filter((a) => a.id !== id) : prev))
          }
          onClose={() => {
            setSettingsOpen(false);
            setSettingsTab('generali');
          }}
        />
      )}

      {addAccountOpen && (
        <AddAccountModal
          onClose={() => setAddAccountOpen(false)}
          onAdd={(acc) => {
            setAccounts((prev) => [...prev, acc]);
            setAddAccountOpen(false);
            runActivity(`Aggiungo account “${acc.description}”…`, 3);
          }}
        />
      )}

      {contextMenu && (
        <ContextMenu
          x={contextMenu.x}
          y={contextMenu.y}
          items={contextMenu.items}
          onClose={() => setContextMenu(null)}
        />
      )}
    </div>
  );
}

export default App;
