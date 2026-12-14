import React, { useState } from 'react';
import { ChevronDown, ChevronRight, Folder, Settings2 } from 'lucide-react';
import type { MailboxId } from '../types';

interface Props {
  folders: { id: string; name: string }[];
  boxes: { id: string; name: string; folderId?: string }[];
  active: MailboxId;
  onSelect: (id: MailboxId) => void;
  onBoxMenu: (e: React.MouseEvent, id: MailboxId) => void;
  onFolderMenu: (e: React.MouseEvent, folderId: string) => void;
}

/** Cartelle che raggruppano le caselle smart. */
export const SmartFolders: React.FC<Props> = ({ folders, boxes, active, onSelect, onBoxMenu, onFolderMenu }) => {
  const [closed, setClosed] = useState<Record<string, boolean>>({});
  if (folders.length === 0) return null;
  return (
    <div className="sidebar-section smart-folders">
      {folders.map((folder) => (
        <React.Fragment key={folder.id}>
          <div
            className="sidebar-item"
            onClick={() => setClosed((c) => ({ ...c, [folder.id]: !c[folder.id] }))}
            onContextMenu={(e) => onFolderMenu(e, folder.id)}
          >
            {closed[folder.id] ? <ChevronRight size={12} /> : <ChevronDown size={12} />}
            <Folder size={15} />
            <span>{folder.name}</span>
          </div>
          {!closed[folder.id] &&
            boxes
              .filter((b) => b.folderId === folder.id)
              .map((box) => (
                <div
                  key={box.id}
                  className={`sidebar-item smart-child ${active === `smart:${box.id}` ? 'active' : ''}`}
                  onClick={() => onSelect(`smart:${box.id}` as MailboxId)}
                  onContextMenu={(e) => onBoxMenu(e, `smart:${box.id}` as MailboxId)}
                >
                  <Settings2 size={15} />
                  <span>{box.name}</span>
                </div>
              ))}
        </React.Fragment>
      ))}
    </div>
  );
};
