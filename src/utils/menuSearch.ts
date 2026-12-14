import type { MenuNode } from '../data/menus';

export interface MenuHit {
  label: string;
  id?: string;
  /** Il menu della barra che contiene la voce. */
  menu: number;
  /** La posizione della voce, sottomenu dopo sottomenu. */
  path: number[];
}

const fold = (text: string) => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

/** Le voci di menu il cui nome contiene `query`, senza badare ad accenti e maiuscole. */
export function searchMenus(menus: MenuNode[], query: string, limit = 10): MenuHit[] {
  const needle = fold(query.trim());
  const found: MenuHit[] = [];
  if (!needle) return found;
  const walk = (nodes: MenuNode[], menu: number, path: number[]) =>
    nodes.forEach((node, i) => {
      if (node === '-') return;
      if (node.items) walk(node.items, menu, [...path, i]);
      else if (node.id && fold(node.label).includes(needle))
        found.push({ label: node.label, id: node.id, menu, path: [...path, i] });
    });
  // Prima le voci che hanno già un comando, nell'ordine della barra.
  menus.forEach((node, menu) => node !== '-' && node.items && walk(node.items, menu, []));
  return found.slice(0, limit);
}
