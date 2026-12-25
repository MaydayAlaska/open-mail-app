import React from 'react';
import type { EmailMessage, MailboxId } from '../types';
import { DocDialog } from './DocDialog';
import { BoxOption, QuickOpenDialog } from './QuickOpenDialog';
import { RelatedDialog } from './RelatedDialog';
import type { MailSettings } from './SettingsModal';
import { SourceDialog } from './SourceDialog';
import { Toggle, TogglesDialog } from './TogglesDialog';
import { TOOLBAR_GROUPS } from '../data/toolbar';
import { t } from '../i18n';

export type ExtendedDialog =
  | { kind: 'quickOpen' | 'favorite' | 'related' | 'toolbar' | 'substitutions' | 'categoryInfo' }
  | { kind: 'source'; headersOnly: boolean; load: () => Promise<string> };

const categoryHelp = () => [
  {
    title: t('app.howCategoriesAreAssigned'),
    blocks: [
      { kind: 'text' as const, text: t('app.forGmailAccountsTheInbox') },
      { kind: 'text' as const, text: t('app.forOtherAccountsEverythingHappens') },
      { kind: 'item' as const, text: t('app.transactionsOrdersInvoicesReceiptsShipments') },
      { kind: 'item' as const, text: t('app.socialNotificationsFromSocialNetworks') },
      { kind: 'item' as const, text: t('app.promotionsMessagesFromMailingLists') },
      { kind: 'item' as const, text: t('app.updatesMailingListsAndAutomated') },
      { kind: 'item' as const, text: t('app.primaryEverythingElse') },
      { kind: 'text' as const, text: t('app.withMessageCategorizeSenderYou') },
    ],
  },
];

interface Props {
  dialog: ExtendedDialog | null;
  boxes: BoxOption[];
  related: EmailMessage[];
  settings: MailSettings;
  setSettings: React.Dispatch<React.SetStateAction<MailSettings>>;
  onOpenBox: (id: MailboxId) => void;
  onFavorite: (id: MailboxId) => void;
  onOpenMessage: (message: EmailMessage) => void;
  onClose: () => void;
}

export const ExtendedDialogs: React.FC<Props> = (props) => {
  const { dialog, onClose, settings, setSettings, boxes } = props;
  const typing = (key: keyof MailSettings['typing'], label: string): Toggle => ({
    label,
    on: settings.typing[key],
    toggle: () => setSettings((s) => ({ ...s, typing: { ...s.typing, [key]: !s.typing[key] } })),
  });
  switch (dialog?.kind) {
    case 'quickOpen':
      return <QuickOpenDialog title={t('app.openQuickly')} boxes={boxes} onPick={props.onOpenBox} onClose={onClose} />;
    case 'favorite':
      return (
        <QuickOpenDialog
          title={t('app.addFavoriteMailbox')}
          boxes={boxes.filter((b) => b.id.startsWith('folder:') && !settings.favoriteMailboxes.includes(b.id))}
          onPick={props.onFavorite}
          onClose={onClose}
        />
      );
    case 'related':
      return (
        <RelatedDialog
          messages={props.related}
          boxName={(m) => boxes.find((b) => b.id === m.mailbox)?.label ?? m.mailbox}
          onOpen={props.onOpenMessage}
          onClose={onClose}
        />
      );
    case 'toolbar':
      return (
        <TogglesDialog
          title={t('app.customizeToolbar')}
          toggles={TOOLBAR_GROUPS.map(({ id, label: key }) => ({
            label: t(key),
            on: !settings.toolbarHidden.includes(id),
            toggle: () =>
              setSettings((s) => ({
                ...s,
                toolbarHidden: s.toolbarHidden.includes(id)
                  ? s.toolbarHidden.filter((x) => x !== id)
                  : [...s.toolbarHidden, id],
              })),
          }))}
          onClose={onClose}
        />
      );
    case 'substitutions':
      return (
        <TogglesDialog
          title={t('app.substitutions')}
          toggles={[
            typing('spellcheck', t('app.checkSpelling')),
            typing('quotes', t('app.smartQuotes')),
            typing('dashes', t('app.smartDashes')),
            typing('links', t('app.smartLinks')),
            typing('replacements', t('app.textReplacement')),
            typing('lists', t('app.smartLists')),
          ]}
          onClose={onClose}
        />
      );
    case 'categoryInfo':
      return <DocDialog title={t('app.aboutCategories')} sections={categoryHelp()} onClose={onClose} />;
    case 'source':
      return <SourceDialog headersOnly={dialog.headersOnly} load={dialog.load} onClose={onClose} />;
    default:
      return null;
  }
};
