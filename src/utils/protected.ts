import { locale } from '../i18n';

export interface SignatureInfo {
  status: 'valid' | 'partial' | 'invalid' | 'unknown';
  signer: string;
  matchesSender: boolean;
  trusted: boolean;
}

export function describeSignature(s: SignatureInfo): string {
  if (s.status === 'invalid') return 'Firma non valida: il messaggio è stato modificato.';
  if (s.status === 'unknown') return 'Firma non verificabile: chiave mancante, scaduta o revocata.';
  const warning = s.trusted ? '' : ' La chiave non è verificata: non prova chi ha scritto.';
  if (s.status === 'partial')
    return `Firma di ${s.signer} valida solo per una parte: il resto, allegati compresi, non è firmato.${warning}`;
  if (!s.matchesSender) return `Firma valida, ma di ${s.signer}: non corrisponde al mittente.${warning}`;
  return s.trusted ? `Firma valida di ${s.signer}` : `Firma integra di ${s.signer}.${warning}`;
}

/** Data di un invito: senza `Z` è l'ora dell'organizzatore, mostrata com'è. */
export function inviteDate(value: string): string {
  if (!value) return '';
  const day = value.length === 10;
  const date = new Date(day ? `${value}T00:00:00` : value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleString(locale(), {
    weekday: 'short',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    ...(day ? {} : { hour: '2-digit', minute: '2-digit' }),
  });
}
