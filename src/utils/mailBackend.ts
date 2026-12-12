import type { MailAccount } from '../components/AddAccountModal';
import type { Attachment, EmailMessage } from '../types';

/** Il backend IMAP/SMTP esiste solo nell'app desktop, non nell'anteprima nel browser. */
export const backendAvailable = () =>
  typeof window !== 'undefined' && '__TAURI_INTERNALS__' in window;

async function call<T>(cmd: string, args: Record<string, unknown>): Promise<T> {
  const { invoke } = await import('@tauri-apps/api/core');
  try {
    return await invoke<T>(cmd, args);
  } catch (err) {
    // I comandi Rust restituiscono già un messaggio leggibile.
    throw new Error(typeof err === 'string' ? err : err instanceof Error ? err.message : String(err));
  }
}

const incoming = (a: Pick<MailAccount, 'incomingServer' | 'incomingPort'>) => ({
  host: a.incomingServer,
  port: a.incomingPort ?? 993,
});
const outgoing = (a: Pick<MailAccount, 'outgoingServer' | 'outgoingPort'>) => ({
  host: a.outgoingServer,
  port: a.outgoingPort ?? 587,
});
const userOf = (a: Pick<MailAccount, 'email' | 'username'>) => a.username || a.email;

export const testConnection = (a: MailAccount, password: string) =>
  call<void>('mail_test_connection', {
    incoming: incoming(a),
    outgoing: outgoing(a),
    username: userOf(a),
    password,
  });

export const storePassword = (accountId: string, password: string) =>
  call<void>('mail_store_password', { accountId, password });

export const forgetPassword = (accountId: string) =>
  call<void>('mail_forget_password', { accountId });

export const fetchMail = (a: MailAccount) =>
  call<EmailMessage[]>('mail_fetch', {
    accountId: a.id,
    incoming: incoming(a),
    username: userOf(a),
  });

const splitAddresses = (list: string) =>
  list
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

export interface SendPayload {
  fromAccount: MailAccount;
  to: string;
  cc: string;
  bcc: string;
  replyTo: string;
  subject: string;
  body: string;
  attachments: Attachment[];
  scheduledLabel?: string;
}

export const sendMail = (p: SendPayload) =>
  call<void>('mail_send', {
    accountId: p.fromAccount.id,
    outgoing: outgoing(p.fromAccount),
    username: userOf(p.fromAccount),
    mail: {
      fromName: p.fromAccount.name,
      fromEmail: p.fromAccount.email,
      to: splitAddresses(p.to),
      cc: splitAddresses(p.cc),
      bcc: splitAddresses(p.bcc),
      replyTo: p.replyTo || null,
      subject: p.subject,
      body: p.body,
    },
  });
