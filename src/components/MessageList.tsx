import React, { useEffect, useState } from 'react';
import { Flag, ListFilter, MoreHorizontal, PanelLeft, Paperclip, SquarePen } from 'lucide-react';
import { EmailMessage } from '../types';
import { WindowControls } from './WindowControls';
import { listLabel } from '../utils/dates';

interface MessageListProps {
  title: string;
  messages: EmailMessage[];
  selectedId: string | null;
  sidebarOpen: boolean;
  windowControlsStyle: 'apple' | 'standard';
  filterUnread: boolean;
  boldUnread: boolean;
  previewLines: 0 | 1 | 2 | 3;
  hasAccounts: boolean;
  syncError?: string;
  onRetrySync: () => void;
  onAddAccount: () => void;
  onWindowControl: (action: 'close' | 'minimize' | 'maximize') => void;
  onExpandSidebar: () => void;
  onToggleFilter: () => void;
  onOpenSettings: () => void;
  onOpenCompose: () => void;
  onSelectMessage: (msg: EmailMessage) => void;
  onMessageContextMenu: (e: React.MouseEvent, msg: EmailMessage) => void;
  onOpenMessage: (msg: EmailMessage) => void;
}

/** Righe aggiunte ogni volta che si arriva in fondo. */
const PAGE = 200;

export const MessageList: React.FC<MessageListProps> = ({
  title,
  messages,
  selectedId,
  sidebarOpen,
  windowControlsStyle,
  filterUnread,
  boldUnread,
  previewLines,
  hasAccounts,
  syncError,
  onRetrySync,
  onAddAccount,
  onWindowControl,
  onExpandSidebar,
  onToggleFilter,
  onOpenSettings,
  onOpenCompose,
  onSelectMessage,
  onMessageContextMenu,
  onOpenMessage,
}) => {
  const [limit, setLimit] = useState(PAGE);
  useEffect(() => setLimit(PAGE), [title]);

  return (
    <section className="message-list-pane">
      <div className="pane-topbar" data-tauri-drag-region>
        {!sidebarOpen && (
          <div className="toolbar-group" style={{ marginRight: 8 }}>
            <div style={{ marginRight: 6 }}>
              <WindowControls variant={windowControlsStyle} onAction={onWindowControl} />
            </div>
            <button
              className="glass-circle-btn"
              onClick={onExpandSidebar}
              title="Mostra barra laterale"
            >
              <PanelLeft size={15} />
            </button>
          </div>
        )}

        <div className="list-title-block">
          <div className="list-title">{title}</div>
          <div className="list-subtitle">
            {messages.length} {messages.length === 1 ? 'messaggio' : 'messaggi'}
          </div>
        </div>

        <div className="toolbar-group">
          <div className="glass-pill">
            <button
              className={`pill-btn ${filterUnread ? 'active' : ''}`}
              onClick={onToggleFilter}
              title="Filtra non letti"
            >
              <ListFilter size={15} />
            </button>
            <button className="pill-btn" onClick={onOpenSettings} title="Opzioni vista">
              <MoreHorizontal size={15} />
            </button>
          </div>
          <button
            className="glass-circle-btn"
            onClick={onOpenCompose}
            title={hasAccounts ? 'Nuovo messaggio' : 'Aggiungi un account per scrivere'}
            disabled={!hasAccounts}
          >
            <SquarePen size={15} />
          </button>
        </div>
      </div>

      {syncError && (
        <div
          role="alert"
          style={{ padding: '8px 14px', fontSize: 12, lineHeight: 1.4, color: '#ff453a' }}
        >
          {syncError}{' '}
          <button type="button" className="mac-btn" onClick={onRetrySync}>
            Riprova
          </button>
        </div>
      )}
      <div
        className="list-scroll"
        onScroll={(e) => {
          const el = e.currentTarget;
          if (limit < messages.length && el.scrollTop + el.clientHeight > el.scrollHeight - 300) {
            setLimit((n) => n + PAGE);
          }
        }}
      >
        {messages.slice(0, limit).map((msg) => {
          const isSelected = selectedId === msg.id;
          return (
            <div
              key={msg.id}
              className={`msg-row ${isSelected ? 'selected' : ''}`}
              onClick={() => onSelectMessage(msg)}
              onDoubleClick={() => onOpenMessage(msg)}
              onContextMenu={(e) => onMessageContextMenu(e, msg)}
            >
              {msg.unread && <span className="unread-dot" />}
              <div className="msg-top">
                <span
                  className="msg-sender"
                  style={{ fontWeight: msg.unread && boldUnread ? 700 : 500 }}
                >
                  {msg.fromName}
                </span>
                <span className="msg-meta">
                  {msg.attachments && msg.attachments.length > 0 && <Paperclip size={11} />}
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
                  <span className="msg-date">{msg.scheduledLabel ?? listLabel(msg.date)}</span>
                </span>
              </div>
              <div className="msg-subject">{msg.subject}</div>
              {previewLines > 0 && (
                <div className="msg-preview" style={{ WebkitLineClamp: previewLines }}>
                  {msg.preview}
                </div>
              )}
            </div>
          );
        })}
        {messages.length === 0 && (
          <div style={{ padding: 24, textAlign: 'center', color: 'var(--text-muted)' }}>
            {hasAccounts ? (
              'Nessun messaggio'
            ) : (
              <>
                <div style={{ marginBottom: 12 }}>Nessun account configurato</div>
                <button type="button" className="mac-btn" onClick={onAddAccount}>
                  Aggiungi account…
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
