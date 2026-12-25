import type { Dispatch, SetStateAction } from 'react';
import type { MailAccount } from '../components/AddAccountModal';
import type { MailSettings } from '../components/SettingsModal';
import { AddressBook, bookOf, remoteBooks, replaceBook } from '../utils/addressBooks';
import { Contact, deleteRemoteContact, fetchContacts, updateRemoteContact } from '../utils/mailBackend';
import { forgetPhotoCache, keepContactPhoto } from '../utils/photoCache';
import { t } from '../i18n';

/** Le modifiche alle rubriche sul server: dopo ognuna la rubrica si riscarica, per avere le versioni nuove. */
export function useRemoteContacts(
  settings: MailSettings,
  setSettings: Dispatch<SetStateAction<MailSettings>>,
  accounts: MailAccount[]
) {
  const books = remoteBooks(settings, accounts);
  const bookFor = (id: string): AddressBook => {
    const book = books.find((b) => b.id === id);
    if (!book) throw new Error(t('account.theAddressBookIsNo'));
    return book;
  };

  const reload = async (id: string) => {
    const book = bookFor(id);
    const fresh = await fetchContacts(book.id, book.url, book.username);
    setSettings((s) => ({ ...s, contacts: replaceBook(s.contacts, id, fresh) }));
    forgetPhotoCache();
  };

  return {
    reload,
    update: async (old: Contact, next: Contact, photo: string | null | undefined) => {
      const book = bookFor(bookOf(old));
      await updateRemoteContact(book.id, book.url, book.username, old, next, photo);
      await keepContactPhoto(next.email, photo, old.email);
      await reload(book.id);
    },
    /** Una scheda con più indirizzi compare su più righe: si elimina una volta sola, tutta. */
    remove: async (doomed: Contact[]) => {
      const cards = new Map(doomed.map((c) => [`${bookOf(c)} ${c.href}`, c]));
      let failure = '';
      for (const card of cards.values()) {
        try {
          const book = bookFor(bookOf(card));
          await deleteRemoteContact(book.id, book.url, book.username, card);
          await keepContactPhoto(card.email, null);
        } catch (err) {
          failure = err instanceof Error ? err.message : String(err);
        }
      }
      for (const id of new Set(doomed.map(bookOf))) await reload(id);
      if (failure) throw new Error(failure);
    },
  };
}
