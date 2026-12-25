import { EmailMessage } from '../types';
import { DEMO_SUSPICIOUS_MESSAGES } from './demoSuspicious';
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

export const DEMO_SIGNATURES: MailSignature[] = [
  { id: 'sig-1', accountId: 'all', name: 'Personale', content: 'Un saluto,\nAlex' },
];

export const DEMO_MESSAGES: EmailMessage[] = [
  {
    id: 'msg-1',
    accountId: 'acc-icloud',
    mailbox: 'inbox',
    fromName: 'Giulia Ferri',
    fromEmail: 'giulia.ferri@example.com',
    to: ['alex.conti@example.com'],
    subject: 'Weekend al lago: ci sei?',
    preview: 'Ho trovato una casetta libera dal 19 al 21. Siamo in cinque, manchi solo tu!',
    body: `Ciao Alex,

ho trovato una casetta libera sul lago dal 19 al 21. Siamo già in cinque, manchi solo tu!

Il programma per ora è questo:
• venerdì sera arrivo e pizza
• sabato giro in barca (se non piove)
• domenica pranzo e rientro con calma

Fammi sapere entro giovedì, così confermo.

Un abbraccio,
Giulia`,
    date: '2026-12-10T21:42:00',
    unread: true,
    flagged: true,
    isVip: true,
    threadCount: 2,
    attachments: [{ name: 'Programma-weekend.pdf', size: '2 KB', type: 'pdf' }],
  },
  {
    id: 'msg-2',
    accountId: 'acc-icloud',
    mailbox: 'inbox',
    fromName: 'Marco Bellini',
    fromEmail: 'marco.bellini@example.com',
    to: ['alex.conti@example.com'],
    cc: ['sara.neri@example.com'],
    subject: 'Re: Calcetto di giovedì',
    preview: 'Campo prenotato alle 20:00. Ci manca un portiere, conosci qualcuno?',
    body: `Ciao Alex,

campo prenotato giovedì alle 20:00. Ci manca un portiere, conosci qualcuno?

Ti mando la foto dell'ultima partita, così ti ricordi come è andata a finire.

A presto,
Marco`,
    date: '2026-12-10T19:15:00',
    unread: true,
    flagged: false,
    threadCount: 4,
    attachments: [{ name: 'squadra.jpg', size: '30 KB', type: 'image' }],
  },
  {
    id: 'msg-3',
    accountId: 'acc-google',
    mailbox: 'inbox',
    fromName: 'Sara Neri',
    fromEmail: 'sara.neri@studio.example.com',
    to: ['alex.conti@studio.example.com'],
    subject: 'Ordine del giorno di lunedì',
    preview: 'Ti giro i punti per la riunione: budget, ferie di fine anno e nuovo cliente.',
    body: `Ciao Alex,

ti giro i punti per la riunione di lunedì:
- budget del prossimo trimestre
- ferie di fine anno
- avvio del nuovo cliente

Se vuoi aggiungere qualcosa, scrivimi entro venerdì.

Grazie,
Sara`,
    date: '2026-12-10T16:08:00',
    unread: false,
    flagged: false,
    attachments: [{ name: 'Ordine-del-giorno.pdf', size: '2 KB', type: 'pdf' }],
  },
  {
    id: 'msg-4',
    accountId: 'acc-google',
    mailbox: 'inbox',
    fromName: 'Elena Rossi',
    fromEmail: 'elena.rossi@studio.example.com',
    to: ['alex.conti@studio.example.com'],
    subject: 'Conferma riunione di venerdì',
    preview: 'Ti confermo l’appuntamento di venerdì alle 10:30 in sala grande.',
    body: `Ciao Alex,

ti confermo l'appuntamento di venerdì alle 10:30 in sala grande.

Porta per favore i numeri aggiornati del progetto.

Un saluto,
Elena`,
    date: '2026-12-09T17:30:00',
    unread: false,
    flagged: true,
    isVip: true,
  },
  {
    id: 'msg-5',
    mailbox: 'sent',
    fromName: 'Alex',
    fromEmail: 'alex.conti@example.com',
    to: ['marco.bellini@example.com'],
    subject: 'Per giovedì ci sono',
    preview: 'Confermo, ci sono. Provo a sentire Davide per la porta.',
    body: `Ciao Marco,

confermo, giovedì ci sono. Provo a sentire Davide per la porta.

Alex`,
    date: '2026-12-09T14:20:00',
    unread: false,
    flagged: false,
  },
  {
    id: 'msg-7',
    accountId: 'acc-icloud',
    mailbox: 'inbox',
    fromName: 'Servizio Clienti',
    fromEmail: 'avvisi@example.com',
    to: ['alex.conti@example.com'],
    subject: 'Novità dal tuo account',
    preview: 'Messaggio HTML con un’immagine remota: mostra la barra dei contenuti bloccati.',
    body: 'Novità dal tuo account.',
    html: `<div style="font-family:Arial,sans-serif;background:#ffffff;color:#222;padding:16px">
<img src="${new URL('demo/banner.png', document.baseURI).href}" alt="Banner" width="420" style="max-width:100%;height:auto">
<h2 style="color:#0a6ebd">Novità per te</h2>
<p>Questo è un messaggio di prova con un’immagine remota.</p>
<p>Finché non carichi i contenuti remoti, l’immagine resta bloccata.</p>
</div>`,
    date: '2026-12-18T12:30:00',
    unread: true,
    flagged: false,
  },
  {
    id: 'msg-6',
    mailbox: 'drafts',
    fromName: 'Alex',
    fromEmail: 'alex.conti@example.com',
    to: ['giulia.ferri@example.com'],
    subject: 'Cena di compleanno',
    preview: 'Bozza: sabato 27 da me, porto io la torta. Chi pensa alle bevande?',
    body: `Ciao a tutti,

sabato 27 cena da me per il compleanno. Alla torta penso io.
Chi si occupa delle bevande?`,
    date: '2026-12-08T11:05:00',
    unread: false,
    flagged: false,
  },
  ...DEMO_SUSPICIOUS_MESSAGES,
];

/** I file di esempio stanno in `public/demo/`: l'anteprima li legge senza bisogno di un account. */
export async function loadDemoFile(name: string): Promise<ArrayBuffer> {
  const response = await fetch(new URL(`demo/${encodeURIComponent(name)}`, document.baseURI));
  if (!response.ok) throw new Error('File di esempio non disponibile.');
  return response.arrayBuffer();
}
