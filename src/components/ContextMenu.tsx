import React, { useEffect, useState } from 'react';
import { AppIcon } from './AppIcon';
import { MessageKey, t } from '../i18n';
import { isRtl } from '../utils/direction';

export const FLAG_COLORS: { id: string; label: MessageKey; hex: string }[] = [
  { id: 'Orange', label: 'flag.orange', hex: '#ff9f0a' },
  { id: 'Red', label: 'flag.red', hex: '#ff453a' },
  { id: 'Purple', label: 'flag.purple', hex: '#bf5af2' },
  { id: 'Blue', label: 'flag.blue', hex: '#0a84ff' },
  { id: 'Yellow', label: 'flag.yellow', hex: '#ffd60a' },
  { id: 'Green', label: 'flag.green', hex: '#30d158' },
  { id: 'Gray', label: 'flag.gray', hex: '#8e8e93' },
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
  // Da destra a sinistra il menu si apre verso sinistra: stessi conti, misurati dal bordo destro.
  const rtl = isRtl();
  const clampedX = Math.min(rtl ? window.innerWidth - x : x, window.innerWidth - 250);
  const clampedY = Math.max(8, Math.min(y, window.innerHeight - estimatedHeight));

  return (
    <div
      className="ctx-menu"
      style={{ [rtl ? 'right' : 'left']: clampedX, top: clampedY }}
      onClick={(e) => e.stopPropagation()}
    >
      {items.map((item, idx) => {
        if (item.divider) {
          return <div key={idx} className="ctx-divider" />;
        }

        if (item.type === 'flags') {
          return (
            <div key={idx} className="ctx-flags-block">
              <div className="ctx-flags-label">{item.label || t('flag.label')}</div>
              <div className="ctx-flags-row">
                <button
                  type="button"
                  className="ctx-flag-btn"
                  title={t('flag.remove')}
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
                    title={t(c.label)}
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
