/** Categorie e urgenza dei messaggi, decise qui da intestazioni e parole chiave: nessun dato esce. */
import type { EmailMessage } from '../types';
import { addressKey, reminderKey } from './rules';
import type { MessageKey } from '../i18n';

export type Category = 'primary' | 'social' | 'transactions' | 'updates' | 'promotions';

export const CATEGORIES: { id: Category; label: MessageKey }[] = [
  { id: 'primary', label: 'category.primary' },
  { id: 'social', label: 'category.social' },
  { id: 'transactions', label: 'category.transactions' },
  { id: 'updates', label: 'category.updates' },
  { id: 'promotions', label: 'category.promotions' },
];

const VALID_CATEGORIES = new Set<string>(CATEGORIES.map((c) => c.id));

type Kind = 'transaction' | 'promotion' | 'urgent';

/** Le stesse parole che legge il Rust: un file per lingua in `src-tauri/words/`. */
const WORDS = Object.values(
  import.meta.glob<Record<Kind, string[]> | undefined>('../../src-tauri/words/*.json', { eager: true, import: 'categories' })
);

/** La posta arriva in qualsiasi lingua: si cercano le parole di tutte quelle che ci sono. */
const anyOf = (kind: Kind, ...more: string[]) =>
  new RegExp([...WORDS.flatMap((words) => words?.[kind] ?? []), ...more].join('|'), 'i');

const TRANSACTION = anyOf('transaction');
const PROMOTION = anyOf('promotion', String.raw`\d+\s?%`);
const AUTOMATIC = /^(no-?reply|do-?not-?reply|notifi\w*|info|news\w*|update\w*|alert\w*|support)@/i;
const URGENT = anyOf('urgent');

export function categoryOf(m: EmailMessage, overrides: Record<string, Category>): Category {
  const chosen = overrides[addressKey(m.fromEmail)];
  if (chosen) return chosen;
  if (m.category && VALID_CATEGORIES.has(m.category)) return m.category as Category;
  if (TRANSACTION.test(m.subject)) return 'transactions';
  if (m.unsubscribe && PROMOTION.test(m.subject)) return 'promotions';
  if (m.unsubscribe || AUTOMATIC.test(m.fromEmail)) return 'updates';
  return 'primary';
}

export type Priority = 'high' | 'normal' | 'low';

/** La priorità scelta qui, se c'è, vale più di quella indicata dal mittente. */
export function withPriority(m: EmailMessage, chosen: Record<string, Priority>): EmailMessage {
  const own = chosen[reminderKey(m)];
  if (!own) return m;
  return { ...m, priority: own === 'normal' ? undefined : own };
}

export const isUrgent = (m: EmailMessage, notUrgent: Record<string, true>) =>
  !notUrgent[reminderKey(m)] && (m.priority === 'high' || (m.unread && URGENT.test(m.subject)));
