import { RefObject, useCallback } from 'react';
import { readImageAsDataUrl } from '../utils/signatureHtml';
import { t } from '../i18n';

/** Oltre questa misura un'immagine non si inserisce nel testo: pesa nel messaggio e nell'editor. */
export const MAX_BODY_IMAGE_BYTES = 10 * 1024 * 1024;
/** Larghezza massima con cui un'immagine entra nel testo, perché stia in ogni programma di posta. */
const MAX_WIDTH = 600;

export const isImageFile = (file: File) => /^image\/(png|jpe?g|gif|webp)$/.test(file.type);

const naturalWidth = (url: string) =>
  new Promise<number>((resolve) => {
    const probe = new Image();
    probe.onload = () => resolve(probe.naturalWidth);
    probe.onerror = () => resolve(MAX_WIDTH);
    probe.src = url;
  });

/**
 * Inserisce nel testo un'immagine scelta dall'utente, nel punto del cursore. Entra come immagine
 * incorporata: all'invio il backend la trasforma in una parte del messaggio. Le immagini prese da
 * indirizzi remoti restano escluse (le toglie `useSafePaste`).
 */
export function useBodyImage(editor: RefObject<HTMLElement>, onError: (message: string) => void) {
  return useCallback(
    async (file: File, at?: Range | null) => {
      const target = editor.current;
      if (!target) return;
      const selection = window.getSelection();
      // Il cursore si ricorda prima dell'attesa: nel frattempo l'editor può perdere il fuoco.
      const saved = at ?? (selection?.rangeCount && target.contains(selection.anchorNode) ? selection.getRangeAt(0) : null);
      try {
        const url = await readImageAsDataUrl(file, MAX_BODY_IMAGE_BYTES);
        const width = Math.min(await naturalWidth(url), MAX_WIDTH);
        target.focus();
        if (saved && selection) {
          selection.removeAllRanges();
          selection.addRange(saved);
        }
        document.execCommand('insertHTML', false, `<img src="${url}" width="${width}" alt="">`);
        onError('');
      } catch (e) {
        onError(e instanceof Error ? e.message : t('settings.invalidImage'));
      }
    },
    [editor, onError]
  );
}
