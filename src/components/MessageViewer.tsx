import React from 'react';
import {
  Archive,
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
import { SearchBar, SearchToken } from './SearchBar';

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
}) => {
  return (
    <main className="viewer-pane">
      <div className="pane-topbar viewer-topbar" data-tauri-drag-region>
        <div className="toolbar-spacer" />

        <div className="toolbar-group">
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
              onClick={onToggleFlag}
              title="Contrassegna"
            >
              <Flag size={15} />
            </button>
            <button
              className="pill-btn"
              disabled={!selectedMessage}
              onClick={onToggleFlag}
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
  );
};
