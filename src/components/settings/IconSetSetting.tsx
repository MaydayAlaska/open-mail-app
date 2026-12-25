import React from 'react';
import type { MailSettings } from '../SettingsModal';
import { IconPack, SidebarIcon } from '../SidebarIcon';
import type { MailboxId } from '../../types';
import { parseIconPackZip, VALID_MAILBOX_IDS } from '../../utils/packageLoader';
import { savePackage } from '../../utils/packageStore';
import { selectIconPackage, withoutPackage } from '../../utils/packageSelection';
import { BuiltinChoice, PackageList } from './PackageList';

// Senza il cestino: nella riga si confonderebbe con «Elimina».
const PREVIEW_BOXES: MailboxId[] = ['inbox', 'vip', 'flagged', 'drafts', 'sent'];

const preview = (pack: IconPack, customIcons?: MailSettings['customIcons']) => (
  <span className="package-icons" aria-hidden="true">
    {PREVIEW_BOXES.map((id) => (
      <SidebarIcon key={id} box={{ id }} isActive={false} pack={pack} customIcons={customIcons} />
    ))}
  </span>
);

const BUILTINS: BuiltinChoice[] = [
  ...(import.meta.env.VITE_ENABLE_SF_SYMBOLS === 'true'
    ? [{ id: 'sf', name: 'SF Symbols', detail: 'Incluso', preview: preview('sf') }]
    : []),
  { id: 'lucide', name: 'Lucide', detail: 'Incluso', preview: preview('lucide') },
  { id: 'tabler', name: 'Tabler Icons', detail: 'Incluso', preview: preview('tabler') },
];

interface IconSetSettingProps {
  settings: MailSettings;
  onChange: (next: MailSettings) => void;
}

export const IconSetSetting: React.FC<IconSetSettingProps> = ({ settings, onChange }) => {
  const upload = async (file: File) => {
    const { name, icons } = await parseIconPackZip(file);
    const pkg = await savePackage({ kind: 'icons', name, icons });
    onChange(selectIconPackage(settings, pkg));
    return `Pacchetto “${name}” caricato e in uso.`;
  };

  return (
    <div className="settings-row top">
      <span className="settings-label">Set di icone:</span>
      <PackageList
        kind="icons"
        label="Set di icone"
        builtins={BUILTINS}
        activeId={settings.iconPack === 'custom' ? settings.customIconPackId : settings.iconPack}
        selectedId={settings.customIconPackId}
        renderPreview={(pkg) => preview('custom', pkg.icons)}
        describe={(pkg) => {
          const count = Object.keys(pkg.icons ?? {}).length;
          return `${count} di ${VALID_MAILBOX_IDS.length} icone`;
        }}
        fallbackName="Lucide"
        accept=".zip"
        uploadLabel="Carica pacchetto…"
        uploadHint=".zip, fino a 20 MB"
        onUpload={upload}
        onSelectBuiltin={(id) => onChange({ ...settings, iconPack: id as IconPack })}
        onSelect={(pkg) => onChange(selectIconPackage(settings, pkg))}
        onDeleted={(pkg) => onChange(withoutPackage(settings, pkg))}
      />
    </div>
  );
};
