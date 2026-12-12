import React, { useEffect, useRef, useState } from 'react';
import {
  Archive,
  Check,
  ChevronDown,
  Flag,
  FolderInput,
  Forward,
  Paperclip,
  Reply,
  ReplyAll,
  Trash2,
  XOctagon,
} from 'lucide-react';
import { EmailMessage, MailboxId } from '../types';
import { MAILBOXES } from '../data/mailboxes';
import { SearchBar, SearchToken } from './SearchBar';
import { FLAG_COLORS } from './ContextMenu';
import { fullDate } from '../utils/dates';

interface MessageViewerProps {
  selectedMessage: EmailMessage | null;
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
  onToggleFlag: () => void;
  onSetFlagColor: (hex: string | null) => void;
}

export const MessageViewer: React.FC<MessageViewerProps> = ({
  selectedMessage,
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
  onToggleFlag,
  onSetFlagColor,
}) => {
  const [openMenu, setOpenMenu] = useState<'flag' | 'move' | null>(null);
  const toolbarRef = useRef<HTMLDivElement>(null);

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

  const moveTargets: MailboxId[] = ['inbox', 'archive', 'junk', 'trash', 'drafts'];
  return (
    <main className="viewer-pane">
      <div className="pane-topbar viewer-topbar" data-tauri-drag-region>
        <div className="toolbar-spacer" />

        <div className="toolbar-group" ref={toolbarRef}>
          <div className="glass-pill">
            <button
              className="pill-btn"
              disabled={!selectedMessage}
              onClick={() => onReply(false)}
              title="Rispondi"
            >
              <Reply size={15} />
            </button>
            <button
              className="pill-btn"
              disabled={!selectedMessage}
              onClick={() => onReply(true)}
              title="Rispondi a tutti"
            >
              <ReplyAll size={15} />
            </button>
            <button
              className="pill-btn"
              disabled={!selectedMessage}
              onClick={onForward}
              title="Inoltra"
            >
              <Forward size={15} />
            </button>
          </div>

          <div className="glass-pill">
            <button
              className="pill-btn"
              disabled={!selectedMessage}
              onClick={() => onMoveTo('archive')}
              title="Archivia"
            >
              <Archive size={15} />
            </button>
            <button
              className="pill-btn"
              disabled={!selectedMessage}
              onClick={() => onMoveTo('trash')}
              title="Elimina"
            >
              <Trash2 size={15} />
            </button>
            <button
              className="pill-btn"
              disabled={!selectedMessage}
              onClick={() => onMoveTo('junk')}
              title="Indesiderata"
            >
              <XOctagon size={15} />
            </button>
          </div>

          <div className="glass-pill toolbar-dropdown-wrap">
            <button
              className="pill-btn"
              disabled={!selectedMessage}
              onClick={() => setOpenMenu((m) => (m === 'move' ? null : 'move'))}
              title="Sposta in..."
              style={{ gap: 2, padding: '0 8px' }}
            >
              <FolderInput size={15} />
              <ChevronDown size={11} />
            </button>
            {openMenu === 'move' && selectedMessage && (
              <div className="mac-select-menu toolbar-dropdown-menu">
                {moveTargets.map((id) => (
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
                    <span>{MAILBOXES.find((b) => b.id === id)?.label || id}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="glass-pill toolbar-dropdown-wrap">
            <button
              className={`pill-btn ${selectedMessage?.flagged ? 'active' : ''}`}
              disabled={!selectedMessage}
              onClick={onToggleFlag}
              title="Contrassegna"
            >
              <Flag size={15} />
            </button>
            <button
              className="pill-btn"
              disabled={!selectedMessage}
              onClick={() => setOpenMenu((m) => (m === 'flag' ? null : 'flag'))}
              title="Scegli colore contrassegno"
              style={{ width: 22, padding: 0 }}
            >
              <ChevronDown size={11} />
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
                        {isCurrent && <Check size={12} strokeWidth={2.5} />}
                      </span>
                      <Flag size={13} fill={c.hex} color={c.hex} />
                      <span>{c.name}</span>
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
                      <span>Rimuovi contrassegno</span>
                    </button>
                  </>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="toolbar-spacer" />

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
                  <span className="viewer-date">{selectedMessage.scheduledLabel ?? fullDate(selectedMessage.date)}</span>
                </div>
                <div className="viewer-to">
                  A: {selectedMessage.to.join(', ')}
                  {selectedMessage.cc && selectedMessage.cc.length > 0
                    ? ` • Cc: ${selectedMessage.cc.join(', ')}`
                    : ''}
                  {selectedMessage.bcc?.length ? ` • Ccn: ${selectedMessage.bcc.join(', ')}` : ''}
                  {selectedMessage.replyTo ? ` • Rispondi a: ${selectedMessage.replyTo}` : ''}
                  {selectedMessage.priority
                    ? ` • Priorità ${selectedMessage.priority === 'high' ? 'alta' : 'bassa'}`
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
  );
};
