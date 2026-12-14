import type { Updater } from '../hooks/useUpdater';
import type { SortKey } from '../utils/sortRows';
import type { Category, Priority } from '../utils/categories';
import type { TypingPrefs } from '../utils/substitutions';
import React, { useState } from 'react';
import {
  AtSign,
  Bot,
  Eye,
  FileSignature,
  Filter,
  Lock,
  PenLine,
  RefreshCw,
  Settings,
  ShieldAlert,
  Type,
} from 'lucide-react';
import { MailAccount } from './AddAccountModal';
import { IconPack } from './SidebarIcon';
import { MailboxId } from '../types';
import { McpServerConfig } from '../utils/mcpClient';
import { GeneralTab } from './settings/GeneralTab';
import type { SyncStatus } from '../hooks/useMailSync';
import { AccountsTab } from './settings/AccountsTab';
import { SignaturesTab } from './settings/SignaturesTab';
import { McpTab } from './settings/McpTab';
import { UpdatesTab } from './settings/UpdatesTab';
import { ComposeTab, FontsTab, ViewerTab } from './settings/AppearanceAndComposeTabs';

import { JunkTab, RulesTab } from './settings/RulesTab';
import { ContactsSettings } from './settings/ContactsSettings';
import type { Contact } from '../utils/mailBackend';
import type { MailRule, Reminder, SmartMailbox } from '../utils/rules';

export interface MailSignature {
  id: string;
  accountId: string | 'all';
  name: string;
  content: string;
}

export interface MailSettings {
  checkFrequency: string;
  followUpSuggestions: boolean;
  mailDrop: boolean;
  boldUnread: boolean;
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
  junkFilter: boolean;
  notifications: boolean;
  cardDav: { url: string; username: string };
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
  menuBar: 'hover' | 'system';
  iconPack: IconPack;
  customIcons: Partial<Record<MailboxId, string>>;
  customFontName?: string;
  includeBetaUpdates: boolean;
  pdfCollapsed: boolean;
  signatures: MailSignature[];
  defaultSignatureMode: string;
  signatureUseDefaultFont: boolean;
  signatureBeforeQuote: boolean;
  mcpServers: McpServerConfig[];
}

export const APP_VERSION = '0.0.11b';

export type PrefTab =
  | 'generali'
  | 'account'
  | 'indesiderata'
  | 'font'
  | 'vista'
  | 'composizione'
  | 'firme'
  | 'regole'
  | 'privacy'
  | 'mcp'
  | 'aggiornamenti';

const TABS: { id: PrefTab; label: string; icon: React.ReactNode }[] = [
  { id: 'generali', label: 'Generali', icon: <Settings size={18} /> },
  { id: 'account', label: 'Account', icon: <AtSign size={18} /> },
  { id: 'indesiderata', label: 'Indesiderata', icon: <ShieldAlert size={18} /> },
  { id: 'font', label: 'Font e colori', icon: <Type size={18} /> },
  { id: 'vista', label: 'Vista', icon: <Eye size={18} /> },
  { id: 'composizione', label: 'Composizione', icon: <PenLine size={18} /> },
  { id: 'firme', label: 'Firme', icon: <FileSignature size={18} /> },
  { id: 'regole', label: 'Regole', icon: <Filter size={18} /> },
  { id: 'privacy', label: 'Privacy', icon: <Lock size={18} /> },
  { id: 'mcp', label: 'IA / MCP', icon: <Bot size={18} /> },
  { id: 'aggiornamenti', label: 'Aggiornamenti', icon: <RefreshCw size={18} /> },
];

interface SettingsModalProps {
  settings: MailSettings;
  initialTab?: PrefTab;
  onChange: (next: MailSettings) => void;
  accounts: MailAccount[];
  /** Caselle in cui una regola può spostare. */
  moveTargets: { value: MailboxId; label: string }[];
  onOpenAddAccount: () => void;
  onRemoveAccount: (id: string) => void;
  onUpdateAccount: (account: MailAccount) => void;
  onResetData: () => void;
  syncStatus?: Record<string, SyncStatus>;
  onClose: () => void;
  updater: Updater;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  settings,
  initialTab = 'generali',
  onChange,
  accounts,
  moveTargets,
  onOpenAddAccount,
  onRemoveAccount,
  onUpdateAccount,
  onResetData,
  syncStatus,
  onClose,
  updater,
}) => {
  const [activeTab, setActiveTab] = useState<PrefTab>(initialTab);
  const currentTab = TABS.find((t) => t.id === activeTab)!;

  return (
    <div className="compose-overlay" onClick={onClose}>
      <div className="settings-window" onClick={(e) => e.stopPropagation()}>
        <div className="settings-titlebar">
          <div className="traffic-lights">
            <button className="traffic-btn traffic-close" onClick={onClose} title="Chiudi" />
            <button className="traffic-btn traffic-min" onClick={onClose} title="Riduci" />
            <button className="traffic-btn traffic-max" title="Espandi" />
          </div>
          <div className="settings-title">{currentTab.label}</div>
          <div style={{ width: 52 }} />
        </div>

        <div className="settings-tabs">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              className={`settings-tab-btn ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        <div className="settings-body">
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
              <ContactsSettings settings={settings} onChange={onChange} />
            </>
          )}
          {activeTab === 'firme' && (
            <SignaturesTab settings={settings} accounts={accounts} onChange={onChange} />
          )}
          {activeTab === 'mcp' && <McpTab settings={settings} onChange={onChange} />}
          {activeTab === 'aggiornamenti' && <UpdatesTab settings={settings} onChange={onChange} updater={updater} />}
          {activeTab === 'indesiderata' && <JunkTab settings={settings} onChange={onChange} />}
          {activeTab === 'regole' && (
            <RulesTab settings={settings} onChange={onChange} targets={moveTargets} />
          )}
          {activeTab === 'privacy' && (
            <div className="settings-group">
              <div style={{ color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                I contenuti remoti dei messaggi sono bloccati finché non scegli di caricarli.
                Nascondere l’indirizzo IP non è ancora possibile.
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
