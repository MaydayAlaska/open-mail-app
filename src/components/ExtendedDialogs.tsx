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

const CATEGORY_HELP = [
  {
    title: 'Come si assegnano le categorie',
    blocks: [
      { kind: 'text' as const, text: 'Per gli account Gmail in Entrata vengono usate le categorie assegnate da Gmail (Principale, Social, Aggiornamenti, Promozioni).' },
      { kind: 'text' as const, text: 'Per gli altri account tutto avviene su questo computer, guardando oggetto, mittente e intestazioni.' },
      { kind: 'item' as const, text: 'Transazioni: ordini, fatture, ricevute, spedizioni e pagamenti.' },
      { kind: 'item' as const, text: 'Social: notifiche dai social network (da Gmail).' },
      { kind: 'item' as const, text: 'Promozioni: messaggi di liste che parlano di sconti e offerte.' },
      { kind: 'item' as const, text: 'Aggiornamenti: liste e mittenti automatici.' },
      { kind: 'item' as const, text: 'Principale: tutto il resto.' },
      { kind: 'text' as const, text: 'Con Messaggio › Categorizza mittente scegli tu la categoria di un mittente.' },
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
      return <QuickOpenDialog title="Apri rapidamente" boxes={boxes} onPick={props.onOpenBox} onClose={onClose} />;
    case 'favorite':
      return (
        <QuickOpenDialog
          title="Aggiungi casella preferita"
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
          title="Personalizza la barra strumenti"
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
          title="Sostituzioni"
          toggles={[
            typing('spellcheck', 'Controlla l’ortografia'),
            typing('quotes', 'Virgolette smart'),
            typing('dashes', 'Trattini smart'),
            typing('links', 'Link smart'),
            typing('replacements', 'Sostituzione testo'),
            typing('lists', 'Elenchi smart'),
          ]}
          onClose={onClose}
        />
      );
    case 'categoryInfo':
      return <DocDialog title="Informazioni sulle categorie" sections={CATEGORY_HELP} onClose={onClose} />;
    case 'source':
      return <SourceDialog headersOnly={dialog.headersOnly} load={dialog.load} onClose={onClose} />;
    default:
      return null;
  }
};
