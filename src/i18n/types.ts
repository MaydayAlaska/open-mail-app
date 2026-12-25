import type { it } from './it';

/** Un testo, con segnaposto `{nome}`; al plurale le forme di `Intl.PluralRules` (`other` c'è sempre). */
export type Message = string | (Partial<Record<Intl.LDMLPluralRule, string>> & { other: string });

export type MessageKey = keyof typeof it;

export type Dictionary = Record<MessageKey, Message>;

/** La posta della demo (`demo.json`): per ogni id i testi che cambiano con la lingua. */
export interface DemoTexts {
  signature: { name: string; content: string };
  messages: Record<string, { fromName: string; subject: string; body: string; preview?: string; html?: string }>;
  statement: { subject: string; body: string };
  /** I nomi degli allegati finti: i file stanno in `public/demo/<codice>/`. */
  files: { program: string; agenda: string; photo: string };
}

/** Quello che `src/i18n/<codice>/index.ts` esporta come `language`. */
export interface LanguageDefinition {
  /** Il nome della lingua, scritto in quella lingua. */
  name: string;
  /** Codice per date, numeri, plurali e correttore, ad esempio `pt-BR`. */
  locale: string;
  dictionary: Dictionary;
  demo: DemoTexts;
  /** Markdown per «Novità» e aiuto. `topics` sceglie le sezioni, se il file ne ha altre. */
  docs: { changelog: string; help: string; topics?: string[] };
  /** Parole (espressioni regolari) che riconoscono i messaggi scritti in questa lingua. */
  keywords: { transaction: string[]; promotion: string[]; urgent: string[] };
}
