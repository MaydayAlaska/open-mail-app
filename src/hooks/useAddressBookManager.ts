import { Dispatch, SetStateAction, useState } from 'react';
import type { MailAccount } from '../components/AddAccountModal';
import type { MailSettings } from '../components/SettingsModal';
import { useRemoteContacts } from './useRemoteContacts';
import type { Contact } from '../utils/mailBackend';
import { keepContactPhoto } from '../utils/photoCache';

/** La schermata Rubrica: aperta o chiusa, e le modifiche ai contatti, sul computer o sul server. */
export function useAddressBookManager(
  settings: MailSettings,
  setSettings: Dispatch<SetStateAction<MailSettings>>,
  accounts: MailAccount[]
) {
  const remote = useRemoteContacts(settings, setSettings, accounts);
  const [open, setOpen] = useState(false);
  const change = (next: (contacts: Contact[]) => Contact[]) =>
    setSettings((s) => ({ ...s, contacts: next(s.contacts) }));

  const updateLocal = async (old: Contact, next: Contact, photo: string | null | undefined) => {
    await keepContactPhoto(next.email, photo, old.email);
    change((all) => all.map((c) => (c === old ? next : c)));
  };
  const removeLocal = (old: Contact[]) =>
    change((all) => {
      const doomed = new Set(old);
      const rest = all.filter((c) => !doomed.has(c));
      const kept = new Set(rest.map((c) => c.email.toLowerCase()));
      // La foto resta finché un altro contatto ha lo stesso indirizzo.
      for (const { email } of old) {
        if (!kept.has(email.toLowerCase())) void keepContactPhoto(email, null).catch(() => {});
      }
      return rest;
    });

  return {
    open,
    show: () => setOpen(true),
    hide: () => setOpen(false),
    updateLocal,
    update: (old: Contact, next: Contact, photo: string | null | undefined) =>
      old.book ? remote.update(old, next, photo) : updateLocal(old, next, photo),
    remove: async (doomed: Contact[]) => {
      const local = doomed.filter((c) => !c.book);
      if (local.length) removeLocal(local);
      const served = doomed.filter((c) => c.book);
      if (served.length) await remote.remove(served);
    },
  };
}
