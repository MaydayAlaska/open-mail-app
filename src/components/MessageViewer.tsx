import React, { useEffect, useRef, useState } from 'react';
import { AppIcon } from './AppIcon';
import { EmailMessage, MailboxId, MailFolder } from '../types';
import { mailboxes } from '../data/mailboxes';
import { SearchBar, SearchToken } from './SearchBar';
import { useControlsSide, WindowControls } from './WindowControls';
import { FLAG_COLORS } from './ContextMenu';
import { ThreadMessage } from './ThreadMessage';
import type { FollowLink } from '../hooks/useSafeLinks';
import type { Unsubscribe } from '../hooks/useUnsubscribe';
import { FindBar } from './FindBar';
import type { MessageServices } from './MessageExtras';
import type { AttachmentPreviews } from './AttachmentArea';
import type { ContentScheme } from '../utils/contentSchemes';
import { t } from '../i18n';

interface MessageViewerProps {
  windowControlsStyle: 'apple' | 'standard';
  onWindowControl: (action: 'close' | 'minimize' | 'maximize') => void;
  selectedMessage: EmailMessage | null;
  selectedCount?: number;
  bulkMarkReadLabel?: string;
  onBulkMarkRead?: () => void;
  onBulkArchive?: () => void;
  onBulkDelete?: () => void;
  allMessages: EmailMessage[];
  searchQuery: string;
  searchTokens: SearchToken[];
  searchScope: 'current' | 'all';
  currentMailboxLabel: string;
  onQueryChange: (q: string) => void;
  onTokensChange: (tokens: SearchToken[]) => void;
  onScopeChange: (scope: 'current' | 'all') => void;
  onSelectSearchResult: (msg: EmailMessage) => void;
  onReply: (all: boolean) => void;
  onForward: () => void;
  onMoveTo: (target: MailboxId) => void;
  onDelete: () => void;
  /** Le cartelle dell’account del messaggio selezionato. */
  folders: MailFolder[];
  onToggleFlag: () => void;
  /** La conversazione del messaggio selezionato, dal più vecchio. */
  thread: EmailMessage[];
  /** Manca dove non c’è un server da cui scaricare. */
  onAttachment?: (msg: EmailMessage, index: number, save: boolean) => void;
  onLink: FollowLink;
  onUnsubscribe: Unsubscribe;
  services?: MessageServices;
  pdf?: AttachmentPreviews<EmailMessage>;
  onExpand: (msg: EmailMessage) => void;
  /** Lo sfondo scelto a mano per il contenuto dei messaggi (`id` → sfondo). */
  contentSchemes: Record<string, ContentScheme>;
  onContentScheme: (id: string, scheme: ContentScheme) => void;
  /** Dove sta il messaggio, per l'intestazione: «Casella - Account». */
  locate: (msg: EmailMessage) => string;
  /** Gruppi della barra strumenti da non mostrare; `null` nasconde tutta la barra. */
  hiddenTools: string[] | null;
  onSetFlagColor: (hex: string | null) => void;
}

export const MessageViewer: React.FC<MessageViewerProps> = ({
  windowControlsStyle,
  onWindowControl,
  selectedMessage,
  selectedCount = selectedMessage ? 1 : 0,
  bulkMarkReadLabel,
  onBulkMarkRead,
  onBulkArchive,
  onBulkDelete,
  allMessages,
  searchQuery,
  searchTokens,
  searchScope,
  currentMailboxLabel,
  onQueryChange,
  onTokensChange,
  onScopeChange,
  onSelectSearchResult,
  onReply,
  onForward,
  onMoveTo,
  onDelete,
  folders,
  onToggleFlag,
  onSetFlagColor,
  thread,
  onAttachment,
  onLink,
  onUnsubscribe,
  services,
  pdf,
  onExpand,
  contentSchemes,
  onContentScheme,
  locate,
  hiddenTools,
}) => {
  const tool = (id: string) => hiddenTools !== null && !hiddenTools.includes(id);
  const [openMenu, setOpenMenu] = useState<'flag' | 'move' | null>(null);
  const toolbarRef = useRef<HTMLDivElement>(null);

  // Nella conversazione è aperto il messaggio selezionato; gli altri si aprono a richiesta.
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  useEffect(() => setExpanded({}), [selectedMessage?.id]);
  const scrollRef = useRef<HTMLDivElement>(null);

  // «Espandi» e «Contrai» del menu Vista, sulla conversazione aperta.
  useEffect(() => {
    const onThread = (e: Event) => {
      const open = (e as CustomEvent<boolean>).detail;
      setExpanded(Object.fromEntries(thread.map((m) => [m.id, open])));
      if (open) thread.forEach(onExpand);
    };
    window.addEventListener('mail-thread', onThread);
    return () => window.removeEventListener('mail-thread', onThread);
  }, [thread, onExpand]);

  useEffect(() => {
    if (!openMenu) return;
    const onOutside = (e: MouseEvent) => {
      if (toolbarRef.current && !toolbarRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenMenu(null);
    };
    window.addEventListener('mousedown', onOutside);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('mousedown', onOutside);
      window.removeEventListener('keydown', onKey);
    };
  }, [openMenu]);

  const standard: MailboxId[] = ['inbox', 'archive', 'junk', 'trash', 'drafts'];
  const moveTargets = [
    ...standard.map((id) => ({ id, label: mailboxes().find((b) => b.id === id)?.label ?? id })),
    ...folders
      .filter((f) => !f.kind && f.selectable)
      .map((f) => ({ id: f.mailbox, label: f.path })),
  ].filter((target) => target.id !== selectedMessage?.mailbox);
  const side = useControlsSide();
  const searchBar = tool('search') ? (
    <SearchBar
      query={searchQuery}
      onQueryChange={onQueryChange}
      tokens={searchTokens}
      onTokensChange={onTokensChange}
      allMessages={allMessages}
      onSelectMessage={onSelectSearchResult}
      searchScope={searchScope}
      onScopeChange={onScopeChange}
      currentMailboxLabel={currentMailboxLabel}
    />
  ) : null;
  const controls = <WindowControls variant={windowControlsStyle} onAction={onWindowControl} />;
  return (
    <main className="viewer-pane">
      <div className="pane-topbar viewer-topbar" data-tauri-drag-region>
        {side === 'right' ? searchBar : null}
        <div className="toolbar-spacer" />

        <div className="toolbar-group" ref={toolbarRef}>
          {tool('reply') && (
            <div className="glass-pill">
              <button
                className="pill-btn"
                disabled={!selectedMessage}
                onClick={() => onReply(false)}
                title={t('action.reply')}
              >
                <AppIcon id="reply" size={15} />
              </button>
              <button
                className="pill-btn"
                disabled={!selectedMessage}
                onClick={() => onReply(true)}
                title={t('action.replyAll')}
              >
                <AppIcon id="replyAll" size={15} />
              </button>
              <button
                className="pill-btn"
                disabled={!selectedMessage}
                onClick={onForward}
                title={t('action.forward')}
              >
                <AppIcon id="forward" size={15} />
              </button>
            </div>
          )}

          {tool('manage') && (
            <div className="glass-pill">
              <button
                className="pill-btn"
                disabled={!selectedMessage}
                onClick={() => onMoveTo('archive')}
                title={t('action.archive')}
              >
                <AppIcon id="archive" size={15} />
              </button>
              <button
                className="pill-btn"
                disabled={!selectedMessage}
                onClick={onDelete}
                title={t('action.delete')}
              >
                <AppIcon id="trash" size={15} />
              </button>
              <button
                className="pill-btn"
                disabled={!selectedMessage}
                onClick={() => onMoveTo('junk')}
                title={t('action.junk')}
              >
                <AppIcon id="junk" size={15} />
              </button>
            </div>
          )}

          {tool('move') && (
            <div className="glass-pill toolbar-dropdown-wrap">
              <button
                className="pill-btn"
                disabled={!selectedMessage}
                onClick={() => setOpenMenu((m) => (m === 'move' ? null : 'move'))}
                title={t('action.moveToEllipsis')}
                style={{ gap: 2, padding: '0 8px' }}
              >
                <AppIcon id="move" size={15} />
                <AppIcon id="chevronDown" size={11} />
              </button>
              {openMenu === 'move' && selectedMessage && (
                <div className="mac-select-menu toolbar-dropdown-menu">
                  {moveTargets.map(({ id, label }) => (
                    <button
                      key={id}
                      type="button"
                      className="mac-select-option"
                      onClick={() => {
                        onMoveTo(id);
                        setOpenMenu(null);
                      }}
                    >
                      <span className="mac-select-check" />
                      <span>{label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {tool('flag') && (
            <div className="glass-pill toolbar-dropdown-wrap">
              <button
                className={`pill-btn ${selectedMessage?.flagged ? 'active' : ''}`}
                disabled={!selectedMessage}
                onClick={onToggleFlag}
                title={t('action.flag')}
              >
                <AppIcon id="flag" size={15} />
              </button>
              <button
                className="pill-btn"
                disabled={!selectedMessage}
                onClick={() => setOpenMenu((m) => (m === 'flag' ? null : 'flag'))}
                title={t('action.chooseFlagColor')}
                style={{ width: 22, padding: 0 }}
              >
                <AppIcon id="chevronDown" size={11} />
              </button>
              {openMenu === 'flag' && selectedMessage && (
                <div className="mac-select-menu toolbar-dropdown-menu">
                  {FLAG_COLORS.map((c) => {
                    const isCurrent =
                      selectedMessage.flagged &&
                      (selectedMessage.flagColor || '#ff9f0a') === c.hex;
                    return (
                      <button
                        key={c.hex}
                        type="button"
                        className="mac-select-option"
                        onClick={() => {
                          onSetFlagColor(c.hex);
                          setOpenMenu(null);
                        }}
                      >
                        <span className="mac-select-check">
                          {isCurrent && <AppIcon id="check" size={12} strokeWidth={2.5} />}
                        </span>
                        <AppIcon id="flag" size={13} fill={c.hex} color={c.hex} />
                        <span>{t(c.label)}</span>
                      </button>
                    );
                  })}
                  {selectedMessage.flagged && (
                    <>
                      <div className="ctx-divider" />
                      <button
                        type="button"
                        className="mac-select-option"
                        onClick={() => {
                          onSetFlagColor(null);
                          setOpenMenu(null);
                        }}
                      >
                        <span className="mac-select-check" />
                        <span>{t('flag.remove')}</span>
                      </button>
                    </>
                  )}
                </div>
              )}
            </div>
          )}

        </div>

        <div className="toolbar-spacer" />

        {side === 'left' ? searchBar : controls}
      </div>

      {selectedCount > 1 ? (
        <div className="viewer-empty viewer-multi-summary">
          <div className="viewer-multi-count">{t('viewer.selected', { count: selectedCount })}</div>
          <div className="viewer-multi-actions">
            {onBulkMarkRead && bulkMarkReadLabel && (
              <button type="button" className="mac-btn" onClick={onBulkMarkRead}>
                {bulkMarkReadLabel}
              </button>
            )}
            {onBulkArchive && (
              <button type="button" className="mac-btn" onClick={onBulkArchive}>
                {t('action.archive')}
              </button>
            )}
            {onBulkDelete && (
              <button type="button" className="mac-btn" onClick={onBulkDelete}>
                {t('action.delete')}
              </button>
            )}
          </div>
        </div>
      ) : selectedMessage ? (
        <div className="viewer-scroll" ref={scrollRef}>
          <FindBar
            scope={scrollRef}
            content={thread.map((m) => `${m.id}:${expanded[m.id] ?? ''}`).join()}
          />
          {thread.map((m, i) => {
            const selected = m.id === selectedMessage.id;
            const open = expanded[m.id] ?? selected;
            return (
              <ThreadMessage
                key={m.id}
                message={m}
                open={open}
                showSubject={i === 0}
                onToggle={
                  thread.length > 1
                    ? () => {
                        setExpanded((e) => ({ ...e, [m.id]: !open }));
                        if (!open) onExpand(m);
                      }
                    : undefined
                }
                onAttachment={
                  onAttachment && (m.folder || pdf?.demo)
                    ? (index, save) => onAttachment(m, index, save)
                    : undefined
                }
                mailboxLabel={locate(m)}
                scheme={contentSchemes[m.id]}
                onSchemeChange={(scheme) => onContentScheme(m.id, scheme)}
                onLink={onLink}
                onUnsubscribe={onUnsubscribe}
                services={m.folder ? services : undefined}
                pdf={m.folder || pdf?.demo ? pdf : undefined}
              />
            );
          })}
        </div>
      ) : (
        <div className="viewer-empty">
          <span>{t('viewer.noSelection')}</span>
        </div>
      )}
    </main>
  );
};
