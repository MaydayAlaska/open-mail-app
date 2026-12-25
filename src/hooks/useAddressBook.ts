import { useEffect, useState } from 'react';
import type { MailAccount } from '../components/AddAccountModal';
import type { MailSettings } from '../components/SettingsModal';
import { replaceBook, withoutAccountBook } from '../utils/addressBooks';
import {
  backendAvailable,
  clearPhotos,
  contactsServers,
  enableContacts,
  fetchContacts,
  forgetPassword,
  userOf,
} from '../utils/mailBackend';
import { forgetPhotoCache } from '../utils/photoCache';
import { t } from '../i18n';

/** La rubrica remota di un account: attivazione, scaricamento, disattivazione. */
export function useAddressBook(settings: MailSettings, onChange: (next: MailSettings) => void, account: MailAccount) {
  /** `null` finché non si sa; vuoto se l'account può usare solo la rubrica locale. */
  const [servers, setServers] = useState<string[] | null>(null);
  const [status, setStatus] = useState('');
  const [busy, setBusy] = useState(false);
  const book = settings.addressBooks[account.id];

  useEffect(() => {
    let current = true;
    if (!backendAvailable()) return setServers([]);
    contactsServers(account).then(
      (found) => current && setServers(found),
      () => current && setServers([])
    );
    return () => {
      current = false;
    };
  }, [account.id, account.email, account.incomingServer, account.auth]);

  const run = async (doing: string, job: () => Promise<string>) => {
    setBusy(true);
    setStatus(doing);
    try {
      setStatus(await job());
    } catch (err) {
      setStatus(err instanceof Error ? err.message : String(err));
    } finally {
      setBusy(false);
    }
  };

  const download = async (url: string, username: string) => {
    const fresh = await fetchContacts(account.id, url, username);
    forgetPhotoCache();
    onChange({
      ...settings,
      addressBooks: { ...settings.addressBooks, [account.id]: { url, username } },
      contacts: replaceBook(settings.contacts, account.id, fresh),
    });
    return fresh.length === 1 ? t('account.1ContactDownloaded') : t('account.contactsDownloaded', { count: fresh.length });
  };

  const enable = () =>
    run(t('account.lookingForTheAddressBookEllipsis'), async () => {
      const url = await enableContacts(account);
      // Annullata la conferma: nessun messaggio.
      return url ? download(url, userOf(account)) : '';
    });

  const refresh = () => run(t('account.downloadingContactsEllipsis'), async () => (book ? download(book.url, book.username) : ''));

  const disable = () =>
    run(t('account.turningOffEllipsis'), async () => {
      await forgetPassword(`carddav-${account.id}`);
      await clearPhotos(account.id);
      forgetPhotoCache();
      onChange(withoutAccountBook(settings, account.id));
      return '';
    });

  return { servers, enabled: Boolean(book), status, busy, enable, refresh, disable };
}
