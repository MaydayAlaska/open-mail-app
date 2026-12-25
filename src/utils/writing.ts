import { locale } from '../i18n';

/** `it-IT`, `it_IT` e `it` sono la stessa lingua. */
export const baseLanguage = (code: string) => code.split(/[-_]/)[0].toLowerCase();

/** Solo quello che si sta scrivendo: senza citazioni, firma e messaggio inoltrato. */
export function ownText(text: string): string {
  const lines = text.split('\n');
  const end = lines.findIndex((l) => l === '--' || l === '-- ' || l.startsWith('----------'));
  const kept = end < 0 ? lines : lines.slice(0, end);
  return kept
    // Via anche la riga «… ha scritto:» che introduce la citazione.
    .filter((l, i) => !l.startsWith('>') && !(l.trimEnd().endsWith(':') && kept[i + 1]?.startsWith('>')))
    .join('\n')
    .trim();
}

/** Il nome di una lingua, nella lingua dell'interfaccia. */
export function languageName(code: string): string {
  const name = new Intl.DisplayNames([locale()], { type: 'language' }).of(code) ?? code;
  return name.charAt(0).toLocaleUpperCase(locale()) + name.slice(1);
}
