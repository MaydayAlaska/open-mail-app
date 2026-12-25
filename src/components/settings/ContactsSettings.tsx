import React, { useState } from 'react';
import type { MailSettings } from '../SettingsModal';
import { forgetPhotoCache } from '../../utils/photoCache';
import { backendAvailable, fetchContacts, storePassword } from '../../utils/mailBackend';

/** Rubrica CardDAV in sola lettura, per completare gli indirizzi. */
export const ContactsSettings: React.FC<{
  settings: MailSettings;
  onChange: (next: MailSettings) => void;
}> = ({ settings, onChange }) => {
  const [password, setPassword] = useState('');
  const [status, setStatus] = useState('');
  const { url, username } = settings.cardDav;

  const update = async () => {
    setStatus('Scarico la rubrica…');
    try {
      if (password) await storePassword('carddav', password, new URL(url.trim()).hostname);
      const contacts = await fetchContacts(url.trim(), username.trim());
      forgetPhotoCache();
      onChange({ ...settings, contacts });
      setPassword('');
      setStatus(`${contacts.length} indirizzi scaricati.`);
    } catch (err) {
      setStatus(err instanceof Error ? err.message : String(err));
    }
  };

  return (
    <div className="settings-group">
      <div className="settings-heading gap-above">Rubrica CardDAV:</div>
      <div className="settings-row">
        <span className="settings-label">Indirizzo della rubrica:</span>
        <input
          className="mac-input"
          placeholder="https://…"
          value={url}
          onChange={(e) => onChange({ ...settings, cardDav: { url: e.target.value, username } })}
        />
      </div>
      <div className="settings-row">
        <span className="settings-label">Nome utente:</span>
        <input
          className="mac-input"
          value={username}
          onChange={(e) => onChange({ ...settings, cardDav: { url, username: e.target.value } })}
        />
      </div>
      <div className="settings-row">
        <span className="settings-label">Password:</span>
        <input
          className="mac-input"
          type="password"
          autoComplete="off"
          placeholder="Salvata nel keyring"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>
      <div className="settings-row">
        <button
          type="button"
          className="mac-btn"
          disabled={!backendAvailable() || !url.trim()}
          onClick={update}
        >
          Aggiorna rubrica
        </button>
        <span style={{ color: 'var(--text-secondary)' }}>
          {status || `${settings.contacts.length} indirizzi in rubrica`}
        </span>
      </div>
    </div>
  );
};
