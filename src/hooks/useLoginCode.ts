import { useEffect, useState } from 'react';
import { backendAvailable, findCode } from '../utils/mailBackend';

/** Il codice di accesso che un messaggio ricevuto porta con sé, se ce n'è uno. */
export function useLoginCode(subject: string, body: string, mailbox: string) {
  const [code, setCode] = useState<string | null>(null);
  useEffect(() => {
    setCode(null);
    if (!backendAvailable() || mailbox === 'sent' || mailbox === 'drafts') return;
    let current = true;
    findCode(subject, body).then(
      (found) => current && setCode(found),
      () => {}
    );
    return () => {
      current = false;
    };
  }, [subject, body, mailbox]);
  return code;
}
