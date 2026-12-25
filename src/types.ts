export type BaseMailboxId =
  | 'inbox'
  | 'vip'
  | 'flagged'
  | 'drafts'
  | 'sent'
  | 'junk'
  | 'trash'
  | 'archive'
  | 'smart_today'
  | 'outbox'
  | `smart:${string}`;

/** Le caselle di sistema, più le cartelle create dall'utente sul server. */
export type MailboxId = BaseMailboxId | `folder:${string}`;

/** Una cartella IMAP, come la descrive il backend. */
export interface MailFolder {
  name: string;
  path: string;
  delimiter: string | null;
  kind: string | null;
  mailbox: MailboxId;
  selectable: boolean;
}

export interface MailboxItem {
  id: MailboxId;
  label: string;
  section: 'favorites' | 'icloud' | 'smart';
}

export interface Attachment {
  name: string;
  size: string;
  type: 'pdf' | 'image' | 'zip' | 'doc';
  /** Contenuto in base64: c'è solo per gli allegati di un messaggio che si sta scrivendo. */
  data?: string;
  contentType?: string;
}

export interface EmailMessage {
  id: string;
  accountId?: string;
  mailbox: MailboxId;
  /** Cartella e UID sul server; mancano nella demo. */
  folder?: string;
  uid?: number;
  fromName: string;
  fromEmail: string;
  to: string[];
  cc?: string[];
  bcc?: string[];
  replyTo?: string;
  priority?: 'high' | 'low';
  subject: string;
  preview: string;
  body: string;
  /** HTML già ripulito dal backend. */
  html?: string | null;
  messageId?: string | null;
  /** Dimensione del messaggio originale in byte; manca se non è nota. */
  size?: number;
  inReplyTo?: string | null;
  references?: string[];
  /** When it was sent or received, as an ISO 8601 date-time; the labels are worked out from it. */
  date: string;
  /** What stands in place of the date for a message that waits to be sent. */
  scheduledLabel?: string;
  unread: boolean;
  flagged: boolean;
  flagColor?: string;
  isVip?: boolean;
  /** Indirizzo da aprire per annullare l'iscrizione (List-Unsubscribe). */
  unsubscribe?: string | null;
  /** Basta una richiesta all'indirizzo di disiscrizione (RFC 8058). */
  oneClick?: boolean;
  /** Il servizio di posta non ha confermato il dominio del mittente (DMARC). */
  unproven?: boolean;
  /** Categoria assegnata dal server (es. Gmail: primary, social, promotions, updates). */
  category?: string | null;
  /** "signed" o "encrypted" (OpenPGP). */
  pgp?: string | null;
  invite?: {
    summary: string;
    start: string;
    end: string;
    location: string;
    organizer: string;
  } | null;
  muted?: boolean;
  threadCount?: number;
  attachments?: Attachment[];
}
