import { useCallback, useEffect, useMemo, useState } from 'react';
import type { MailAccount } from '../components/AddAccountModal';
import type { EmailMessage } from '../types';
import { backendAvailable, listenOutbox, loadOutbox, OutboxItem } from '../utils/mailBackend';
import { fullDate } from '../utils/dates';
import { t } from '../i18n';
import { subjectLabel } from '../utils/subject';

/** I messaggi in attesa di partire, mostrati come una casella a parte. */
export function useOutbox(accounts: MailAccount[], onError: (message: string) => void) {
  const [items, setItems] = useState<OutboxItem[]>([]);

  const refresh = useCallback(() => {
    if (!backendAvailable()) return;
    loadOutbox().then(setItems, (err) => onError(err instanceof Error ? err.message : String(err)));
  }, [onError]);

  useEffect(() => {
    if (!backendAvailable()) return;
    const stop = listenOutbox(refresh, onError);
    void stop.then(refresh);
    return () => void stop.then((s) => s());
  }, [refresh, onError]);

  // Rimuovendo un account spariscono anche i suoi messaggi in attesa.
  useEffect(refresh, [accounts.length, refresh]);

  const messages = useMemo<EmailMessage[]>(
    () =>
      items.map(({ id, sendAt, state, error, job }) => ({
        id,
        accountId: job.account.accountId,
        mailbox: 'outbox',
        fromName: job.mail.fromName,
        fromEmail: job.mail.fromEmail,
        to: job.mail.to,
        cc: job.mail.cc,
        bcc: job.mail.bcc,
        subject: subjectLabel(job.mail.subject),
        preview: error ?? job.mail.body.slice(0, 90),
        body: error ? `${error}\n\n${job.mail.body}` : job.mail.body,
        date: new Date(sendAt).toISOString(),
        scheduledLabel:
          state === 'failed'
            ? t('app.notSent')
            : state === 'sending'
              ? t('app.sendingEllipsis')
              : fullDate(new Date(sendAt).toISOString()),
        unread: false,
        flagged: false,
      })),
    [items]
  );

  return { items, messages };
}
