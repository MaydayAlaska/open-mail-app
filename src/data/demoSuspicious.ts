import { EmailMessage } from '../types';
import { demoTexts, withTexts } from './demoTexts';

/**
 * Posta finta della demo che fa scattare gli avvisi sul mittente e sui collegamenti.
 * I domini `.example` sono riservati: non esistono.
 */
/** Quello che non cambia con la lingua; i testi stanno in `src/i18n/<codice>/demo.json`. */
type Sample = Pick<EmailMessage, 'fromEmail' | 'date'> & Partial<EmailMessage>;

const mail = (id: string, sample: Sample) =>
  ({ id, accountId: 'acc-icloud', mailbox: 'inbox' as const, to: ['alex.conti@example.com'], unread: true, flagged: false, ...sample });

const inbox: Sample[] = [
  {
    fromEmail: 'guida@example.com',
    date: '2026-12-24T18:00:00',
  },
  {
    fromEmail: 'servizio@paypa1.example',
    date: '2026-12-24T17:00:00',
  },
  {
    // La prima «o» del dominio è cirillica.
    fromEmail: 'avvisi@p\u043este.example',
    date: '2026-12-24T16:00:00',
  },
  {
    fromEmail: 'kx7@posta-qualsiasi.example',
    date: '2026-12-24T15:00:00',
  },
  {
    fromEmail: 'info@accesso-sicuro.example',
    date: '2026-12-24T14:00:00',
  },
  {
    fromEmail: 'consegne@tracking-rapido.example',
    date: '2026-12-24T13:00:00',
  },
  {
    fromEmail: 'marco.bellini.nuovo@gmail.com',
    date: '2026-12-24T12:00:00',
  },
  {
    fromEmail: 'avvisi@lumen-clienti.example',
    date: '2026-12-24T11:00:00',
  },
  {
    fromEmail: 'banca.sicurezza@libero.it',
    date: '2026-12-24T10:00:00',
  },
  {
    fromEmail: 'fatture@fornitore.example',
    date: '2026-12-24T09:00:00',
    unproven: true,
  },
  {
    fromEmail: 'clienti@negozio-online.example',
    date: '2026-12-23T18:00:00',
  },
  {
    fromEmail: 'premi@promozioni.example',
    date: '2026-12-23T17:00:00',
  },
];

const junk: Sample[] = [
  {
    fromEmail: 'vincite@premi-subito.example',
    date: '2026-12-22T08:00:00',
  },
  {
    fromEmail: 'offerte@affari-incredibili.example',
    date: '2026-12-21T08:00:00',
  },
];

/** Gli estratti conto da cui il controllo impara da quale dominio scrive Lumenbank. */
const statements = (): EmailMessage[] =>
  Array.from({ length: 10 }, (_, i) => {
    const { subject, body } = demoTexts().statement;
    return {
      ...mail(`msg-bank-${i}`, {
        fromEmail: 'estratti@lumenbank.example',
        date: `2026-${String(i + 1).padStart(2, '0')}-05T09:00:00`,
        mailbox: 'archive',
        unread: false,
      }),
      fromName: 'Lumenbank',
      subject: subject.replace('{number}', String(i + 1)),
      body,
      preview: body,
    };
  });

export const DEMO_BLOCKED_SENDERS = [junk[0].fromEmail];

export const demoSuspiciousMessages = (): EmailMessage[] => [
  ...inbox.map((s, i) => withTexts(mail(`msg-sus-${i}`, s))),
  ...junk.map((s, i) => withTexts(mail(`msg-junk-${i}`, { ...s, mailbox: 'junk', unread: false }))),
  ...statements(),
];
