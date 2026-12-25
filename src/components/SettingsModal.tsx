import type { PhotoSource } from '../data/photoSources';
import type { LanguagePreference } from '../i18n';
import type { Updater } from '../hooks/useUpdater';
import type { SortKey } from '../utils/sortRows';
import type { Category, Priority } from '../utils/categories';
import type { TypingPrefs } from '../utils/substitutions';
import { WindowControls } from './WindowControls';
import React, { useEffect, useRef, useState } from 'react';
import { AppIcon } from './AppIcon';
import { MailAccount } from './AddAccountModal';
import { IconPack } from './SidebarIcon';
import { MailboxId, EmailMessage } from '../types';
import { McpServerConfig } from '../utils/mcpClient';
import { GeneralTab } from './settings/GeneralTab';
import type { SyncStatus } from '../hooks/useMailSync';
import { AccountsTab } from './settings/AccountsTab';
import { SignaturesTab } from './settings/SignaturesTab';
import { TemplatesTab } from './settings/TemplatesTab';
import type { MailTemplate } from '../utils/templates';
import { McpTab } from './settings/McpTab';
import { UpdatesTab } from './settings/UpdatesTab';
import { ComposeTab, FontsTab, ViewerTab } from './settings/AppearanceAndComposeTabs';

import { JunkTab, RulesTab } from './settings/RulesTab';
import { SecurityTab } from './settings/SecurityTab';
import type { Blocklists } from '../hooks/useBlocklists';
import { ContactsSettings } from './settings/ContactsSettings';
import type { Contact } from '../utils/mailBackend';
import type { MailRule, Reminder, SmartMailbox } from '../utils/rules';
import { t } from '../i18n';

export interface MailSignature {
  id: string;
  accountId: string | 'all';
  name: string;
  /** Testo semplice, sempre presente (anche come alternativa all'HTML). */
  content: string;
  /** Firma formattata, con immagini e HTML libero. */
  html?: string;
}

export interface MailSettings {
  language: LanguagePreference;
  checkFrequency: string;
  followUpSuggestions: boolean;
  mailDrop: boolean;
  boldUnread: boolean;
  darkMessages: boolean;
  /** Lo sfondo scelto a mano per il contenuto di singoli messaggi (`id` del messaggio → sfondo). */
  contentSchemes: Record<string, 'light' | 'dark'>;
  smartAddresses: boolean;
  previewLines: 0 | 1 | 2 | 3;
  newestOnTop: boolean;
  messageFont: string;
  monoFont: string;
  useMonoForPlain: boolean;
  colorQuotedText: boolean;
  composeFormat: 'rtf' | 'plain';
  undoSendDelay: string;
  threaded: boolean;
  rules: MailRule[];
  smartMailboxes: SmartMailbox[];
  vipSenders: string[];
  blockedSenders: string[];
  /** Mittenti di cui non si mette in dubbio l'identità. */
  trustedSenders: string[];
  /** Mittenti la cui posta arriva già letta. */
  autoReadSenders: string[];
  templates: MailTemplate[];
  junkFilter: boolean;
  /** Elenchi di siti malevoli attivi. */
  blocklists: string[];
  notifications: boolean;
  /** Cosa fa la chiusura della finestra; `ask` finché non si è scelto. */
  closeBehavior: 'ask' | 'tray' | 'quit';
  /** Vale solo per l'avvio all'accesso; lo legge anche il backend. */
  startMinimized: boolean;
  photoSource: PhotoSource;
  /** Le rubriche remote attive, per id dell'account. */
  addressBooks: Record<string, { url: string; username: string }>;
  contacts: Contact[];
  /** Destinatari tolti da «Destinatari precedenti»: indirizzo → quando. */
  forgottenRecipients: Record<string, number>;
  highlightThreads: boolean;
  favoritesBar: boolean;
  /** Priorità scelte qui, per messaggio. */
  priorities: Record<string, Priority>;
  notUrgent: Record<string, true>;
  /** Quando rispondendo si riallegano i file ricevuti. */
  replyAttachments: 'always' | 'never' | 'recipients' | 'ask';
  /** Cartelle che raggruppano le caselle smart. */
  smartFolders: { id: string; name: string }[];
  toolbarVisible: boolean;
  toolbarHidden: string[];
  columnLayout: boolean;
  sidePreview: boolean;
  showCategories: boolean;
  categoryOverrides: Record<string, Category>;
  priorityFirst: boolean;
  typing: TypingPrefs;
  /** Lingua del correttore quando non se ne riconosce una: `'app'` (quella dell'app) o un codice. */
  spellLanguage: string;
  focusMode: boolean;
  /** Criterio di ordinamento dell'elenco; il verso è `newestOnTop`. */
  sortBy: SortKey;
  /** Dettagli mostrati nelle righe dell'elenco. */
  listDateTime: boolean;
  listToCc: boolean;
  listSize: boolean;
  listPhoto: boolean;
  /** Caselle aggiunte ai Preferiti, oltre a quelle fisse. */
  favoriteMailboxes: MailboxId[];
  reminders: Record<string, Reminder>;
  linkPreviews: boolean;
  /** Le anteprime PDF sotto il messaggio sono aperte. */
  theme: 'system' | 'dark' | 'light';
  uiStyle: '12.7' | '27.2';
  windowControlsStyle: 'apple' | 'standard';
  /** Da che lato stanno i pulsanti della finestra; la ricerca passa dall'altro. */
  windowControlsSide: 'left' | 'right';
  menuBar: 'hover' | 'system';
  iconPack: IconPack;
  customIcons: Record<string, string>;
  /** Pacchetti in uso, fra quelli in archivio (`utils/packageStore`). */
  customIconPackId?: string;
  customFontId?: string;
  customFontName?: string;
  includeBetaUpdates: boolean;
  /** Anteprime PDF compresse (`utils/collapsedAttachments`). */
  collapsedPdfs?: string[];
  signatures: MailSignature[];
  defaultSignatureMode: string;
  signatureUseDefaultFont: boolean;
  signatureBeforeQuote: boolean;
  mcpServers: McpServerConfig[];
}

export const APP_VERSION = '0.0.34b';

export type PrefTab =
  | 'generali'
  | 'account'
  | 'indesiderata'
  | 'sicurezza'
  | 'font'
  | 'vista'
  | 'composizione'
  | 'firme'
  | 'modelli'
  | 'regole'
  | 'privacy'
  | 'mcp'
  | 'aggiornamenti';

const tabs = (): { id: PrefTab; label: string; icon: React.ReactNode }[] => [
  { id: 'generali', label: t('settings.general'), icon: <AppIcon id="settingsGeneral" size={24} strokeWidth={1.5} /> },
  { id: 'account', label: t('settings.accounts'), icon: <AppIcon id="settingsAccounts" size={24} strokeWidth={1.5} /> },
  { id: 'indesiderata', label: t('settings.junk'), icon: <AppIcon id="settingsJunk" size={24} strokeWidth={1.5} /> },
  { id: 'sicurezza', label: t('settings.security'), icon: <AppIcon id="settingsSecurity" size={24} strokeWidth={1.5} /> },
  { id: 'font', label: t('settings.fontsColors'), icon: (
      <AppIcon id="settingsFonts" size={24} strokeWidth={1.5}>
        <span className="settings-tab-aa">Aa</span>
      </AppIcon>
    ),
  },
  { id: 'vista', label: t('settings.viewing'), icon: <AppIcon id="settingsView" size={24} strokeWidth={1.5} /> },
  { id: 'composizione', label: t('settings.composing2'), icon: <AppIcon id="settingsCompose" size={24} strokeWidth={1.5} /> },
  { id: 'firme', label: t('settings.signatures'), icon: <AppIcon id="settingsSignatures" size={24} strokeWidth={1.5} /> },
  { id: 'modelli', label: t('settings.templates'), icon: <AppIcon id="settingsTemplates" size={24} strokeWidth={1.5} /> },
  { id: 'regole', label: t('settings.rules'), icon: <AppIcon id="settingsRules" size={24} strokeWidth={1.5} /> },
  { id: 'privacy', label: t('settings.privacy'), icon: <AppIcon id="settingsPrivacy" size={24} strokeWidth={1.5} /> },
  { id: 'mcp', label: t('settings.aiMcp'), icon: <AppIcon id="settingsMcp" size={24} strokeWidth={1.5} /> },
  { id: 'aggiornamenti', label: t('settings.updates'), icon: <AppIcon id="settingsUpdates" size={24} strokeWidth={1.5} /> },
];

/** Parole che la ricerca trova in ogni scheda, oltre al suo nome. */
const keywords = (): Record<PrefTab, string> => ({
  generali: t('settings.languageNewMessagesNotificationsAppearance'),
  account: t('settings.emailAddressIncomingOutgoingServer'),
  indesiderata: t('settings.spamJunkMailBlockedSenders'),
  sicurezza: t('settings.phishingMalwareScamMaliciousDangerous'),
  font: t('settings.fontMessageFixedWidthColor'),
  vista: t('settings.senderContactPhotosAvatarGravatar'),
  composizione: t('settings.messageFormatRichPlainText'),
  firme: t('settings.signatureQuotedText'),
  modelli: t('settings.replyTemplateCannedText'),
  regole: t('settings.ruleFilterMoveMarkAs'),
  privacy: t('settings.remoteContentIpAddress'),
  mcp: t('settings.artificialIntelligenceServerEndpointCommand'),
  aggiornamenti: t('settings.updateVersionBeta'),
});

const matches = (tab: ReturnType<typeof tabs>[number], needle: string) =>
  `${tab.label} ${keywords()[tab.id]}`.toLowerCase().includes(needle);

interface SettingsModalProps {
  settings: MailSettings;
  initialTab?: PrefTab;
  onChange: (next: MailSettings) => void;
  accounts: MailAccount[];
  /** Caselle in cui una regola può spostare. */
  moveTargets: { value: MailboxId; label: string }[];
  /** La posta, per contare ciò che una regola prenderebbe. */
  messages: EmailMessage[];
  onApplyRule: (rule: MailRule) => void;
  onOpenAddAccount: () => void;
  onRemoveAccount: (id: string) => void;
  onUpdateAccount: (account: MailAccount) => void;
  onResetData: () => void;
  syncStatus?: Record<string, SyncStatus>;
  onClose: () => void;
  updater: Updater;
  blocklists: Blocklists;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  settings,
  initialTab = 'generali',
  onChange,
  accounts,
  moveTargets,
  messages,
  onApplyRule,
  onOpenAddAccount,
  onRemoveAccount,
  onUpdateAccount,
  onResetData,
  syncStatus,
  onClose,
  updater,
  blocklists,
}) => {
  const [activeTab, setActiveTab] = useState<PrefTab>(initialTab);
  const currentTab = tabs().find((tab) => tab.id === activeTab)!;
  const [query, setQuery] = useState('');
  const needle = query.trim().toLowerCase();
  const bodyRef = useRef<HTMLDivElement>(null);

  // Segna nella scheda aperta le voci che contengono il testo cercato.
  useEffect(() => {
    bodyRef.current?.querySelectorAll('.settings-label, .settings-check > span, .settings-heading').forEach((el) => {
      el.classList.toggle('settings-hit', needle.length > 1 && el.textContent!.toLowerCase().includes(needle));
    });
  });

  const search = (next: string) => {
    setQuery(next);
    const n = next.trim().toLowerCase();
    const found = tabs().filter((tab) => matches(tab, n));
    if (n && found.length && !found.some((tab) => tab.id === activeTab)) setActiveTab(found[0].id);
  };

  return (
    <div className="compose-overlay" onClick={onClose}>
      <div className="settings-window" onClick={(e) => e.stopPropagation()}>
        <div className="settings-titlebar">
          <WindowControls variant={settings.windowControlsStyle} onAction={(a) => a !== 'maximize' && onClose()} />
          <div className="settings-title">{currentTab.label}</div>
          <div className="search-box settings-search">
            <AppIcon id="search" size={13} />
            <input type="text" placeholder={t('account.search')} value={query} onChange={(e) => search(e.target.value)} />
          </div>
        </div>

        <div className="settings-tabs">
          {tabs().map((tab) => (
            <button
              type="button"
              key={tab.id}
              aria-label={tab.label}
              title={tab.label}
              className={`settings-tab-btn ${activeTab === tab.id ? 'active' : ''} ${matches(tab, needle) ? '' : 'dim'}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        <div className={`settings-body pane-${activeTab}`} ref={bodyRef}>
          {activeTab === 'generali' && <GeneralTab settings={settings} onChange={onChange} onResetData={onResetData} />}
          {activeTab === 'account' && (
            <AccountsTab
              accounts={accounts}
              onOpenAddAccount={onOpenAddAccount}
              onRemoveAccount={onRemoveAccount}
              onUpdateAccount={onUpdateAccount}
              status={syncStatus}
            />
          )}
          {activeTab === 'vista' && <ViewerTab settings={settings} onChange={onChange} />}
          {activeTab === 'font' && <FontsTab settings={settings} onChange={onChange} />}
          {activeTab === 'composizione' && (
            <>
              <ComposeTab settings={settings} onChange={onChange} />
              <ContactsSettings settings={settings} accounts={accounts} onChange={onChange} />
            </>
          )}
          {activeTab === 'modelli' && <TemplatesTab settings={settings} onChange={onChange} />}
          {activeTab === 'firme' && (
            <SignaturesTab settings={settings} accounts={accounts} onChange={onChange} />
          )}
          {activeTab === 'mcp' && <McpTab settings={settings} onChange={onChange} />}
          {activeTab === 'aggiornamenti' && <UpdatesTab settings={settings} onChange={onChange} updater={updater} />}
          {activeTab === 'indesiderata' && <JunkTab settings={settings} onChange={onChange} />}
          {activeTab === 'sicurezza' && <SecurityTab lists={blocklists} />}
          {activeTab === 'regole' && (
            <RulesTab settings={settings} onChange={onChange} targets={moveTargets} messages={messages} onApply={onApplyRule} />
          )}
          {activeTab === 'privacy' && (
            <div className="settings-group">
              <div className="settings-row">
                <span className="settings-label">{t('settings.mailPrivacyProtection')}</span>
                <div className="settings-note">
                  {t('settings.remoteContentInMessagesIs')}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
