import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AppIcon } from './AppIcon';
import { EmailMessage } from '../types';
import { listLabel } from '../utils/dates';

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
          {tokens.map((t) => (
            <span key={t.id} className="search-token">
              <span className="search-token-kind">{t.label}</span>
              <button
                type="button"
                className="search-token-x"
                onClick={() => removeToken(t.id)}
                title="Rimuovi filtro"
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
            placeholder={tokens.length === 0 ? 'Cerca' : ''}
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
            title="Cancella ricerca"
          >
            <AppIcon id="close" size={11} />
          </button>
        )}
      </div>

      {showPopover && (
        <div className="search-popover">
          <div className="search-pop-section">Suggerimenti di ricerca</div>
          {peopleSuggestions.map((p) => (
            <button
              key={p.email}
              type="button"
              className="search-pop-item"
              onClick={() =>
                addToken({ kind: 'from', label: `Da: ${p.name}`, value: p.email })
              }
            >
              <AppIcon id="user" size={13} />
              <span>
                Messaggi da <strong>{p.name}</strong>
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
                  label: `Oggetto: ${query.trim()}`,
                  value: query.trim(),
                })
              }
            >
              <AppIcon id="document" size={13} />
              <span>
                L’oggetto contiene <strong>“{query.trim()}”</strong>
              </span>
            </button>
          )}

          <button
            type="button"
            className="search-pop-item"
            onClick={() =>
              addToken({ kind: 'attachment', label: 'Con allegati', value: 'yes' })
            }
          >
            <AppIcon id="attachment" size={13} />
            <span>Messaggi con allegati</span>
          </button>

          <button
            type="button"
            className="search-pop-item"
            onClick={() =>
              addToken({ kind: 'unread', label: 'Non letti', value: 'yes' })
            }
          >
            <AppIcon id="mail" size={13} />
            <span>Messaggi non letti</span>
          </button>

          <button
            type="button"
            className="search-pop-item"
            onClick={() =>
              addToken({ kind: 'flagged', label: 'Contrassegnati', value: 'yes' })
            }
          >
            <AppIcon id="flag" size={13} />
            <span>Messaggi contrassegnati</span>
          </button>

          {query.trim().length > 0 && (
            <>
              <div className="ctx-divider" />
              <div className="search-pop-section">Migliori risultati</div>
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
                      <span>{m.scheduledLabel ? 'Programmata' : listLabel(m.date)}</span>
                    </div>
                    <div className="search-hit-sub">{m.subject}</div>
                  </button>
                ))
              ) : (
                <div className="search-pop-empty">
                  Nessun messaggio trovato
                  {searchScope === 'current' && (
                    <button
                      type="button"
                      className="search-scope-link"
                      onClick={() => {
                        onScopeChange('all');
                        setFocused(false);
                      }}
                    >
                      Cerca in tutte le caselle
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
              Tutte le caselle
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
