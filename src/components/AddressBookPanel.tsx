import React, { useState } from 'react';
import type { Contact } from '../utils/mailBackend';
import { bookOf, hasContact, LOCAL_BOOK } from '../utils/addressBooks';
import { AppIcon } from './AppIcon';
import { ContactDialog } from './ContactDialog';
import { MacSelect } from './MacSelect';
import { useControlsSide, WindowControls } from './WindowControls';
import { locale, t } from '../i18n';

interface AddressBookPanelProps {
  sidebarOpen: boolean;
  onExpandSidebar: () => void;
  windowControlsStyle: 'apple' | 'standard';
  onWindowControl: (action: 'close' | 'minimize' | 'maximize') => void;
  contacts: Contact[];
  /** La rubrica locale e quelle remote attive. */
  books: { value: string; label: string }[];
  /** Rifiuta con un errore se il server non accetta il contatto. */
  onAdd: (book: string, contact: Contact, photo: string | null | undefined) => Promise<void>;
  onUpdate: (old: Contact, next: Contact, photo: string | null | undefined) => Promise<void>;
  /** Rifiuta con un errore se il server non accetta. */
  onRemove: (old: Contact[]) => Promise<void>;
  onClose: () => void;
}

const ALL = 'all';

interface Draft {
  /** Assente per un contatto nuovo. */
  old?: Contact;
  book: string;
}

/** La schermata Rubrica: prende il posto dell'elenco e del messaggio. */
export const AddressBookPanel: React.FC<AddressBookPanelProps> = (props) => {
  const side = useControlsSide();
  const controls = <WindowControls variant={props.windowControlsStyle} onAction={props.onWindowControl} />;
  const [book, setBook] = useState(ALL);
  const [query, setQuery] = useState('');
  const [draft, setDraft] = useState<Draft | null>(null);
  const [doomed, setDoomed] = useState<Contact | null>(null);
  const [marked, setMarked] = useState<ReadonlySet<Contact>>(new Set());
  const [confirmMany, setConfirmMany] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const needle = query.trim().toLowerCase();
  const shown = props.contacts
    .filter((c) => (book === ALL || bookOf(c) === book) && [c.name, c.email, c.phone, c.org, c.note].join(' ').toLowerCase().includes(needle))
    .sort((a, b) => (a.name || a.email).localeCompare(b.name || b.email, locale()));
  const labelOf = (c: Contact) => props.books.find((b) => b.value === bookOf(c))?.label ?? '';

  // Un contatto sul server si tocca solo se si sa dove sta la sua scheda.
  const editable = (c: Contact) => bookOf(c) === LOCAL_BOOK || Boolean(c.href);
  // Si eliminano solo i contatti che si vedono: mai quelli nascosti dal filtro o dalla ricerca.
  const deletable = shown.filter(editable);
  const selected = deletable.filter((c) => marked.has(c));
  const allSelected = selected.length > 0 && selected.length === deletable.length;

  const mark = (next: ReadonlySet<Contact>) => {
    setMarked(next);
    setConfirmMany(false);
    setDoomed(null);
  };
  const remove = async (old: Contact[]) => {
    setBusy(true);
    setError('');
    mark(new Set());
    try {
      await props.onRemove(old);
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setBusy(false);
    }
  };
  /** Cosa si perde eliminando contatti sul server; vuoto se sono solo locali. */
  const warning = (old: Contact[]) => {
    const served = old.filter((c) => bookOf(c) !== LOCAL_BOOK);
    if (!served.length) return '';
    const several = served.some((c) => props.contacts.filter((o) => o.href === c.href && bookOf(o) === bookOf(c)).length > 1);
    return several ? t('account.deleteFromDevicesAll') : t('account.deleteFromDevices');
  };
  const toggle = (c: Contact) => {
    const next = new Set(marked);
    if (!next.delete(c)) next.add(c);
    mark(next);
  };

  const edit = (next: Draft | null) => {
    setDraft(next);
    setDoomed(null);
  };

  return (
    <section
      className="addressbook-panel"
      aria-label={t('account.contacts')}
      onKeyDown={(e) => e.key === 'Escape' && (draft ? edit(null) : props.onClose())}
    >
      <div className="pane-topbar" data-tauri-drag-region>
        {!props.sidebarOpen && (
          <div className="toolbar-group" style={{ marginInlineEnd: 8 }}>
            {side === 'left' && <div style={{ marginInlineEnd: 6 }}>{controls}</div>}
            <button type="button" className="glass-circle-btn" onClick={props.onExpandSidebar} title={t('account.showSidebar')}>
              <AppIcon id="sidebar" size={15} />
            </button>
          </div>
        )}
        <div className="list-title-block">
          <div className="list-title">{t('account.contacts')}</div>
          <div className="list-subtitle">{t('account.contactCount', { count: shown.length })}</div>
        </div>
        <div className="toolbar-spacer" data-tauri-drag-region />
        <button
          type="button"
          className="mac-btn"
          onClick={() => edit({ book: book === ALL ? LOCAL_BOOK : book })}
        >
          {t('account.newContact')}
        </button>
        {side === 'right' && <div style={{ marginInlineStart: 10 }}>{controls}</div>}
      </div>
      <div className="addressbook-body">
          <div className="addressbook-bar">
            <input
              type="checkbox"
              aria-label={t('account.selectAll')}
              title={t('account.selectAll')}
              disabled={deletable.length === 0}
              checked={allSelected}
              ref={(box) => {
                if (box) box.indeterminate = selected.length > 0 && !allSelected;
              }}
              onChange={() => mark(new Set(allSelected ? [] : deletable))}
            />
            <MacSelect value={book} onChange={setBook} options={[{ value: ALL, label: t('account.allAddressBooks') }, ...props.books]} />
            <input
              className="mac-input"
              autoFocus
              aria-label={t('account.searchContacts')}
              placeholder={t('account.search')}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          {error && <div className="settings-note" role="alert">{error}</div>}
          {busy && <div className="settings-note">{t('account.updatingContactsEllipsis')}</div>}
          {selected.length > 0 && (
            <div className="addressbook-bar" role="status">
              <span className="addressbook-count">
                {selected.length === 1 ? '1 selezionato' : `${selected.length} selezionati`}
                {confirmMany && warning(selected) && `. ${warning(selected)}`}
              </span>
              <button type="button" className="mac-btn" onClick={() => mark(new Set())}>
                {t('account.deselect')}
              </button>
              <button
                type="button"
                className="mac-btn"
                onClick={() => {
                  if (!confirmMany) return setConfirmMany(true);
                  void remove(selected);
                }}
              >
                {confirmMany ? t('account.reallyDelete', { count: selected.length }) : t('account.delete2', { count: selected.length })}
              </button>
            </div>
          )}
          <div className="addressbook-list">
            {shown.length === 0 && <div className="recipients-empty">{t('account.noContacts')}</div>}
            {doomed && warning([doomed]) && <div className="settings-note" role="status">{warning([doomed])}</div>}
            {shown.map((c) => (
              <div key={`${bookOf(c)}:${c.href ?? ''}:${c.email}`} className="addressbook-row">
                <input
                  type="checkbox"
                  aria-label={t('account.select', { email: c.name || c.email })}
                  disabled={busy || !editable(c)}
                  checked={marked.has(c)}
                  onChange={() => toggle(c)}
                />
                <span>{c.name || c.email}</span>
                <span>{c.email}</span>
                <span>{[c.phone, c.org].filter(Boolean).join(' · ')}</span>
                <span>{labelOf(c)}</span>
                {editable(c) ? (
                  doomed === c ? (
                    <span className="addressbook-actions">
                      <button type="button" className="mac-btn" title={warning([c])} onClick={() => void remove([c])}>
                        {t('account.reallyDelete2')}
                      </button>
                      <button type="button" className="mac-btn" onClick={() => setDoomed(null)}>{t('app.no')}</button>
                    </span>
                  ) : (
                    <span className="addressbook-actions">
                      <button type="button" className="mac-btn" disabled={busy} onClick={() => edit({ old: c, book: bookOf(c) })}>
                        {t('account.edit')}
                      </button>
                      <button type="button" className="mac-btn" disabled={busy} onClick={() => setDoomed(c)}>{t('account.delete')}</button>
                    </span>
                  )
                ) : (
                  <span className="addressbook-actions settings-note" title={t('account.settingsComposingAddressBooks')}>
                    {t('account.updateContacts')}
                  </span>
                )}
              </div>
            ))}
          </div>
      </div>
      {draft && (
        <ContactDialog
          heading={draft.old ? t('account.editContact') : t('account.newContact')}
          initial={draft.old ?? { name: '', email: '' }}
          destinations={draft.old ? undefined : props.books}
          book={draft.book}
          isSaved={(id, email) => hasContact(props.contacts, id, email)}
          onSave={async (id, contact, photo) => {
            if (draft.old) await props.onUpdate(draft.old, contact, photo);
            else await props.onAdd(id, contact, photo);
            edit(null);
          }}
          onClose={() => edit(null)}
        />
      )}
    </section>
  );
};
