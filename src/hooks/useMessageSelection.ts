import { useCallback, useEffect, useMemo, useState } from 'react';
import { EmailMessage } from '../types';
import { computeRangeSelection, normalizeSelection } from '../utils/selection';

export interface SelectionClickEvent {
  metaKey: boolean;
  ctrlKey: boolean;
  shiftKey: boolean;
}

interface UseMessageSelectionParams {
  visible: EmailMessage[];
  /** Callback chiamata sul clic singolo per segnare come letto / azioni di apertura. */
  onSingleSelect?: (msg: EmailMessage) => void;
}

/**
 * Gestisce la selezione multipla della lista email seguendo il comportamento di Mail.app:
 * clic singolo, Cmd/Ctrl+clic (toggle), Shift+clic (intervallo), Cmd/Ctrl+A,
 * Shift+Freccia Su/Giù ed Esc.
 */
export function useMessageSelection({ visible, onSingleSelect }: UseMessageSelectionParams) {
  const [selectedIds, setSelectedIds] = useState<Set<string>>(() => new Set());
  const [anchorId, setAnchorId] = useState<string | null>(null);
  const [primaryId, setPrimaryId] = useState<string | null>(null);

  // Rimuove id non più visibili (cambio cartella, filtro, eliminazione).
  useEffect(() => {
    setSelectedIds((prev) => normalizeSelection(prev, visible));
  }, [visible]);

  const setSingleId = useCallback((id: string | null) => {
    setPrimaryId(id);
    setAnchorId(id);
    setSelectedIds(id ? new Set([id]) : new Set());
  }, []);

  const handleRowClick = useCallback(
    (msg: EmailMessage, e?: SelectionClickEvent) => {
      const toggle = Boolean(e && (e.metaKey || e.ctrlKey));
      const range = Boolean(e && e.shiftKey);

      if (range && anchorId) {
        const next = computeRangeSelection(visible, anchorId, msg.id);
        setSelectedIds(next);
        setPrimaryId(msg.id);
        return;
      }

      if (toggle) {
        setSelectedIds((prev) => {
          const base = normalizeSelection(prev, visible);
          // Se era selezionata solo la riga primaria implicita (selectedIds vuoto), la include prima del toggle.
          if (base.size === 0 && primaryId && visible.some((m) => m.id === primaryId)) {
            base.add(primaryId);
          }
          const next = new Set(base);
          if (next.has(msg.id)) {
            next.delete(msg.id);
          } else {
            next.add(msg.id);
          }
          return next;
        });
        setAnchorId(msg.id);
        setPrimaryId(msg.id);
        return;
      }

      setSingleId(msg.id);
      onSingleSelect?.(msg);
    },
    [anchorId, primaryId, visible, setSingleId, onSingleSelect]
  );

  const selectAll = useCallback(() => {
    if (visible.length === 0) return;
    setSelectedIds(new Set(visible.map((m) => m.id)));
    if (!anchorId || !visible.some((m) => m.id === anchorId)) {
      setAnchorId(visible[0].id);
    }
    if (!primaryId || !visible.some((m) => m.id === primaryId)) {
      setPrimaryId(visible[0].id);
    }
  }, [visible, anchorId, primaryId]);

  const clearSelection = useCallback(() => {
    if (primaryId && visible.some((m) => m.id === primaryId)) {
      setSingleId(primaryId);
    } else {
      setSingleId(null);
    }
  }, [primaryId, visible, setSingleId]);

  const moveSelection = useCallback(
    (direction: 'up' | 'down', extend: boolean) => {
      if (visible.length === 0) return;
      const currentIdx = primaryId ? visible.findIndex((m) => m.id === primaryId) : -1;
      const delta = direction === 'down' ? 1 : -1;
      const nextIdx =
        currentIdx === -1
          ? direction === 'down'
            ? 0
            : visible.length - 1
          : Math.max(0, Math.min(visible.length - 1, currentIdx + delta));
      const target = visible[nextIdx];
      if (!target) return;

      if (extend && anchorId) {
        setSelectedIds(computeRangeSelection(visible, anchorId, target.id));
        setPrimaryId(target.id);
      } else {
        setSingleId(target.id);
        onSingleSelect?.(target);
      }
    },
    [visible, primaryId, anchorId, setSingleId, onSingleSelect]
  );

  const selectedMessages = useMemo(() => {
    if (selectedIds.size === 0) return [];
    return visible.filter((m) => selectedIds.has(m.id));
  }, [visible, selectedIds]);

  return {
    selectedIds,
    primaryId,
    setPrimaryId: setSingleId,
    selectedMessages,
    handleRowClick,
    selectAll,
    clearSelection,
    moveSelection,
  };
}
