import React, { useState } from 'react';
import type { Contact, ContactDetails } from '../utils/mailBackend';
import { useContactPhoto } from '../hooks/useContactPhoto';
import { ContactPhotoField } from './ContactPhotoField';
import { MacSelect } from './MacSelect';
import { MessageKey, t } from '../i18n';

interface ContactDialogProps {
  heading: string;
  initial: Contact;
  /** Assente quando si modifica: il contatto resta nella sua rubrica. */
  destinations?: { value: string; label: string }[];
  /** La rubrica proposta. */
  book: string;
  isSaved: (book: string, email: string) => boolean;
  /** Rifiuta con un errore se il server non accetta il contatto. */
  onSave: (book: string, contact: Contact, photo: string | null | undefined) => Promise<void> | void;
  onClose: () => void;
}

type Field = keyof ContactDetails | 'email';

const FIELDS: [Field, MessageKey][] = [
  ['firstName', 'account.firstName'],
  ['lastName', 'account.lastName'],
  ['org', 'account.company'],
  ['email', 'account.emailShort'],
  ['phone', 'account.phone'],
  ['note', 'account.notes'],
];

/** `*` sempre richiesto; `†` ne basta uno tra quelli segnati. */
const REQUIRED: Partial<Record<Field, '*' | '†'>> = { firstName: '†', lastName: '†', org: '†', email: '*' };

/** I contatti salvati prima avevano solo il nome intero. */
function split(c: Contact): Record<Field, string> {
  // Il nome di un'azienda non si divide in nome e cognome.
  const whole = c.firstName || c.lastName || c.name === c.org ? '' : c.name.trim();
  const [first = '', ...rest] = whole.split(/\s+/);
  return {
    firstName: c.firstName ?? first,
    lastName: c.lastName ?? rest.join(' '),
    email: c.email,
    phone: c.phone ?? '',
    org: c.org ?? '',
    note: c.note ?? '',
  };
}

export const ContactDialog: React.FC<ContactDialogProps> = (props) => {
  const [values, setValues] = useState(() => split(props.initial));
  const [book, setBook] = useState(props.book);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const photo = useContactPhoto(props.initial.email, props.initial.book);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busy || photo.busy) return;
    const trimmed = Object.fromEntries(
      Object.entries(values).map(([key, value]) => [key, value.trim()]).filter(([, value]) => value)
    ) as Partial<Record<Field, string>>;
    const email = trimmed.email ?? '';
    const name = [trimmed.firstName, trimmed.lastName].filter(Boolean).join(' ') || trimmed.org;
    if (!name) return setError(t('account.enterAFirstNameLast'));
    if (!/^[^\s@]+@[^\s@]+$/.test(email)) return setError(t('account.enterAValidEmailAddress'));
    const sameAsBefore = !props.destinations && props.initial.email.toLowerCase() === email.toLowerCase();
    if (!sameAsBefore && props.isSaved(book, email)) return setError(t('account.alreadyInThisAddressBook'));
    setBusy(true);
    setError('');
    try {
      await props.onSave(book, { ...trimmed, name, email }, photo.value);
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
      setBusy(false);
    }
  };

  const field = ([key, label]: [Field, MessageKey], index: number) => (
    <label key={key} className="settings-row">
      <span>
        {t(label)}
        {REQUIRED[key] && <span className="required-mark">{REQUIRED[key]}</span>}:
      </span>
      <input
        className="mac-input"
        type={key === 'phone' ? 'tel' : 'text'}
        autoFocus={index === 0}
        aria-required={REQUIRED[key] === '*'}
        value={values[key]}
        onChange={(e) => setValues({ ...values, [key]: e.target.value })}
      />
    </label>
  );

  return (
    <div className="compose-overlay" onMouseDown={props.onClose}>
      <form
        className="assistant-window"
        role="dialog"
        aria-label={props.heading}
        onSubmit={submit}
        onMouseDown={(e) => e.stopPropagation()}
        onKeyDown={(e) => e.key === 'Escape' && props.onClose()}
      >
        <div className="assistant-body">
          <div className="assistant-heading">{props.heading}</div>
          <ContactPhotoField
            photo={photo}
            initial={(values.firstName || values.org || values.email || '?').charAt(0).toUpperCase()}
          />
          {FIELDS.map(field)}
          <div className="settings-note">
            <span className="required-mark">*</span> {t('account.required')} · <span className="required-mark">†</span> {t('account.atLeastOneOfFirst')}
          </div>
          {props.destinations && (
            <div className="settings-row">
              <span>{t('account.saveTo')}</span>
              <MacSelect value={book} onChange={setBook} options={props.destinations} />
            </div>
          )}
          {error && <div className="settings-note" role="alert">{error}</div>}
          <div className="assistant-footer">
            <button type="button" className="mac-btn" onClick={props.onClose}>
              {t('account.cancel')}
            </button>
            <button type="submit" className="mac-btn primary" disabled={busy}>
              {busy ? t('account.savingEllipsis') : t('account.save')}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};
