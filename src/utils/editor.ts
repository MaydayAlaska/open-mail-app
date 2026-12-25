import { locale } from '../i18n';

/** Operazioni sul testo che si sta scrivendo, sulla selezione corrente. */
const exec = (name: string, value?: string) => void document.execCommand(name, false, value);

const selectedText = () => {
  const field = document.activeElement;
  return field instanceof HTMLTextAreaElement
    ? field.value.slice(field.selectionStart, field.selectionEnd)
    : window.getSelection()?.toString() ?? '';
};

export const upperCase = (text: string) => text.toLocaleUpperCase(locale());
export const lowerCase = (text: string) => text.toLocaleLowerCase(locale());
export const capitalize = (text: string) =>
  lowerCase(text).replace(/(^|\s)(\p{L})/gu, (_, space, letter) => space + upperCase(letter));

export const transformSelection = (transform: (text: string) => string) => {
  const text = selectedText();
  if (text) exec('insertText', transform(text));
};

export const removeList = () => {
  for (const list of ['insertUnorderedList', 'insertOrderedList']) {
    if (document.queryCommandState(list)) exec(list);
  }
};

/** Le dimensioni del carattere vanno da 1 a 7. */
export const stepFontSize = (by: number) => {
  const size = Number(document.queryCommandValue('fontSize')) || 3;
  exec('fontSize', String(Math.min(7, Math.max(1, size + by))));
};

const editorOf = (node: Node | null) =>
  (node instanceof Element ? node : node?.parentElement)?.closest<HTMLElement>('[contenteditable="true"]');

export type Direction = 'ltr' | 'rtl' | null;

/** Verso di scrittura del paragrafo in cui sta il cursore. */
export const setBlockDirection = (direction: Direction) => {
  const block = () => {
    const node = window.getSelection()?.anchorNode ?? null;
    const element = node instanceof Element ? node : node?.parentElement;
    const found = element?.closest<HTMLElement>('p, div, li, blockquote, h1, h2, h3, pre');
    const editor = editorOf(node);
    return found && editor && editor !== found && editor.contains(found) ? found : null;
  };
  if (!editorOf(window.getSelection()?.anchorNode ?? null)) return;
  // Il testo scritto direttamente nell'editor non ha ancora un paragrafo suo.
  if (!block()) exec('formatBlock', 'div');
  const target = block();
  if (!target) return;
  if (direction) target.setAttribute('dir', direction);
  else target.removeAttribute('dir');
};

/** Verso di scrittura della sola selezione. */
export const setSelectionDirection = (direction: Direction) => {
  const selection = window.getSelection();
  if (!selection?.rangeCount) return;
  const editor = editorOf(selection.anchorNode);
  if (!editor) return;
  if (!direction) {
    const range = selection.getRangeAt(0);
    editor.querySelectorAll('span[dir]').forEach((span) => {
      if (range.intersectsNode(span)) span.removeAttribute('dir');
    });
    return;
  }
  if (selection.isCollapsed) return;
  const span = document.createElement('span');
  span.dir = direction;
  span.textContent = selection.toString();
  exec('insertHTML', span.outerHTML);
};

const normalizeLink = (url: string) => {
  const text = url.trim();
  if (/^(https?:|mailto:)/i.test(text)) return text;
  return text.includes('@') && !text.includes('/') ? `mailto:${text}` : `https://${text}`;
};

/**
 * Ricorda dove si stava scrivendo e torna una funzione che lì crea il collegamento:
 * la richiesta dell'indirizzo, intanto, si prende il fuoco.
 */
export const prepareLink = (): ((url: string) => void) | null => {
  const selection = window.getSelection();
  const editor = editorOf(selection?.anchorNode ?? null);
  if (!selection?.rangeCount || !editor) return null;
  const range = selection.getRangeAt(0).cloneRange();
  return (url) => {
    if (!url.trim() || !editor.isConnected) return;
    editor.focus();
    selection.removeAllRanges();
    selection.addRange(range);
    const href = normalizeLink(url);
    if (!selection.isCollapsed) return exec('createLink', href);
    const link = document.createElement('a');
    link.href = href;
    link.textContent = url.trim();
    exec('insertHTML', link.outerHTML);
  };
};
