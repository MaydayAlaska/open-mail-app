import { Dispatch, SetStateAction, useCallback, useEffect, useRef, useState } from 'react';
import type { MailAccount } from '../components/AddAccountModal';
import type { EmailMessage, MailFolder } from '../types';
import {
  backendAvailable,
  listenMail,
  loadMail,
  MailDelta,
  syncMail,
  watchMail,
} from '../utils/mailBackend';

export interface SyncStatus {
  state: 'syncing' | 'ok' | 'error';
  message?: string;
  at?: number;
}

const INTERVALS_MS: Record<string, number> = {
  auto: 5 * 60_000,
  '1m': 60_000,
  '5m': 5 * 60_000,
  '15m': 15 * 60_000,
  '30m': 30 * 60_000,
  '1h': 60 * 60_000,
};

const AUTO_BACKGROUND_MS = 30 * 60_000;
const RESUME_STALE_MS = 60_000;

/** Ciò che esiste solo qui e il server non conosce. */
const localFields = (from: EmailMessage, flagged: boolean) => ({
  flagColor: flagged ? from.flagColor : undefined,
  muted: from.muted,
  isVip: from.isVip,
});

/** Applica le novità del server: per letto, contrassegno e casella vince il server. */
export function applyDelta(prev: EmailMessage[], delta: MailDelta): EmailMessage[] {
  if (delta.upserted.length === 0 && delta.removed.length === 0) return prev;
  const gone = new Set(delta.removed);
  const incoming = new Map(delta.upserted.map((m) => [m.id, m]));
  const out: EmailMessage[] = [];
  for (const m of prev) {
    const next = incoming.get(m.id);
    if (next) {
      incoming.delete(m.id);
      out.push({ ...next, ...localFields(m, next.flagged) });
    } else if (!gone.has(m.id)) {
      out.push(m);
    }
  }
  return out.concat([...incoming.values()]);
}

interface Options {
  accounts: MailAccount[];
  setMessages: Dispatch<SetStateAction<EmailMessage[]>>;
  frequency: string;
  /** La posta appena arrivata, per regole, filtri e notifiche. */
  onArrived: (messages: EmailMessage[]) => void;
}

const errorText = (err: unknown) => (err instanceof Error ? err.message : String(err));

/** Quel che, se cambia, obbliga a ricollegarsi al server. */
const connectionKey = (a: MailAccount) =>
  JSON.stringify([
    a.incomingServer,
    a.incomingPort,
    a.outgoingServer,
    a.outgoingPort,
    a.username,
    a.revision,
  ]);

/**
 * Mostra subito la copia locale degli account reali, poi la allinea al server: all'avvio,
 * a intervalli e quando il server segnala novità (IDLE).
 */
export function useMailSync({ accounts, setMessages, frequency, onArrived }: Options) {
  const onArrivedRef = useRef(onArrived);
  onArrivedRef.current = onArrived;
  const [status, setStatus] = useState<Record<string, SyncStatus>>({});
  const [folders, setFolders] = useState<Record<string, MailFolder[]>>({});
  const accountsRef = useRef(accounts);
  accountsRef.current = accounts;
  const inFlight = useRef(new Set<string>());
  const again = useRef(new Set<string>());
  const started = useRef(new Map<string, string>());
  const listening = useRef<Promise<unknown>>(Promise.resolve());
  const lastSyncAt = useRef(0);
  const [visible, setVisible] = useState(() => document.visibilityState === 'visible');

  const apply = useCallback(
    (delta: MailDelta) => {
      // L'account potrebbe essere stato rimosso mentre si scaricava.
      if (!accountsRef.current.some((a) => a.id === delta.accountId)) return;
      setMessages((prev) => applyDelta(prev, delta));
      if (delta.arrived?.length) {
        const fresh = new Set(delta.arrived);
        onArrivedRef.current(delta.upserted.filter((m) => fresh.has(m.id)));
      }
      if (delta.folders) setFolders((f) => ({ ...f, [delta.accountId]: delta.folders! }));
    },
    [setMessages]
  );

  const syncAccount = useCallback(async (acc: MailAccount) => {
    if (acc.demo || !backendAvailable()) return;
    if (inFlight.current.has(acc.id)) {
      // Una novità arrivata durante lo scaricamento richiede un altro giro.
      again.current.add(acc.id);
      return;
    }
    inFlight.current.add(acc.id);
    setStatus((s) => ({ ...s, [acc.id]: { state: 'syncing', at: s[acc.id]?.at } }));
    try {
      await listening.current;
      do {
        again.current.delete(acc.id);
        // L'account può essere stato modificato nel frattempo.
        await syncMail(accountsRef.current.find((a) => a.id === acc.id) ?? acc);
      } while (again.current.has(acc.id));
      const now = Date.now();
      lastSyncAt.current = now;
      setStatus((s) => ({ ...s, [acc.id]: { state: 'ok', at: now } }));
    } catch (err) {
      setStatus((s) => ({
        ...s,
        [acc.id]: { state: 'error', message: errorText(err), at: s[acc.id]?.at },
      }));
    } finally {
      inFlight.current.delete(acc.id);
    }
  }, []);

  const syncNow = useCallback(
    (accountId?: string | null) => {
      accountsRef.current
        .filter((a) => !accountId || a.id === accountId)
        .forEach((a) => void syncAccount(a));
    },
    [syncAccount]
  );

  /** Dopo una modifica non riuscita si torna a quel che risulta sul server. */
  const reload = useCallback(
    async (accountId: string) => {
      const cached = await loadMail(accountId);
      setMessages((prev) => {
        const local = new Map(prev.map((m) => [m.id, m]));
        return [
          ...prev.filter((m) => m.accountId !== accountId),
          ...cached.upserted.map((m) => {
            const old = local.get(m.id);
            return old ? { ...m, ...localFields(old, m.flagged) } : m;
          }),
        ];
      });
      syncNow(accountId);
    },
    [setMessages, syncNow]
  );

  useEffect(() => {
    if (!backendAvailable()) return;
    const stop = listenMail(apply, (accountId) => syncNow(accountId));
    listening.current = stop;
    return () => void stop.then((s) => s());
  }, [apply, syncNow]);

  // Ogni account appena compare o cambia accesso: copia locale, scaricamento, ascolto.
  useEffect(() => {
    for (const acc of accounts) {
      const key = connectionKey(acc);
      if (acc.demo || !backendAvailable() || started.current.get(acc.id) === key) continue;
      started.current.set(acc.id, key);
      void (async () => {
        try {
          apply(await loadMail(acc.id));
        } catch {
          // Senza copia locale si riparte dal server.
        }
        await syncAccount(acc);
        if (accountsRef.current.some((a) => a.id === acc.id)) await watchMail(acc);
      })();
    }
    const ids = new Set(accounts.map((a) => a.id));
    started.current.forEach((_, id) => !ids.has(id) && started.current.delete(id));
    const keep = <T,>(o: Record<string, T>) =>
      Object.fromEntries(Object.entries(o).filter(([id]) => ids.has(id)));
    setStatus(keep);
    setFolders(keep);
  }, [accounts, apply, syncAccount]);

  // In modalità Automatica sincronizza al rientro se sono passati più di 60 s.
  useEffect(() => {
    const onResume = () => {
      const isVisible = document.visibilityState === 'visible';
      setVisible(isVisible);
      if (
        isVisible &&
        frequency === 'auto' &&
        lastSyncAt.current > 0 &&
        Date.now() - lastSyncAt.current >= RESUME_STALE_MS
      ) {
        syncNow();
      }
    };
    document.addEventListener('visibilitychange', onResume);
    window.addEventListener('focus', onResume);
    return () => {
      document.removeEventListener('visibilitychange', onResume);
      window.removeEventListener('focus', onResume);
    };
  }, [frequency, syncNow]);

  // Aggiornamento periodico secondo l'impostazione (in Auto rallenta in background).
  const autoBackground = frequency === 'auto' && !visible;
  useEffect(() => {
    if (frequency === 'manual') return;
    const ms = autoBackground
      ? AUTO_BACKGROUND_MS
      : (INTERVALS_MS[frequency] ?? INTERVALS_MS.auto);
    const t = window.setInterval(() => syncNow(), ms);
    return () => window.clearInterval(t);
  }, [frequency, autoBackground, syncNow]);

  return { status, folders, syncNow, apply, reload };
}
