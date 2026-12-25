import { createContext, useContext, useEffect, useState } from 'react';
import type { PhotoBackend } from '../data/photoSources';
import { backendAvailable } from '../utils/mailBackend';
import { photoOf } from '../utils/photoCache';
import type { EmailMessage } from '../types';

export interface SenderPhotoRules {
  backends: PhotoBackend[];
  /** Gli account di esempio: per i loro mittenti non si interroga nessuno. */
  demoAccounts: ReadonlySet<string>;
}

export const SenderPhotos = createContext<SenderPhotoRules>({ backends: [], demoAccounts: new Set() });

/** La foto del mittente come `data:`, o `null` finché non c'è: resta l'iniziale. */
export function useSenderPhoto(message: EmailMessage): string | null {
  const { backends, demoAccounts } = useContext(SenderPhotos);
  const demo = !message.accountId || demoAccounts.has(message.accountId);
  // Posta indesiderata o non autenticata: il mittente non va comunicato a terzi.
  const doubtful = message.mailbox === 'junk' || Boolean(message.unproven);
  const wanted = demo ? '' : backends.filter((b) => !(doubtful && b === 'gravatar')).join(',');
  const key = `${wanted}:${message.fromEmail}`;
  const [photo, setPhoto] = useState<{ key: string; url: string | null }>();

  useEffect(() => {
    if (!wanted || !message.fromEmail || !backendAvailable()) return;
    let current = true;
    void photoOf(message.fromEmail, wanted.split(',') as PhotoBackend[]).then((url) => {
      if (current) setPhoto({ key, url });
    });
    return () => {
      current = false;
    };
  }, [key, wanted, message.fromEmail]);

  return photo?.key === key && wanted ? photo.url : null;
}
