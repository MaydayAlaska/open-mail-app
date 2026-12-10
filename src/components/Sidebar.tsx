import React, { useState } from 'react';
import { ChevronDown, ChevronRight, MoreHorizontal, PanelLeft, Plus } from 'lucide-react';
import { MAILBOXES } from '../data/mockMail';
import { EmailMessage, MailboxId } from '../types';
import { MailAccount } from './AddAccountModal';
import { WindowControls } from './WindowControls';
import { ActivityState } from '../hooks/useActivity';

interface SidebarProps {
  accounts: MailAccount[];
  messages: EmailMessage[];
  unreadCounts: Record<string, number>;
  activeMailbox: MailboxId;
  activeAccountId: string | null;
  windowControlsStyle: 'apple' | 'standard';
  activity: ActivityState | null;
  onWindowControl: (action: 'close' | 'minimize' | 'maximize') => void;
  onCollapseSidebar: () => void;
  onSelectMailbox: (mailbox: MailboxId, accountId: string | null) => void;
  onMailboxContextMenu: (e: React.MouseEvent, boxId: MailboxId) => void;
  onRunActivity: (title: string, total?: number) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  accounts,
  messages,
  unreadCounts,
  activeMailbox,
  activeAccountId,
  windowControlsStyle,
  activity,
  onWindowControl,
  onCollapseSidebar,
  onSelectMailbox,
  onMailboxContextMenu,
  onRunActivity,
}) => {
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
        ? MAILBOXES.filter((b) => b.id === 'inbox' || b.section === 'icloud')
        : MAILBOXES.filter((b) => b.section === section);

    return (
      <div className="sidebar-section">
        <div className="sidebar-section-header" onClick={() => toggleSection(sectionKey)}>
          <span className="sidebar-section-title">{title}</span>
          <div className="sidebar-section-actions" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="sidebar-hover-btn"
              title={
                section === 'smart'
                  ? 'Nuova casella smart…'
                  : section === 'favorites'
                  ? 'Aggiungi ai preferiti'
                  : 'Nuova casella…'
              }
              onClick={() => onRunActivity('Creo nuova casella…', 2)}
            >
              <Plus size={12} />
            </button>
            <button
              type="button"
              className="sidebar-hover-btn"
              title={isCollapsed ? 'Mostra' : 'Nascondi'}
              onClick={() => toggleSection(sectionKey)}
            >
              {isCollapsed ? <ChevronRight size={12} /> : <ChevronDown size={12} />}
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
                  onContextMenu={(e) => onMailboxContextMenu(e, box.id)}
                >
                  {isUnifiedInbox && (
                    <button
                      type="button"
                      className="sidebar-disclosure-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        setInboxExpanded((v) => !v);
                      }}
                      title={inboxExpanded ? 'Comprimi' : 'Espandi'}
                    >
                      {inboxExpanded ? <ChevronDown size={11} /> : <ChevronRight size={11} />}
                    </button>
                  )}
                  <span
                    className="sidebar-icon-mask"
                    style={{
                      WebkitMaskImage: `url(${isActive ? box.iconSelected : box.icon})`,
                      maskImage: `url(${isActive ? box.iconSelected : box.icon})`,
                    }}
                    aria-hidden="true"
                  />
                  <span className="sidebar-item-label">{box.label}</span>
                  <button
                    type="button"
                    className="sidebar-item-more"
                    title="Opzioni casella"
                    onClick={(e) => {
                      e.stopPropagation();
                      onMailboxContextMenu(e, box.id);
                    }}
                  >
                    <MoreHorizontal size={13} />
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
                        onContextMenu={(e) => onMailboxContextMenu(e, 'inbox')}
                      >
                        <span
                          className="sidebar-icon-mask"
                          style={{
                            WebkitMaskImage: `url(${subActive ? box.iconSelected : box.icon})`,
                            maskImage: `url(${subActive ? box.iconSelected : box.icon})`,
                          }}
                          aria-hidden="true"
                        />
                        <span className="sidebar-item-label">{acc.description}</span>
                        {subCount > 0 && <span className="sidebar-badge">{subCount}</span>}
                      </div>
                    );
                  })}
              </React.Fragment>
            );
          })}
      </div>
    );
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-titlebar" data-tauri-drag-region>
        <WindowControls variant={windowControlsStyle} onAction={onWindowControl} />
        <button
          className="glass-circle-btn"
          onClick={onCollapseSidebar}
          title="Nascondi barra laterale"
        >
          <PanelLeft size={15} />
        </button>
      </div>
      <div className="sidebar-scroll">
        {renderSection('favorites', 'Preferiti')}
        {renderSection('smart', 'Caselle smart')}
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
            {activity.current} di {activity.total}
          </div>
        </div>
      )}
    </aside>
  );
};
