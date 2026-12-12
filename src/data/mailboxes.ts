import { MailboxItem } from '../types';

export const MAILBOXES: MailboxItem[] = [
  { id: 'inbox', label: 'Inbox', section: 'favorites' },
  { id: 'vip', label: 'VIP', section: 'favorites' },
  { id: 'flagged', label: 'Contrassegnati', section: 'favorites' },
  { id: 'drafts', label: 'Bozze', section: 'favorites' },
  { id: 'sent', label: 'Inviati', section: 'favorites' },

  { id: 'archive', label: 'Archivio', section: 'icloud' },
  { id: 'junk', label: 'Indesiderata', section: 'icloud' },
  { id: 'trash', label: 'Cestino', section: 'icloud' },

  { id: 'smart_today', label: 'Oggi', section: 'smart' },
];
