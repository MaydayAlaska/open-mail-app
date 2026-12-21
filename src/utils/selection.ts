import { EmailMessage } from '../types';

/** Mantiene solo gli id effettivamente presenti nella lista visibile corrente (come `_normalizedSelection:` in Mail.app). */
export function normalizeSelection(ids: Set<string>, visible: EmailMessage[]): Set<string> {
  if (ids.size === 0) return ids;
  const visibleIds = new Set(visible.map((m) => m.id));
  let changed = false;
  const next = new Set<string>();
  for (const id of ids) {
    if (visibleIds.has(id)) {
      next.add(id);
    } else {
      changed = true;
    }
  }
  return changed ? next : ids;
}

/** Seleziona l'intervallo contiguo tra ancora e destinazione nella lista visibile. */
export function computeRangeSelection(
  visible: EmailMessage[],
  anchorId: string,
  targetId: string
): Set<string> {
  const from = visible.findIndex((m) => m.id === anchorId);
  const to = visible.findIndex((m) => m.id === targetId);
  if (from === -1 || to === -1) {
    return to === -1 ? new Set() : new Set([targetId]);
  }
  const [start, end] = from <= to ? [from, to] : [to, from];
  const next = new Set<string>();
  for (let i = start; i <= end; i++) {
    next.add(visible[i].id);
  }
  return next;
}

/**
 * Regola di `_actionMessagesForOperation:clickedRow:` di Mail.app:
 * se il clic destro è su un messaggio già selezionato (o senza clic su una riga),
 * l'azione riguarda tutta la selezione; altrimenti solo il messaggio cliccato.
 */
export function resolveActionTargets(
  visible: EmailMessage[],
  selectedIds: Set<string>,
  clickedMsg?: EmailMessage
): EmailMessage[] {
  if (!clickedMsg || selectedIds.has(clickedMsg.id)) {
    const selected = visible.filter((m) => selectedIds.has(m.id));
    if (selected.length > 0) return selected;
    return clickedMsg ? [clickedMsg] : [];
  }
  return [clickedMsg];
}

/** Se almeno un messaggio non è letto → segna tutti come letti; altrimenti come non letti. */
export function shouldMarkRead(msgs: EmailMessage[]): boolean {
  return msgs.some((m) => m.unread);
}
