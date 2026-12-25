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
  /** Il testo di partenza: va aggiornato, o la bozza sembrerebbe modificata. */
  pristine: MutableRefObject<string>
) {
  const applied = useRef(activeLanguage());

  useEffect(() => {
    const next = quoteLanguage(written);
    if (!quote || !editor.current || next === applied.current) return;
    const before = quoteLines(quote, applied.current);
    const nodes = findLines(editor.current, before);
    if (!nodes) return;
    quoteLines(quote, next).forEach((line, i) => {
      nodes[i].textContent = line;
      pristine.current = pristine.current.replace(before[i], line);
    });
    applied.current = next;
  }, [quote, written, editor, pristine]);
}
