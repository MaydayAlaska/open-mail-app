import { useContext, useEffect, useState } from 'react';
import type { EmailMessage } from '../types';
import { addressKey } from '../utils/rules';
import { SenderTrust } from './useSenderTrust';
import { backendAvailable, checkSender, SenderWarningInfo } from '../utils/mailBackend';

/** L'avviso sul mittente di un messaggio ricevuto, se c'è motivo di darlo. */
export function useSenderCheck({ fromName, fromEmail, subject, html, unproven, mailbox }: EmailMessage) {
  const [warning, setWarning] = useState<SenderWarningInfo | null>(null);
  const sender = useContext(SenderTrust);
  const trusted = sender.trusted.includes(addressKey(fromEmail));
  const { lesson } = sender;
  // Un altro messaggio non deve mostrare l'avviso del precedente.
  useEffect(() => setWarning(null), [fromName, fromEmail]);
  useEffect(() => {
    // Ciò che si è scritto da sé non va controllato.
    if (!backendAvailable() || mailbox === 'sent' || mailbox === 'drafts') return setWarning(null);
    let current = true;
    const message = { name: fromName, address: fromEmail, subject, html: html ?? null, unproven: Boolean(unproven), trusted };
    checkSender(message).then(
      (found) => current && setWarning(found),
      () => {}
    );
    return () => {
      current = false;
    };
  }, [fromName, fromEmail, subject, html, unproven, mailbox, trusted, lesson]);
  return warning;
}
