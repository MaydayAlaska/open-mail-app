import React, { useLayoutEffect, useRef, useState } from 'react';
import { ChevronRight, Check } from 'lucide-react';
import type { MenuNode } from '../data/menus';
import { Commands, shortcutLabel } from '../utils/menu';

interface MenuBarProps {
  menus: MenuNode[];
  commands: Commands;
  checked: Set<string>;
  openMenu: number | null;
  onOpenMenu: (index: number | null) => void;
  onClose: () => void;
}

/** La barra dei menu dentro la finestra. Non ruba il focus: Taglia, Grassetto & c. restano nell'editor. */
export const MenuBar: React.FC<MenuBarProps> = ({
  menus,
  commands,
  checked,
  openMenu,
  onOpenMenu,
  onClose,
}) => {
  const [anchor, setAnchor] = useState({ x: 0, y: 30 });
  const current = openMenu === null ? null : menus[openMenu];

  return (
    <div
      className={`menubar ${current ? 'dropped' : ''}`}
      role="menubar" onMouseDown={(e) => e.preventDefault()}>
      {menus.map((menu, i) => {
        if (menu === '-') return null;
        const show = (el: HTMLElement) => {
          const rect = el.getBoundingClientRect();
          setAnchor({ x: rect.left, y: rect.bottom + 4 });
          onOpenMenu(i);
        };
        return (
          <button
            key={menu.label}
            type="button"
            className={`menubar-title ${openMenu === i ? 'active' : ''}`}
            onClick={(e) => (openMenu === i ? onOpenMenu(null) : show(e.currentTarget))}
            onMouseEnter={(e) => openMenu !== null && show(e.currentTarget)}
          >
            {menu.label}
          </button>
        );
      })}
      {current && current !== '-' && current.items && (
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
  /** Il bordo sinistro da usare se a destra non c'è posto. */
  flipX?: number;
  commands: Commands;
  checked: Set<string>;
  onClose: () => void;
}

const MenuPanel: React.FC<PanelProps> = ({ items, x, y, flipX, commands, checked, onClose }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState({ left: x, top: y });
  const [sub, setSub] = useState<{ index: number; rect: DOMRect } | null>(null);

  useLayoutEffect(() => {
    const box = ref.current;
    if (!box) return;
    const { offsetWidth: w, scrollHeight: h } = box;
    const fits = x + w <= window.innerWidth - 4;
    setAt({
      left: Math.max(4, fits ? x : flipX !== undefined ? flipX - w : window.innerWidth - w - 4),
      top: Math.max(30, Math.min(y, window.innerHeight - h - 8)),
    });
    setSub(null);
  }, [items, x, y, flipX]);

  const child = sub && items[sub.index];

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
              disabled={!enabled}
              className={`ctx-item ${sub?.index === i ? 'open' : ''}`}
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
                  {item.id && checked.has(item.id) && <Check size={12} />}
                </span>
                {item.label}
              </span>
              {item.items ? (
                <ChevronRight size={13} className="ctx-chevron" />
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
          x={sub.rect.right + 2}
          y={sub.rect.top - 5}
          flipX={sub.rect.left - 2}
          commands={commands}
          checked={checked}
          onClose={onClose}
        />
      )}
    </>
  );
};
