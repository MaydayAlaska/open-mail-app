import { useCallback, useEffect, useState } from 'react';
import type { Prompt } from '../components/PromptDialog';
import { backendAvailable, BlocklistStatus, blocklistSetKey, blocklistStatus, blocklistSync } from '../utils/mailBackend';

export interface Blocklists {
  sources: BlocklistStatus[];
  enabled: string[];
  busy: boolean;
  error: string;
  /** Cambia a ogni allineamento: i controlli sui messaggi vanno rifatti. */
  revision: number;
  toggle: (source: BlocklistStatus) => void;
  refresh: (id: string) => void;
  saveKey: (id: string, key: string) => void;
  openTerms: (url: string) => void;
}

/** Ogni quanto si guarda se qualche elenco è scaduto; l'intervallo di ciascuno lo decide il backend. */
const HOUR = 60 * 60 * 1000;

/** Gli elenchi di siti malevoli scelti: li tiene aggiornati e li attiva dopo una conferma. */
export function useBlocklists(
  enabled: string[],
  onEnabled: (next: string[]) => void,
  ask: (prompt: Prompt) => void,
  openTerms: (url: string) => void
): Blocklists {
  const [sources, setSources] = useState<BlocklistStatus[]>([]);
  const [pending, setPending] = useState(0);
  const [error, setError] = useState('');
  const [revision, setRevision] = useState(0);
  const chosen = enabled.join();

  const sync = useCallback(
    async (force?: string) => {
      if (!backendAvailable()) return;
      setPending((n) => n + 1);
      try {
        setSources(await blocklistSync(chosen ? chosen.split(',') : [], force));
        setError('');
        setRevision((n) => n + 1);
      } catch (err) {
        setError(String(err));
      } finally {
        setPending((n) => n - 1);
      }
    },
    [chosen]
  );

  useEffect(() => {
    if (!backendAvailable()) return;
    // I nomi e le condizioni servono subito, senza aspettare gli scaricamenti.
    void blocklistStatus().then(setSources, () => {});
    void sync();
    const timer = window.setInterval(() => void sync(), HOUR);
    return () => window.clearInterval(timer);
  }, [sync]);

  return {
    sources,
    enabled,
    busy: pending > 0,
    error,
    revision,
    openTerms,
    refresh: (id) => void sync(id),
    saveKey: (id, key) =>
      void blocklistSetKey(id, key).then(
        () => sync(id),
        (err) => setError(String(err))
      ),
    toggle: (source) => {
      if (enabled.includes(source.id)) return onEnabled(enabled.filter((id) => id !== source.id));
      ask({
        title: `Attivare ${source.name}?`,
        message: `${source.terms} Rispettare le condizioni del servizio spetta a te. Mail scaricherà l’elenco e farà il confronto su questo computer.`,
        confirmLabel: 'Attiva',
        onConfirm: () => onEnabled([...enabled, source.id]),
      });
    },
  };
}
