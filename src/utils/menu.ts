import type { MenuNode } from '../data/menus';

export type Commands = Record<string, (() => void) | false | 0 | '' | undefined | null>;

/** "ctrl+shift+r" → "Ctrl+Maiusc+R" */
export const shortcutLabel = (key: string) =>
  key
    .split('+')
    .map((k) => ({ ctrl: 'Ctrl', shift: 'Maiusc', alt: 'Alt' })[k] ?? k.toUpperCase())
    .join('+');

/** Le scorciatoie scritte nei menu, legate ai rispettivi comandi. */
export function menuShortcuts(menus: MenuNode[], commands: Commands) {
  const out: Record<string, () => void> = {};
  const walk = (nodes: MenuNode[]) =>
    nodes.forEach((node) => {
      if (node === '-') return;
      const run = node.id && commands[node.id];
      if (node.key && run) out[node.key] = run;
      if (node.items) walk(node.items);
    });
  walk(menus);
  return out;
}

/** Riempie i sottomenu che nell'originale cambiano secondo gli account e le caselle. */
export function fillMenus(
  menus: MenuNode[],
  items: Record<string, MenuNode[] | undefined>,
  labels: Record<string, string>
): MenuNode[] {
  return menus.map((node) => {
    if (node === '-') return node;
    const filled = node.id ? items[node.id] : undefined;
    return {
      ...node,
      label: (node.id && labels[node.id]) || node.label,
      items: filled?.length ? filled : node.items && fillMenus(node.items, items, labels),
    };
  });
}
