import { useState } from 'react';
import type { MailAccount } from '../components/AddAccountModal';
import type { ExtendedDialog } from '../components/ExtendedDialogs';
import type { MailSettings } from '../components/SettingsModal';
import type { Prompt } from '../components/PromptDialog';
import type { Attachment, EmailMessage, MailboxId, MailFolder } from '../types';
import { fromRemote } from '../utils/attachments';
import { CATEGORIES, Category, Priority, withPriority } from '../utils/categories';
import { emlAttachment } from '../utils/forward';
import type { FindCommand } from '../components/FindBar';
import {
  backendAvailable,
  MailDelta,
  mailSource,
  openMessageWindow,
  rebuildMailbox,
  redirectMail,
  stripAttachments,
} from '../utils/mailBackend';
import type { Commands } from '../utils/menu';
import { addressKey, reminderKey } from '../utils/rules';
import { speak, stop } from '../utils/speech';
import { suggestMailbox } from '../utils/suggest';
import type { TypingPrefs } from '../utils/substitutions';
import { useHistory, Place } from './useHistory';
import { useTabs } from './useTabs';
import { t } from '../i18n';

interface Params {
  composing: boolean;
  /** Il messaggio aperto, anche mentre si scrive. */
  selected: EmailMessage | null;
  messages: EmailMessage[];
  /** La conversazione del messaggio aperto, in tutte le caselle. */
  related: EmailMessage[];
  settings: MailSettings;
  setSettings: React.Dispatch<React.SetStateAction<MailSettings>>;
  accounts: MailAccount[];
  folders: Record<string, MailFolder[]>;
  place: Place;
  go: (place: Place) => void;
  category: Category | null;
  setCategory: (category: Category | null) => void;
  toggleFavorite: (box: MailboxId) => void;
  setError: (message: string) => void;
  setPrompt: (prompt: Prompt) => void;
  applyDelta: (delta: MailDelta) => void;
  runActivity: (title: string, total?: number) => void;
  forward: (msg: EmailMessage, extra?: Attachment[]) => void;
  moveRow: (msg: EmailMessage, target: MailboxId) => void;
  openHere: (msg: EmailMessage) => void;
}

const emit = (name: string, detail: unknown) =>
  window.dispatchEvent(new CustomEvent(name, { detail }));
const errorText = (err: unknown) => (err instanceof Error ? err.message : String(err));

/** I comandi dei menu per lettura, organizzazione e aspetto, con le finestre che aprono. */
export function useExtendedCommands(p: Params) {
  const { settings, setSettings, accounts } = p;
  const [dialog, setDialog] = useState<ExtendedDialog | null>(null);
  const history = useHistory(p.place, p.go);
  const tabs = useTabs(p.place, p.go);

  const msg = p.composing ? null : p.selected;
  const account = accounts.find((a) => a.id === msg?.accountId && !a.demo);
  const online = account && msg?.folder && backendAvailable() ? account : undefined;
  const boxAccounts = accounts.filter(
    (a) => !a.demo && a.accountType !== 'POP' && (!p.place.accountId || a.id === p.place.accountId)
  );
  const own = p.folders[msg?.accountId ?? ''] ?? [];
  const suggested = msg
    ? suggestMailbox(msg, p.messages, [
        'archive',
        ...own.filter((f) => !f.kind && f.selectable).map((f) => f.mailbox),
      ])
    : null;

  const set = <K extends keyof MailSettings>(key: K, value: MailSettings[K]) =>
    setSettings((s) => ({ ...s, [key]: value }));
  const flip = (key: 'highlightThreads' | 'favoritesBar' | 'toolbarVisible' | 'columnLayout' | 'sidePreview'
    | 'showCategories' | 'priorityFirst' | 'focusMode') => () =>
    setSettings((s) => ({ ...s, [key]: !s[key] }));
  const flipTyping = (key: keyof TypingPrefs) => () =>
    setSettings((s) => ({ ...s, typing: { ...s.typing, [key]: !s.typing[key] } }));
  const priority = (value: Priority) => () =>
    p.composing
      ? emit('mail-compose', `priority_${value}`)
      : msg && setSettings((s) => ({ ...s, priorities: { ...s.priorities, [reminderKey(msg)]: value } }));
  const find = (command: FindCommand) => msg && (() => emit('mail-find', command));
  const show = (next: ExtendedDialog) => () => setDialog(next);

  const openInWindow = () => {
    if (!msg) return;
    if (!backendAvailable()) return p.openHere(msg);
    openMessageWindow(msg.subject, {
      message: withPriority(msg, settings.priorities),
      account: account ?? null,
      theme: settings.theme,
      darkMessages: settings.darkMessages,
      language: settings.language,
      trustedSenders: settings.trustedSenders,
    }).catch((err) => p.setError(errorText(err)));
  };

  const redirectMessage = (msg: EmailMessage) => {
    const online = accounts.find((a) => a.id === msg.accountId && !a.demo);
    if (!online || !msg.folder || !backendAvailable()) return;
    p.setPrompt({
      title: `Reindirizza “${msg.subject}”`,
      message: 'Il messaggio riparte com’è, con il mittente originale. Separa gli indirizzi con la virgola.',
      input: '',
      confirmLabel: 'Reindirizza',
      onConfirm: (value) => {
        const to = value.split(',').map((a) => a.trim()).filter(Boolean);
        p.runActivity('Reindirizzo il messaggio…', 2);
        redirectMail(online, msg.id, to).catch((err) => p.setError(errorText(err)));
      },
    });
  };

  const redirect = () => {
    if (msg) redirectMessage(msg);
  };

  const strip = () => {
    if (!msg || !online) return;
    p.setPrompt({
      title: 'Rimuovere gli allegati?',
      message:
        'Gli allegati vengono tolti anche dal server e non si possono recuperare. Su Gmail una copia può restare in “Tutti i messaggi”.',
      confirmLabel: 'Rimuovi',
      onConfirm: () => {
        p.runActivity('Rimuovo gli allegati…', 2);
        stripAttachments(online, msg.id).then(p.applyDelta, (err) => p.setError(errorText(err)));
      },
    });
  };

  const newSmartFolder = () =>
    p.setPrompt({
      title: 'Nuova cartella di caselle smart',
      input: '',
      confirmLabel: 'Crea',
      onConfirm: (name) =>
        setSettings((s) => ({
          ...s,
          smartFolders: [...s.smartFolders, { id: `${Date.now()}`, name: name.trim() }],
        })),
    });

  const readAloud = () => {
    const text = window.getSelection()?.toString().trim() || (p.selected ? `${p.selected.subject}. ${p.selected.body}` : '');
    if (text) speak(text).catch((err) => p.setError(errorText(err)));
  };

  const commands: Commands = {
    newTab: tabs.add,
    openMessage: msg && openInWindow,
    addSelected: p.composing && p.selected?.folder && backendAvailable() &&
      (() => {
        const source = accounts.find((a) => a.id === p.selected!.accountId);
        if (!source || source.demo) return;
        emlAttachment(source, p.selected!).then(
          (attachment) => emit('mail-attach', attachment),
          (err) => p.setError(errorText(err))
        );
      }),
    attachAlways: () => set('replyAttachments', 'always'),
    attachNever: () => set('replyAttachments', 'never'),
    attachRecipients: () => set('replyAttachments', 'recipients'),
    attachAsk: () => set('replyAttachments', 'ask'),

    find: find('open'),
    findNext: find('next'),
    findPrevious: find('previous'),
    findSelection: find('useSelection'),
    jumpSelection: find('jumpSelection'),
    jumpStart: find('jumpStart'),

    spellcheck: flipTyping('spellcheck'),
    smartQuotes: flipTyping('quotes'),
    smartLists: flipTyping('lists'),
    smartDashes: flipTyping('dashes'),
    smartLinks: flipTyping('links'),
    textReplacement: flipTyping('replacements'),
    substitutions: show({ kind: 'substitutions' }),
    speakStart: p.selected && readAloud,
    speakStop: () => void stop(),

    back: !p.composing && history.back,
    forwardNav: !p.composing && history.forward,
    focusMode: flip('focusMode'),
    columnLayout: flip('columnLayout'),
    sidePreview: settings.columnLayout && flip('sidePreview'),
    showCategories: flip('showCategories'),
    priorityFirst: flip('priorityFirst'),
    categoryInfo: show({ kind: 'categoryInfo' }),
    highlightThreads: flip('highlightThreads'),
    expandThreads: msg && (() => emit('mail-thread', true)),
    collapseThreads: msg && (() => emit('mail-thread', false)),
    toolbarVisible: flip('toolbarVisible'),
    customizeToolbar: show({ kind: 'toolbar' }),
    favoritesBar: flip('favoritesBar'),
    headers: online && msg && show({ kind: 'source', headersOnly: true, load: () => mailSource(online, msg.id) }),
    source: online && msg && show({ kind: 'source', headersOnly: false, load: () => mailSource(online, msg.id) }),
    related: msg && p.related.length > 1 && show({ kind: 'related' }),

    addFavorite: show({ kind: 'favorite' }),
    newSmartFolder,
    quickOpen: show({ kind: 'quickOpen' }),
    cat_all: settings.showCategories && (() => p.setCategory(null)),
    rebuild: boxAccounts.length > 0 && backendAvailable() &&
      (() => {
        p.runActivity('Ricostruisco la casella…', 2);
        boxAccounts.forEach((a) =>
          rebuildMailbox(a, p.place.mailbox).catch((err) => p.setError(errorText(err)))
        );
      }),

    forwardOriginal: msg && online &&
      (() => {
        emlAttachment(online, msg).then(
          (attachment) => p.forward(msg, [attachment]),
          (err) => p.setError(errorText(err))
        );
      }),
    redirect: msg && online && redirect,
    priorityLow: (p.composing || msg) && priority('low'),
    priorityNormal: (p.composing || msg) && priority('normal'),
    priorityHigh: (p.composing || msg) && priority('high'),
    suggested: msg && suggested && (() => p.moveRow(msg, suggested)),
    notUrgent: msg &&
      (() => setSettings((s) => ({ ...s, notUrgent: { ...s.notUrgent, [reminderKey(msg)]: true } }))),
    stripAttachments: msg && online && msg.attachments?.length && !msg.pgp && strip,
  };

  CATEGORIES.forEach(({ id }) => {
    commands[`cat_${id}`] = settings.showCategories && (() => p.setCategory(id));
    commands[`sender_${id}`] = msg &&
      (() =>
        setSettings((s) => ({
          ...s,
          categoryOverrides: { ...s.categoryOverrides, [addressKey(msg.fromEmail)]: id },
        })));
  });

  const { typing } = settings;
  const checked = [
    settings.replyAttachments === 'always' && 'attachAlways',
    settings.replyAttachments === 'never' && 'attachNever',
    settings.replyAttachments === 'recipients' && 'attachRecipients',
    settings.replyAttachments === 'ask' && 'attachAsk',
    typing.spellcheck && 'spellcheck',
    typing.quotes && 'smartQuotes',
    typing.lists && 'smartLists',
    typing.dashes && 'smartDashes',
    typing.links && 'smartLinks',
    typing.replacements && 'textReplacement',
    settings.focusMode && 'focusMode',
    settings.columnLayout && 'columnLayout',
    settings.sidePreview && 'sidePreview',
    settings.showCategories && 'showCategories',
    settings.priorityFirst && 'priorityFirst',
    settings.highlightThreads && 'highlightThreads',
    settings.toolbarVisible && 'toolbarVisible',
    settings.favoritesBar && 'favoritesBar',
    settings.showCategories && `cat_${p.category ?? 'all'}`,
  ].filter((id): id is string => Boolean(id));

  // Il nome della casella suggerita si legge già nel menu.
  const suggestedName =
    suggested === 'archive' ? t('box.archive') : own.find((f) => f.mailbox === suggested)?.path;
  const labels: Record<string, string> = suggestedName
    ? { suggested: t('menu.moveToSuggestedNamed', { name: suggestedName }) }
    : {};

  return { commands, checked, labels, tabs, dialog, setDialog, redirectMessage };
}
