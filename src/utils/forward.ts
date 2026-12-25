import type { MailAccount } from '../components/AddAccountModal';
import type { Attachment, EmailMessage } from '../types';
import { fromRemote } from './attachments';
import { mailSource } from './mailBackend';
import { t } from '../i18n';

/** Il messaggio originale come allegato `.eml`, per «Inoltra come allegato». */
export async function emlAttachment(account: MailAccount, msg: EmailMessage): Promise<Attachment> {
  const name = msg.subject.replace(/[\/\\:*?"<>|\u0000-\u001f]+/g, ' ').trim().slice(0, 80) || t('app.messageFileName');
  return fromRemote({
    name: `${name}.eml`,
    contentType: 'message/rfc822',
    data: await mailSource(account, msg.id),
  });
}
