import { EmailMessage } from '../types';
import { demoSuspiciousMessages } from './demoSuspicious';
import { demoFilePath, demoTexts, withTexts } from './demoTexts';
import { t } from '../i18n';
import type { MailAccount } from '../components/AddAccountModal';
import type { MailSignature } from '../components/SettingsModal';

/** Dati dimostrativi: NON vengono caricati all'avvio, solo in modalità demo esplicita. */
export const DEMO_ACCOUNTS: MailAccount[] = [
  {
    id: 'acc-icloud',
    provider: 'icloud',
    name: 'Alex',
    email: 'alex.conti@example.com',
    description: 'iCloud',
    accountType: 'IMAP',
    incomingServer: 'imap.mail.me.com',
    outgoingServer: 'smtp.mail.me.com',
    demo: true,
  },
  {
    id: 'acc-google',
    provider: 'google',
    name: 'Alex',
    email: 'alex.conti@studio.example.com',
    description: 'Google',
    accountType: 'IMAP',
    incomingServer: 'imap.gmail.com',
    outgoingServer: 'smtp.gmail.com',
    demo: true,
  },
];

export const demoSignatures = (): MailSignature[] => [{ id: 'sig-1', accountId: 'all', ...demoTexts().signature }];

/** Quello che non cambia con la lingua: indirizzi, caselle, date, stato. */
type Sample = Omit<EmailMessage, 'fromName' | 'subject' | 'body' | 'preview'>;

const MESSAGES: Sample[] = [
  {
    id: 'msg-1',
    accountId: 'acc-icloud',
    mailbox: 'inbox',
    fromEmail: 'giulia.ferri@example.com',
    to: ['alex.conti@example.com'],
    date: '2026-12-10T21:42:00',
    unread: true,
    flagged: true,
    isVip: true,
    threadCount: 2,
    attachments: [{ name: 'program', size: '2 KB', type: 'pdf' }],
  },
  {
    id: 'msg-2',
    accountId: 'acc-icloud',
    mailbox: 'inbox',
    fromEmail: 'marco.bellini@example.com',
    to: ['alex.conti@example.com'],
    cc: ['sara.neri@example.com'],
    date: '2026-12-10T19:15:00',
    unread: true,
    flagged: false,
    threadCount: 4,
    attachments: [{ name: 'photo', size: '30 KB', type: 'image' }],
  },
  {
    id: 'msg-3',
    accountId: 'acc-google',
    mailbox: 'inbox',
    fromEmail: 'sara.neri@studio.example.com',
    to: ['alex.conti@studio.example.com'],
    date: '2026-12-10T16:08:00',
    unread: false,
    flagged: false,
    attachments: [{ name: 'agenda', size: '2 KB', type: 'pdf' }],
  },
  {
    id: 'msg-4',
    accountId: 'acc-google',
    mailbox: 'inbox',
    fromEmail: 'elena.rossi@studio.example.com',
    to: ['alex.conti@studio.example.com'],
    date: '2026-12-09T17:30:00',
    unread: false,
    flagged: true,
    isVip: true,
  },
  {
    id: 'msg-5',
    mailbox: 'sent',
    fromEmail: 'alex.conti@example.com',
    to: ['marco.bellini@example.com'],
    date: '2026-12-09T14:20:00',
    unread: false,
    flagged: false,
  },
  {
    id: 'msg-7',
    accountId: 'acc-icloud',
    mailbox: 'inbox',
    fromEmail: 'avvisi@example.com',
    to: ['alex.conti@example.com'],
    date: '2026-12-18T12:30:00',
    unread: true,
    flagged: false,
  },
  {
    id: 'msg-6',
    mailbox: 'drafts',
    fromEmail: 'alex.conti@example.com',
    to: ['giulia.ferri@example.com'],
    date: '2026-12-08T11:05:00',
    unread: false,
    flagged: false,
  },
];

export const demoMessages = (): EmailMessage[] => [...MESSAGES.map(withTexts), ...demoSuspiciousMessages()];

/** I file di esempio stanno in `public/demo/`: l'anteprima li legge senza bisogno di un account. */
export async function loadDemoFile(name: string): Promise<ArrayBuffer> {
  const response = await fetch(new URL(`demo/${demoFilePath(name).split('/').map(encodeURIComponent).join('/')}`, document.baseURI));
  if (!response.ok) throw new Error(t('app.sampleFileUnavailable'));
  return response.arrayBuffer();
}
