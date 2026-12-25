import { MessageKey, t } from '../i18n';
import { MailboxId, MailboxItem } from '../types';

const BOXES: { id: MailboxId; key: MessageKey; section: MailboxItem['section'] }[] = [
  { id: 'inbox', key: 'box.inbox', section: 'favorites' },
  { id: 'vip', key: 'box.vip', section: 'favorites' },
  { id: 'flagged', key: 'box.flagged', section: 'favorites' },
  { id: 'drafts', key: 'box.drafts', section: 'favorites' },
  { id: 'sent', key: 'box.sent', section: 'favorites' },

  { id: 'archive', key: 'box.archive', section: 'icloud' },
  { id: 'junk', key: 'box.junk', section: 'icloud' },
  { id: 'trash', key: 'box.trash', section: 'icloud' },

  { id: 'smart_today', key: 'box.today', section: 'smart' },
];

/** Le caselle fisse, con il nome nella lingua attiva. */
export const mailboxes = (): MailboxItem[] =>
  BOXES.map(({ id, key, section }) => ({ id, label: t(key), section }));
