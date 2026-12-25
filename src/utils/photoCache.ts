/** Le foto già chieste in questa sessione: una sola richiesta per indirizzo e fonti. */
import type { PhotoBackend } from '../data/photoSources';
import { senderPhoto } from './mailBackend';

const cache = new Map<string, Promise<string | null>>();

export function photoOf(email: string, sources: PhotoBackend[]): Promise<string | null> {
  const key = `${sources.join(',')}:${email.trim().toLowerCase()}`;
  let found = cache.get(key);
  if (!found) {
    found = senderPhoto(email, sources).catch(() => {
      cache.delete(key);
      return null;
    });
    cache.set(key, found);
  }
  return found;
}

/** Dopo un nuovo scaricamento della rubrica le risposte note non valgono più. */
export const forgetPhotoCache = () => cache.clear();
