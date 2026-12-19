import type { MailAccount } from '../components/AddAccountModal';

export interface AppPasswordGuide {
  summary: string;
  message: string;
  steps: string[];
  url: string;
  urlLabel: string;
  fallbackNote?: string;
  oauthNote?: string;
  /** Se `false`, il riquadro collassabile parte chiuso (es. quando la 2FA è opzionale). */
  defaultOpen?: boolean;
}

export interface AdminConsentGuide {
  heading: string;
  description: string;
  approveLabel: string;
  copyLabel: string;
  copiedLabel: string;
  buildConsentUrl: (clientId: string) => string;
  buildMessage: (clientId: string, email: string) => string;
}

export interface OAuthGuide {
  waitingTitle: string;
  waitingHint: string;
  adminConsent?: AdminConsentGuide;
  helpUrl?: string;
  helpLabel?: string;
}

export interface ProviderConfig {
  id: MailAccount['provider'];
  label: string;
  badge: string;
  color: string;
  defaultIncoming: string;
  defaultOutgoing: string;
  defaultOutgoingPort: number;
  /** Metodo di autenticazione proposto di default (altrimenti `password`). */
  defaultAuth?: 'password' | 'oauth2';
  /** Avvertenza mostrata nel passo di configurazione. */
  hint?: string;
  /** Guida interattiva per generare una password per le app. */
  appPasswordGuide?: AppPasswordGuide;
  /** Contenuti della schermata di attesa durante l'accesso OAuth2 nel browser. */
  oauthGuide?: OAuthGuide;
}

export const PROVIDERS: ProviderConfig[] = [
  {
    id: 'icloud',
    label: 'iCloud',
    badge: '☁',
    color: '#0a84ff',
    defaultIncoming: 'imap.mail.me.com',
    defaultOutgoing: 'smtp.mail.me.com',
    defaultOutgoingPort: 587,
    hint: 'iCloud richiede una password specifica per app (da account.apple.com).',
    appPasswordGuide: {
      summary: 'Come si crea una password specifica per app?',
      message: 'Usa una password specifica per app di Apple, non la normale password del tuo Account Apple.',
      steps: [
        'Apri la pagina del tuo Account Apple e accedi.',
        'Vai in Accesso e sicurezza › Password specifiche per le app e genera una password chiamandola Open Mail App.',
        'Copia la password generata (formato xxxx-xxxx-xxxx-xxxx) e incollala qui.',
      ],
      url: 'https://account.apple.com',
      urlLabel: 'Apri la pagina del tuo Account Apple',
      fallbackNote:
        'Se non vedi l’opzione Password specifiche per le app, verifica che l’autenticazione a due fattori sia attiva per il tuo Account Apple.',
    },
  },
  {
    id: 'exchange',
    label: 'Microsoft Exchange',
    badge: 'E',
    color: '#0078d4',
    defaultIncoming: 'outlook.office365.com',
    defaultOutgoing: 'smtp.office365.com',
    defaultOutgoingPort: 587,
    defaultAuth: 'oauth2',
    hint: 'Microsoft 365 spesso disattiva l’accesso con password: in quel caso scegli OAuth2, che richiede un ID client creato da te.',
    oauthGuide: {
      waitingTitle: 'La pagina di accesso di Microsoft è aperta nel browser',
      waitingHint:
        'Se non si è aperto nessun browser, controlla che il computer abbia un browser predefinito, poi premi Apri di nuovo la pagina.',
      adminConsent: {
        heading: 'Se quella pagina indica che serve l’approvazione dell’amministratore',
        description:
          'Nella propria organizzazione solo un amministratore può approvare un nuovo programma. L’account e la password sono a posto, e qui non c’è nulla da attendere.',
        approveLabel: 'Sono un amministratore: approvalo per la mia organizzazione',
        copyLabel: 'Copia un messaggio per l’amministratore',
        copiedLabel: 'Messaggio copiato negli appunti',
        buildConsentUrl: (clientId) =>
          `https://login.microsoftonline.com/common/adminconsent?client_id=${encodeURIComponent(clientId.trim())}`,
        buildMessage: (clientId, email) => {
          const url = `https://login.microsoftonline.com/common/adminconsent?client_id=${encodeURIComponent(clientId.trim())}`;
          return `Ciao,\nper collegare il mio account ${email} a Open Mail App serve il consenso dell’amministratore per l’applicazione Microsoft Entra con ID client:\n${clientId.trim()}\n\nPuoi approvarla aprendo questo link:\n${url}\n\nGrazie.`;
        },
      },
      helpUrl: 'https://learn.microsoft.com/entra/identity-platform/user-and-admin-consent-overview',
      helpLabel: 'Ulteriori informazioni',
    },
  },
  {
    id: 'google',
    label: 'Google',
    badge: 'G',
    color: '#ea4335',
    defaultIncoming: 'imap.gmail.com',
    defaultOutgoing: 'smtp.gmail.com',
    defaultOutgoingPort: 465,
    hint: 'Google richiede una password per app (con la verifica in due passaggi attiva); la password normale non funziona.',
    oauthGuide: {
      waitingTitle: 'La pagina di accesso di Google è aperta nel browser',
      waitingHint:
        'Se non si è aperto nessun browser, controlla che il computer abbia un browser predefinito, poi premi Apri di nuovo la pagina.',
    },
    appPasswordGuide: {
      summary: 'Come si crea una password per le app?',
      message: 'Usa una password per le app di Google, non la normale password del tuo account.',
      steps: [
        'Attiva la verifica in due passaggi per il tuo account Google, se non è già attiva: solo allora Google offre le password per le app.',
        'Apri la pagina Password per le app di Google, accedi, scrivi un nome come Open Mail App e premi Crea.',
        'Copia la password di 16 lettere che Google mostra una sola volta e incollala qui.',
      ],
      url: 'https://myaccount.google.com/apppasswords',
      urlLabel: 'Apri la pagina Password per le app di Google',
      fallbackNote:
        'Se la pagina di Google dice che l’impostazione non è disponibile, vuol dire che la verifica in due passaggi è disattivata oppure che l’account non consente le password per le app (alcuni account di lavoro o della scuola e gli account con Protezione avanzata).',
      oauthNote:
        'L’accesso OAuth2 con Google richiede un ID client personale (o tester invitati) finché l’app non viene verificata da Google.',
    },
  },
  {
    id: 'yahoo',
    label: 'Yahoo!',
    badge: 'Y!',
    color: '#720e9e',
    defaultIncoming: 'imap.mail.yahoo.com',
    defaultOutgoing: 'smtp.mail.yahoo.com',
    defaultOutgoingPort: 465,
    hint: 'Yahoo richiede una password per app, generata dalle impostazioni di sicurezza dell’account.',
    appPasswordGuide: {
      summary: 'Come si crea una password per app Yahoo?',
      message: 'Usa una password per app di Yahoo, non la normale password del tuo account.',
      steps: [
        'Apri la pagina Sicurezza dell’account Yahoo e accedi.',
        'Cerca la sezione Password per app, scegli Genera password per app e indica un nome come Open Mail App.',
        'Copia la password generata da Yahoo e incollala qui.',
      ],
      url: 'https://login.yahoo.com/account/security',
      urlLabel: 'Apri la pagina Sicurezza di Yahoo',
      fallbackNote:
        'Se l’opzione Password per app non è disponibile, verifica le impostazioni di sicurezza dell’account (alcuni account recenti o gestiti potrebbero avere restrizioni temporanee).',
    },
  },
  {
    id: 'aol',
    label: 'Aol',
    badge: 'A',
    color: '#3949ab',
    defaultIncoming: 'imap.aol.com',
    defaultOutgoing: 'smtp.aol.com',
    defaultOutgoingPort: 465,
    hint: 'AOL richiede una password per app, generata dalle impostazioni di sicurezza dell’account.',
    appPasswordGuide: {
      summary: 'Come si crea una password per app AOL?',
      message: 'Usa una password per app di AOL, non la normale password del tuo account.',
      steps: [
        'Apri la pagina Sicurezza dell’account AOL e accedi.',
        'Cerca la sezione Password per app, scegli Genera password per app e indica un nome come Open Mail App.',
        'Copia la password generata da AOL e incollala qui.',
      ],
      url: 'https://login.aol.com/account/security',
      urlLabel: 'Apri la pagina Sicurezza di AOL',
      fallbackNote:
        'AOL non accetta la normale password dell’account nei programmi di posta IMAP/SMTP. Se l’opzione non compare, controlla le impostazioni di sicurezza dell’account.',
    },
  },
  {
    id: 'aruba',
    label: 'Aruba',
    badge: 'Ar',
    color: '#f36f21',
    // Caselle su dominio proprio; per @aruba.it e @technet.it vedi ARUBA_FREE_SERVERS.
    defaultIncoming: 'imaps.aruba.it',
    defaultOutgoing: 'smtps.aruba.it',
    defaultOutgoingPort: 465,
    hint: 'Con la verifica in due passaggi serve la password dedicata ai programmi di posta. Sulle caselle con dominio proprio il servizio IMAP deve essere attivo.',
    appPasswordGuide: {
      summary: 'Hai la verifica in due passaggi? Come si crea la password dedicata',
      message:
        'Inserisci la password della casella. Se hai attivato la verifica in due passaggi, usa invece una password dedicata ai programmi di posta.',
      steps: [
        'Accedi alla Webmail Aruba con indirizzo, password e codice OTP.',
        'Vai in Impostazioni › Account e sicurezza › Password e apri la scheda Password programmi di posta e altre app.',
        'Premi Genera password, autorizza con l’app OTP, copia la password (mostrata una sola volta) e incollala qui.',
      ],
      url: 'https://webmail.aruba.it',
      urlLabel: 'Apri la Webmail Aruba',
      fallbackNote:
        'Per le caselle PEC Aruba gestisci la password dedicata da Gestione Account PEC (account.aruba.it/pec) in Sicurezza › Password programmi di posta. Le password dedicate possono avere una scadenza periodica (di norma 6 mesi). Sulle caselle con dominio proprio verifica che il servizio IMAP sia attivo.',
      defaultOpen: false,
    },
  },
  {
    id: 'other',
    label: 'Altro account Mail…',
    badge: '@',
    color: '#8e8e93',
    defaultIncoming: 'imap.esempio.com',
    defaultOutgoing: 'smtp.esempio.com',
    defaultOutgoingPort: 587,
  },
];
