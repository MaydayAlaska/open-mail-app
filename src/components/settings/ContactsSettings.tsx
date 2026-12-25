import React from 'react';
import type { MailAccount } from '../AddAccountModal';
import type { MailSettings } from '../SettingsModal';
import { useAddressBook } from '../../hooks/useAddressBook';
import { bookOf, LOCAL_BOOK } from '../../utils/addressBooks';
import { t } from '../../i18n';

interface Props {
  settings: MailSettings;
  onChange: (next: MailSettings) => void;
}

const addresses = (n: number) => (n === 1 ? '1 indirizzo' : `${n} indirizzi`);

const AccountBook: React.FC<Props & { account: MailAccount }> = ({ settings, onChange, account }) => {
  const { servers, enabled, status, busy, enable, refresh, disable } = useAddressBook(settings, onChange, account);
  const count = settings.contacts.filter((c) => bookOf(c) === account.id).length;
  const local = servers?.length === 0 && !enabled;

  return (
    <>
      <div className="settings-row">
        <span className="settings-label">{account.description || account.email}:</span>
        {local ? (
          <span style={{ color: 'var(--text-secondary)' }}>{t('settings.localAddressBookOnly')}</span>
        ) : (
          <>
            <label className="settings-check">
              <input
                type="checkbox"
                checked={enabled || busy}
                disabled={busy || !servers}
                onChange={() => void (enabled ? disable() : enable())}
              />
              <span>{t('settings.syncContacts')}</span>
            </label>
            {enabled && (
              <button type="button" className="mac-btn" disabled={busy} onClick={refresh}>
                {t('settings.update')}
              </button>
            )}
          </>
        )}
      </div>
      {(status || enabled) && <div className="settings-note nested">{status || addresses(count)}</div>}
    </>
  );
};

/** La rubrica sul computer e quelle remote degli account. */
export const ContactsSettings: React.FC<Props & { accounts: MailAccount[] }> = ({ settings, accounts, onChange }) => (
  <div className="settings-group">
    <div className="settings-heading gap-above">{t('settings.addressBooks')}</div>
    <div className="settings-row">
      <span className="settings-label">{t('settings.local')}</span>
      <span>{addresses(settings.contacts.filter((c) => bookOf(c) === LOCAL_BOOK).length)} {t('settings.onThisComputer')}</span>
    </div>
    {accounts
      .filter((a) => !a.demo)
      .map((a) => (
        <AccountBook key={a.id} account={a} settings={settings} onChange={onChange} />
      ))}
  </div>
);
