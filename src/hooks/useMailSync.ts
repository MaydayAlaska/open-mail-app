import { Dispatch, SetStateAction, useCallback, useEffect, useRef, useState } from 'react';
import type { MailAccount } from '../components/AddAccountModal';
import type { EmailMessage } from '../types';
import { backendAvailable, fetchMail } from '../utils/mailBackend';

export interface SyncStatus {
  state: 'syncing' | 'ok' | 'error';
  message?: string;
  at?: number;
}

const INTERVALS_MS: Record<string, number> = {
  auto: 5 * 60_000,
  '1m': 60_000,
  '5m': 5 * 60_000,
  '30m': 30 * 60_000,
  '1h': 60 * 60_000,
};

/**
 * Unisce i messaggi scaricati con quelli già presenti: lo stato locale (casella, letto,
 * contrassegno) di un messaggio già noto non viene sovrascritto; quelli spariti dal server
 * vengono tolti; le copie inviate localmente restano finché il server non ne ha una uguale.
 */
export function mergeRemote(
  prev: EmailMessage[],
  accountId: string,
  remote: EmailMessage[]
): EmailMessage[] {
  const others = prev.filter((m) => m.accountId !== accountId);
  const mine = prev.filter((m) => m.accountId === accountId);
  const localById = new Map(mine.map((m) => [m.id, m]));
  const merged = remote.map((r) => {
    const l = localById.get(r.id);
    return l
      ? {
          ...r,
          mailbox: l.mailbox,
          unread: l.unread,
          flagged: l.flagged,
          flagColor: l.flagColor,
          muted: l.muted,
          isVip: l.isVip,
        }
      : r;
  });
  const remoteSentSubjects = new Set(
    remote.filter((m) => m.mailbox === 'sent').map((m) => m.subject)
  );
  const localOnly = mine.filter(
    (m) => m.id.startsWith('msg-') && !(m.mailbox === 'sent' && remoteSentSubjects.has(m.subject))
  );
  return [...others, ...merged, ...localOnly];
}

interface Options {
  accounts: MailAccount[];
  setMessages: Dispatch<SetStateAction<EmailMessage[]>>;
  frequency: string;
}

/** Scarica la posta degli account reali all'avvio, quando ne arrivano di nuovi e a intervalli. */
export function useMailSync({ accounts, setMessages, frequency }: Options) {
  const [status, setStatus] = useState<Record<string, SyncStatus>>({});
  const accountsRef = useRef(accounts);
  accountsRef.current = accounts;
  const inFlight = useRef(new Set<string>());
  const synced = useRef(new Set<string>());

  const syncAccount = useCallback(
    async (acc: MailAccount) => {
      if (acc.demo || !backendAvailable() || inFlight.current.has(acc.id)) return;
      inFlight.current.add(acc.id);
      setStatus((s) => ({ ...s, [acc.id]: { state: 'syncing', at: s[acc.id]?.at } }));
      try {
        const remote = await fetchMail(acc);
        // L'account potrebbe essere stato rimosso mentre si scaricava.
        if (accountsRef.current.some((a) => a.id === acc.id)) {
          setMessages((prev) => mergeRemote(prev, acc.id, remote));
          setStatus((s) => ({ ...s, [acc.id]: { state: 'ok', at: Date.now() } }));
        }
      } catch (err) {
        setStatus((s) => ({
          ...s,
          [acc.id]: {
            state: 'error',
            message: err instanceof Error ? err.message : String(err),
            at: s[acc.id]?.at,
          },
        }));
      } finally {
        inFlight.current.delete(acc.id);
      }
    },
    [setMessages]
  );

  const syncNow = useCallback(
    (accountId?: string | null) => {
      accountsRef.current
        .filter((a) => !accountId || a.id === accountId)
        .forEach((a) => void syncAccount(a));
    },
    [syncAccount]
  );

  // Primo scaricamento di ogni account appena compare.
  useEffect(() => {
    for (const acc of accounts) {
      if (!synced.current.has(acc.id)) {
        synced.current.add(acc.id);
        void syncAccount(acc);
      }
    }
    const ids = new Set(accounts.map((a) => a.id));
    synced.current.forEach((id) => !ids.has(id) && synced.current.delete(id));
    setStatus((s) => Object.fromEntries(Object.entries(s).filter(([id]) => ids.has(id))));
  }, [accounts, syncAccount]);

  // Aggiornamento periodico secondo l'impostazione.
  useEffect(() => {
    const t = window.setInterval(() => syncNow(), INTERVALS_MS[frequency] ?? INTERVALS_MS.auto);
    return () => window.clearInterval(t);
  }, [frequency, syncNow]);

  return { status, syncNow };
}
