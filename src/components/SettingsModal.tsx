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
  linkPreviews: boolean;
  theme: 'system' | 'dark' | 'light';
  windowControlsStyle: 'apple' | 'standard';
  iconPack: IconPack;
  customIcons: Partial<Record<MailboxId, string>>;
  customFontName?: string;
  includeBetaUpdates: boolean;
  signatures: MailSignature[];
  defaultSignatureMode: string;
  signatureUseDefaultFont: boolean;
  signatureBeforeQuote: boolean;
  mcpServers: McpServerConfig[];
}

export const APP_VERSION = '0.0.4b';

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
  onOpenAddAccount: () => void;
  onRemoveAccount: (id: string) => void;
  onResetData: () => void;
  syncStatus?: Record<string, SyncStatus>;
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  settings,
  initialTab = 'generali',
  onChange,
  accounts,
  onOpenAddAccount,
  onRemoveAccount,
  onResetData,
  syncStatus,
  onClose,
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
              status={syncStatus}
            />
          )}
          {activeTab === 'vista' && <ViewerTab settings={settings} onChange={onChange} />}
          {activeTab === 'font' && <FontsTab settings={settings} onChange={onChange} />}
          {activeTab === 'composizione' && <ComposeTab settings={settings} onChange={onChange} />}
          {activeTab === 'firme' && (
            <SignaturesTab settings={settings} accounts={accounts} onChange={onChange} />
          )}
          {activeTab === 'mcp' && <McpTab settings={settings} onChange={onChange} />}
          {activeTab === 'aggiornamenti' && <UpdatesTab settings={settings} onChange={onChange} />}
          {(activeTab === 'indesiderata' ||
            activeTab === 'regole' ||
            activeTab === 'privacy') && (
            <div className="settings-group">
              <div style={{ color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                {activeTab === 'indesiderata' &&
                  'Il filtro automatico della posta indesiderata non è ancora disponibile. Puoi spostare i messaggi in Indesiderata a mano.'}
                {activeTab === 'regole' &&
                  'Nessuna regola personalizzata attiva. Puoi creare regole per spostare o contrassegnare i messaggi.'}
                {activeTab === 'privacy' &&
                  'Le protezioni della privacy (indirizzo IP nascosto, blocco dei contenuti remoti) non sono ancora disponibili.'}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
