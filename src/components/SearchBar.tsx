import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AppIcon } from './AppIcon';
import { EmailMessage } from '../types';
import { listLabel } from '../utils/dates';
import { t } from '../i18n';
import { subjectLabel } from '../utils/subject';

export interface SearchToken {
  id: string;
  kind: 'from' | 'subject' | 'attachment' | 'unread' | 'flagged';
  label: string;
  value: string;
}

interface SearchBarProps {
  query: string;
  onQueryChange: (q: string) => void;
  tokens: SearchToken[];
  onTokensChange: (tokens: SearchToken[]) => void;
  allMessages: EmailMessage[];
  onSelectMessage: (msg: EmailMessage) => void;
  searchScope: 'current' | 'all';
  onScopeChange: (scope: 'current' | 'all') => void;
  currentMailboxLabel: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  query,
  onQueryChange,
  tokens,
  onTokensChange,
  allMessages,
  onSelectMessage,
  searchScope,
  onScopeChange,
  currentMailboxLabel,
}) => {
  const [focused, setFocused] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!focused) return;
    const onOutside = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setFocused(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setFocused(false);
    };
    window.addEventListener('mousedown', onOutside);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('mousedown', onOutside);
      window.removeEventListener('keydown', onKey);
    };
  }, [focused]);

  const addToken = (token: Omit<SearchToken, 'id'>) => {
    const exists = tokens.some((t) => t.kind === token.kind && t.value === token.value);
    if (!exists) {
      onTokensChange([...tokens, { ...token, id: `${token.kind}-${Date.now()}` }]);
    }
    onQueryChange('');
    setFocused(false);
  };

  const removeToken = (id: string) => {
    onTokensChange(tokens.filter((t) => t.id !== id));
  };

  const peopleSuggestions = useMemo(() => {
    const q = query.trim().toLowerCase();
    const seen = new Set<string>();
    const list: { name: string; email: string }[] = [];
    for (const m of allMessages) {
      if (seen.has(m.fromEmail)) continue;
      if (!q || m.fromName.toLowerCase().includes(q) || m.fromEmail.toLowerCase().includes(q)) {
        seen.add(m.fromEmail);
        list.push({ name: m.fromName, email: m.fromEmail });
      }
    }
    return list.slice(0, 3);
  }, [allMessages, query]);

  const topHits = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return allMessages
      .filter((m) => {
        const hay = `${m.fromName} ${m.fromEmail} ${m.subject} ${m.body}`.toLowerCase();
        return hay.includes(q);
      })
      .slice(0, 4);
  }, [allMessages, query]);

  const showPopover = focused && (query.trim().length > 0 || tokens.length === 0);

  return (
    <div className="search-wrap" ref={rootRef}>
      <div className={`search-box ${focused ? 'focused' : ''}`}>
        <AppIcon id="search" size={13} color="var(--text-muted)" style={{ flexShrink: 0 }} />
        <div className="search-tokens-row">
          {tokens.map((token) => (
            <span key={token.id} className="search-token">
              <span className="search-token-kind">{token.label}</span>
              <button
                type="button"
                className="search-token-x"
                onClick={() => removeToken(token.id)}
                title={t('reader.removeFilter')}
              >
                <AppIcon id="close" size={10} />
              </button>
            </span>
          ))}
          <input
            value={query}
            onFocus={() => setFocused(true)}
            onChange={(e) => {
              onQueryChange(e.target.value);
              setFocused(true);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Backspace' && query === '' && tokens.length > 0) {
                removeToken(tokens[tokens.length - 1].id);
              }
            }}
            placeholder={tokens.length === 0 ? t('account.search') : ''}
          />
        </div>
        {(query.length > 0 || tokens.length > 0) && (
          <button
            type="button"
            className="search-clear-btn"
            onClick={() => {
              onQueryChange('');
              onTokensChange([]);
            }}
            title={t('reader.clearSearch')}
          >
            <AppIcon id="close" size={11} />
          </button>
        )}
      </div>

      {showPopover && (
        <div className="search-popover">
          <div className="search-pop-section">{t('reader.searchSuggestions')}</div>
          {peopleSuggestions.map((p) => (
            <button
              key={p.email}
              type="button"
              className="search-pop-item"
              onClick={() =>
                addToken({ kind: 'from', label: t('reader.fromToken', { name: p.name }), value: p.email })
              }
            >
              <AppIcon id="user" size={13} />
              <span>
                {t('reader.messagesFrom')} <strong>{p.name}</strong>
              </span>
            </button>
          ))}

          {query.trim().length > 0 && (
            <button
              type="button"
              className="search-pop-item"
              onClick={() =>
                addToken({
                  kind: 'subject',
                  label: t('reader.subject', { query: query.trim() }),
                  value: query.trim(),
                })
              }
            >
              <AppIcon id="document" size={13} />
              <span>
                {t('reader.subjectContains')} <strong>“{query.trim()}”</strong>
              </span>
            </button>
          )}

          <button
            type="button"
            className="search-pop-item"
            onClick={() =>
              addToken({ kind: 'attachment', label: t('reader.withAttachments'), value: 'yes' })
            }
          >
            <AppIcon id="attachment" size={13} />
            <span>{t('reader.messagesWithAttachments')}</span>
          </button>

          <button
            type="button"
            className="search-pop-item"
            onClick={() =>
              addToken({ kind: 'unread', label: t('reader.unread'), value: 'yes' })
            }
          >
            <AppIcon id="mail" size={13} />
            <span>{t('reader.unreadMessages')}</span>
          </button>

          <button
            type="button"
            className="search-pop-item"
            onClick={() =>
              addToken({ kind: 'flagged', label: t('reader.flagged'), value: 'yes' })
            }
          >
            <AppIcon id="flag" size={13} />
            <span>{t('reader.flaggedMessages')}</span>
          </button>

          {query.trim().length > 0 && (
            <>
              <div className="ctx-divider" />
              <div className="search-pop-section">{t('reader.topHits')}</div>
              {topHits.length > 0 ? (
                topHits.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    className="search-pop-hit"
                    onClick={() => {
                      onScopeChange('all');
                      onSelectMessage(m);
                      setFocused(false);
                    }}
                  >
                    <div className="search-hit-top">
                      <strong>{m.fromName}</strong>
                      <span>{m.scheduledLabel ? t('reader.scheduled') : listLabel(m.date)}</span>
                    </div>
                    <div className="search-hit-sub">{subjectLabel(m.subject)}</div>
                  </button>
                ))
              ) : (
                <div className="search-pop-empty">
                  {t('reader.noMessagesFound')}
                  {searchScope === 'current' && (
                    <button
                      type="button"
                      className="search-scope-link"
                      onClick={() => {
                        onScopeChange('all');
                        setFocused(false);
                      }}
                    >
                      {t('reader.searchAllMailboxes')}
                    </button>
                  )}
                </div>
              )}
            </>
          )}

          <div className="ctx-divider" />
          <div className="search-pop-scope">
            <button
              type="button"
              className={`scope-chip ${searchScope === 'current' ? 'active' : ''}`}
              onClick={() => onScopeChange('current')}
            >
              {currentMailboxLabel}
            </button>
            <button
              type="button"
              className={`scope-chip ${searchScope === 'all' ? 'active' : ''}`}
              onClick={() => onScopeChange('all')}
            >
              {t('reader.allMailboxes')}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
