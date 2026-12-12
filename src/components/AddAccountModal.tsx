import React, { useState } from 'react';
import { MacSelect } from './MacSelect';

export interface MailAccount {
  id: string;
  provider: 'icloud' | 'exchange' | 'google' | 'yahoo' | 'aol' | 'other';
  name: string;
  email: string;
  description: string;
  accountType: 'IMAP' | 'POP';
  incomingServer: string;
  outgoingServer: string;
}

interface AddAccountModalProps {
  onClose: () => void;
  onAdd: (account: MailAccount) => void;
}

const PROVIDERS: {
  id: MailAccount['provider'];
  label: string;
  badge: string;
  color: string;
  defaultIncoming: string;
  defaultOutgoing: string;
}[] = [
  {
    id: 'icloud',
    label: 'iCloud',
    badge: '☁',
    color: '#0a84ff',
    defaultIncoming: 'imap.mail.me.com',
    defaultOutgoing: 'smtp.mail.me.com',
  },
  {
    id: 'exchange',
    label: 'Microsoft Exchange',
    badge: 'E',
    color: '#0078d4',
    defaultIncoming: 'outlook.office365.com',
    defaultOutgoing: 'smtp.office365.com',
  },
  {
    id: 'google',
    label: 'Google',
    badge: 'G',
    color: '#ea4335',
    defaultIncoming: 'imap.gmail.com',
    defaultOutgoing: 'smtp.gmail.com',
  },
  {
    id: 'yahoo',
    label: 'Yahoo!',
    badge: 'Y!',
    color: '#720e9e',
    defaultIncoming: 'imap.mail.yahoo.com',
    defaultOutgoing: 'smtp.mail.yahoo.com',
  },
  {
    id: 'aol',
    label: 'Aol',
    badge: 'A',
    color: '#3949ab',
    defaultIncoming: 'imap.aol.com',
    defaultOutgoing: 'smtp.aol.com',
  },
  {
    id: 'other',
    label: 'Altro account Mail…',
    badge: '@',
    color: '#8e8e93',
    defaultIncoming: 'imap.esempio.com',
    defaultOutgoing: 'smtp.esempio.com',
  },
];

interface AccountAssistantProps {
  onCancel: () => void;
  onAdd: (account: MailAccount) => void;
  cancelLabel?: string;
}

/** Procedura guidata in due passi, senza cornice: la usano sia il modale sia l'onboarding. */
export const AccountAssistant: React.FC<AccountAssistantProps> = ({
  onCancel,
  onAdd,
  cancelLabel = 'Annulla',
}) => {
  const [step, setStep] = useState<1 | 2>(1);
  const [provider, setProvider] = useState<MailAccount['provider']>('google');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [accountType, setAccountType] = useState<'IMAP' | 'POP'>('IMAP');
  const [incomingServer, setIncomingServer] = useState('');
  const [outgoingServer, setOutgoingServer] = useState('');

  const selectedProvider = PROVIDERS.find((p) => p.id === provider)!;

  const handleContinue = () => {
    setIncomingServer(selectedProvider.defaultIncoming);
    setOutgoingServer(selectedProvider.defaultOutgoing);
    setStep(2);
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    onAdd({
      id: `acc-${Date.now()}`,
      provider,
      name: name.trim() || 'Utente',
      email: email.trim(),
      description:
        provider === 'other' ? email.trim().split('@')[1] || 'Mail' : selectedProvider.label,
      accountType,
      incomingServer: incomingServer.trim() || selectedProvider.defaultIncoming,
      outgoingServer: outgoingServer.trim() || selectedProvider.defaultOutgoing,
    });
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
        ) : (
          <form className="assistant-body" onSubmit={handleCreate}>
            <div className="assistant-heading">
              Configura account {selectedProvider.label}
            </div>
            <div style={{ color: 'var(--text-secondary)', fontSize: 12, lineHeight: 1.5 }}>
              Versione dimostrativa: l’account non viene collegato ad alcun server e non serve la
              password.
            </div>
            <div className="assistant-form">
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
              {provider === 'other' && (
                <>
                  <div className="settings-row">
                    <span className="settings-label">Tipo di account:</span>
                    <MacSelect
                      value={accountType}
                      onChange={setAccountType}
                      options={[
                        { value: 'IMAP', label: 'IMAP' },
                        { value: 'POP', label: 'POP' },
                      ]}
                    />
                  </div>
                  <div className="settings-row">
                    <span className="settings-label">Server di posta in entrata:</span>
                    <input
                      className="mac-input"
                      value={incomingServer}
                      onChange={(e) => setIncomingServer(e.target.value)}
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
                </>
              )}
            </div>

            <div className="assistant-footer">
              <button type="button" className="mac-btn" onClick={() => setStep(1)}>
                Indietro
              </button>
              <div className="assistant-actions">
                <button type="button" className="mac-btn" onClick={onCancel}>
                  {cancelLabel}
                </button>
                <button type="submit" className="mac-btn primary">
                  Aggiungi
                </button>
              </div>
            </div>
          </form>
        )}
    </>
  );
};

export const AddAccountModal: React.FC<AddAccountModalProps> = ({ onClose, onAdd }) => (
  <div className="compose-overlay" onClick={onClose}>
    <div className="assistant-window" onClick={(e) => e.stopPropagation()}>
      <div className="settings-titlebar">
        <div className="traffic-lights">
          <button className="traffic-btn traffic-close" onClick={onClose} title="Chiudi" />
          <button className="traffic-btn traffic-min" onClick={onClose} title="Riduci" />
          <button className="traffic-btn traffic-max" title="Espandi" />
        </div>
        <div className="settings-title">Aggiungi account</div>
        <div style={{ width: 52 }} />
      </div>
      <AccountAssistant onCancel={onClose} onAdd={onAdd} />
    </div>
  </div>
);
