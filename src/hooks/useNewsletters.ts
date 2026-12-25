import { useMemo } from 'react';
import type { MailSettings } from '../components/SettingsModal';
import type { EmailMessage, MailboxId } from '../types';
import { Newsletter, newsletters } from '../utils/newsletters';
import type { Unsubscribe } from './useUnsubscribe';

interface Actions {
  setRead: (messages: EmailMessage[], seen: boolean) => unknown;
  moveMessages: (messages: EmailMessage[], target: MailboxId) => unknown;
  unsubscribe: Unsubscribe;
}

/** Ciò che serve alla finestra «Newsletter»: l'elenco e le azioni su un mittente. */
export function useNewsletters(
  messages: EmailMessage[],
  settings: MailSettings,
  setSettings: (update: (s: MailSettings) => MailSettings) => void,
  { setRead, moveMessages, unsubscribe }: Actions
) {
  const list = useMemo(() => newsletters(messages), [messages]);
  return {
    list,
    autoRead: settings.autoReadSenders,
    onUnsubscribe: (n: Newsletter) => unsubscribe(n.latest),
    onArchive: (n: Newsletter) => void moveMessages(n.inbox, 'archive'),
    /** Attivandolo si segnano letti anche i messaggi già arrivati. */
    onAutoRead: (n: Newsletter, on: boolean) => {
      setSettings((s) => ({
        ...s,
        autoReadSenders: [...s.autoReadSenders.filter((a) => a !== n.address), ...(on ? [n.address] : [])],
      }));
      if (on && n.unread.length > 0) void setRead(n.unread, true);
    },
  };
}
