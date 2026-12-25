/**
 * Traduzioni dell'interfaccia. La lingua attiva è unica per finestra: la imposta `useLanguage`
 * prima che i componenti si disegnino, e la leggono `t` e `locale`.
 */
import type { LanguageDefinition, MessageKey } from './types';

export type { MessageKey } from './types';

/** Una lingua è una cartella di `src/i18n/`: compare da sé, col file `src-tauri/locales/<codice>.json`. */
export const LANGUAGES: Record<string, LanguageDefinition> = Object.fromEntries(
  Object.entries(import.meta.glob<LanguageDefinition>('./*/index.ts', { eager: true, import: 'language' })).map(
    ([path, definition]) => [path.split('/')[1], definition]
  )
);

/** Il codice di una cartella di `src/i18n/`. */
export type Language = string;
export type LanguagePreference = 'system' | Language;

const REFERENCE: Language = 'it';
/** La lingua di chi ha il sistema in una lingua che non c'è. */
const FALLBACK: Language = 'en';

const match = (tag: string) => {
  const wanted = tag.toLowerCase();
  const codes = Object.keys(LANGUAGES);
  return (
    codes.find((code) => code.toLowerCase() === wanted) ??
    codes.find((code) => code.toLowerCase().split('-')[0] === wanted.split('-')[0])
  );
};

export function resolveLanguage(
  preference: LanguagePreference,
  system: readonly string[] = navigator.languages
): Language {
  if (preference in LANGUAGES) return preference;
  return system.map(match).find(Boolean) ?? FALLBACK;
}

let active: Language = REFERENCE;

export const setActiveLanguage = (language: Language) => {
  active = language;
};

export const activeLanguage = () => active;

/** Il verso di scrittura dell'interfaccia. */
export const textDirection = (): 'ltr' | 'rtl' => LANGUAGES[active].direction ?? 'ltr';

/** Il codice per date, numeri, ordinamenti e maiuscole nella lingua attiva. */
export const locale = () => LANGUAGES[active].locale;

export const t = (key: MessageKey, params?: Record<string, string | number>) => translate(active, key, params);

/** Un testo in una lingua precisa: quella in cui si scrive può non essere quella dell'interfaccia. */
export function translate(language: Language, key: MessageKey, params: Record<string, string | number> = {}): string {
  const message = LANGUAGES[language].dictionary[key];
  const text =
    typeof message === 'string'
      ? message
      : (message[new Intl.PluralRules(LANGUAGES[language].locale).select(Number(params.count))] ?? message.other);
  return text.replace(/\{(\w+)\}/g, (whole, name: string) => String(params[name] ?? whole));
}
