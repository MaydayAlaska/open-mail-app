import { MutableRefObject, RefObject, useEffect, useRef } from 'react';
import { activeLanguage } from '../i18n';
import { Quote, quoteLanguage, quoteLines } from '../utils/quoting';

/** I nodi di testo che contengono esattamente queste righe, o `null` se ne manca una. */
function findLines(root: Node, lines: string[]): Node[] | null {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes: Node[] = [];
  for (let node = walker.nextNode(); node && nodes.length < lines.length; node = walker.nextNode()) {
    if (node.textContent === lines[nodes.length]) nodes.push(node);
  }
  return nodes.length === lines.length ? nodes : null;
}

/**
 * Le intestazioni di risposta e inoltro seguono la lingua in cui si scrive, finché nessuno le
 * ritocca. Cambiano solo quelle righe: testo scritto e cursore restano dove sono.
 */
export function useQuoteLanguage(
  quote: Quote | undefined,
  written: string,
  editor: RefObject<HTMLElement>,
  /** In modalità Markdown il testo sta qui e non nell'editor. */
  markdown: { active: boolean; text: string; setText: (text: string) => void },
  /** Il testo di partenza: va aggiornato, o la bozza sembrerebbe modificata. */
  pristine: MutableRefObject<string>
) {
  const applied = useRef(activeLanguage());
  const { active, text, setText } = markdown;

  useEffect(() => {
    const next = quoteLanguage(written);
    if (!quote || next === applied.current) return;
    const before = quoteLines(quote, applied.current);
    const after = quoteLines(quote, next);
    if (active) {
      const lines = text.split('\n');
      const at = before.map((line) => lines.indexOf(line));
      if (at.includes(-1)) return;
      at.forEach((index, i) => (lines[index] = after[i]));
      setText(lines.join('\n'));
    } else {
      const nodes = editor.current && findLines(editor.current, before);
      if (!nodes) return;
      after.forEach((line, i) => (nodes[i].textContent = line));
    }
    after.forEach((line, i) => (pristine.current = pristine.current.replace(before[i], line)));
    applied.current = next;
  }, [quote, written, active, text, setText, editor, pristine]);
}
