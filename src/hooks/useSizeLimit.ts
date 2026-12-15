import { useEffect, useState } from 'react';
import type { MailAccount } from '../components/AddAccountModal';
import { sizeLimit } from '../utils/mailBackend';
import type { SizeLimit } from '../utils/messageSize';

/** Il limite del server dell'account da cui si scrive, chiesto in background all'apertura. */
export function useSizeLimit(account: MailAccount | null | undefined): SizeLimit | null {
  const [found, setFound] = useState<{ id: string; limit: SizeLimit } | null>(null);
  const id = account?.id;
  useEffect(() => {
    if (!account || !id) return;
    let current = true;
    sizeLimit(account).then(
      (limit) => current && setFound({ id, limit }),
      () => {}
    );
    return () => {
      current = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, account?.outgoingServer, account?.outgoingPort]);
  return found && found.id === id ? found.limit : null;
}
