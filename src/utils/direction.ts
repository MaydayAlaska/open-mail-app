/** Il verso della pagina: le posizioni calcolate a mano devono specchiarsi con lei. */
export const isRtl = () => document.documentElement.dir === 'rtl';

/** Lettere che si scrivono da destra a sinistra (ebraico, arabo e affini). */
const RTL_LETTERS = /[\u0590-\u08FF\uFB1D-\uFDFF\uFE70-\uFEFF]/;

/** Chi riceve deve vedere il testo nel suo verso: l'HTML senza indicazioni si legge da sinistra. */
export function keepDirection(html: string, text: string): string {
  if (!RTL_LETTERS.test(text)) return html;
  const box = document.createElement('div');
  box.dir = 'auto';
  box.innerHTML = html;
  return box.outerHTML;
}
