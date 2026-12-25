import React, { useState } from 'react';
import { AppIcon } from './AppIcon';
import { mailboxes } from '../data/mailboxes';
import { EmailMessage, MailboxId, MailboxItem, MailFolder } from '../types';
import { MailAccount } from './AddAccountModal';
import { useControlsSide, WindowControls } from './WindowControls';
import { ActivityState } from '../hooks/useActivity';
import { IconPack, SidebarIcon } from './SidebarIcon';
import { t } from '../i18n';

interface SidebarProps {
  accounts: MailAccount[];
  messages: EmailMessage[];
  unreadCounts: Record<string, number>;
  activeMailbox: MailboxId;
  activeAccountId: string | null;
  windowControlsStyle: 'apple' | 'standard';
  iconPack: IconPack;
  customIcons?: Record<string, string>;
  activity: ActivityState | null;
  onWindowControl: (action: 'close' | 'minimize' | 'maximize') => void;
  onOpenAddressBook: () => void;
  addressBookOpen: boolean;
  onCollapseSidebar: () => void;
  onSelectMailbox: (mailbox: MailboxId, accountId: string | null) => void;
  folders: Record<string, MailFolder[]>;
  onNewFolder: (accountId: string) => void;
  onSectionContextMenu: (e: React.MouseEvent, label: string, onClick: () => void) => void;
  /** Messaggi in attesa di partire: la casella compare solo se ce ne sono. */
  outboxCount: number;
  smartMailboxes: { id: string; name: string }[];
  onNewSmartMailbox: () => void;
  /** Cartelle di caselle smart, mostrate sotto le altre. */
  smartFolders?: React.ReactNode;
  /** Caselle aggiunte dall'utente ai Preferiti. */
  extraFavorites: MailboxItem[];
  /** Assente se la casella aperta non si può aggiungere ai Preferiti. */
  onAddFavorite?: () => void;
  onMailboxContextMenu: (e: React.MouseEvent, boxId: MailboxId, accountId: string | null) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  accounts,
  messages,
  unreadCounts,
  activeMailbox,
  activeAccountId,
  windowControlsStyle,
  iconPack,
  customIcons,
  activity,
  onWindowControl,
  onOpenAddressBook,
  addressBookOpen,
  onCollapseSidebar,
  onSelectMailbox,
  folders,
  onNewFolder,
  onSectionContextMenu,
  outboxCount,
  smartMailboxes,
  onNewSmartMailbox,
  smartFolders,
  extraFavorites,
  onAddFavorite,
  onMailboxContextMenu,
}) => {
  const side = useControlsSide();
  const [collapsedSections, setCollapsedSections] = useState<Record<string, boolean>>({});
  const [inboxExpanded, setInboxExpanded] = useState(false);

  const toggleSection = (key: string) => {
    setCollapsedSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const renderSection = (
    section: 'favorites' | 'icloud' | 'smart',
    title: string,
    accountId: string | null = null
  ) => {
    const sectionKey = `${section}-${accountId ?? 'root'}`;
    const isCollapsed = Boolean(collapsedSections[sectionKey]);
    const boxes =
      section === 'icloud'
        ? mailboxes().filter((b) => b.id === 'inbox' || b.section === 'icloud')
        : section === 'smart'
        ? [
            ...mailboxes().filter((b) => b.section === section),
            ...smartMailboxes.map((b) => ({
              id: `smart:${b.id}` as const,
              label: b.name,
              section,
            })),
          ]
        : [...mailboxes().filter((b) => b.section === section), ...extraFavorites];

    return (
      <div className="sidebar-section">
        <div
          className="sidebar-section-header"
          onClick={() => toggleSection(sectionKey)}
          onContextMenu={(e) => {
            if (accountId) onSectionContextMenu(e, t('mailbox.new'), () => onNewFolder(accountId));
            else if (section === 'smart')
              onSectionContextMenu(e, t('smart.new'), onNewSmartMailbox);
            else if (onAddFavorite)
              onSectionContextMenu(e, t('sidebar.addFavoriteBox'), onAddFavorite);
          }}
        >
          <span className="sidebar-section-title">{title}</span>
          <div className="sidebar-section-actions" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="sidebar-hover-btn"
              title={
                section === 'smart'
                  ? t('smart.new')
                  : section === 'favorites'
                  ? t('mailbox.addFavorite')
                  : t('mailbox.new')
              }
              onClick={() =>
                accountId
                  ? onNewFolder(accountId)
                  : section === 'smart'
                  ? onNewSmartMailbox()
                  : onAddFavorite?.()
              }
              disabled={section === 'favorites' && !onAddFavorite}
            >
              <AppIcon id="plus" size={12} />
            </button>
            <button
              type="button"
              className="sidebar-hover-btn"
              title={isCollapsed ? t('sidebar.show') : t('sidebar.hide')}
              onClick={() => toggleSection(sectionKey)}
            >
              {isCollapsed ? <AppIcon id="chevronRight" size={12} /> : <AppIcon id="chevronDown" size={12} />}
            </button>
          </div>
        </div>

        {!isCollapsed &&
          boxes.map((box) => {
            const isActive =
              activeMailbox === box.id &&
              (accountId ? activeAccountId === accountId : activeAccountId === null);
            const count = accountId
              ? messages.filter(
                  (m) => m.unread && m.mailbox === box.id && m.accountId === accountId
                ).length
              : unreadCounts[box.id] || 0;
            const isUnifiedInbox =
              section === 'favorites' && box.id === 'inbox' && accounts.length > 1;

            return (
              <React.Fragment key={`${accountId ?? 'all'}-${box.id}`}>
                <div
                  className={`sidebar-item ${isActive ? 'active' : ''}`}
                  onClick={() => onSelectMailbox(box.id, accountId)}
                  onContextMenu={(e) => onMailboxContextMenu(e, box.id, accountId)}
                >
                  {isUnifiedInbox && (
                    <button
                      type="button"
                      className="sidebar-disclosure-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        setInboxExpanded((v) => !v);
                      }}
                      title={inboxExpanded ? t('sidebar.collapse') : t('sidebar.expand')}
                    >
                      {inboxExpanded ? <AppIcon id="chevronDown" size={11} /> : <AppIcon id="chevronRight" size={11} />}
                    </button>
                  )}
                  {box.id.startsWith('folder:') ? (
                    <span className="sidebar-icon-vector" aria-hidden="true">
                      <AppIcon id="folder" size={15} />
                    </span>
                  ) : (
                    <SidebarIcon
                      box={box.id.startsWith('smart:') ? { ...box, id: 'smart_today' } : box}
                      isActive={isActive}
                      pack={iconPack}
                      customIcons={customIcons}
                    />
                  )}
                  <span className="sidebar-item-label">{box.label}</span>
                  <button
                    type="button"
                    className="sidebar-item-more"
                    title={t('sidebar.boxOptions')}
                    onClick={(e) => {
                      e.stopPropagation();
                      onMailboxContextMenu(e, box.id, accountId);
                    }}
                  >
                    <AppIcon id="more" size={13} />
                  </button>
                  {count > 0 && <span className="sidebar-badge">{count}</span>}
                </div>

                {isUnifiedInbox &&
                  inboxExpanded &&
                  accounts.map((acc) => {
                    const subActive = activeMailbox === 'inbox' && activeAccountId === acc.id;
                    const subCount = messages.filter(
                      (m) => m.unread && m.mailbox === 'inbox' && m.accountId === acc.id
                    ).length;
                    return (
                      <div
                        key={`sub-${acc.id}`}
                        className={`sidebar-item sidebar-subitem ${subActive ? 'active' : ''}`}
                        onClick={() => onSelectMailbox('inbox', acc.id)}
                        onContextMenu={(e) => onMailboxContextMenu(e, 'inbox', acc.id)}
                      >
                        <SidebarIcon
                          box={box}
                          isActive={subActive}
                          pack={iconPack}
                          customIcons={customIcons}
                        />
                        <span className="sidebar-item-label">{acc.description}</span>
                        {subCount > 0 && <span className="sidebar-badge">{subCount}</span>}
                      </div>
                    );
                  })}
              </React.Fragment>
            );
          })}

        {!isCollapsed &&
          accountId &&
          (folders[accountId] ?? [])
            .filter((f) => !f.kind && f.selectable)
            .sort((a, b) => a.path.localeCompare(b.path))
            .map((folder, _, listed) => {
              const parts = folder.path.split('/');
              // Si rientra solo sotto le cartelle madri elencate qui: INBOX/Templates resta al primo livello.
              const depth = listed.filter((f) => folder.path.startsWith(`${f.path}/`)).length;
              const count = messages.filter((m) => m.unread && m.mailbox === folder.mailbox).length;
              return (
                <div
                  key={folder.mailbox}
                  className={`sidebar-item ${activeMailbox === folder.mailbox ? 'active' : ''}`}
                  style={{ paddingInlineStart: 13 + depth * 12 }}
                  title={folder.path}
                  onClick={() => onSelectMailbox(folder.mailbox, accountId)}
                  onContextMenu={(e) => onMailboxContextMenu(e, folder.mailbox, accountId)}
                >
                  <span className="sidebar-icon-vector" aria-hidden="true">
                    <AppIcon id="folder" size={15} />
                  </span>
                  <span className="sidebar-item-label">{parts[parts.length - 1]}</span>
                  <button
                    type="button"
                    className="sidebar-item-more"
                    title={t('sidebar.boxOptions')}
                    onClick={(e) => {
                      e.stopPropagation();
                      onMailboxContextMenu(e, folder.mailbox, accountId);
                    }}
                  >
                    <AppIcon id="more" size={13} />
                  </button>
                  {count > 0 && <span className="sidebar-badge">{count}</span>}
                </div>
              );
            })}
      </div>
    );
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-titlebar" data-tauri-drag-region>
        {side === 'left' && <WindowControls variant={windowControlsStyle} onAction={onWindowControl} />}
        <button
          className="glass-circle-btn"
          onClick={onCollapseSidebar}
          title={t('sidebar.hideSidebar')}
        >
          <AppIcon id="sidebar" size={15} />
        </button>
      </div>
      <div className="sidebar-scroll">
        {renderSection('favorites', t('sidebar.favorites'))}
        {outboxCount > 0 && (
          <div className="sidebar-section">
            <div
              className={`sidebar-item ${activeMailbox === 'outbox' ? 'active' : ''}`}
              onClick={() => onSelectMailbox('outbox', null)}
            >
              <span className="sidebar-icon-vector" aria-hidden="true">
                <AppIcon id="outbox" size={15} />
              </span>
              <span className="sidebar-item-label">{t('box.outbox')}</span>
              <span className="sidebar-badge">{outboxCount}</span>
            </div>
          </div>
        )}
        {renderSection('smart', t('smart.section'))}
        {smartFolders}
        {accounts.map((acc) => (
          <React.Fragment key={acc.id}>
            {renderSection('icloud', acc.description, acc.id)}
          </React.Fragment>
        ))}
      </div>
      {activity && (
        <div className="sidebar-activity">
          <div className="activity-track">
            <div
              className="activity-fill"
              style={{ width: `${Math.round((activity.current / activity.total) * 100)}%` }}
            />
          </div>
          <div className="activity-title">{activity.title}</div>
          <div className="activity-subtitle">
            {t('sidebar.progress', { current: activity.current, total: activity.total })}
          </div>
        </div>
      )}
      <div className="sidebar-footer">
        <button
          type="button"
          className={`sidebar-item ${addressBookOpen ? 'active' : ''}`}
          onClick={onOpenAddressBook}
        >
          <span className="sidebar-icon-vector" aria-hidden="true">
            <AppIcon id="addressBook" size={15} />
          </span>
          <span className="sidebar-item-label">{t('sidebar.addressBook')}</span>
        </button>
      </div>
    </aside>
  );
};
