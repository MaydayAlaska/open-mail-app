import React, { useEffect, useMemo, useState } from 'react';
import { getCurrentWindow } from '@tauri-apps/api/window';
import { MAILBOXES } from './data/mailboxes';
import { DEFAULT_SETTINGS } from './data/defaults';
import { Onboarding, OnboardingResult } from './components/Onboarding';
import { DEMO_ACCOUNTS, DEMO_MESSAGES, DEMO_SIGNATURES } from './data/demoMail';
import { loadProfile, Profile } from './utils/storage';
import { useMailSync } from './hooks/useMailSync';
import { backendAvailable, forgetPassword, sendMail } from './utils/mailBackend';
import { usePersistedProfile } from './hooks/usePersistedProfile';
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
import { useTheme } from './hooks/useTheme';
import { useMailFilter } from './hooks/useMailFilter';
import { useMailActions } from './hooks/useMailActions';
import { fullDate } from './utils/dates';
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

function MailApp({ initial }: { initial: Profile }) {
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [settingsTab, setSettingsTab] = useState<PrefTab>('generali');
  const [addAccountOpen, setAddAccountOpen] = useState(false);
  const [accounts, setAccounts] = useState<MailAccount[]>(initial.accounts);
  const [activeAccountId, setActiveAccountId] = useState<string | null>(null);
  const [settings, setSettings] = useState<MailSettings>(initial.settings);
  const [onboardingCompleted, setOnboardingCompleted] = useState(initial.onboardingCompleted);
  // In modalità demo nulla viene scritto su disco: al riavvio si torna alla configurazione.
  const [demoMode, setDemoMode] = useState(false);
  usePersistedProfile({ accounts, settings, onboardingCompleted }, 400, !demoMode);

  const theme = useTheme(settings.theme);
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
  }>({ open: false });

  const { status: syncStatus, syncNow } = useMailSync({
    accounts,
    setMessages,
    frequency: settings.checkFrequency,
  });
  const syncError = Object.values(syncStatus).find((s) => s.state === 'error')?.message;

  const { unreadCounts, visibleMessages } = useMailFilter({
    messages,
    activeMailbox,
    activeAccountId,
    filterUnread,
    searchQuery,
    searchTokens,
    searchScope,
  });

  const {
    selectMessage,
    moveMessage,
    copyMessage,
    toggleUnread,
    toggleMuted,
    toggleFlag,
    setFlagColor,
    sendMessage,
  } = useMailActions({ setMessages, setSelectedId, runActivity });

  const selectedMessage = useMemo(
    () => visibleMessages.find((m) => m.id === selectedId) ?? visibleMessages[0] ?? null,
    [visibleMessages, selectedId]
  );

  const activeMailboxItem = MAILBOXES.find((b) => b.id === activeMailbox)!;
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
    setMessages(DEMO_MESSAGES);
    setSelectedId(DEMO_MESSAGES[0]?.id ?? null);
    setSettings((s) => ({
      ...s,
      signatures: DEMO_SIGNATURES,
      defaultSignatureMode: DEMO_SIGNATURES[0].id,
    }));
    setOnboardingCompleted(true);
  };

  const removeAccount = (id: string) => {
    const removed = accounts.find((a) => a.id === id);
    if (removed && !removed.demo && backendAvailable()) void forgetPassword(id).catch(() => {});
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
    }
    setAccounts([]);
    setMessages([]);
    setSettings(DEFAULT_SETTINGS);
    setActiveAccountId(null);
    setActiveMailbox('inbox');
    setSelectedId(null);
    setDemoMode(false);
    setOnboardingCompleted(false);
    setSettingsOpen(false);
  };

  const openCompose = (state: { to?: string; subject?: string; body?: string } = {}) => {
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
      if (!backendAvailable()) return 'L’invio è disponibile solo nell’app desktop.';
      if (payload.attachments.length > 0)
        return 'Gli allegati non sono ancora supportati nell’invio: rimuovili per inviare.';
      if (payload.scheduledLabel) return 'L’invio programmato non è ancora supportato.';
      try {
        await sendMail(payload);
      } catch (err) {
        return err instanceof Error ? err.message : String(err);
      }
    }
    sendMessage(payload);
    setComposeState({ open: false });
    return null;
  };

  const handleReply = (all: boolean) => {
    if (!selectedMessage) return;
    openCompose({
      to: all
        ? [selectedMessage.fromEmail, ...(selectedMessage.cc ?? [])].join(', ')
        : selectedMessage.fromEmail,
      subject: selectedMessage.subject.startsWith('Re:')
        ? selectedMessage.subject
        : `Re: ${selectedMessage.subject}`,
      body: `\n\nIl giorno ${fullDate(selectedMessage.date)}, ${selectedMessage.fromName} ha scritto:\n> ${selectedMessage.body.replace(/\n/g, '\n> ')}`,
    });
  };

  const handleForward = () => {
    if (!selectedMessage) return;
    openCompose({
      to: '',
      subject: `Fwd: ${selectedMessage.subject}`,
      body: `\n\n---------- Messaggio inoltrato ----------\nDa: ${selectedMessage.fromName} <${selectedMessage.fromEmail}>\nOggetto: ${selectedMessage.subject}\n\n${selectedMessage.body}`,
    });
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
        onToggleUnread: toggleUnread,
        onToggleMuted: toggleMuted,
        onSetFlag: setFlagColor,
        onMove: moveMessage,
        onCopy: copyMessage,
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
        onSync: () => {
          runActivity(`Sincronizzo “${accounts.find((a) => a.id === activeAccountId)?.description ?? 'tutti gli account'}”`, 4);
          syncNow(activeAccountId);
        },
        onExport: () => runActivity('Esporto casella di posta…', 4),
        onEmptyJunk: () => {
          runActivity('Elimino posta indesiderata…', 2);
          setMessages((prev) => prev.filter((m) => m.mailbox !== 'junk'));
        },
        onEmptyTrash: () => {
          runActivity('Elimino Cestino…', 3);
          setMessages((prev) => prev.filter((m) => m.mailbox !== 'trash'));
        },
        onOpenSettings: () => setSettingsOpen(true),
        onOpenAddAccount: () => setAddAccountOpen(true),
      }),
    });
  };

  if (!onboardingCompleted) {
    return (
      <div className="mail-shell" data-theme={theme}>
        <Onboarding
          theme={settings.theme}
          onThemeChange={(t) => setSettings((s) => ({ ...s, theme: t }))}
          windowControlsStyle={settings.windowControlsStyle}
          onWindowControl={handleWindowControl}
          onFinish={finishOnboarding}
          onSkip={() => setOnboardingCompleted(true)}
          onStartDemo={startDemo}
        />
      </div>
    );
  }

  return (
    <div className="mail-shell" data-theme={theme}>
      {demoMode && (
        <div className="demo-badge">
          Modalità demo
          <button type="button" className="mac-btn" onClick={resetAllData}>
            Esci dalla demo
          </button>
        </div>
      )}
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
            hasAccounts={accounts.length > 0}
            syncError={syncError}
            onRetrySync={() => syncNow()}
            onAddAccount={() => setAddAccountOpen(true)}
            onOpenCompose={() => openCompose()}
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
            onMoveTo={(target) => selectedMessage && moveMessage(selectedMessage, target)}
            onToggleFlag={() => selectedMessage && toggleFlag(selectedMessage)}
            onSetFlagColor={(hex) => selectedMessage && setFlagColor(selectedMessage, hex)}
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
          onRemoveAccount={removeAccount}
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
