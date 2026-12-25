/** Le rubriche: quella sul computer e quella remota di ogni account. */
import type { MailAccount } from '../components/AddAccountModal';
import type { MailSettings } from '../components/SettingsModal';
import type { Contact } from './mailBackend';
import { addressKey } from './rules';

export const LOCAL_BOOK = 'local';

export interface AddressBook {
  id: string;
  label: string;
  url: string;
  username: string;
}

/** Gli account con la sincronizzazione dei contatti attiva. */
export const remoteBooks = (settings: MailSettings, accounts: MailAccount[]): AddressBook[] =>
  accounts.flatMap((a) => {
    const book = settings.addressBooks[a.id];
    return book && !a.demo ? [{ id: a.id, label: a.description || a.email, ...book }] : [];
  });

export const bookOf = (contact: Contact) => contact.book ?? LOCAL_BOOK;

/** Sostituisce i contatti di una sola rubrica; gli altri restano. */
export const replaceBook = (contacts: Contact[], id: string, fresh: Contact[]): Contact[] => [
  ...contacts.filter((c) => bookOf(c) !== id),
  ...fresh.map((c) => ({ ...c, book: id })),
];

export const hasContact = (contacts: Contact[], id: string, email: string) =>
  contacts.some((c) => bookOf(c) === id && addressKey(c.email) === addressKey(email));

export const addToBook = (contacts: Contact[], id: string, contact: Contact): Contact[] =>
  hasContact(contacts, id, contact.email)
    ? contacts
    : [...contacts, id === LOCAL_BOOK ? contact : { ...contact, book: id }];

export function withoutAccountBook(settings: MailSettings, id: string): MailSettings {
  const { [id]: _removed, ...books } = settings.addressBooks;
  return { ...settings, addressBooks: books, contacts: settings.contacts.filter((c) => c.book !== id) };
}
