import { locale } from '../i18n';

/** Ricerca nel testo mostrato: le occorrenze come intervalli, anche a cavallo di più nodi. */
export function findRanges(root: Node, query: string): Range[] {
  const needle = query.toLocaleLowerCase(locale());
  if (!needle) return [];
  const doc = root.ownerDocument ?? (root as Document);
  const walker = doc.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode: (node) =>
      node.parentElement?.closest('style, script, .find-bar')
        ? NodeFilter.FILTER_REJECT
        : NodeFilter.FILTER_ACCEPT,
  });
  const nodes: { node: Node; start: number }[] = [];
  let text = '';
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    nodes.push({ node, start: text.length });
    text += node.textContent ?? '';
  }
  const haystack = text.toLocaleLowerCase(locale());
  const at = (offset: number) => {
    let i = nodes.length - 1;
    while (i > 0 && nodes[i].start > offset) i--;
    return [nodes[i].node, offset - nodes[i].start] as const;
  };
  const out: Range[] = [];
  for (let i = haystack.indexOf(needle); i >= 0; i = haystack.indexOf(needle, i + needle.length)) {
    const range = doc.createRange();
    range.setStart(...at(i));
    // La fine va cercata sull'ultimo carattere compreso, poi spostata di uno.
    const [node, offset] = at(i + needle.length - 1);
    range.setEnd(node, offset + 1);
    out.push(range);
  }
  return out;
}

type Highlighting = Window & {
  Highlight?: new (...ranges: Range[]) => unknown;
  CSS: { highlights?: Map<string, unknown> };
};

/** Colora le occorrenze senza toccare il testo; `current` ha un colore a parte. */
export function paint(doc: Document, ranges: Range[], current?: Range) {
  const win = doc.defaultView as Highlighting | null;
  const marks = win?.CSS.highlights;
  if (!win?.Highlight || !marks) return;
  marks.delete('find');
  marks.delete('find-current');
  if (ranges.length) marks.set('find', new win.Highlight(...ranges));
  if (current) marks.set('find-current', new win.Highlight(current));
}

/** Porta un intervallo in vista, anche se sta nel riquadro di un messaggio HTML. */
export function reveal(range: Range) {
  const element = range.startContainer.parentElement;
  const frame = element?.ownerDocument.defaultView?.frameElement;
  if (!element) return;
  if (!frame) {
    element.scrollIntoView({ block: 'center' });
    return;
  }
  const scroller = frame.closest('.viewer-scroll');
  if (!scroller) return;
  const top = frame.getBoundingClientRect().top + range.getBoundingClientRect().top;
  scroller.scrollBy({ top: top - scroller.getBoundingClientRect().top - scroller.clientHeight / 2 });
}
