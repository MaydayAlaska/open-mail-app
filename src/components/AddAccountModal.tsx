import React, { useState } from 'react';
import { WindowControls } from './WindowControls';
import { MacSelect } from './MacSelect';
import {
  backendAvailable,
  cancelOauth,
  forgetPassword,
  oauthLogin,
  openLink,
  reopenOauth,
  storePassword,
  testConnection,
} from '../utils/mailBackend';
import { PROVIDERS } from '../data/providers';
import { AppPasswordGuide } from './AppPasswordGuide';
import { OAuthWaitingView } from './OAuthWaitingView';

export type RemoveAfter = 'never' | 'now' | 'day' | 'week' | 'month' | 'inbox';

export const REMOVE_AFTER: { value: RemoveAfter; label: string }[] = [
  { value: 'never', label: 'Mai' },
  { value: 'now', label: 'Subito dopo lo scaricamento' },
  { value: 'day', label: 'Dopo un giorno' },
  { value: 'week', label: 'Dopo una settimana' },
  { value: 'month', label: 'Dopo un mese' },
  { value: 'inbox', label: 'Quando lasciano la posta in arrivo' },
];

export interface MailAccount {
  id: string;
  provider: 'icloud' | 'exchange' | 'google' | 'yahoo' | 'aol' | 'aruba' | 'other';
  name: string;
  email: string;
  description: string;
  accountType: 'IMAP' | 'POP';
  incomingServer: string;
  outgoingServer: string;
  /** Se assenti: IMAP 993 (TLS) e SMTP 587 (STARTTLS). */
  incomingPort?: number;
  outgoingPort?: number;
  /** Se assente si usa l'indirizzo e-mail. */
  username?: string;
  /** Solo POP: quando togliere dal server i messaggi scaricati. */
  removeAfter?: RemoveAfter;
  /** Assente vuol dire password. */
  auth?: 'oauth2';
  /** Account dimostrativo: non si collega a nessun server. */
  demo?: boolean;
  /** Cresce quando si salvano di nuovo le credenziali: fa ripartire la connessione. */
  revision?: number;
}

interface AddAccountModalProps {
  windowControlsStyle: 'apple' | 'standard';
  /** Gli account già configurati: lo stesso indirizzo non si aggiunge due volte. */
  accounts: MailAccount[];
  onClose: () => void;
  onAdd: (account: MailAccount) => void;
}

/** iCloud non offre POP. */
const POP_SERVERS: Partial<Record<MailAccount['provider'], string>> = {
  exchange: 'outlook.office365.com',
  google: 'pop.gmail.com',
  yahoo: 'pop.mail.yahoo.com',
  aol: 'pop.aol.com',
  aruba: 'pop3s.aruba.it',
  other: 'pop.esempio.com',
};

/** Le caselle gratuite Aruba usano server diversi da quelle su dominio proprio. */
const ARUBA_FREE_SERVERS = { incoming: 'imap.aruba.it', outgoing: 'smtp.aruba.it' };
const isArubaFreeAddress = (email: string) => /@(aruba|technet)\.it$/i.test(email.trim());

interface AccountAssistantProps {
  accounts?: MailAccount[];
  onCancel: () => void;
  onAdd: (account: MailAccount) => void;
  cancelLabel?: string;
}

/** Procedura guidata in due passi, senza cornice: la usano sia il modale sia l'onboarding. */
export const AccountAssistant: React.FC<AccountAssistantProps> = ({
  accounts = [],
  onCancel,
  onAdd,
  cancelLabel = 'Annulla',
}) => {
  const [step, setStep] = useState<1 | 2>(1);
  const [provider, setProvider] = useState<MailAccount['provider']>('google');
  const [description, setDescription] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [incomingPort, setIncomingPort] = useState('993');
  const [outgoingPort, setOutgoingPort] = useState('587');
  const [incomingServer, setIncomingServer] = useState('');
  const [outgoingServer, setOutgoingServer] = useState('');
  const [type, setType] = useState<MailAccount['accountType']>('IMAP');
  const [removeAfter, setRemoveAfter] = useState<RemoveAfter>('never');
  const [auth, setAuth] = useState<'password' | 'oauth2'>('password');
  const [showPassword, setShowPassword] = useState(false);
  const [clientId, setClientId] = useState('');
  const [clientSecret, setClientSecret] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const selectedProvider = PROVIDERS.find((p) => p.id === provider)!;
  const guide = selectedProvider.appPasswordGuide;

  const handleOpenUrl = (url: string) => {
    if (backendAvailable()) {
      openLink(url).catch((err) => setError(String(err)));
    } else {
      window.open(url, '_blank', 'noreferrer');
    }
  };

  const handleReopenOauth = () => {
    if (backendAvailable()) {
      reopenOauth().catch((err) => setError(String(err)));
    }
  };

  const handleCancelOauth = () => {
    if (backendAvailable()) {
      cancelOauth().catch(() => {});
    }
    setBusy(false);
    setError('');
  };

  const canOauth = provider === 'google' || provider === 'exchange';
  const oauth = canOauth && type === 'IMAP' && auth === 'oauth2';
  const pop = type === 'POP';
  const defaultPort = pop ? 995 : 993;
  const defaultIncoming =
    (pop ? POP_SERVERS[provider] : undefined) ?? selectedProvider.defaultIncoming;

  const changeType = (next: MailAccount['accountType']) => {
    setType(next);
    setIncomingServer(
      (next === 'POP' ? POP_SERVERS[provider] : undefined) ?? selectedProvider.defaultIncoming
    );
    setIncomingPort(next === 'POP' ? '995' : '993');
  };

  const handleContinue = () => {
    setType('IMAP');
    setAuth(selectedProvider.defaultAuth ?? 'password');
    setShowPassword(false);
    setRemoveAfter('never');
    setIncomingServer(selectedProvider.defaultIncoming);
    setOutgoingServer(selectedProvider.defaultOutgoing);
    setIncomingPort('993');
    setOutgoingPort(String(selectedProvider.defaultOutgoingPort));
    setError('');
    setStep(2);
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || busy) return;
    const address = email.trim().toLowerCase();
    if (accounts.some((a) => a.email.toLowerCase() === address)) {
      setError(
        'Questo indirizzo è già configurato. Per cambiarne i dati usa “Modifica…” in Impostazioni › Account.'
      );
      return;
    }
    const arubaFree = provider === 'aruba' && isArubaFreeAddress(email);
    const account: MailAccount = {
      id: `acc-${Date.now()}`,
      provider,
      name: name.trim() || email.trim().split('@')[0],
      email: email.trim(),
      description:
        description.trim() ||
        (provider === 'other' ? email.trim().split('@')[1] || 'Mail' : selectedProvider.label),
      accountType: type,
      ...(pop ? { removeAfter } : {}),
      ...(oauth ? { auth: 'oauth2' as const } : {}),
      incomingServer: arubaFree
        ? pop
          ? 'pop3.aruba.it'
          : ARUBA_FREE_SERVERS.incoming
        : incomingServer.trim() || defaultIncoming,
      outgoingServer: arubaFree
        ? ARUBA_FREE_SERVERS.outgoing
        : outgoingServer.trim() || selectedProvider.defaultOutgoing,
      incomingPort: Number(incomingPort) || defaultPort,
      outgoingPort: Number(outgoingPort) || selectedProvider.defaultOutgoingPort,
    };
    if (backendAvailable()) {
      setBusy(true);
      setError('');
      try {
        // Si verifica il collegamento prima di salvare l'account; la password va solo nel keyring.
        if (oauth) {
          // Si apre il browser per autorizzare; i token finiscono nel keyring.
          await oauthLogin(account, clientId, clientSecret);
          await testConnection(account, '');
        } else {
          await testConnection(account, password);
          await storePassword(account.id, password, account.incomingServer, account.outgoingServer);
        }
      } catch (err) {
        if (oauth) void forgetPassword(account.id).catch(() => {});
        const message = err instanceof Error ? err.message : String(err);
        setError(
          provider === 'google' && !oauth && /auth|credential|password|login/i.test(message)
            ? `${message}\nGoogle non accetta la password dell’account né la conferma sul telefono: crea una password per app (myaccount.google.com/apppasswords) o scegli «OAuth2 (nel browser)» in Accesso.`
            : message,
        );
        setBusy(false);
        return;
      }
      setBusy(false);
    }
    onAdd(account);
  };

  return (
    <>
        {step === 1 ? (
          <div className="assistant-body">
            <div className="assistant-heading">Scegli un provider di account Mail…</div>
            <div className="provider-list">
              {PROVIDERS.map((p) => (
                <label
                  key={p.id}
                  className={`provider-row ${provider === p.id ? 'selected' : ''}`}
                >
                  <input
                    type="radio"
                    name="provider"
                    checked={provider === p.id}
                    onChange={() => setProvider(p.id)}
                  />
                  <span className="provider-badge" style={{ background: p.color }}>
                    {p.badge}
                  </span>
                  <span className="provider-label">{p.label}</span>
                </label>
              ))}
            </div>
            <div className="assistant-footer">
              <div />
              <div className="assistant-actions">
                <button type="button" className="mac-btn" onClick={onCancel}>
                  {cancelLabel}
                </button>
                <button type="button" className="mac-btn primary" onClick={handleContinue}>
                  Continua
                </button>
              </div>
            </div>
          </div>
        ) : busy && oauth && selectedProvider.oauthGuide ? (
          <OAuthWaitingView
            guide={selectedProvider.oauthGuide}
            email={email.trim()}
            clientId={clientId.trim()}
            onReopen={handleReopenOauth}
            onCancel={handleCancelOauth}
            onOpenUrl={handleOpenUrl}
          />
        ) : (
          <form className="assistant-body" onSubmit={handleCreate}>
            <div className="assistant-heading">
              Configura account {selectedProvider.label}
            </div>
            <div style={{ color: 'var(--text-secondary)', fontSize: 12, lineHeight: 1.5 }}>
              {backendAvailable()
                ? 'Il collegamento viene verificato prima di aggiungere l’account. La password è salvata nel portachiavi di sistema.'
                : 'Anteprima nel browser: l’account viene aggiunto ma non può collegarsi al server. Usa l’app desktop.'}
              {guide ? (
                <>
                  <div style={{ marginTop: 6, color: 'var(--text-primary)' }}>
                    {oauth ? guide.oauthNote : guide.message}
                  </div>
                  {canOauth && type === 'IMAP' && (
                    <div style={{ marginTop: 8 }}>
                      <button
                        type="button"
                        className="mac-btn"
                        onClick={() => setAuth(oauth ? 'password' : 'oauth2')}
                      >
                        {oauth
                          ? 'Usa invece una password per le app'
                          : `Usa invece l’accesso con ${selectedProvider.label}`}
                      </button>
                    </div>
                  )}
                  {!oauth && guide.oauthNote && canOauth && type === 'IMAP' && (
                    <div style={{ marginTop: 6 }}>{guide.oauthNote}</div>
                  )}
                  {!oauth && (
                    <AppPasswordGuide
                      guide={guide}
                      onOpenUrl={handleOpenUrl}
                      defaultOpen={guide.defaultOpen ?? true}
                    />
                  )}
                </>
              ) : (
                selectedProvider.hint && <div style={{ marginTop: 6 }}>{selectedProvider.hint}</div>
              )}
            </div>
            <div className="assistant-form">
              <div className="settings-row">
                <span className="settings-label">Descrizione:</span>
                <input
                  className="mac-input"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder={provider === 'other' ? 'Es. Lavoro' : selectedProvider.label}
                />
              </div>
              <div className="settings-row">
                <span className="settings-label">Nome:</span>
                <input
                  className="mac-input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Nome completo"
                />
              </div>
              <div className="settings-row">
                <span className="settings-label">Indirizzo e-mail:</span>
                <input
                  className="mac-input"
                  type="email"
                  required
                  autoFocus
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nome@esempio.com"
                />
              </div>
              {canOauth && type === 'IMAP' && !guide && (
                <div className="settings-row">
                  <span className="settings-label">Accesso:</span>
                  <MacSelect
                    value={auth}
                    onChange={setAuth}
                    options={[
                      { value: 'password', label: 'Password' },
                      { value: 'oauth2', label: 'OAuth2 (nel browser)' },
                    ]}
                  />
                </div>
              )}
              {oauth ? (
                <>
                  <div className="settings-row">
                    <span className="settings-label">ID client:</span>
                    <input
                      className="mac-input"
                      required
                      value={clientId}
                      onChange={(e) => setClientId(e.target.value)}
                    />
                  </div>
                  <div className="settings-row">
                    <span className="settings-label">Segreto client:</span>
                    <input
                      className="mac-input"
                      type="password"
                      autoComplete="off"
                      placeholder={provider === 'google' ? '' : 'Non necessario'}
                      value={clientSecret}
                      onChange={(e) => setClientSecret(e.target.value)}
                    />
                  </div>
                </>
              ) : (
                <div className="settings-row">
                  <span className="settings-label">Password:</span>
                  <div style={{ display: 'flex', flex: 1, gap: 4, alignItems: 'center' }}>
                    <input
                      className="mac-input"
                      style={{ flex: 1 }}
                      type={showPassword ? 'text' : 'password'}
                      required={backendAvailable()}
                      autoComplete="off"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                    <button
                      type="button"
                      className="mac-btn"
                      onClick={() => setShowPassword((v) => !v)}
                      aria-label={showPassword ? 'Nascondi password' : 'Mostra password'}
                      title={showPassword ? 'Nascondi password' : 'Mostra password'}
                      style={{ padding: '4px 8px', display: 'flex', alignItems: 'center' }}
                    >
                      {showPassword ? (
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M17.94 17.94A10.94 10.94 0 0 1 12 20C5 20 1 12 1 12a21.77 21.77 0 0 1 5.06-6.94" />
                          <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a21.85 21.85 0 0 1-2.16 3.19" />
                          <line x1="1" y1="1" x2="23" y2="23" />
                        </svg>
                      ) : (
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                          <circle cx="12" cy="12" r="3" />
                        </svg>
                      )}
                    </button>
                  </div>
                </div>
              )}
              {POP_SERVERS[provider] && (
                <div className="settings-row">
                  <span className="settings-label">Tipo di account:</span>
                  <MacSelect
                    value={type}
                    onChange={changeType}
                    options={[
                      { value: 'IMAP', label: 'IMAP' },
                      { value: 'POP', label: 'POP' },
                    ]}
                  />
                </div>
              )}
              {pop && (
                <div className="settings-row">
                  <span className="settings-label">Rimuovi dal server:</span>
                  <MacSelect value={removeAfter} onChange={setRemoveAfter} options={REMOVE_AFTER} />
                </div>
              )}
              {provider === 'other' && (
                <>
                  <div className="settings-row">
                    <span className="settings-label">Server di posta in entrata:</span>
                    <input
                      className="mac-input"
                      value={incomingServer}
                      onChange={(e) => setIncomingServer(e.target.value)}
                    />
                  </div>
                  <div className="settings-row">
                    <span className="settings-label">Porta {type} (TLS):</span>
                    <input
                      className="mac-input"
                      inputMode="numeric"
                      value={incomingPort}
                      onChange={(e) => setIncomingPort(e.target.value)}
                    />
                  </div>
                  <div className="settings-row">
                    <span className="settings-label">Server di posta in uscita:</span>
                    <input
                      className="mac-input"
                      value={outgoingServer}
                      onChange={(e) => setOutgoingServer(e.target.value)}
                    />
                  </div>
                  <div className="settings-row">
                    <span className="settings-label">Porta SMTP (465 TLS, 587 STARTTLS):</span>
                    <input
                      className="mac-input"
                      inputMode="numeric"
                      value={outgoingPort}
                      onChange={(e) => setOutgoingPort(e.target.value)}
                    />
                  </div>
                </>
              )}
            </div>

            {error && (
              <div role="alert" style={{ color: '#ff453a', fontSize: 12, lineHeight: 1.4 }}>
                {error}
              </div>
            )}
            <div className="assistant-footer">
              <button type="button" className="mac-btn" disabled={busy} onClick={() => setStep(1)}>
                Indietro
              </button>
              <div className="assistant-actions">
                <button type="button" className="mac-btn" onClick={onCancel}>
                  {cancelLabel}
                </button>
                <button type="submit" className="mac-btn primary" disabled={busy}>
                  {busy ? 'Verifica in corso…' : 'Aggiungi'}
                </button>
              </div>
            </div>
          </form>
        )}
    </>
  );
};

export const AddAccountModal: React.FC<AddAccountModalProps> = ({ accounts, onClose, onAdd, windowControlsStyle }) => (
  <div className="compose-overlay" onClick={onClose}>
    <div className="assistant-window" onClick={(e) => e.stopPropagation()}>
      <div className="settings-titlebar">
        <WindowControls variant={windowControlsStyle} onAction={(a) => a !== 'maximize' && onClose()} />
        <div className="settings-title">Aggiungi account</div>
        <div style={{ width: 52 }} />
      </div>
      <AccountAssistant accounts={accounts} onCancel={onClose} onAdd={onAdd} />
    </div>
  </div>
);
