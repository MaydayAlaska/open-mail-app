import { createContext } from 'react';
import type { MailSettings } from '../components/SettingsModal';
import type { EmailMessage } from '../types';
import { addressKey } from '../utils/rules';

export interface SenderTrustValue {
  trusted: string[];
  blocked: string[];
  /** Cambia quando il controllo impara dall'archivio: va rifatto. */
  lesson?: number;
  /** Mancano dove le impostazioni non si possono cambiare. */
  trust?: (message: EmailMessage) => void;
  block?: (message: EmailMessage) => void;
}

export const SenderTrust = createContext<SenderTrustValue>({ trusted: [], blocked: [] });

/** Fidarsi e bloccare si escludono: scegliere uno toglie il mittente dall'altro elenco. */
export function senderTrust(
  settings: MailSettings,
  setSettings: (update: (s: MailSettings) => MailSettings) => void,
  toJunk: (message: EmailMessage) => void
): SenderTrustValue {
  const choose = (into: 'trustedSenders' | 'blockedSenders', email: string) => {
    const key = addressKey(email);
    const from = into === 'trustedSenders' ? 'blockedSenders' : 'trustedSenders';
    setSettings((s) => ({
      ...s,
      [into]: s[into].includes(key) ? s[into] : [...s[into], key],
      [from]: s[from].filter((e) => e !== key),
    }));
  };
  return {
    trusted: settings.trustedSenders,
    blocked: settings.blockedSenders,
    trust: (m) => choose('trustedSenders', m.fromEmail),
    block: (m) => {
      choose('blockedSenders', m.fromEmail);
      if (m.mailbox !== 'junk') toJunk(m);
    },
  };
}
