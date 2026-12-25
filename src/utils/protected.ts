import { locale, t } from '../i18n';

export interface SignatureInfo {
  status: 'valid' | 'partial' | 'invalid' | 'unknown';
  signer: string;
  matchesSender: boolean;
  trusted: boolean;
}

export function describeSignature(s: SignatureInfo): string {
  if (s.status === 'invalid') return t('reader.invalidSignatureTheMessageHas');
  if (s.status === 'unknown') return t('reader.signatureCantBeVerifiedKey');
  const warning = s.trusted ? '' : t('reader.theKeyIsNotVerified');
  if (s.status === 'partial')
    return t('reader.signatureByValidOnlyFor', { signer: s.signer, warning });
  if (!s.matchesSender) return t('reader.validSignatureButByIt', { signer: s.signer, warning });
  return s.trusted ? t('reader.validSignatureBy', { signer: s.signer }) : t('reader.intactSignatureBy', { signer: s.signer, warning });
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
