import type { EmailMessage } from '../types';

/** Quante anteprime compresse si ricordano: le più vecchie tornano aperte. */
const MAX_REMEMBERED = 500;

/** Identifica un allegato di un messaggio, anche fra account e cartelle diversi. */
export const attachmentKey = (m: EmailMessage, index: number) =>
  JSON.stringify([m.accountId ?? '', m.folder ?? '', m.id, index]);

/** Aggiunge la chiave se manca, altrimenti la toglie. */
export const toggleKey = (keys: string[] = [], key: string) =>
  keys.includes(key) ? keys.filter((k) => k !== key) : [...keys, key].slice(-MAX_REMEMBERED);
