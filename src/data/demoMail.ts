import { EmailMessage } from '../types';
import type { MailAccount } from '../components/AddAccountModal';
import type { MailSignature } from '../components/SettingsModal';

/** Dati dimostrativi: NON vengono caricati all'avvio, solo in modalità demo esplicita. */
export const DEMO_ACCOUNTS: MailAccount[] = [
  {
    id: 'acc-icloud',
    provider: 'icloud',
    name: 'Loris',
    email: 'loris@icloud.com',
    description: 'iCloud',
    accountType: 'IMAP',
    incomingServer: 'imap.mail.me.com',
    outgoingServer: 'smtp.mail.me.com',
    demo: true,
  },
  {
    id: 'acc-google',
    provider: 'google',
    name: 'Loris',
    email: 'loris.work@gmail.com',
    description: 'Google',
    accountType: 'IMAP',
    incomingServer: 'imap.gmail.com',
    outgoingServer: 'smtp.gmail.com',
    demo: true,
  },
];

export const DEMO_SIGNATURES: MailSignature[] = [
  { id: 'sig-1', accountId: 'all', name: 'Personale', content: 'Un saluto,\nLoris' },
];

export const DEMO_MESSAGES: EmailMessage[] = [
  {
    id: 'msg-1',
    accountId: 'acc-icloud',
    mailbox: 'inbox',
    fromName: 'Apple Developer',
    fromEmail: 'developer@insideapple.apple.com',
    to: ['loris@icloud.com'],
    subject: 'Novità su macOS e linee guida SF Symbols',
    preview: 'Scopri i nuovi simboli vettoriali, la tipografia SF Pro e le best practice per le interfacce desktop.',
    body: `Ciao Loris,

Abbiamo aggiornato le risorse di design per gli sviluppatori con nuove specifiche su tipografia, spaziatura delle toolbar unificate e gerarchia delle viste a tre colonne.

Punti chiave di questa release:
• Tipografia SF Pro Text 13pt per le liste messaggi e 11pt per i metadati
• Toolbar unificata con controlli segmentati e stato attivo traslucido
• Supporto nativo per modalità chiara e scura con contrasto adattivo

Buon lavoro,
Il team Apple Developer`,
    date: '2026-12-10T21:42:00',
    unread: true,
    flagged: true,
    isVip: true,
    threadCount: 2,
    attachments: [
      { name: 'SF-Symbols-Guidelines.pdf', size: '2,4 MB', type: 'pdf' },
    ],
  },
  {
    id: 'msg-2',
    accountId: 'acc-icloud',
    mailbox: 'inbox',
    fromName: 'Marco Bellini',
    fromEmail: 'marco.bellini@studioforma.it',
    to: ['loris@icloud.com'],
    cc: ['design@studioforma.it'],
    subject: 'Re: Mockup interfaccia Mail per Linux',
    preview: 'Perfetto, ho controllato i file .icns e le palette estratte da DarkMailMatrix.clr. Il contrasto è identico.',
    body: `Ciao Loris,

Perfetto, ho controllato i file .icns e le palette estratte da DarkMailMatrix.clr. Il contrasto della sidebar e dei separatori è identico all'originale.

Ti allego anche lo screenshot di riferimento con le proporzioni esatte della colonna messaggi (330px) e della sidebar (220px).

A presto,
Marco`,
    date: '2026-12-10T19:15:00',
    unread: true,
    flagged: false,
    threadCount: 4,
    attachments: [
      { name: 'layout-specs.png', size: '840 KB', type: 'image' },
    ],
  },
  {
    id: 'msg-3',
    accountId: 'acc-google',
    mailbox: 'inbox',
    fromName: 'GitHub',
    fromEmail: 'notifications@github.com',
    to: ['loris@icloud.com'],
    subject: '[mail-linux] Pull Request #14: Unified Toolbar & Vibrancy',
    preview: 'Merged 4 commits into main: aggiunti controlli segmentati Archive/Delete/Junk e Reply/ReplyAll/Forward.',
    body: `Merged #14 into main.

Modifiche incluse:
- MainWindow.toolbar replicata con controlli segmentati
- Gestione tastiera (Backspace per cestino, F per contrassegno)
- Tema Dark e Light sincronizzato`,
    date: '2026-12-10T16:08:00',
    unread: false,
    flagged: false,
  },
  {
    id: 'msg-4',
    accountId: 'acc-google',
    mailbox: 'inbox',
    fromName: 'Elena Rossi',
    fromEmail: 'elena.rossi@archivio.org',
    to: ['loris@icloud.com'],
    subject: 'Conferma riunione di venerdì',
    preview: 'Ciao! Ti confermo l’appuntamento di venerdì alle 10:30 per rivedere la demo completa del client email.',
    body: `Ciao Loris,

Ti confermo l'appuntamento di venerdì alle 10:30 per rivedere la demo completa del client email su Linux.

Fammi sapere se ti serve altro prima dell'incontro.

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
    fromName: 'Loris',
    fromEmail: 'loris@icloud.com',
    to: ['marco.bellini@studioforma.it'],
    subject: 'Estrazione asset Mail.app completata',
    preview: 'Ho estratto tutte le 75 icone PNG dalle .icns e i 109 vettori SVG da Assets.car.',
    body: `Ciao Marco,

Ho estratto tutte le 75 icone PNG dalle .icns e i 109 vettori SVG da Assets.car.
Ora sto assemblando la finestra principale in Electron con React.

Loris`,
    date: '2026-12-09T14:20:00',
    unread: false,
    flagged: false,
  },
  {
    id: 'msg-6',
    mailbox: 'drafts',
    fromName: 'Loris',
    fromEmail: 'loris@icloud.com',
    to: ['team@progetto.it'],
    subject: 'Roadmap v1.0 Mail per Linux',
    preview: 'Bozza: 1. Supporto IMAP/SMTP con OAuth2 2. Ricerca full-text 3. Anteprima allegati QuickLook...',
    body: `Ciao a tutti,

Ecco i prossimi step per la v1.0:
1. Supporto IMAP/SMTP con OAuth2
2. Ricerca full-text locale
3. Anteprima allegati`,
    date: '2026-12-08T11:05:00',
    unread: false,
    flagged: false,
  },
];
