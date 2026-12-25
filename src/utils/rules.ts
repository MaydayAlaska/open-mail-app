import type { EmailMessage, MailboxId } from '../types';
import { t } from '../i18n';

export type ConditionField = 'from' | 'to' | 'subject' | 'body' | 'attachment';

export interface Condition {
  field: ConditionField;
  value: string;
}

export interface Criteria {
  match: 'all' | 'any';
  conditions: Condition[];
}

export interface MailRule extends Criteria {
  id: string;
  name: string;
  /** Casella di destinazione; assente se il messaggio resta dov'è. */
  moveTo?: MailboxId;
  markRead: boolean;
  flag: boolean;
}

export interface SmartMailbox extends Criteria {
  id: string;
  name: string;
  /** Cartella che la contiene, se raggruppata. */
  folderId?: string;
}

export const conditionFields = (): { value: ConditionField; label: string }[] => [
  { value: 'from', label: t('app.sender') },
  { value: 'to', label: t('app.recipient') },
  { value: 'subject', label: t('app.subject') },
  { value: 'body', label: t('app.text') },
  { value: 'attachment', label: t('app.attachmentName') },
];

const text = (m: EmailMessage, field: ConditionField) => {
  switch (field) {
    case 'from':
      return `${m.fromName} ${m.fromEmail}`;
    case 'to':
      return [...m.to, ...(m.cc ?? [])].join(' ');
    case 'subject':
      return m.subject;
    case 'body':
      return m.body;
    case 'attachment':
      return (m.attachments ?? []).map((a) => a.name).join(' ');
  }
};

/** Le condizioni vuote si ignorano; senza condizioni non corrisponde nulla. */
export function matches(m: EmailMessage, { match, conditions }: Criteria): boolean {
  const used = conditions.filter((c) => c.value.trim());
  if (used.length === 0) return false;
  const test = (c: Condition) =>
    text(m, c.field).toLowerCase().includes(c.value.trim().toLowerCase());
  return match === 'all' ? used.every(test) : used.some(test);
}

export const addressKey = (email: string) => email.trim().toLowerCase();

/** Identifica un messaggio anche dopo che è stato spostato. */
export const reminderKey = (m: EmailMessage) => m.messageId || m.id;

export interface Reminder {
  at: number;
  done: boolean;
}
