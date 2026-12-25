import type { MenuNode, MenuSpec } from '../data/menus';
import { t } from '../i18n';

export type Commands = Record<string, (() => void) | false | 0 | '' | undefined | null>;

/** "ctrl+shift+r" → "Ctrl+Maiusc+R" */
export const shortcutLabel = (key: string) =>
  key
    .split('+')
    .map((k) => ({ ctrl: 'Ctrl', shift: t('menu.shiftKey'), alt: 'Alt', backspace: '⌫' })[k] ?? k.toUpperCase())
    .join('+');

/** Combinazioni che il campo in cui si scrive gestisce da sé: nei menu sono solo indicate. */
export const NATIVE_KEYS = new Set([
  'ctrl+a', 'ctrl+b', 'ctrl+c', 'ctrl+i', 'ctrl+u', 'ctrl+v', 'ctrl+x', 'ctrl+z', 'ctrl+shift+z',
]);

/** Le scorciatoie che valgono anche mentre si scrive un messaggio. */
export function typingKeys(menus: MenuNode[], out = new Set<string>()) {
  menus.forEach((node) => {
    if (node === '-') return;
    if (node.key && node.typing) out.add(node.key);
    if (node.items) typingKeys(node.items, out);
  });
  return out;
}

/** Le scorciatoie scritte nei menu, legate ai rispettivi comandi. */
export function menuShortcuts(menus: MenuNode[], commands: Commands) {
  const out: Record<string, () => void> = {};
  const walk = (nodes: MenuNode[]) =>
    nodes.forEach((node) => {
      if (node === '-') return;
      const run = node.id && commands[node.id];
      if (node.key && run && !NATIVE_KEYS.has(node.key)) out[node.key] = run;
      if (node.items) walk(node.items);
    });
  walk(menus);
  return out;
}

/** Riempie i sottomenu che nell'originale cambiano secondo gli account e le caselle. */
export function fillMenus(
  menus: MenuSpec[],
  items: Record<string, MenuNode[] | undefined>,
  labels: Record<string, string>
): MenuNode[] {
  return menus.map((node) => {
    if (node === '-') return node;
    const filled = node.id ? items[node.id] : undefined;
    return {
      ...node,
      label: (node.id && labels[node.id]) || t(node.label),
      items: filled?.length ? filled : node.items && fillMenus(node.items, items, labels),
    };
  });
}
