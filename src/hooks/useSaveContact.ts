import { Dispatch, SetStateAction, useState } from 'react';
import type { MailAccount } from '../components/AddAccountModal';
import type { MailSettings } from '../components/SettingsModal';
import { useRemoteContacts } from './useRemoteContacts';
import { addToBook, remoteBooks, hasContact, LOCAL_BOOK } from '../utils/addressBooks';
import { addRemoteContact, Contact } from '../utils/mailBackend';
import { keepContactPhoto } from '../utils/photoCache';
import { t } from '../i18n';

/** "Aggiungi a Contatti": chiede dove salvare, poi scrive sul server o solo sul computer. */
export function useSaveContact(
  settings: MailSettings,
  setSettings: Dispatch<SetStateAction<MailSettings>>,
  accounts: MailAccount[]
) {
  const [pending, setPending] = useState<Contact | null>(null);
  const books = remoteBooks(settings, accounts);
  const remote = useRemoteContacts(settings, setSettings, accounts);

  const save = async (id: string, contact: Contact, photo?: string | null) => {
    const book = books.find((b) => b.id === id);
    if (id !== LOCAL_BOOK) {
      if (!book) throw new Error(t('account.theAddressBookIsNo'));
      await addRemoteContact(book.id, book.url, book.username, contact, photo ?? null);
    }
    if (photo !== undefined) await keepContactPhoto(contact.email, photo);
    setSettings((s) => ({ ...s, contacts: addToBook(s.contacts, id, contact) }));
    setPending(null);
    // Il contatto c'è già: si riscarica solo per sapere dove sta, e può riprovare "Aggiorna".
    if (id !== LOCAL_BOOK) void remote.reload(id).catch(() => {});
  };

  return {
    pending,
    ask: (name: string, email: string) => setPending({ name, email }),
    cancel: () => setPending(null),
    destinations: [{ value: LOCAL_BOOK, label: t('account.local') }, ...books.map((b) => ({ value: b.id, label: b.label }))],
    isSaved: (id: string, email: string) => hasContact(settings.contacts, id, email),
    save,
  };
}
