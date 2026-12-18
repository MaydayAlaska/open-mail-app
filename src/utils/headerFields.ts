import type { EmailMessage } from '../types';

export interface HeaderField {
  label: string;
  value: string;
}

/**
 * I campi dell'intestazione sotto l'oggetto, nell'ordine di Mail.app: A, Cc, Ccn, poi gli altri.
 * «Rispondi a» e la priorità compaiono solo con `more` (messaggio singolo o dettagli aperti).
 */
export function headerFields(m: EmailMessage, more: boolean): HeaderField[] {
  const fields: HeaderField[] = [];
  if (m.to.length) fields.push({ label: 'A', value: m.to.join(', ') });
  if (m.cc?.length) fields.push({ label: 'Cc', value: m.cc.join(', ') });
  if (m.bcc?.length) fields.push({ label: 'Ccn', value: m.bcc.join(', ') });
  if (more && m.replyTo) fields.push({ label: 'Rispondi a', value: m.replyTo });
  if (more && m.priority) fields.push({ label: 'Priorità', value: m.priority === 'high' ? 'alta' : 'bassa' });
  return fields;
}
