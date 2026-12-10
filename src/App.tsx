import React, { useMemo, useState } from 'react';
import { getCurrentWindow } from '@tauri-apps/api/window';
import {
  Archive,
  ChevronLeft,
  ChevronRight,
  Filter,
  Flag,
  FolderInput,
  Forward,
  Inbox,
  PanelLeft,
  Paperclip,
  Reply,
  ReplyAll,
  Search,
  Settings,
  SlidersHorizontal,
  SquarePen,
  Sun,
  Moon,
  Trash2,
  XOctagon,
} from 'lucide-react';
import { INITIAL_MESSAGES, MAILBOXES } from './data/mockMail';
import { EmailMessage, MailboxId } from './types';
import { ComposeModal } from './components/ComposeModal';
import { SettingsModal, MailSettings } from './components/SettingsModal';
import { ContextMenu, ContextMenuEntry } from './components/ContextMenu';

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
    theme: 'dark',
  });
  const theme = settings.theme;
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [contextMenu, setContextMenu] = useState<{
    x: number;
    y: number;
    items: ContextMenuEntry[];
  } | null>(null);

  React.useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);
  const [activeMailbox, setActiveMailbox] = useState<MailboxId>('inbox');
  const [messages, setMessages] = useState<EmailMessage[]>(INITIAL_MESSAGES);
  const [selectedId, setSelectedId] = useState<string | null>(INITIAL_MESSAGES[0].id);
  const [filterUnread, setFilterUnread] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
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

  const visibleMessages = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return messages.filter((m) => {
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

      if (filterUnread && !m.unread) return false;
      if (q) {
        const hay = `${m.fromName} ${m.fromEmail} ${m.subject} ${m.preview}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [messages, activeMailbox, filterUnread, searchQuery]);

  const selectedMessage = useMemo(
    () => visibleMessages.find((m) => m.id === selectedId) ?? visibleMessages[0] ?? null,
    [visibleMessages, selectedId]
  );

  const activeMailboxItem = MAILBOXES.find((b) => b.id === activeMailbox)!;

  const selectMessage = (msg: EmailMessage) => {
    setSelectedId(msg.id);
    if (msg.unread) {
      setMessages((prev) => prev.map((m) => (m.id === msg.id ? { ...m, unread: false } : m)));
    }
  };

  const moveSelectedTo = (target: MailboxId) => {
    if (!selectedMessage) return;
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
    setContextMenu({
      x: e.clientX,
      y: e.clientY,
      items: [
        { label: 'Rispondi', onClick: () => handleReply(false) },
        { label: 'Rispondi a tutti', onClick: () => handleReply(true) },
        { label: 'Inoltra', onClick: handleForward },
        { divider: true },
        {
          label: msg.unread ? 'Segna come letto' : 'Segna come non letto',
          onClick: () =>
            setMessages((prev) =>
              prev.map((m) => (m.id === msg.id ? { ...m, unread: !m.unread } : m))
            ),
        },
        {
          label: msg.flagged ? 'Rimuovi contrassegno' : 'Contrassegna',
          onClick: () =>
            setMessages((prev) =>
              prev.map((m) => (m.id === msg.id ? { ...m, flagged: !m.flagged } : m))
            ),
        },
        {
          label: 'Disattiva notifiche conversazione',
          onClick: () =>
            setMessages((prev) =>
              prev.map((m) => (m.id === msg.id ? { ...m, muted: !m.muted } : m))
            ),
        },
        { divider: true },
        {
          label: 'Archivia',
          onClick: () =>
            setMessages((prev) =>
              prev.map((m) => (m.id === msg.id ? { ...m, mailbox: 'archive' } : m))
            ),
        },
        {
          label: 'Sposta in Indesiderati',
          onClick: () =>
            setMessages((prev) =>
              prev.map((m) => (m.id === msg.id ? { ...m, mailbox: 'junk' } : m))
            ),
        },
        {
          label: 'Elimina',
          danger: true,
          onClick: () =>
            setMessages((prev) =>
              prev.map((m) => (m.id === msg.id ? { ...m, mailbox: 'trash' } : m))
            ),
        },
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
        { label: 'Sincronizza', onClick: () => {} },
        { divider: true },
        { label: 'Ottieni informazioni account', onClick: () => setSettingsOpen(true) },
        { label: 'Impostazioni…', onClick: () => setSettingsOpen(true) },
      ],
    });
  };

  const renderSection = (section: 'favorites' | 'icloud' | 'smart', title: string) => (
    <>
      <div className="sidebar-section-title">{title}</div>
      {MAILBOXES.filter((b) => b.section === section).map((box) => {
        const isActive = activeMailbox === box.id;
        const count = unreadCounts[box.id] || 0;
        return (
          <div
            key={box.id}
            className={`sidebar-item ${isActive ? 'active' : ''}`}
            onClick={() => setActiveMailbox(box.id)}
            onContextMenu={(e) => openMailboxContextMenu(e, box.id)}
          >
            <img src={isActive ? box.iconSelected : box.icon} alt={box.label} />
            <span className="sidebar-item-label">{box.label}</span>
            {count > 0 && <span className="sidebar-badge">{count}</span>}
          </div>
        );
      })}
    </>
  );

  return (
    <div className="mail-shell" data-theme={theme}>
      {/* Sidebar (Mail2.app) */}
      {sidebarOpen && (
        <aside className="sidebar">
          <div className="sidebar-titlebar" data-tauri-drag-region>
            <div className="traffic-lights">
              <button
                className="traffic-btn traffic-close"
                onClick={() => handleWindowControl('close')}
                title="Chiudi"
              />
              <button
                className="traffic-btn traffic-min"
                onClick={() => handleWindowControl('minimize')}
                title="Riduci a icona"
              />
              <button
                className="traffic-btn traffic-max"
                onClick={() => handleWindowControl('maximize')}
                title="Ridimensiona"
              />
            </div>
            <button
              className="tb-btn"
              onClick={() => setSidebarOpen(false)}
              title="Nascondi barra laterale"
            >
              <PanelLeft size={15} />
            </button>
          </div>
          <div className="sidebar-scroll">
            {renderSection('favorites', 'Preferiti')}
            {renderSection('icloud', 'iCloud')}
            {renderSection('smart', 'Caselle smart')}
          </div>
          <div className="sidebar-footer">
            <button
              className="tb-btn"
              onClick={() => setSettingsOpen(true)}
              title="Impostazioni…"
            >
              <Settings size={15} />
            </button>
          </div>
        </aside>
      )}

      {/* Main Content */}
      <div className="main-area">
        {/* Unified Toolbar (Mail2.app MainWindow.toolbar) */}
        <header className="toolbar" data-tauri-drag-region>
          {!sidebarOpen && (
            <div className="toolbar-group" style={{ marginRight: 6 }}>
              <div className="traffic-lights" style={{ marginRight: 8 }}>
                <button
                  className="traffic-btn traffic-close"
                  onClick={() => handleWindowControl('close')}
                  title="Chiudi"
                />
                <button
                  className="traffic-btn traffic-min"
                  onClick={() => handleWindowControl('minimize')}
                  title="Riduci a icona"
                />
                <button
                  className="traffic-btn traffic-max"
                  onClick={() => handleWindowControl('maximize')}
                  title="Ridimensiona"
                />
              </div>
              <button
                className="tb-btn"
                onClick={() => setSidebarOpen(true)}
                title="Mostra barra laterale"
              >
                <PanelLeft size={15} />
              </button>
            </div>
          )}

          <div className="toolbar-group">
            <div className="tb-segmented">
              <button className="tb-btn" title="Indietro">
                <ChevronLeft size={15} />
              </button>
              <button className="tb-btn" title="Avanti">
                <ChevronRight size={15} />
              </button>
            </div>
            <button
              className={`tb-btn ${filterUnread ? 'active' : ''}`}
              onClick={() => setFilterUnread((v) => !v)}
              title="Filtra non letti"
            >
              <Filter size={15} />
            </button>
            <button className="tb-btn" title="Opzioni vista elenco messaggi">
              <SlidersHorizontal size={15} />
            </button>
            <div className="tb-divider" />
            <button
              className="tb-btn"
              onClick={() => setComposeState({ open: true })}
              title="Nuovo messaggio"
            >
              <SquarePen size={15} />
            </button>
          </div>

          <div className="toolbar-spacer" />

          {/* reply_replyAll_forward + archive_delete_junk + move + flag */}
          <div className="toolbar-group">
            <div className="tb-segmented">
              <button
                className="tb-btn"
                disabled={!selectedMessage}
                onClick={() => handleReply(false)}
                title="Rispondi"
              >
                <Reply size={15} />
              </button>
              <button
                className="tb-btn"
                disabled={!selectedMessage}
                onClick={() => handleReply(true)}
                title="Rispondi a tutti"
              >
                <ReplyAll size={15} />
              </button>
              <button
                className="tb-btn"
                disabled={!selectedMessage}
                onClick={handleForward}
                title="Inoltra"
              >
                <Forward size={15} />
              </button>
            </div>

            <div className="tb-segmented" style={{ marginLeft: 6 }}>
              <button
                className="tb-btn"
                disabled={!selectedMessage}
                onClick={() => moveSelectedTo('archive')}
                title="Archivia"
              >
                <Archive size={15} />
              </button>
              <button
                className="tb-btn"
                disabled={!selectedMessage}
                onClick={() => moveSelectedTo('trash')}
                title="Elimina"
              >
                <Trash2 size={15} />
              </button>
              <button
                className="tb-btn"
                disabled={!selectedMessage}
                onClick={() => moveSelectedTo('junk')}
                title="Indesiderata"
              >
                <XOctagon size={15} />
              </button>
            </div>

            <button className="tb-btn" disabled={!selectedMessage} title="Sposta in..." style={{ marginLeft: 4 }}>
              <FolderInput size={15} />
            </button>
            <button
              className={`tb-btn ${selectedMessage?.flagged ? 'active' : ''}`}
              disabled={!selectedMessage}
              onClick={toggleFlagSelected}
              title="Contrassegna"
            >
              <Flag size={15} />
            </button>
            <button
              className="tb-btn"
              onClick={() =>
                setSettings((s) => ({ ...s, theme: s.theme === 'dark' ? 'light' : 'dark' }))
              }
              title="Cambia tema Chiaro/Scuro"
            >
              {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
            </button>
          </div>

          <div className="search-box">
            <Search size={13} color="var(--text-muted)" />
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cerca"
            />
          </div>
        </header>

        {/* 2-pane split: Message List + Message Viewer */}
        <div className="content-panes">
          <section className="message-list-pane">
            <div className="list-header">
              <span className="list-title">{activeMailboxItem.label}</span>
              <span className="list-subtitle">
                {visibleMessages.length} {visibleMessages.length === 1 ? 'messaggio' : 'messaggi'}
              </span>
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
                            fill={isSelected ? '#ffffff' : 'var(--flag-orange)'}
                            color={isSelected ? '#ffffff' : 'var(--flag-orange)'}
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

          <main className="viewer-pane">
            {selectedMessage ? (
              <>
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
              </>
            ) : (
              <div className="viewer-empty">
                <Inbox size={36} strokeWidth={1.3} />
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
          onClose={() => setSettingsOpen(false)}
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
