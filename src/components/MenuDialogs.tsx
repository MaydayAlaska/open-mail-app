import React from 'react';
import { helpTopics, releaseNotes } from '../data/help';
import type { ActivityState } from '../hooks/useActivity';
import type { SyncStatus } from '../hooks/useMailSync';
import type { EmailMessage } from '../types';
import type { Recipient } from '../utils/recipients';
import { ActivityDialog } from './ActivityDialog';
import type { MailAccount } from './AddAccountModal';
import { Check, ConnectionDialog } from './ConnectionDialog';
import { DocDialog } from './DocDialog';
import { NewslettersDialog, NewslettersProps } from './NewslettersDialog';
import { PreviousRecipientsDialog } from './PreviousRecipientsDialog';
import { ReminderDialog } from './ReminderDialog';
import { t } from '../i18n';

/** Le finestre che si aprono dalle voci dei menu. */
export type MenuDialog =
  | { kind: 'recipients' | 'newsletters' | 'releaseNotes' | 'activity' | 'connection' }
  | { kind: 'help'; topic?: string }
  | { kind: 'reminder'; message: EmailMessage };

interface MenuDialogsProps {
  dialog: MenuDialog | null;
  version: string;
  accounts: MailAccount[];
  activity: ActivityState | null;
  syncStatus: Record<string, SyncStatus>;
  diagnose: (account: MailAccount) => Promise<Check[]>;
  recipients: Recipient[];
  newsletters: NewslettersProps;
  isContact: (email: string) => boolean;
  onAddContact: (recipient: Recipient) => void;
  onForgetRecipient: (recipient: Recipient) => void;
  onRemind: (message: EmailMessage, at: number) => void;
  onClose: () => void;
}

export const MenuDialogs: React.FC<MenuDialogsProps> = (props) => {
  const { dialog, onClose } = props;
  switch (dialog?.kind) {
    case 'recipients':
      return (
        <PreviousRecipientsDialog
          recipients={props.recipients}
          isContact={props.isContact}
          onAddContact={props.onAddContact}
          onForget={props.onForgetRecipient}
          onClose={onClose}
        />
      );
    case 'newsletters':
      return <NewslettersDialog {...props.newsletters} onClose={onClose} />;
    case 'releaseNotes': {
      const notes = releaseNotes(props.version);
      return (
        <DocDialog
          title={t('app.whatsNewInVersion', { version: props.version })}
          sections={notes ? [notes] : []}
          onClose={onClose}
        />
      );
    }
    case 'help':
      return (
        <DocDialog title={t('app.mailHelp')} sections={helpTopics()} focus={dialog.topic} onClose={onClose} />
      );
    case 'activity':
      return (
        <ActivityDialog
          activity={props.activity}
          accounts={props.accounts}
          status={props.syncStatus}
          onClose={onClose}
        />
      );
    case 'connection':
      return <ConnectionDialog accounts={props.accounts} diagnose={props.diagnose} onClose={onClose} />;
    case 'reminder':
      return <ReminderDialog onConfirm={(at) => props.onRemind(dialog.message, at)} onClose={onClose} />;
    default:
      return null;
  }
};
