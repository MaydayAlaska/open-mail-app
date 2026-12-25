import React, { useEffect, useState } from 'react';
import { AppIcon } from './AppIcon';

export const FLAG_COLORS: { name: string; hex: string }[] = [
  { name: 'Arancione', hex: '#ff9f0a' },
  { name: 'Rosso', hex: '#ff453a' },
  { name: 'Viola', hex: '#bf5af2' },
  { name: 'Blu', hex: '#0a84ff' },
  { name: 'Giallo', hex: '#ffd60a' },
  { name: 'Verde', hex: '#30d158' },
  { name: 'Grigio', hex: '#8e8e93' },
];

export interface ContextMenuEntry {
  label?: string;
  divider?: boolean;
  danger?: boolean;
  disabled?: boolean;
  /** Voce con spunta: se definito, il menu riserva la colonna a sinistra. */
  checked?: boolean;
  type?: 'flags';
  activeFlagColor?: string;
  onSelectFlag?: (hex: string | null) => void;
  submenu?: ContextMenuEntry[];
  onClick?: () => void;
}

interface ContextMenuProps {
  x: number;
  y: number;
  items: ContextMenuEntry[];
  onClose: () => void;
}

export const ContextMenu: React.FC<ContextMenuProps> = ({ x, y, items, onClose }) => {
  const [openSubIdx, setOpenSubIdx] = useState<number | null>(null);

  useEffect(() => {
    const close = () => onClose();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('click', close);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('click', close);
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  const checkable = items.some((item) => item.checked !== undefined);
  const estimatedHeight = items.length * 29 + 30;
  const clampedX = Math.min(x, window.innerWidth - 250);
  const clampedY = Math.max(8, Math.min(y, window.innerHeight - estimatedHeight));

  return (
    <div
      className="ctx-menu"
      style={{ left: clampedX, top: clampedY }}
      onClick={(e) => e.stopPropagation()}
    >
      {items.map((item, idx) => {
        if (item.divider) {
          return <div key={idx} className="ctx-divider" />;
        }

        if (item.type === 'flags') {
          return (
            <div key={idx} className="ctx-flags-block">
              <div className="ctx-flags-label">{item.label || 'Contrassegno:'}</div>
              <div className="ctx-flags-row">
                <button
                  type="button"
                  className="ctx-flag-btn"
                  title="Rimuovi contrassegno"
                  onClick={() => {
                    item.onSelectFlag?.(null);
                    onClose();
                  }}
                >
                  <span className="ctx-flag-clear">
                    <AppIcon id="flag" size={13} />
                  </span>
                </button>
                {FLAG_COLORS.map((c) => (
                  <button
                    key={c.hex}
                    type="button"
                    className={`ctx-flag-btn ${item.activeFlagColor === c.hex ? 'selected' : ''}`}
                    title={c.name}
                    onClick={() => {
                      item.onSelectFlag?.(c.hex);
                      onClose();
                    }}
                  >
                    <AppIcon id="flag" size={13} fill={c.hex} color={c.hex} />
                  </button>
                ))}
              </div>
            </div>
          );
        }

        const hasSub = Boolean(item.submenu && item.submenu.length > 0);
        return (
          <div
            key={idx}
            className="ctx-item-wrap"
            onMouseEnter={() => setOpenSubIdx(hasSub ? idx : null)}
            onMouseLeave={() => {
              if (!hasSub) setOpenSubIdx(null);
            }}
          >
            <button
              type="button"
              className={`ctx-item ${item.danger ? 'danger' : ''}`}
              disabled={item.disabled}
              role={item.checked === undefined ? undefined : 'menuitemcheckbox'}
              aria-checked={item.checked}
              onClick={() => {
                if (hasSub) return;
                item.onClick?.();
                onClose();
              }}
            >
              {checkable && (
                <span className="ctx-check">{item.checked && <AppIcon id="check" size={12} />}</span>
              )}
              <span className="ctx-label">{item.label}</span>
              {hasSub && <AppIcon id="chevronRight" size={13} className="ctx-chevron" />}
            </button>

            {hasSub && openSubIdx === idx && item.submenu && (
              <div className="ctx-menu ctx-submenu">
                {item.submenu.map((sub, sIdx) =>
                  sub.divider ? (
                    <div key={sIdx} className="ctx-divider" />
                  ) : (
                    <button
                      key={sIdx}
                      type="button"
                      className={`ctx-item ${sub.danger ? 'danger' : ''}`}
                      onClick={() => {
                        sub.onClick?.();
                        onClose();
                      }}
                    >
                      <span>{sub.label}</span>
                    </button>
                  )
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
