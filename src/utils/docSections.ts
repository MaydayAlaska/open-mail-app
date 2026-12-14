/** Il poco di Markdown che serve a novità e aiuto: sezioni, titoli, elenchi e paragrafi. */
export type Block = { kind: 'heading' | 'item' | 'text' | 'code'; text: string };

export interface Section {
  title: string;
  blocks: Block[];
}

const plain = (text: string) =>
  text.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/\*\*|`/g, '');

/** Le sezioni di livello `level` ("##" = 2), ognuna con i suoi sottotitoli. */
export function sections(markdown: string, level: number): Section[] {
  const out: Section[] = [];
  let current: Section | null = null;
  let code = false;
  let open = false;
  for (const line of markdown.split(/\r?\n/)) {
    if (line.trim().startsWith('```')) {
      code = !code;
      open = false;
      continue;
    }
    if (code) {
      current?.blocks.push({ kind: 'code', text: line });
      continue;
    }
    const heading = line.match(/^(#+)\s+(.*)$/);
    if (heading) {
      open = false;
      if (heading[1].length === level) {
        current = { title: plain(heading[2]), blocks: [] };
        out.push(current);
      } else if (heading[1].length < level) current = null;
      else current?.blocks.push({ kind: 'heading', text: plain(heading[2]) });
      continue;
    }
    if (!current) continue;
    const item = line.match(/^\s*(?:[-*]|\d+\.)\s+(.*)$/);
    const last = current.blocks[current.blocks.length - 1];
    if (item) {
      current.blocks.push({ kind: 'item', text: plain(item[1]) });
      open = true;
    } else if (!line.trim()) open = false;
    else if (open && last) last.text += ` ${plain(line.trim())}`;
    else {
      current.blocks.push({ kind: 'text', text: plain(line.trim()) });
      open = true;
    }
  }
  return out;
}
