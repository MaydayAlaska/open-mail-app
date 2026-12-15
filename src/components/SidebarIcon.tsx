import React from 'react';
import {
  Archive,
  FileText,
  Flag,
  Inbox,
  Send,
  Settings,
  Star,
  Trash2,
  XOctagon,
} from 'lucide-react';
import {
  IconArchive,
  IconFileText,
  IconFlag,
  IconInbox,
  IconSend,
  IconSettings,
  IconStar,
  IconTrash,
  IconTrashX,
} from '@tabler/icons-react';
import { BaseMailboxId, MailboxId, MailboxItem } from '../types';
import { SF_ICONS } from '@sf-icons';

export type IconPack = 'sf' | 'lucide' | 'tabler' | 'custom';

interface SidebarIconProps {
  box: Pick<MailboxItem, 'id'>;
  isActive: boolean;
  pack: IconPack;
  customIcons?: Partial<Record<MailboxId, string>>;
}

const LUCIDE_MAP: Record<BaseMailboxId, React.ReactNode> = {
  inbox: <Inbox size={15} />,
  vip: <Star size={15} />,
  flagged: <Flag size={15} />,
  drafts: <FileText size={15} />,
  sent: <Send size={15} />,
  archive: <Archive size={15} />,
  junk: <XOctagon size={15} />,
  trash: <Trash2 size={15} />,
  smart_today: <Settings size={15} />,
  outbox: <Send size={15} />,
};

const TABLER_MAP: Record<BaseMailboxId, React.ReactNode> = {
  inbox: <IconInbox size={16} stroke={1.8} />,
  vip: <IconStar size={16} stroke={1.8} />,
  flagged: <IconFlag size={16} stroke={1.8} />,
  drafts: <IconFileText size={16} stroke={1.8} />,
  sent: <IconSend size={16} stroke={1.8} />,
  archive: <IconArchive size={16} stroke={1.8} />,
  junk: <IconTrashX size={16} stroke={1.8} />,
  trash: <IconTrash size={16} stroke={1.8} />,
  smart_today: <IconSettings size={16} stroke={1.8} />,
  outbox: <IconSend size={16} stroke={1.8} />,
};

export const SidebarIcon: React.FC<SidebarIconProps> = ({
  box,
  isActive,
  pack,
  customIcons,
}) => {
  if (pack === 'custom' && customIcons?.[box.id]) {
    return (
      <span
        className="sidebar-icon-mask"
        style={{
          WebkitMaskImage: `url(${customIcons[box.id]})`,
          maskImage: `url(${customIcons[box.id]})`,
        }}
        aria-hidden="true"
      />
    );
  }

  if (pack === 'sf' && SF_ICONS[box.id]) {
    const entry = SF_ICONS[box.id]!;
    const src = isActive ? entry.selected : entry.icon;
    return (
      <span
        className="sidebar-icon-mask"
        style={{
          WebkitMaskImage: `url(${src})`,
          maskImage: `url(${src})`,
        }}
        aria-hidden="true"
      />
    );
  }

  return (
    <span className="sidebar-icon-vector" aria-hidden="true">
      {pack === 'tabler'
        ? TABLER_MAP[box.id as BaseMailboxId]
        : LUCIDE_MAP[box.id as BaseMailboxId]}
    </span>
  );
};
