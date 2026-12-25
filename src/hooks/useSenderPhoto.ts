import { createContext, useContext, useEffect, useState, useSyncExternalStore } from 'react';
import type { PhotoBackend } from '../data/photoSources';
import { backendAvailable } from '../utils/mailBackend';
import { onPhotosChanged, photoOf, photoRevision } from '../utils/photoCache';
import type { EmailMessage } from '../types';

export interface SenderPhotoRules {
  backends: PhotoBackend[];
  /** Gli account di esempio: per i loro mittenti non si interroga nessuno. */
  demoAccounts: ReadonlySet<string>;
  /** Clic sul cerchio di un mittente: aggiunge o modifica il contatto. */
  onPick?: (name: string, email: string) => void;
}

export const SenderPhotos = createContext<SenderPhotoRules>({ backends: [], demoAccounts: new Set() });

/** La foto del mittente come `data:`, o `null` finché non c'è: resta l'iniziale. */
export function useSenderPhoto(message: EmailMessage): string | null {
  const { backends, demoAccounts } = useContext(SenderPhotos);
  const demo = !message.accountId || demoAccounts.has(message.accountId);
  // Posta indesiderata o non autenticata: nessuna foto. Il mittente non va comunicato a terzi e,
  // se è falsificato, non deve avere l'aspetto familiare di un contatto.
  const doubtful = message.mailbox === 'junk' || Boolean(message.unproven);
  // Anche senza fonti si chiede: la foto scelta dall'utente vale comunque.
  const wanted = backends.join(',');
  const account = message.accountId ?? '';
  const revision = useSyncExternalStore(onPhotosChanged, photoRevision);
  const hidden = demo || doubtful;
  const key = `${hidden}:${revision}:${wanted}:${account}:${message.fromEmail}`;
  const [photo, setPhoto] = useState<{ key: string; url: string | null }>();

  useEffect(() => {
    if (hidden || !message.fromEmail || !backendAvailable()) return;
    let current = true;
    // Solo la rubrica dell'account che ha ricevuto il messaggio.
    void photoOf(message.fromEmail, wanted.split(',').filter(Boolean) as PhotoBackend[], [account]).then((url) => {
      if (current) setPhoto({ key, url });
    });
    return () => {
      current = false;
    };
  }, [key, hidden, wanted, account, message.fromEmail]);

  return photo?.key === key ? photo.url : null;
}
