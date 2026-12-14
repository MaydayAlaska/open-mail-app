import type { EmailMessage } from '../types';
import { Category, categoryOf, isUrgent, Priority, withPriority } from './categories';

export interface ListViewOptions {
  priorities: Record<string, Priority>;
  notUrgent: Record<string, true>;
  categoryOverrides: Record<string, Category>;
  showCategories: boolean;
  priorityFirst: boolean;
}

/** Le righe come vanno mostrate: priorità scelte, categoria aperta, urgenti in cima. */
export function listView(rows: EmailMessage[], options: ListViewOptions, category: Category | null) {
  let out = rows.map((m) => withPriority(m, options.priorities));
  if (options.showCategories && category) {
    out = out.filter((m) => categoryOf(m, options.categoryOverrides) === category);
  }
  if (!options.priorityFirst) return out;
  const urgent = (m: EmailMessage) => Number(isUrgent(m, options.notUrgent));
  return [...out].sort((a, b) => urgent(b) - urgent(a));
}
