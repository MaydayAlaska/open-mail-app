import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { AppIcon } from './AppIcon';
import type { MenuNode } from '../data/menus';
import type { Commands } from '../utils/menu';
import { t } from '../i18n';
import { MenuHit, searchMenus } from '../utils/menuSearch';
import { isRtl } from '../utils/direction';

const WIDTH = 340;

interface HelpSearchPanelProps {
  menus: MenuNode[];
  /** Le voci del menu Aiuto, mostrate finché non si cerca. */
  items: React.ReactNode;
  x: number;
  y: number;
  commands: Commands;
  topics: string[];
  /** La voce su cui si è fermi: la barra apre il suo menu e la indica. */
  onPreview: (hit: MenuHit | null) => void;
  onOpenTopic: (title?: string) => void;
  onClose: () => void;
}

/** Il menu Aiuto con la ricerca, come nella barra di macOS. */
export const HelpSearchPanel: React.FC<HelpSearchPanelProps> = ({
  menus,
  items,
  x,
  y,
  commands,
  topics,
  onPreview,
  onOpenTopic,
  onClose,
}) => {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  // Il campo di ricerca prende il fuoco: chi scriveva deve ritrovare cursore e selezione.
  const [before] = useState(() => {
    const selection = window.getSelection();
    return {
      element: document.activeElement as HTMLElement | null,
      range: selection?.rangeCount ? selection.getRangeAt(0).cloneRange() : null,
    };
  });
  const restore = () => {
    if (!before.element?.isConnected) return;
    before.element.focus();
    if (before.range && before.element.isContentEditable) {
      const selection = window.getSelection();
      selection?.removeAllRanges();
      selection?.addRange(before.range);
    }
  };

  useLayoutEffect(() => {
    input.current?.focus({ preventScroll: true });
    return () => {
      restore();
      onPreview(null);
    };
  }, []);

  const hits = searchMenus(menus, query);
  const needle = query.trim().toLowerCase();
  const matching = needle ? topics.filter((topic) => topic.toLowerCase().includes(needle)) : [];

  const results = needle
    ? [
        ...hits.map((hit) => ({
          key: `m${hit.menu}-${hit.path.join('-')}`,
          label: hit.label,
          hit,
          run: () => {
            const run = hit.id ? commands[hit.id] : undefined;
            if (!run) return;
            restore();
            onClose();
            run();
          },
        })),
        ...[...matching, ''].map((title) => ({
          key: `t${title}`,
          label: title || t('menu.allTopics'),
          hit: null,
          run: () => {
            onClose();
            onOpenTopic(title || undefined);
          },
        })),
      ]
    : [];
  const current = Math.min(active, results.length - 1);
  const preview = results[current]?.hit ?? null;

  useEffect(() => onPreview(preview), [preview?.menu, preview?.path.join('-')]);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      const by = e.key === 'ArrowDown' ? 1 : -1;
      if (results.length) setActive((current + by + results.length) % results.length);
    } else if (e.key === 'Enter') results[current]?.run();
  };

  const row = (r: (typeof results)[number], i: number) => (
    <button
      key={r.key}
      type="button"
      role="menuitem"
      className={`ctx-item menu-hit ${i === current ? 'open' : ''}`}
      onMouseEnter={() => setActive(i)}
      onClick={r.run}
    >
      {r.hit ? <AppIcon id="helpApp" size={14} /> : <AppIcon id="help" size={14} />}
      <span>{r.label}</span>
    </button>
  );

  return (
    <div
      role="menu"
      className="ctx-menu menubar-panel menu-help"
      style={{
        width: WIDTH,
        left: Math.max(4, Math.min(isRtl() ? x - WIDTH : x, window.innerWidth - WIDTH - 4)),
        top: y,
        maxHeight: `calc(100vh - ${y + 6}px)`,
      }}
    >
      <div className="menu-search">
        <input
          ref={input}
          value={query}
          placeholder={t('menu.searchField')}
          aria-label={t('menu.searchLabel')}
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(0);
          }}
          onKeyDown={onKey}
        />
        {query && (
          <button type="button" title={t('menu.searchClear')} onClick={() => setQuery('')}>
            <AppIcon id="close" size={11} />
          </button>
        )}
      </div>
      {!needle && items}
      {hits.length > 0 && <div className="menu-group">{t('menu.hitsItems')}</div>}
      {results.slice(0, hits.length).map(row)}
      {needle && <div className="menu-group">{t('menu.hitsTopics')}</div>}
      {results.slice(hits.length).map((r, i) => row(r, i + hits.length))}
    </div>
  );
};
