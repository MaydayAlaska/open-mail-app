/** Le sostituzioni mentre si scrive: virgolette, trattini, simboli, elenchi e collegamenti. */
export interface TypingPrefs {
  spellcheck: boolean;
  quotes: boolean;
  dashes: boolean;
  links: boolean;
  replacements: boolean;
  lists: boolean;
}

const REPLACEMENTS: Record<string, string> = {
  '(c)': '©', '(r)': '®', '(tm)': '™', '...': '…', '->': '→', '<-': '←',
  '1/2': '½', '1/4': '¼', '3/4': '¾',
};

export type Substitution =
  | { kind: 'text'; remove: number; insert: string }
  | { kind: 'list'; remove: number; ordered: boolean }
  | { kind: 'link'; remove: number; text: string; href: string };

/** `before`: il testo del paragrafo prima del cursore; `typed`: il carattere appena battuto. */
export function substitute(before: string, typed: string, prefs: TypingPrefs): Substitution | null {
  const opening = !before || /[\s([{«—–-]$/.test(before);
  if (prefs.quotes && typed === '"') return { kind: 'text', remove: 0, insert: opening ? '“' : '”' };
  if (prefs.quotes && typed === "'") return { kind: 'text', remove: 0, insert: opening ? '‘' : '’' };
  if (prefs.dashes && typed === '-' && /(^|[^-])-$/.test(before)) {
    return { kind: 'text', remove: 1, insert: '—' };
  }
  if (typed !== ' ') return null;
  if (prefs.lists && /^(-|\*|1\.)$/.test(before)) {
    return { kind: 'list', remove: before.length, ordered: before === '1.' };
  }
  const word = before.split(/\s/).pop() ?? '';
  if (prefs.replacements && REPLACEMENTS[word]) {
    return { kind: 'text', remove: word.length, insert: `${REPLACEMENTS[word]} ` };
  }
  if (prefs.links && /^(https?:\/\/|www\.)[^\s]{3,}[^\s.,;:!?)]$/i.test(word)) {
    const href = word.startsWith('www.') ? `https://${word}` : word;
    return { kind: 'link', remove: word.length, text: word, href };
  }
  return null;
}
