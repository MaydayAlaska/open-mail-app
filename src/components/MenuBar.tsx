import React, { useLayoutEffect, useRef, useState } from 'react';
import { AppIcon } from './AppIcon';
import type { MenuNode } from '../data/menus';
import type { MenuHit } from '../utils/menuSearch';
import { HelpSearchPanel } from './HelpSearchPanel';
import { Commands, shortcutLabel } from '../utils/menu';
import { isRtl } from '../utils/direction';

interface MenuBarProps {
  menus: MenuNode[];
  commands: Commands;
  checked: Set<string>;
  openMenu: number | null;
  onOpenMenu: (index: number | null) => void;
  onClose: () => void;
  /** Barra sempre visibile: lo spazio vuoto trascina la finestra. */
  fixed?: boolean;
  /** Gli argomenti cercabili nel menu Aiuto, e come aprirli. */
  topics: string[];
  onOpenTopic: (title?: string) => void;
}

/** La barra dei menu dentro la finestra. Non ruba il focus: Taglia, Grassetto & c. restano nell'editor. */
export const MenuBar: React.FC<MenuBarProps> = ({
  menus,
  commands,
  checked,
  openMenu,
  onOpenMenu,
  onClose,
  fixed,
  topics,
  onOpenTopic,
}) => {
  const [anchor, setAnchor] = useState({ x: 0, y: 30 });
  const current = openMenu === null ? null : menus[openMenu];
  // La voce trovata dalla ricerca, con il menu che la contiene.
  const [found, setFound] = useState<MenuHit | null>(null);
  const titles = useRef<(HTMLButtonElement | null)[]>([]);
  const help = current && current !== '-' && current.search;
  const target = help && found && found.menu !== openMenu ? menus[found.menu] : null;

  return (
    <div
      className={`menubar ${current ? 'dropped' : ''}`}
      role="menubar"
      data-tauri-drag-region={fixed || undefined}
      onMouseDown={(e) => {
        if (!(e.target as HTMLElement).closest('input')) e.preventDefault();
      }}
    >
      {menus.map((menu, i) => {
        if (menu === '-') return null;
        const show = (el: HTMLElement) => {
          const rect = el.getBoundingClientRect();
          setAnchor({ x: isRtl() ? rect.right : rect.left, y: rect.bottom + 4 });
          onOpenMenu(i);
        };
        return (
          <button
            key={menu.label}
            type="button"
            ref={(el) => (titles.current[i] = el)}
            className={`menubar-title ${openMenu === i || (target && found?.menu === i) ? 'active' : ''}`}
            onClick={(e) => (openMenu === i ? onOpenMenu(null) : show(e.currentTarget))}
            onMouseEnter={(e) => openMenu !== null && show(e.currentTarget)}
          >
            {menu.label}
          </button>
        );
      })}
      {help && current.items && (
        <HelpSearchPanel
          menus={menus}
          x={anchor.x}
          y={anchor.y}
          commands={commands}
          topics={topics}
          onPreview={setFound}
          onOpenTopic={onOpenTopic}
          onClose={onClose}
          items={current.items.map((item, i) =>
            item === '-' ? (
              <div key={i} className="ctx-divider" />
            ) : (
              <button
                key={i}
                type="button"
                role="menuitem"
                className="ctx-item"
                disabled={!(item.id && commands[item.id])}
                onClick={() => {
                  const run = item.id && commands[item.id];
                  if (!run) return;
                  onClose();
                  run();
                }}
              >
                {item.label}
              </button>
            )
          )}
        />
      )}
      {target && target !== '-' && target.items && found && (
        <MenuPanel
          key={target.label}
          items={target.items}
          path={found.path}
          x={titles.current[found.menu]?.getBoundingClientRect()[isRtl() ? 'right' : 'left'] ?? 0}
          y={anchor.y}
          commands={commands}
          checked={checked}
          onClose={onClose}
        />
      )}
      {!help && current && current !== '-' && current.items && (
        <MenuPanel
          key={current.label}
          items={current.items}
          x={anchor.x}
          y={anchor.y}
          commands={commands}
          checked={checked}
          onClose={onClose}
        />
      )}
    </div>
  );
};

interface PanelProps {
  items: MenuNode[];
  x: number;
  y: number;
  /** Il bordo da usare se dal lato di apertura non c'è posto. */
  flipX?: number;
  commands: Commands;
  checked: Set<string>;
  onClose: () => void;
  /** Il percorso della voce da indicare, aprendo i sottomenu che servono. */
  path?: number[];
}

const MenuPanel: React.FC<PanelProps> = ({ items, x, y, flipX, commands, checked, onClose, path }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState({ left: x, top: y });
  const [sub, setSub] = useState<{ index: number; rect: DOMRect } | null>(null);

  useLayoutEffect(() => {
    const box = ref.current;
    if (!box) return;
    const { offsetWidth: w, scrollHeight: h } = box;
    // Da destra a sinistra `x` è il bordo destro del pannello, e si cambia lato dall'altra parte.
    const rtl = isRtl();
    const start = rtl ? x - w : x;
    const fits = rtl ? start >= 4 : start + w <= window.innerWidth - 4;
    const flipped = flipX === undefined ? window.innerWidth - w - 4 : rtl ? flipX : flipX - w;
    setAt({
      left: Math.max(4, Math.min(fits ? start : flipped, window.innerWidth - w - 4)),
      top: Math.max(30, Math.min(y, window.innerHeight - h - 8)),
    });
    setSub(null);
  }, [items, x, y, flipX]);

  const child = sub && items[sub.index];
  const [arrow, setArrow] = useState<{ left: number; top: number } | null>(null);
  const marked = path?.[0];

  // Dopo che il pannello è al suo posto: si apre il sottomenu o si punta la voce.
  useLayoutEffect(() => {
    setArrow(null);
    const row = marked === undefined ? null : ref.current?.querySelector(`[data-index="${marked}"]`);
    if (!row) return setSub(null);
    row.scrollIntoView({ block: 'nearest' });
    const rect = row.getBoundingClientRect();
    if (path && path.length > 1) setSub({ index: marked!, rect });
    else {
      setSub(null);
      setArrow({ left: isRtl() ? rect.left - 60 : rect.right - 4, top: rect.top + rect.height / 2 });
    }
  }, [at, path?.join('-')]);

  return (
    <>
      <div
        ref={ref}
        role="menu"
        className="ctx-menu menubar-panel"
        style={{ ...at, maxHeight: `calc(100vh - ${at.top + 6}px)` }}
        onScroll={() => setSub(null)}
      >
        {items.map((item, i) => {
          if (item === '-') return <div key={i} className="ctx-divider" />;
          const run = item.id ? commands[item.id] : undefined;
          const enabled = Boolean(item.items || run);
          return (
            <button
              key={i}
              type="button"
              role="menuitem"
              data-index={i}
              disabled={!enabled}
              className={`ctx-item ${sub?.index === i ? 'open' : ''} ${
                marked === i ? 'found' : ''
              }`}
              onMouseEnter={(e) =>
                setSub(item.items ? { index: i, rect: e.currentTarget.getBoundingClientRect() } : null)
              }
              onClick={() => {
                if (!run) return;
                onClose();
                run();
              }}
            >
              <span className="menubar-label">
                <span className="menubar-check">
                  {item.id && checked.has(item.id) && <AppIcon id="check" size={12} />}
                </span>
                {item.label}
              </span>
              {item.items ? (
                <AppIcon id="chevronRight" size={13} className="ctx-chevron" />
              ) : (
                <span className="menubar-key">{item.key && shortcutLabel(item.key)}</span>
              )}
            </button>
          );
        })}
      </div>
      {sub && child && child !== '-' && child.items && (
        <MenuPanel
          items={child.items}
          x={isRtl() ? sub.rect.left - 2 : sub.rect.right + 2}
          y={sub.rect.top - 5}
          flipX={isRtl() ? sub.rect.right + 2 : sub.rect.left - 2}
          commands={commands}
          checked={checked}
          onClose={onClose}
          path={sub.index === marked ? path?.slice(1) : undefined}
        />
      )}
      {arrow && <div className="menu-arrow" style={arrow} aria-hidden="true" />}
    </>
  );
};
