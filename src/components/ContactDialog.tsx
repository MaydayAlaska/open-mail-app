import React, { useState } from 'react';
import type { Contact, ContactDetails } from '../utils/mailBackend';
import { useContactPhoto } from '../hooks/useContactPhoto';
import { ContactPhotoField } from './ContactPhotoField';
import { MacSelect } from './MacSelect';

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

const FIELDS: [Field, string][] = [
  ['firstName', 'Nome'],
  ['lastName', 'Cognome'],
  ['org', 'Azienda'],
  ['email', 'E-mail'],
  ['phone', 'Telefono'],
  ['note', 'Note'],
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
    if (!name) return setError('Scrivi il nome, il cognome o l’azienda.');
    if (!/^[^\s@]+@[^\s@]+$/.test(email)) return setError('Scrivi un indirizzo e-mail valido.');
    const sameAsBefore = !props.destinations && props.initial.email.toLowerCase() === email.toLowerCase();
    if (!sameAsBefore && props.isSaved(book, email)) return setError('È già in questa rubrica.');
    setBusy(true);
    setError('');
    try {
      await props.onSave(book, { ...trimmed, name, email }, photo.value);
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
      setBusy(false);
    }
  };

  const field = ([key, label]: [Field, string], index: number) => (
    <label key={key} className="settings-row">
      <span>
        {label}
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
            <span className="required-mark">*</span> obbligatorio · <span className="required-mark">†</span> almeno uno tra
            Nome, Cognome e Azienda
          </div>
          {props.destinations && (
            <div className="settings-row">
              <span>Salva in:</span>
              <MacSelect value={book} onChange={setBook} options={props.destinations} />
            </div>
          )}
          {error && <div className="settings-note" role="alert">{error}</div>}
          <div className="assistant-footer">
            <button type="button" className="mac-btn" onClick={props.onClose}>
              Annulla
            </button>
            <button type="submit" className="mac-btn primary" disabled={busy}>
              {busy ? 'Salvo…' : 'Salva'}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};
