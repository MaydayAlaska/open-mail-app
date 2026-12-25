import type { MailAccount } from '../components/AddAccountModal';
import type { Prompt } from '../components/PromptDialog';
import type { MailSettings } from '../components/SettingsModal';
import type { Attachment, EmailMessage } from '../types';
import { fromRemote } from './attachments';
import { loadContent } from './mailBackend';
import { t } from '../i18n';

export interface ReplyDraft {
  to: string;
  attachments?: Attachment[];
  recipientAttachments?: { known: string[]; load: () => Promise<Attachment[]> };
}

/** Apre la risposta secondo «Includi gli allegati nelle risposte». */
export function replyWithAttachments<T extends ReplyDraft>(
  mode: MailSettings['replyAttachments'],
  msg: EmailMessage,
  account: MailAccount | undefined,
  ask: (prompt: Prompt) => void,
  fail: (message: string) => void,
  open: (draft: T) => void,
  draft: T
) {
  if (mode === 'never' || !account || !msg.folder || !msg.attachments?.length) return open(draft);
  const load = () => loadContent(account, msg.id).then((c) => c.attachments.map(fromRemote));
  const withFiles = () =>
    void load().then(
      (attachments) => open({ ...draft, attachments }),
      (err) => fail(err instanceof Error ? err.message : String(err))
    );
  if (mode === 'always') return withFiles();
  if (mode === 'recipients') {
    const known = [msg.fromEmail, ...msg.to, ...(msg.cc ?? [])];
    return open({ ...draft, recipientAttachments: { known, load } });
  }
  ask({
    title: t('reader.includeAttachmentsInTheReply'),
    confirmLabel: t('reader.include'),
    onConfirm: withFiles,
    alternative: { label: t('reader.withoutAttachments'), run: () => open(draft) },
  });
}
