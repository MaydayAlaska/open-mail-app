import React, { useState } from 'react';
import { MailAccount } from '../AddAccountModal';
import { backendAvailable, openLink, storePassword, testConnection } from '../../utils/mailBackend';
import { PROVIDERS } from '../../data/providers';

interface AccountEditFormProps {
  account: MailAccount;
  onSave: (account: MailAccount) => void;
  onCancel: () => void;
}

/** Indirizzo e tipo non si cambiano: la posta salvata sul computer appartiene a quella casella. */
export const AccountEditForm: React.FC<AccountEditFormProps> = ({ account, onSave, onCancel }) => {
  const oauth = account.auth === 'oauth2';
  const guide = PROVIDERS.find((p) => p.id === account.provider)?.appPasswordGuide;
  const defaultIncomingPort = account.accountType === 'POP' ? 995 : 993;
  const initial = {
    description: account.description,
    name: account.name,
    username: account.username ?? '',
    incomingServer: account.incomingServer,
    incomingPort: String(account.incomingPort ?? defaultIncomingPort),
    outgoingServer: account.outgoingServer,
    outgoingPort: String(account.outgoingPort ?? 587),
  };
  const [form, setForm] = useState(initial);
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const connectionChanged = (
    ['username', 'incomingServer', 'incomingPort', 'outgoingServer', 'outgoingPort'] as const
  ).some((k) => form[k].trim() !== initial[k]);
  // Con OAuth2 i token sono legati al provider: server e accesso restano quelli autorizzati.
  const verify = !oauth && !account.demo && backendAvailable() && (connectionChanged || password !== '');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busy) return;
    const next: MailAccount = {
      ...account,
      description: form.description.trim() || account.description,
      name: form.name.trim() || account.name,
      username: form.username.trim() || undefined,
      incomingServer: form.incomingServer.trim() || account.incomingServer,
      incomingPort: Number(form.incomingPort) || defaultIncomingPort,
      outgoingServer: form.outgoingServer.trim() || account.outgoingServer,
      outgoingPort: Number(form.outgoingPort) || 587,
    };
    if (verify) {
      setBusy(true);
      setError('');
      try {
        await testConnection(next, password);
        await storePassword(next.id, password, next.incomingServer, next.outgoingServer);
      } catch (err) {
        setError(err instanceof Error ? err.message : String(err));
        setBusy(false);
        return;
      }
      // Fa ripartire sincronizzazione e ascolto anche se è cambiata solo la password.
      next.revision = (account.revision ?? 0) + 1;
    }
    onSave(next);
  };

  const field = (
    key: keyof typeof initial,
    label: string,
    props: React.InputHTMLAttributes<HTMLInputElement> = {}
  ) => (
    <div className="settings-row">
      <span className="settings-label">{label}:</span>
      <input
        className="mac-input"
        value={form[key]}
        disabled={busy}
        onChange={(e) => setForm({ ...form, [key]: e.target.value })}
        {...props}
      />
    </div>
  );

  return (
    <form className="settings-group" onSubmit={submit}>
      {field('description', 'Descrizione', { autoFocus: true })}
      {field('name', 'Nome completo')}
      <div className="settings-row">
        <span className="settings-label">Indirizzo e-mail:</span>
        <span style={{ color: 'var(--text-secondary)' }}>{account.email}</span>
      </div>
      {!oauth && (
        <>
          {field('username', 'Nome utente', { placeholder: account.email })}
          <div className="settings-row">
            <span className="settings-label">Password:</span>
            <input
              className="mac-input"
              type="password"
              autoComplete="off"
              disabled={busy}
              required={verify}
              placeholder={connectionChanged ? 'Necessaria per verificare' : 'Invariata'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          {guide && (
            <div className="settings-row">
              <span />
              <a
                href={guide.url}
                style={{ fontSize: 12, color: 'var(--accent, #0a84ff)', textDecoration: 'none' }}
                onClick={(e) => {
                  e.preventDefault();
                  if (backendAvailable()) {
                    openLink(guide.url).catch((err) => setError(String(err)));
                  } else {
                    window.open(guide.url, '_blank', 'noreferrer');
                  }
                }}
              >
                {guide.urlLabel}
              </a>
            </div>
          )}
          {field('incomingServer', 'Server in entrata')}
          {field('incomingPort', `Porta ${account.accountType} (TLS)`, { inputMode: 'numeric' })}
          {field('outgoingServer', 'Server in uscita')}
          {field('outgoingPort', 'Porta SMTP', { inputMode: 'numeric' })}
        </>
      )}
      {error && (
        <div role="alert" style={{ color: '#ff453a', fontSize: 12, lineHeight: 1.4 }}>
          {error}
        </div>
      )}
      <div className="settings-row">
        <span />
        <div style={{ display: 'flex', gap: 8 }}>
          <button type="button" className="mac-btn" disabled={busy} onClick={onCancel}>
            Annulla
          </button>
          <button type="submit" className="mac-btn primary" disabled={busy}>
            {busy ? 'Verifica in corso…' : 'Salva'}
          </button>
        </div>
      </div>
    </form>
  );
};
