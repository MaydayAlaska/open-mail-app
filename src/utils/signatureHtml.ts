import { t } from '../i18n';
/** Firme HTML: pulizia, conversione in testo e limiti di dimensione. */

export const MAX_SIGNATURE_BYTES = 100 * 1024;
export const MAX_SIGNATURE_IMAGE_BYTES = 200 * 1024;

const BLOCKED_TAGS = 'script, style, iframe, object, embed, form, link, meta, base, frame, frameset';
const SAFE_URL = /^(https?:|mailto:|tel:|cid:|#|data:image\/(png|jpe?g|gif|webp);base64,)/i;

/** Pulizia locale, solo per l'anteprima nel browser: nell'app le firme passano dal backend (`sanitizeSignature`). */
export const sanitizeSignatureHtml = (html: string): string => {
  const doc = new DOMParser().parseFromString(html, 'text/html');
  doc.body.querySelectorAll(BLOCKED_TAGS).forEach((el) => el.remove());
  doc.body.querySelectorAll('*').forEach((el) => {
    for (const attr of Array.from(el.attributes)) {
      const name = attr.name.toLowerCase();
      const value = attr.value.trim();
      if (name.startsWith('on')) el.removeAttribute(attr.name);
      else if ((name === 'href' || name === 'src') && !SAFE_URL.test(value)) el.removeAttribute(attr.name);
      else if (name === 'style' && /expression\(|javascript:|url\(\s*['"]?\s*(?!data:image)/i.test(value)) {
        el.removeAttribute(attr.name);
      }
    }
    if (el instanceof HTMLAnchorElement && el.target) el.rel = 'noopener noreferrer';
  });
  return doc.body.innerHTML;
};

/** La versione solo testo, per i messaggi senza HTML. */
export const signatureToText = (html: string): string => {
  const doc = new DOMParser().parseFromString(html, 'text/html');
  doc.body.querySelectorAll('br').forEach((br) => br.replaceWith('\n'));
  doc.body.querySelectorAll('p, div, li, tr, h1, h2, h3, hr').forEach((el) => el.append('\n'));
  return (doc.body.textContent ?? '').replace(/\n{3,}/g, '\n\n').trim();
};

export const byteLength = (text: string) => new Blob([text]).size;

const DATA_IMAGE = /data:image\/[a-z+.-]+;base64,([A-Za-z0-9+/=\s]*)/gi;

/** Controlla i due limiti separatamente: testo (immagini escluse) e ogni singola immagine. */
export const checkSignatureSize = (html: string): string | null => {
  let tooBigImage = false;
  const text = html.replace(DATA_IMAGE, (_, data: string) => {
    const bytes = Math.floor((data.replace(/\s/g, '').length * 3) / 4);
    if (bytes > MAX_SIGNATURE_IMAGE_BYTES) tooBigImage = true;
    return '';
  });
  if (tooBigImage) return t('settings.anImageExceeds200Kb');
  if (byteLength(text) > MAX_SIGNATURE_BYTES) return t('settings.theTextExceeds100Kb');
  return null;
};

export const readImageAsDataUrl = (file: File, maxBytes = MAX_SIGNATURE_IMAGE_BYTES): Promise<string> =>
  new Promise((resolve, reject) => {
    if (!/^image\/(png|jpe?g|gif|webp)$/.test(file.type)) return reject(new Error(t('settings.unsupportedFormat')));
    if (file.size > maxBytes) return reject(new Error(t('settings.imageExceeds', { size: Math.round(maxBytes / 1024 / 1024 * 10) / 10 >= 1 ? `${Math.round(maxBytes / 1024 / 1024)} MB` : `${Math.round(maxBytes / 1024)} KB` })));
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });

const BLACK = /^(black|windowtext|#0{3}|#0{6}|rgba?\(\s*0\s*,\s*0\s*,\s*0\s*(,\s*1\s*)?\))$/i;

/** Toglie il nero fisso (e i resti di estensioni "dark mode"): il testo prende il colore del tema. */
export const adaptSignatureColors = (html: string): string => {
  const doc = new DOMParser().parseFromString(html, 'text/html');
  doc.body.querySelectorAll<HTMLElement>('*').forEach((el) => {
    for (const attr of Array.from(el.attributes)) {
      if (attr.name.startsWith('data-darkreader')) el.removeAttribute(attr.name);
    }
    const style = el.getAttribute('style');
    if (!style) return;
    const kept = style
      .split(';')
      .map((d) => d.trim())
      .filter((d) => {
        if (!d || d.startsWith('--darkreader')) return false;
        const [prop, ...rest] = d.split(':');
        return !(prop.trim().toLowerCase() === 'color' && BLACK.test(rest.join(':').trim()));
      });
    if (kept.length) el.setAttribute('style', kept.join('; '));
    else el.removeAttribute('style');
  });
  return doc.body.innerHTML;
};
