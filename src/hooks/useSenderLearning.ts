import { useEffect, useMemo, useState } from 'react';
import type { EmailMessage } from '../types';
import { backendAvailable, learnSenders } from '../utils/mailBackend';
import { senderContacts } from '../utils/senderContacts';

/** Passa al controllo del mittente ciò che dice l'archivio. Torna un numero che cambia a ogni lezione. */
export function useSenderLearning(messages: EmailMessage[], own: string[]) {
  const [lesson, setLesson] = useState(0);
  // Il testo cambia solo se cambiano i contatti, non a ogni messaggio letto.
  const data = useMemo(
    () => JSON.stringify({ contacts: senderContacts(messages), own }),
    [messages, own.join()]
  );
  useEffect(() => {
    if (!backendAvailable()) return;
    const { contacts, own } = JSON.parse(data);
    learnSenders(contacts, own).then(
      () => setLesson((n) => n + 1),
      () => {}
    );
  }, [data]);
  return lesson;
}
