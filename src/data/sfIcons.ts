import { MailboxId } from '../types';

import inboxIcon from '../assets/icons/SidebarInbox_ic11.png';
import inboxSelected from '../assets/icons/SidebarInbox-selected_ic11.png';
import vipIcon from '../assets/icons/SidebarVIP_ic11.png';
import vipSelected from '../assets/icons/SidebarVIP-selected_ic11.png';
import flagIcon from '../assets/icons/SidebarFlag_ic11.png';
import flagSelected from '../assets/icons/SidebarFlag-selected_ic11.png';
import draftsIcon from '../assets/icons/SidebarDrafts_ic11.png';
import draftsSelected from '../assets/icons/SidebarDrafts-selected_ic11.png';
import sentIcon from '../assets/icons/SidebarSent_ic11.png';
import sentSelected from '../assets/icons/SidebarSent-selected_ic11.png';
import junkIcon from '../assets/icons/SidebarJunk_ic11.png';
import junkSelected from '../assets/icons/SidebarJunk-selected_ic11.png';
import trashIcon from '../assets/icons/SidebarTrash_ic11.png';
import trashSelected from '../assets/icons/SidebarTrash-selected_ic11.png';
import archiveIcon from '../assets/icons/SidebarArchive_ic11.png';
import archiveSelected from '../assets/icons/SidebarArchive-selected_ic11.png';
import smartIcon from '../assets/icons/SidebarSmartFolder_ic11.png';
import smartSelected from '../assets/icons/SidebarSmartFolder-selected_ic11.png';

export const SF_ICONS: Partial<Record<MailboxId, { icon: string; selected: string }>> = {
  inbox: { icon: inboxIcon, selected: inboxSelected },
  vip: { icon: vipIcon, selected: vipSelected },
  flagged: { icon: flagIcon, selected: flagSelected },
  drafts: { icon: draftsIcon, selected: draftsSelected },
  sent: { icon: sentIcon, selected: sentSelected },
  archive: { icon: archiveIcon, selected: archiveSelected },
  junk: { icon: junkIcon, selected: junkSelected },
  trash: { icon: trashIcon, selected: trashSelected },
  smart_today: { icon: smartIcon, selected: smartSelected },
};
