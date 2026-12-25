/**
 * Traduzioni dell'interfaccia. La lingua attiva è unica per finestra: la imposta `useLanguage`
 * prima che i componenti si disegnino, e la leggono `t` e `locale`.
 */
import { en } from './en';
import { it } from './it';
import type { Dictionary, MessageKey } from './types';

export type { MessageKey } from './types';

/** Per aggiungere una lingua: un dizionario e una riga qui (più il catalogo in `src-tauri/src/i18n.rs`). */
export const LANGUAGES = {
  it: { name: 'Italiano', locale: 'it-IT', dictionary: it as Dictionary },
  en: { name: 'English', locale: 'en-GB', dictionary: en },
};

export type Language = keyof typeof LANGUAGES;
export type LanguagePreference = 'system' | Language;

/**
 * Finché l'interfaccia è tradotta solo in parte, le altre lingue si vedono soltanto in sviluppo.
 * Diventa `true` quando sono tradotti anche i testi del backend.
 */
export const TRANSLATIONS_READY = import.meta.env.DEV;

const REFERENCE: Language = 'it';
/** La lingua di chi ha il sistema in una lingua che non c'è. */
const FALLBACK: Language = 'en';

const isLanguage = (code: string): code is Language => code in LANGUAGES;

export function resolveLanguage(
  preference: LanguagePreference,
  system: readonly string[] = navigator.languages,
  ready: boolean = TRANSLATIONS_READY
): Language {
  if (!ready) return REFERENCE;
  if (preference !== 'system' && isLanguage(preference)) return preference;
  return system.map((tag) => tag.slice(0, 2).toLowerCase()).find(isLanguage) ?? FALLBACK;
}

let active: Language = REFERENCE;

export const setActiveLanguage = (language: Language) => {
  active = language;
};

/** Il codice per date, numeri, ordinamenti e maiuscole nella lingua attiva. */
export const locale = () => LANGUAGES[active].locale;

export function t(key: MessageKey, params: Record<string, string | number> = {}): string {
  const message = LANGUAGES[active].dictionary[key];
  const text =
    typeof message === 'string'
      ? message
      : message[new Intl.PluralRules(locale()).select(Number(params.count)) === 'one' ? 'one' : 'other'];
  return text.replace(/\{(\w+)\}/g, (whole, name: string) => String(params[name] ?? whole));
}
