export type MailboxId =
  | 'inbox'
  | 'vip'
  | 'flagged'
  | 'drafts'
  | 'sent'
  | 'junk'
  | 'trash'
  | 'archive'
  | 'smart_today';

export interface MailboxItem {
  id: MailboxId;
  label: string;
  section: 'favorites' | 'icloud' | 'smart';
}

export interface Attachment {
  name: string;
  size: string;
  type: 'pdf' | 'image' | 'zip' | 'doc';
}

export interface EmailMessage {
  id: string;
  accountId?: string;
  mailbox: MailboxId;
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
  /** When it was sent or received, as an ISO 8601 date-time; the labels are worked out from it. */
  date: string;
  /** What stands in place of the date for a message that waits to be sent. */
  scheduledLabel?: string;
  unread: boolean;
  flagged: boolean;
  flagColor?: string;
  isVip?: boolean;
  muted?: boolean;
  threadCount?: number;
  attachments?: Attachment[];
}
