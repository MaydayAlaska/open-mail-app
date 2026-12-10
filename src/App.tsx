import React, { useMemo, useState } from 'react';
import { getCurrentWindow } from '@tauri-apps/api/window';
import {
  Archive,
  ChevronDown,
  ChevronRight,
  Flag,
  FolderInput,
  Forward,
  ListFilter,
  MoreHorizontal,
  PanelLeft,
  Paperclip,
  Plus,
  Reply,
  ReplyAll,
  SquarePen,
  Trash2,
  XOctagon,
} from 'lucide-react';
import { INITIAL_MESSAGES, MAILBOXES } from './data/mockMail';
import { EmailMessage, MailboxId } from './types';
import { ComposeModal } from './components/ComposeModal';
import { SettingsModal, MailSettings } from './components/SettingsModal';
import { ContextMenu, ContextMenuEntry } from './components/ContextMenu';
import { WindowControls } from './components/WindowControls';
import { SearchBar, SearchToken } from './components/SearchBar';
import { AddAccountModal, MailAccount } from './components/AddAccountModal';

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
  const [collapsedSections, setCollapsedSections] = useState<Record<string, boolean>>({});
  const [inboxExpanded, setInboxExpanded] = useState(false);

  const toggleSection = (key: string) => {
    setCollapsedSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };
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
    theme: 'light',
    windowControlsStyle: 'apple',
    includeBetaUpdates: true,
  });
  const theme = settings.theme;
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [contextMenu, setContextMenu] = useState<{
    x: number;
    y: number;
    items: ContextMenuEntry[];
  } | null>(null);
  const [activity, setActivity] = useState<{
    title: string;
    current: number;
    total: number;
  } | null>(null);
  const activityTimerRef = React.useRef<number | null>(null);

  const runActivity = React.useCallback((title: string, total = 3) => {
    if (activityTimerRef.current) {
      window.clearInterval(activityTimerRef.current);
    }
    let step = 1;
    setActivity({ title, current: 1, total });
    activityTimerRef.current = window.setInterval(() => {
      step += 1;
      if (step <= total) {
        setActivity({ title, current: step, total });
      } else {
        if (activityTimerRef.current) window.clearInterval(activityTimerRef.current);
        activityTimerRef.current = null;
        setActivity(null);
      }
    }, 450);
  }, []);

  React.useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  React.useEffect(() => {
    const preventDefaultContext = (e: MouseEvent) => {
      e.preventDefault();
    };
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
  }, [messages, activeMailbox, filterUnread, searchQuery, searchTokens, searchScope, isSearching]);

  const selectedMessage = useMemo(
    () => visibleMessages.find((m) => m.id === selectedId) ?? visibleMessages[0] ?? null,
    [visibleMessages, selectedId]
  );

  const activeMailboxItem = MAILBOXES.find((b) => b.id === activeMailbox)!;
  const activeAccount = accounts.find((a) => a.id === activeAccountId) ?? null;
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

  const handleSend = (to: string, subject: string, body: string) => {
    runActivity('Invio…', 3);
    const newMsg: EmailMessage = {
      id: `msg-${Date.now()}`,
      mailbox: 'sent',
      fromName: 'Loris',
      fromEmail: 'loris@icloud.com',
      to: [to],
      subject,
      preview: body.slice(0, 90),
      body,
      dateLabel: 'Adesso',
      fullDate: '10 dicembre 2026',
      unread: false,
      flagged: false,
    };
    setMessages((prev) => [newMsg, ...prev]);
    setComposeState({ open: false });
  };

  const openMessageContextMenu = (e: React.MouseEvent, msg: EmailMessage) => {
    e.preventDefault();
    setSelectedId(msg.id);

    const moveTargets: MailboxId[] = ['inbox', 'archive', 'junk', 'trash', 'drafts'];
    const moveSubmenu: ContextMenuEntry[] = moveTargets.map((target) => ({
      label: MAILBOXES.find((b) => b.id === target)?.label || target,
      onClick: () => {
        runActivity('Spostamento messaggi', 3);
        setMessages((prev) =>
          prev.map((m) => (m.id === msg.id ? { ...m, mailbox: target } : m))
        );
      },
    }));

    const copySubmenu: ContextMenuEntry[] = moveTargets.map((target) => ({
      label: MAILBOXES.find((b) => b.id === target)?.label || target,
      onClick: () => {
        runActivity('Copio messaggi', 2);
        setMessages((prev) => [
          { ...msg, id: `msg-${Date.now()}`, mailbox: target },
          ...prev,
        ]);
      },
    }));

    setContextMenu({
      x: e.clientX,
      y: e.clientY,
      items: [
        { label: 'Apri', onClick: () => selectMessage(msg) },
        { label: 'Rispondi', onClick: () => handleReply(false) },
        { label: 'Rispondi a tutti', onClick: () => handleReply(true) },
        { label: 'Inoltra', onClick: handleForward },
        { label: 'Inoltra come allegato', onClick: handleForward },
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
          onClick: () =>
            setMessages((prev) =>
              prev.map((m) => (m.id === msg.id ? { ...m, unread: !m.unread } : m))
            ),
        },
        {
          label: 'Sposta in Indesiderati',
          onClick: () => {
            runActivity('Sposto in Indesiderati', 2);
            setMessages((prev) =>
              prev.map((m) => (m.id === msg.id ? { ...m, mailbox: 'junk' } : m))
            );
          },
        },
        {
          label: msg.muted ? 'Attiva notifiche' : 'Disattiva notifiche',
          onClick: () =>
            setMessages((prev) =>
              prev.map((m) => (m.id === msg.id ? { ...m, muted: !m.muted } : m))
            ),
        },
        {
          label: 'Elimina',
          danger: true,
          onClick: () => {
            runActivity('Elimino messaggi', 2);
            setMessages((prev) =>
              prev.map((m) => (m.id === msg.id ? { ...m, mailbox: 'trash' } : m))
            );
          },
        },
        { divider: true },
        {
          type: 'flags',
          label: 'Contrassegno:',
          activeFlagColor: msg.flagged ? msg.flagColor || '#ff9f0a' : undefined,
          onSelectFlag: (hex) =>
            setMessages((prev) =>
              prev.map((m) =>
                m.id === msg.id
                  ? { ...m, flagged: hex !== null, flagColor: hex ?? undefined }
                  : m
              )
            ),
        },
        { divider: true },
        {
          label: 'Archivia',
          onClick: () => {
            runActivity('Archivio messaggi', 2);
            setMessages((prev) =>
              prev.map((m) => (m.id === msg.id ? { ...m, mailbox: 'archive' } : m))
            );
          },
        },
        { label: 'Sposta in', submenu: moveSubmenu },
        { label: 'Copia in', submenu: copySubmenu },
        { divider: true },
        { label: 'Applica regole', onClick: () => runActivity('Applico regole…', 3) },
      ],
    });
  };

  const openMailboxContextMenu = (e: React.MouseEvent, boxId: MailboxId) => {
    e.preventDefault();
    setContextMenu({
      x: e.clientX,
      y: e.clientY,
      items: [
        {
          label: 'Segna tutti i messaggi come letti',
          onClick: () =>
            setMessages((prev) =>
              prev.map((m) => (m.mailbox === boxId ? { ...m, unread: false } : m))
            ),
        },
        { label: 'Nuova casella…', onClick: () => {} },
        { label: 'Aggiungi ai preferiti', onClick: () => {} },
        { divider: true },
        { label: 'Sincronizza', onClick: () => runActivity('Sincronizzo “iCloud”', 4) },
        { label: 'Esporta casella di posta…', onClick: () => runActivity('Esporto casella di posta…', 4) },
        { divider: true },
        {
          label: 'Cancella posta indesiderata…',
          onClick: () => {
            runActivity('Elimino posta indesiderata…', 2);
            setMessages((prev) => prev.filter((m) => m.mailbox !== 'junk'));
          },
        },
        {
          label: 'Cancella elementi eliminati…',
          danger: true,
          onClick: () => {
            runActivity('Elimino Cestino per l’account “iCloud”', 3);
            setMessages((prev) => prev.filter((m) => m.mailbox !== 'trash'));
          },
        },
        { divider: true },
        { label: 'Ottieni informazioni account', onClick: () => setSettingsOpen(true) },
        { label: 'Aggiungi account…', onClick: () => setAddAccountOpen(true) },
        { label: 'Impostazioni…', onClick: () => setSettingsOpen(true) },
      ],
    });
  };

  const renderSection = (
    section: 'favorites' | 'icloud' | 'smart',
    title: string,
    accountId: string | null = null
  ) => {
    const sectionKey = `${section}-${accountId ?? 'root'}`;
    const isCollapsed = Boolean(collapsedSections[sectionKey]);
    const boxes =
      section === 'icloud'
        ? MAILBOXES.filter((b) => b.id === 'inbox' || b.section === 'icloud')
        : MAILBOXES.filter((b) => b.section === section);
    return (
      <div className="sidebar-section">
        <div className="sidebar-section-header" onClick={() => toggleSection(sectionKey)}>
          <span className="sidebar-section-title">{title}</span>
          <div className="sidebar-section-actions" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="sidebar-hover-btn"
              title={
                section === 'smart'
                  ? 'Nuova casella smart…'
                  : section === 'favorites'
                  ? 'Aggiungi ai preferiti'
                  : 'Nuova casella…'
              }
              onClick={() => runActivity('Creo nuova casella…', 2)}
            >
              <Plus size={12} />
            </button>
            <button
              type="button"
              className="sidebar-hover-btn"
              title={isCollapsed ? 'Mostra' : 'Nascondi'}
              onClick={() => toggleSection(sectionKey)}
            >
              {isCollapsed ? <ChevronRight size={12} /> : <ChevronDown size={12} />}
            </button>
          </div>
        </div>

        {!isCollapsed &&
          boxes.map((box) => {
            const isActive =
              activeMailbox === box.id &&
              (accountId ? activeAccountId === accountId : activeAccountId === null);
            const count = accountId
              ? messages.filter(
                  (m) => m.unread && m.mailbox === box.id && m.accountId === accountId
                ).length
              : unreadCounts[box.id] || 0;
            const isUnifiedInbox = section === 'favorites' && box.id === 'inbox' && accounts.length > 1;

            return (
              <React.Fragment key={`${accountId ?? 'all'}-${box.id}`}>
                <div
                  className={`sidebar-item ${isActive ? 'active' : ''}`}
                  onClick={() => {
                    setActiveMailbox(box.id);
                    setActiveAccountId(accountId);
                  }}
                  onContextMenu={(e) => openMailboxContextMenu(e, box.id)}
                >
                  {isUnifiedInbox && (
                    <button
                      type="button"
                      className="sidebar-disclosure-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        setInboxExpanded((v) => !v);
                      }}
                      title={inboxExpanded ? 'Comprimi' : 'Espandi'}
                    >
                      {inboxExpanded ? <ChevronDown size={11} /> : <ChevronRight size={11} />}
                    </button>
                  )}
                  <span
                    className="sidebar-icon-mask"
                    style={{
                      WebkitMaskImage: `url(${isActive ? box.iconSelected : box.icon})`,
                      maskImage: `url(${isActive ? box.iconSelected : box.icon})`,
                    }}
                    aria-hidden="true"
                  />
                  <span className="sidebar-item-label">{box.label}</span>
                  <button
                    type="button"
                    className="sidebar-item-more"
                    title="Opzioni casella"
                    onClick={(e) => {
                      e.stopPropagation();
                      openMailboxContextMenu(e, box.id);
                    }}
                  >
                    <MoreHorizontal size={13} />
                  </button>
                  {count > 0 && <span className="sidebar-badge">{count}</span>}
                </div>

                {isUnifiedInbox &&
                  inboxExpanded &&
                  accounts.map((acc) => {
                    const subActive =
                      activeMailbox === 'inbox' && activeAccountId === acc.id;
                    const subCount = messages.filter(
                      (m) => m.unread && m.mailbox === 'inbox' && m.accountId === acc.id
                    ).length;
                    return (
                      <div
                        key={`sub-${acc.id}`}
                        className={`sidebar-item sidebar-subitem ${subActive ? 'active' : ''}`}
                        onClick={() => {
                          setActiveMailbox('inbox');
                          setActiveAccountId(acc.id);
                        }}
                        onContextMenu={(e) => openMailboxContextMenu(e, 'inbox')}
                      >
                        <span
                          className="sidebar-icon-mask"
                          style={{
                            WebkitMaskImage: `url(${subActive ? box.iconSelected : box.icon})`,
                            maskImage: `url(${subActive ? box.iconSelected : box.icon})`,
                          }}
                          aria-hidden="true"
                        />
                        <span className="sidebar-item-label">{acc.description}</span>
                        {subCount > 0 && <span className="sidebar-badge">{subCount}</span>}
                      </div>
                    );
                  })}
              </React.Fragment>
            );
          })}
      </div>
    );
  };

  return (
    <div className="mail-shell" data-theme={theme}>
      {/* Sidebar (Mail2.app) */}
      {sidebarOpen && (
        <aside className="sidebar">
          <div className="sidebar-titlebar" data-tauri-drag-region>
            <WindowControls
              variant={settings.windowControlsStyle}
              onAction={handleWindowControl}
            />
            <button
              className="glass-circle-btn"
              onClick={() => setSidebarOpen(false)}
              title="Nascondi barra laterale"
            >
              <PanelLeft size={15} />
            </button>
          </div>
          <div className="sidebar-scroll">
            {renderSection('favorites', 'Preferiti')}
            {renderSection('smart', 'Caselle smart')}
            {accounts.map((acc) => (
              <React.Fragment key={acc.id}>
                {renderSection('icloud', acc.description, acc.id)}
              </React.Fragment>
            ))}
          </div>
          {activity && (
            <div className="sidebar-activity">
              <div className="activity-track">
                <div
                  className="activity-fill"
                  style={{ width: `${Math.round((activity.current / activity.total) * 100)}%` }}
                />
              </div>
              <div className="activity-title">{activity.title}</div>
              <div className="activity-subtitle">
                {activity.current} di {activity.total}
              </div>
            </div>
          )}
        </aside>
      )}

      {/* Main Content: 2 full-height seamless columns (Message List + Message Viewer) */}
      <div className="main-area">
        <div className="content-panes">
          {/* Column 2: Message List */}
          <section className="message-list-pane">
            <div className="pane-topbar" data-tauri-drag-region>
              {!sidebarOpen && (
                <div className="toolbar-group" style={{ marginRight: 8 }}>
                  <div style={{ marginRight: 6 }}>
                    <WindowControls
                      variant={settings.windowControlsStyle}
                      onAction={handleWindowControl}
                    />
                  </div>
                  <button
                    className="glass-circle-btn"
                    onClick={() => setSidebarOpen(true)}
                    title="Mostra barra laterale"
                  >
                    <PanelLeft size={15} />
                  </button>
                </div>
              )}

              <div className="list-title-block">
                <div className="list-title">{activeMailboxTitle}</div>
                <div className="list-subtitle">
                  {visibleMessages.length}{' '}
                  {visibleMessages.length === 1 ? 'messaggio' : 'messaggi'}
                </div>
              </div>

              <div className="toolbar-group">
                <div className="glass-pill">
                  <button
                    className={`pill-btn ${filterUnread ? 'active' : ''}`}
                    onClick={() => setFilterUnread((v) => !v)}
                    title="Filtra non letti"
                  >
                    <ListFilter size={15} />
                  </button>
                  <button
                    className="pill-btn"
                    onClick={() => setSettingsOpen(true)}
                    title="Opzioni vista"
                  >
                    <MoreHorizontal size={15} />
                  </button>
                </div>
                <button
                  className="glass-circle-btn"
                  onClick={() => setComposeState({ open: true })}
                  title="Nuovo messaggio"
                >
                  <SquarePen size={15} />
                </button>
              </div>
            </div>

            <div className="list-scroll">
              {visibleMessages.map((msg) => {
                const isSelected = selectedMessage?.id === msg.id;
                return (
                  <div
                    key={msg.id}
                    className={`msg-row ${isSelected ? 'selected' : ''}`}
                    onClick={() => selectMessage(msg)}
                    onContextMenu={(e) => openMessageContextMenu(e, msg)}
                  >
                    {msg.unread && <span className="unread-dot" />}
                    <div className="msg-top">
                      <span
                        className="msg-sender"
                        style={{
                          fontWeight: msg.unread && settings.boldUnread ? 700 : 500,
                        }}
                      >
                        {msg.fromName}
                      </span>
                      <span className="msg-meta">
                        {msg.attachments && msg.attachments.length > 0 && (
                          <Paperclip size={11} />
                        )}
                        {msg.flagged && (
                          <Flag
                            size={11}
                            fill={isSelected ? '#ffffff' : msg.flagColor || 'var(--flag-orange)'}
                            color={isSelected ? '#ffffff' : msg.flagColor || 'var(--flag-orange)'}
                          />
                        )}
                        {msg.threadCount && msg.threadCount > 1 && (
                          <span className="thread-pill">{msg.threadCount}</span>
                        )}
                        <span className="msg-date">{msg.dateLabel}</span>
                      </span>
                    </div>
                    <div className="msg-subject">{msg.subject}</div>
                    {settings.previewLines > 0 && (
                      <div
                        className="msg-preview"
                        style={{ WebkitLineClamp: settings.previewLines }}
                      >
                        {msg.preview}
                      </div>
                    )}
                  </div>
                );
              })}
              {visibleMessages.length === 0 && (
                <div style={{ padding: 24, textAlign: 'center', color: 'var(--text-muted)' }}>
                  Nessun messaggio
                </div>
              )}
            </div>
          </section>

          {/* Column 3: Message Viewer */}
          <main className="viewer-pane">
            <div className="pane-topbar viewer-topbar" data-tauri-drag-region>
              <div className="toolbar-spacer" />

              <div className="toolbar-group">
                <div className="glass-pill">
                  <button
                    className="pill-btn"
                    disabled={!selectedMessage}
                    onClick={() => handleReply(false)}
                    title="Rispondi"
                  >
                    <Reply size={15} />
                  </button>
                  <button
                    className="pill-btn"
                    disabled={!selectedMessage}
                    onClick={() => handleReply(true)}
                    title="Rispondi a tutti"
                  >
                    <ReplyAll size={15} />
                  </button>
                  <button
                    className="pill-btn"
                    disabled={!selectedMessage}
                    onClick={handleForward}
                    title="Inoltra"
                  >
                    <Forward size={15} />
                  </button>
                </div>

                <div className="glass-pill">
                  <button
                    className="pill-btn"
                    disabled={!selectedMessage}
                    onClick={() => moveSelectedTo('archive')}
                    title="Archivia"
                  >
                    <Archive size={15} />
                  </button>
                  <button
                    className="pill-btn"
                    disabled={!selectedMessage}
                    onClick={() => moveSelectedTo('trash')}
                    title="Elimina"
                  >
                    <Trash2 size={15} />
                  </button>
                  <button
                    className="pill-btn"
                    disabled={!selectedMessage}
                    onClick={() => moveSelectedTo('junk')}
                    title="Indesiderata"
                  >
                    <XOctagon size={15} />
                  </button>
                </div>

                <div className="glass-pill">
                  <button
                    className="pill-btn"
                    disabled={!selectedMessage}
                    title="Sposta in..."
                    style={{ gap: 2, padding: '0 8px' }}
                  >
                    <FolderInput size={15} />
                    <ChevronDown size={11} />
                  </button>
                </div>

                <div className="glass-pill">
                  <button
                    className={`pill-btn ${selectedMessage?.flagged ? 'active' : ''}`}
                    disabled={!selectedMessage}
                    onClick={toggleFlagSelected}
                    title="Contrassegna"
                  >
                    <Flag size={15} />
                  </button>
                  <button
                    className="pill-btn"
                    disabled={!selectedMessage}
                    onClick={toggleFlagSelected}
                    title="Colore contrassegno"
                    style={{ width: 22, padding: 0 }}
                  >
                    <ChevronDown size={11} />
                  </button>
                </div>
              </div>

              <div className="toolbar-spacer" />

              <SearchBar
                query={searchQuery}
                onQueryChange={setSearchQuery}
                tokens={searchTokens}
                onTokensChange={setSearchTokens}
                allMessages={messages}
                onSelectMessage={(m) => {
                  setActiveMailbox(m.mailbox);
                  selectMessage(m);
                }}
                searchScope={searchScope}
                onScopeChange={setSearchScope}
                currentMailboxLabel={activeMailboxItem.label}
              />
            </div>

            {selectedMessage ? (
              <div className="viewer-scroll">
                <div className="viewer-header">
                  <div className="viewer-header-top">
                    <div className="avatar-circle">
                      {selectedMessage.fromName.slice(0, 1).toUpperCase()}
                    </div>
                    <div className="viewer-sender-block">
                      <div className="viewer-sender-row">
                        <span className="viewer-sender-name">
                          {selectedMessage.fromName}{' '}
                          <span style={{ fontWeight: 400, color: 'var(--text-secondary)' }}>
                            &lt;{selectedMessage.fromEmail}&gt;
                          </span>
                        </span>
                        <span className="viewer-date">{selectedMessage.fullDate}</span>
                      </div>
                      <div className="viewer-to">
                        A: {selectedMessage.to.join(', ')}
                        {selectedMessage.cc && selectedMessage.cc.length > 0
                          ? ` • Cc: ${selectedMessage.cc.join(', ')}`
                          : ''}
                      </div>
                    </div>
                  </div>
                  <div className="viewer-subject">{selectedMessage.subject}</div>
                  {selectedMessage.attachments && selectedMessage.attachments.length > 0 && (
                    <div className="viewer-attachments">
                      {selectedMessage.attachments.map((att) => (
                        <div key={att.name} className="attachment-chip">
                          <Paperclip size={13} />
                          <span>{att.name}</span>
                          <span style={{ color: 'var(--text-muted)' }}>({att.size})</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                <div className="viewer-body">{selectedMessage.body}</div>
              </div>
            ) : (
              <div className="viewer-empty">
                <span>Nessun messaggio selezionato</span>
              </div>
            )}
          </main>
        </div>
      </div>

      {composeState.open && (
        <ComposeModal
          initialTo={composeState.to}
          initialSubject={composeState.subject}
          initialBody={composeState.body}
          onClose={() => setComposeState({ open: false })}
          onSend={handleSend}
        />
      )}

      {settingsOpen && (
        <SettingsModal
          settings={settings}
          onChange={setSettings}
          accounts={accounts}
          onOpenAddAccount={() => setAddAccountOpen(true)}
          onRemoveAccount={(id) =>
            setAccounts((prev) => (prev.length > 1 ? prev.filter((a) => a.id !== id) : prev))
          }
          onClose={() => setSettingsOpen(false)}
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
