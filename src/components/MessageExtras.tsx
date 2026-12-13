import React, { useState } from 'react';
import type { EmailMessage } from '../types';
import type { OpenedMessage } from '../utils/mailBackend';
import { describeSignature, inviteDate, SignatureInfo } from '../utils/protected';

/** Ciò che richiede il server o gpg; manca per la demo e per i file aperti dal disco. */
export interface MessageServices {
  open: (m: EmailMessage) => Promise<OpenedMessage>;
  reply: (m: EmailMessage, status: 'ACCEPTED' | 'TENTATIVE' | 'DECLINED') => Promise<void>;
}

const errorText = (err: unknown) => (err instanceof Error ? err.message : String(err));

export const InviteCard: React.FC<{ message: EmailMessage; services?: MessageServices }> = ({
  message,
  services,
}) => {
  const [result, setResult] = useState('');
  const [busy, setBusy] = useState(false);
  const invite = message.invite!;

  const answer = async (status: 'ACCEPTED' | 'TENTATIVE' | 'DECLINED', label: string) => {
    setBusy(true);
    try {
      await services!.reply(message, status);
      setResult(`Risposta inviata: ${label}.`);
    } catch (err) {
      setResult(errorText(err));
    }
    setBusy(false);
  };

  return (
    <div className="message-card">
      <strong>{invite.summary}</strong>
      <span>
        {inviteDate(invite.start)}
        {invite.end && ` – ${inviteDate(invite.end)}`}
      </span>
      {invite.location && <span>{invite.location}</span>}
      <span>Organizza {invite.organizer}</span>
      {services && (
        <div className="message-card-actions">
          {(
            [
              ['ACCEPTED', 'Accetta'],
              ['TENTATIVE', 'Forse'],
              ['DECLINED', 'Rifiuta'],
            ] as const
          ).map(([status, label]) => (
            <button
              key={status}
              type="button"
              className="mac-btn"
              disabled={busy}
              onClick={() => answer(status, label)}
            >
              {label}
            </button>
          ))}
        </div>
      )}
      {result && <span>{result}</span>}
    </div>
  );
};

/** Barra di un messaggio firmato o cifrato. Il testo decifrato resta solo in memoria. */
export const ProtectedBar: React.FC<{
  message: EmailMessage;
  services: MessageServices;
  signature: SignatureInfo | null;
  opened: boolean;
  onOpened: (result: OpenedMessage) => void;
}> = ({ message, services, signature, opened, onOpened }) => {
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const encrypted = message.pgp === 'encrypted';

  const run = async () => {
    setBusy(true);
    setError('');
    try {
      onOpened(await services.open(message));
    } catch (err) {
      setError(errorText(err));
    }
    setBusy(false);
  };

  return (
    <div className="remote-content-bar">
      <span>
        {error ||
          (signature
            ? describeSignature(signature)
            : opened
              ? 'Messaggio decifrato, senza firma.'
              : encrypted
                ? 'Messaggio cifrato con OpenPGP.'
                : 'Messaggio firmato con OpenPGP.')}
      </span>
      {!opened && (
        <button type="button" className="mac-btn" disabled={busy} onClick={run}>
          {encrypted ? 'Decifra' : 'Verifica firma'}
        </button>
      )}
    </div>
  );
};
