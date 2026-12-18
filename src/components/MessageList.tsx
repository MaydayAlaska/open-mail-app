import React, { useEffect, useState } from 'react';
import { AppIcon } from './AppIcon';
import { EmailMessage } from '../types';
import { useControlsSide, WindowControls } from './WindowControls';
import { listDateTime, listLabel } from '../utils/dates';
import { formatBytes } from '../utils/attachments';
import { addressKey } from '../utils/rules';

/** Ciò che ogni riga mostra in più, dal menu Vista. */
export interface ListDetails {
  dateTime: boolean;
  toCc: boolean;
  size: boolean;
  photo: boolean;
}

interface MessageListProps {
  title: string;
  messages: EmailMessage[];
  selectedId: string | null;
  sidebarOpen: boolean;
  windowControlsStyle: 'apple' | 'standard';
  filterUnread: boolean;
  boldUnread: boolean;
  previewLines: 0 | 1 | 2 | 3;
  details: ListDetails;
  /** I propri indirizzi, per le etichette A e Cc. */
  ownAddresses: Set<string>;
  /** I messaggi della conversazione selezionata, da mettere in risalto. */
  highlighted?: Set<string>;
  /** Sopra l'elenco: barra dei preferiti e categorie. */
  bar?: React.ReactNode;
  hasAccounts: boolean;
  syncError?: string;
  /** Uno scaricamento è in corso: le frecce ruotano. */
  syncing?: boolean;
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
  details,
  ownAddresses,
  highlighted,
  bar,
  hasAccounts,
  syncError,
  syncing = false,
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
  const [spinning, setSpinning] = React.useState(false);
  const syncingRef = React.useRef(syncing);
  syncingRef.current = syncing;
  React.useEffect(() => {
    if (syncing) setSpinning(true);
  }, [syncing]);
  const side = useControlsSide();
  const [limit, setLimit] = useState(PAGE);
  useEffect(() => setLimit(PAGE), [title]);

  return (
    <section className="message-list-pane">
      <div className="pane-topbar" data-tauri-drag-region>
        {!sidebarOpen && (
          <div className="toolbar-group" style={{ marginRight: 8 }}>
            {side === 'left' && (
              <div style={{ marginRight: 6 }}>
                <WindowControls variant={windowControlsStyle} onAction={onWindowControl} />
              </div>
            )}
            <button
              className="glass-circle-btn"
              onClick={onExpandSidebar}
              title="Mostra barra laterale"
            >
              <AppIcon id="sidebar" size={15} />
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
              <AppIcon id="filter" size={15} />
            </button>
            <button className="pill-btn" onClick={onOpenSettings} title="Opzioni vista">
              <AppIcon id="more" size={15} />
            </button>
          </div>
          <button
            className={`glass-circle-btn sync-btn ${spinning ? 'is-syncing' : ''}`}
            onClick={() => !syncing && onRetrySync()}
            aria-busy={syncing}
            title={hasAccounts ? 'Ricevi nuovi messaggi (Ctrl+Shift+N)' : 'Aggiungi un account per ricevere'}
            aria-label="Ricevi nuovi messaggi"
            disabled={!hasAccounts}
          >
            <AppIcon id="refresh"
              size={15}
              className="sync-icon"
              onAnimationIteration={() => {
                // Si ferma solo a giro completo, mai a metà.
                if (!syncingRef.current) setSpinning(false);
              }}
            />
          </button>
          <button
            className="glass-circle-btn"
            onClick={onOpenCompose}
            title={hasAccounts ? 'Nuovo messaggio' : 'Aggiungi un account per scrivere'}
            disabled={!hasAccounts}
          >
            <AppIcon id="compose" size={15} />
          </button>
        </div>
      </div>

      {bar}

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
          const mine = (list?: string[]) => list?.some((a) => ownAddresses.has(addressKey(a)));
          const label = !details.toCc ? null : mine(msg.to) ? 'A' : mine(msg.cc) ? 'Cc' : null;
          return (
            <div
              key={msg.id}
              className={`msg-row ${isSelected ? 'selected' : ''} ${details.photo ? 'with-photo' : ''} ${highlighted?.has(msg.id) ? 'highlighted' : ''}`}
              onClick={() => onSelectMessage(msg)}
              onDoubleClick={() => onOpenMessage(msg)}
              onContextMenu={(e) => onMessageContextMenu(e, msg)}
            >
              {msg.unread && <span className="unread-dot" />}
              {details.photo && (
                <span className="msg-photo" aria-hidden="true">
                  {(msg.fromName || msg.fromEmail).charAt(0).toUpperCase()}
                </span>
              )}
              <div className="msg-top">
                <span
                  className="msg-sender"
                  style={{ fontWeight: msg.unread && boldUnread ? 700 : 500 }}
                >
                  {msg.fromName}
                  {label && <span className="msg-tag">{label}</span>}
                  {msg.priority && (
                    <span className="msg-tag" title={msg.priority === 'high' ? 'Priorità alta' : 'Priorità bassa'}>
                      {msg.priority === 'high' ? '!' : '↓'}
                    </span>
                  )}
                </span>
                <span className="msg-meta">
                  {msg.attachments && msg.attachments.length > 0 && <AppIcon id="attachment" size={11} />}
                  {msg.flagged && (
                    <AppIcon id="flag"
                      size={11}
                      fill={isSelected ? '#ffffff' : msg.flagColor || 'var(--flag-orange)'}
                      color={isSelected ? '#ffffff' : msg.flagColor || 'var(--flag-orange)'}
                    />
                  )}
                  {msg.threadCount && msg.threadCount > 1 && (
                    <span className="thread-pill">{msg.threadCount}</span>
                  )}
                  {details.size && Boolean(msg.size) && (
                    <span className="msg-date">{formatBytes(msg.size!)}</span>
                  )}
                  <span className="msg-date">
                    {msg.scheduledLabel ?? (details.dateTime ? listDateTime : listLabel)(msg.date)}
                  </span>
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
