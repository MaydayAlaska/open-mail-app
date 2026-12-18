import React, { useEffect, useRef, useState } from 'react';
import { AppIcon } from './AppIcon';

export interface MacSelectOption<T extends string | number> {
  value: T;
  label: string;
}

interface MacSelectProps<T extends string | number> {
  value: T;
  options: MacSelectOption<T>[];
  onChange: (value: T) => void;
}

export function MacSelect<T extends string | number>({
  value,
  options,
  onChange,
}: MacSelectProps<T>) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleKey);
    };
  }, [open]);

  const current = options.find((o) => o.value === value) ?? options[0];

  return (
    <div className="mac-select" ref={rootRef}>
      <button
        type="button"
        className="mac-select-btn"
        onClick={() => setOpen((v) => !v)}
      >
        <span className="mac-select-label">{current?.label}</span>
        <span className="mac-select-chevrons">
          <AppIcon id="chevronsUpDown" size={11} strokeWidth={2.4} />
        </span>
      </button>

      {open && (
        <div className="mac-select-menu">
          {options.map((opt) => {
            const isSelected = opt.value === value;
            return (
              <button
                key={String(opt.value)}
                type="button"
                className={`mac-select-option ${isSelected ? 'selected' : ''}`}
                onClick={() => {
                  onChange(opt.value);
                  setOpen(false);
                }}
              >
                <span className="mac-select-check">
                  {isSelected && <AppIcon id="check" size={12} strokeWidth={2.5} />}
                </span>
                <span>{opt.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
