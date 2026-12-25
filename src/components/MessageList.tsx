import { SenderAvatar } from './SenderAvatar';
import React, { useEffect, useState } from 'react';
import { AppIcon } from './AppIcon';
import { EmailMessage } from '../types';
import { useControlsSide, WindowControls } from './WindowControls';
import { listDateTime, listLabel } from '../utils/dates';
import { formatBytes } from '../utils/attachments';
import { addressKey } from '../utils/rules';
import { t } from '../i18n';
import { subjectLabel } from '../utils/subject';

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
  selectedIds: Set<string>;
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
  onViewOptions: (e: React.MouseEvent) => void;
  onOpenCompose: () => void;
  onSelectMessage: (msg: EmailMessage, e: React.MouseEvent) => void;
  onListKeyDown?: (e: React.KeyboardEvent) => void;
  onMessageContextMenu: (e: React.MouseEvent, msg: EmailMessage) => void;
  onOpenMessage: (msg: EmailMessage) => void;
}

/** Righe aggiunte ogni volta che si arriva in fondo. */
const PAGE = 200;

export const MessageList: React.FC<MessageListProps> = ({
  title,
  messages,
  selectedIds,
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
  onViewOptions,
  onOpenCompose,
  onSelectMessage,
  onListKeyDown,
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
          <div className="toolbar-group" style={{ marginInlineEnd: 8 }}>
            {side === 'left' && (
              <div style={{ marginInlineEnd: 6 }}>
                <WindowControls variant={windowControlsStyle} onAction={onWindowControl} />
              </div>
            )}
            <button
              className="glass-circle-btn"
              onClick={onExpandSidebar}
              title={t('sidebar.showSidebar')}
            >
              <AppIcon id="sidebar" size={15} />
            </button>
          </div>
        )}

        <div className="list-title-block">
          <div className="list-title">{title}</div>
          <div className="list-subtitle">
            {selectedIds.size > 1
              ? t('list.selected', { selected: selectedIds.size, count: messages.length })
              : t('list.count', { count: messages.length })}
          </div>
        </div>

        <div className="toolbar-group">
          <div className="glass-pill">
            <button
              className={`pill-btn ${filterUnread ? 'active' : ''}`}
              onClick={onToggleFilter}
              title={t('list.filterUnread')}
            >
              <AppIcon id="filter" size={15} />
            </button>
            <button className="pill-btn" onClick={onViewOptions} title={t('list.viewOptions')}>
              <AppIcon id="more" size={15} />
            </button>
          </div>
          <button
            className={`glass-circle-btn sync-btn ${spinning ? 'is-syncing' : ''}`}
            onClick={() => !syncing && onRetrySync()}
            aria-busy={syncing}
            title={hasAccounts ? t('list.getMailShortcut') : t('list.getMailNoAccount')}
            aria-label={t('list.getMail')}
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
            title={hasAccounts ? t('list.compose') : t('list.composeNoAccount')}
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
            {t('list.retry')}
          </button>
        </div>
      )}
      <div
        className="list-scroll"
        role="listbox"
        aria-multiselectable="true"
        tabIndex={0}
        onKeyDown={onListKeyDown}
        onScroll={(e) => {
          const el = e.currentTarget;
          if (limit < messages.length && el.scrollTop + el.clientHeight > el.scrollHeight - 300) {
            setLimit((n) => n + PAGE);
          }
        }}
      >
        {messages.slice(0, limit).map((msg, i, list) => {
          const isSelected = selectedIds.has(msg.id);
          const prevSelected = i > 0 && selectedIds.has(list[i - 1].id);
          const nextSelected = i < list.length - 1 && selectedIds.has(list[i + 1].id);
          const mine = (list?: string[]) => list?.some((a) => ownAddresses.has(addressKey(a)));
          const label = !details.toCc ? null : mine(msg.to) ? t('reader.to') : mine(msg.cc) ? 'Cc' : null;
          return (
            <div
              key={msg.id}
              role="option"
              aria-selected={isSelected}
              className={`msg-row ${isSelected ? 'selected' : ''} ${isSelected && prevSelected ? 'selected-prev' : ''} ${isSelected && nextSelected ? 'selected-next' : ''} ${details.photo ? 'with-photo' : ''} ${highlighted?.has(msg.id) ? 'highlighted' : ''}`}
              onClick={(e) => onSelectMessage(msg, e)}
              onDoubleClick={() => onOpenMessage(msg)}
              onContextMenu={(e) => onMessageContextMenu(e, msg)}
            >
              {msg.unread && <span className="unread-dot" />}
              {details.photo && (
                <SenderAvatar message={msg} className="msg-photo" />
              )}
              <div className="msg-top">
                <span
                  className="msg-sender"
                  style={{ fontWeight: msg.unread && boldUnread ? 700 : 500 }}
                >
                  {msg.fromName}
                  {label && <span className="msg-tag">{label}</span>}
                  {msg.priority && (
                    <span className="msg-tag" title={msg.priority === 'high' ? t('list.highPriority') : t('list.lowPriority')}>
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
              <div className="msg-subject">{subjectLabel(msg.subject)}</div>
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
              t('list.empty')
            ) : (
              <>
                <div style={{ marginBottom: 12 }}>{t('list.noAccount')}</div>
                <button type="button" className="mac-btn" onClick={onAddAccount}>
                  {t('mailbox.addAccount')}
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
