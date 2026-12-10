import { EmailMessage, MailboxItem } from '../types';

import inboxIcon from '../assets/icons/SidebarInbox_ic11.png';
import inboxSelected from '../assets/icons/SidebarInbox-selected_ic11.png';
import vipIcon from '../assets/icons/SidebarVIP_ic11.png';
import vipSelected from '../assets/icons/SidebarVIP-selected_ic11.png';
import flagIcon from '../assets/icons/SidebarFlag_ic11.png';
import flagSelected from '../assets/icons/SidebarFlag-selected_ic11.png';
import draftsIcon from '../assets/icons/SidebarDrafts_ic11.png';
import draftsSelected from '../assets/icons/SidebarDrafts-selected_ic11.png';
import sentIcon from '../assets/icons/SidebarSent_ic11.png';
import sentSelected from '../assets/icons/SidebarSent-selected_ic11.png';
import junkIcon from '../assets/icons/SidebarJunk_ic11.png';
import junkSelected from '../assets/icons/SidebarJunk-selected_ic11.png';
import trashIcon from '../assets/icons/SidebarTrash_ic11.png';
import trashSelected from '../assets/icons/SidebarTrash-selected_ic11.png';
import archiveIcon from '../assets/icons/SidebarArchive_ic11.png';
import archiveSelected from '../assets/icons/SidebarArchive-selected_ic11.png';
import smartIcon from '../assets/icons/SidebarSmartFolder_ic11.png';
import smartSelected from '../assets/icons/SidebarSmartFolder-selected_ic11.png';

export const MAILBOXES: MailboxItem[] = [
  { id: 'inbox', label: 'Entrata', section: 'favorites', icon: inboxIcon, iconSelected: inboxSelected },
  { id: 'vip', label: 'VIP', section: 'favorites', icon: vipIcon, iconSelected: vipSelected },
  { id: 'flagged', label: 'Contrassegnati', section: 'favorites', icon: flagIcon, iconSelected: flagSelected },
  { id: 'drafts', label: 'Bozze', section: 'favorites', icon: draftsIcon, iconSelected: draftsSelected },
  { id: 'sent', label: 'Inviati', section: 'favorites', icon: sentIcon, iconSelected: sentSelected },

  { id: 'archive', label: 'Archivio', section: 'icloud', icon: archiveIcon, iconSelected: archiveSelected },
  { id: 'junk', label: 'Indesiderata', section: 'icloud', icon: junkIcon, iconSelected: junkSelected },
  { id: 'trash', label: 'Cestino', section: 'icloud', icon: trashIcon, iconSelected: trashSelected },

  { id: 'smart_today', label: 'Oggi', section: 'smart', icon: smartIcon, iconSelected: smartSelected },
];

export const INITIAL_MESSAGES: EmailMessage[] = [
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
    dateLabel: '21:42',
    fullDate: '10 dicembre 2026 alle 21:42',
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
    dateLabel: '19:15',
    fullDate: '10 dicembre 2026 alle 19:15',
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
    dateLabel: '16:08',
    fullDate: '10 dicembre 2026 alle 16:08',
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
    dateLabel: 'Ieri',
    fullDate: '9 dicembre 2026 alle 17:30',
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
    dateLabel: 'Ieri',
    fullDate: '9 dicembre 2026 alle 14:20',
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
    dateLabel: '8 dic',
    fullDate: '8 dicembre 2026 alle 11:05',
    unread: false,
    flagged: false,
  },
];
