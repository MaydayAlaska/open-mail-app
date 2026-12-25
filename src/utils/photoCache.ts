/** Le foto già chieste in questa sessione: una sola richiesta per indirizzo e fonti. */
import type { PhotoBackend } from '../data/photoSources';
import { chosenPhoto, senderPhoto, setChosenPhoto } from './mailBackend';

const cache = new Map<string, Promise<string | null>>();

export function photoOf(email: string, sources: PhotoBackend[], books: string[]): Promise<string | null> {
  const key = `${sources.join(',')}:${books.join(',')}:${email.trim().toLowerCase()}`;
  let found = cache.get(key);
  if (!found) {
    found = senderPhoto(email, sources, books).catch(() => {
      cache.delete(key);
      return null;
    });
    cache.set(key, found);
  }
  return found;
}

/** Dopo un nuovo scaricamento della rubrica le risposte note non valgono più. */
export const forgetPhotoCache = () => {
  cache.clear();
  revision += 1;
  listeners.forEach((listener) => listener());
};

let revision = 0;
const listeners = new Set<() => void>();
export const photoRevision = () => revision;
export const onPhotosChanged = (listener: () => void) => {
  listeners.add(listener);
  return () => void listeners.delete(listener);
};

/**
 * Salva la foto scelta per un contatto. `photo` assente: non è cambiata, ma segue l'indirizzo se
 * questo è cambiato; `null`: tolta.
 */
export async function keepContactPhoto(email: string, photo: string | null | undefined, previous?: string) {
  const moved = previous !== undefined && previous.toLowerCase() !== email.toLowerCase();
  const next = photo === undefined ? (moved ? await chosenPhoto(previous) : undefined) : photo;
  if (moved) await setChosenPhoto(previous, null);
  if (next !== undefined) await setChosenPhoto(email, next);
  forgetPhotoCache();
}
