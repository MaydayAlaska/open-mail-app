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
  dateLabel: string;
  fullDate: string;
  unread: boolean;
  flagged: boolean;
  flagColor?: string;
  isVip?: boolean;
  muted?: boolean;
  threadCount?: number;
  attachments?: Attachment[];
}
