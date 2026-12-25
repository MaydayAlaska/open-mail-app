import React from 'react';
import type { MailSettings } from '../SettingsModal';
import { IconPack, SidebarIcon } from '../SidebarIcon';
import type { MailboxId } from '../../types';
import { parseIconPackZip, VALID_MAILBOX_IDS } from '../../utils/packageLoader';
import { savePackage } from '../../utils/packageStore';
import { selectIconPackage, withoutPackage } from '../../utils/packageSelection';
import { BuiltinChoice, PackageList } from './PackageList';
import { t } from '../../i18n';

// Senza il cestino: nella riga si confonderebbe con «Elimina».
const PREVIEW_BOXES: MailboxId[] = ['inbox', 'vip', 'flagged', 'drafts', 'sent'];

const preview = (pack: IconPack, customIcons?: MailSettings['customIcons']) => (
  <span className="package-icons" aria-hidden="true">
    {PREVIEW_BOXES.map((id) => (
      <SidebarIcon key={id} box={{ id }} isActive={false} pack={pack} customIcons={customIcons} />
    ))}
  </span>
);

const builtinIconSets = (): BuiltinChoice[] => [
  ...(import.meta.env.VITE_ENABLE_SF_SYMBOLS === 'true'
    ? [{ id: 'sf', name: 'SF Symbols', detail: t('settings.included'), preview: preview('sf') }]
    : []),
  { id: 'lucide', name: 'Lucide', detail: t('settings.included'), preview: preview('lucide') },
  { id: 'tabler', name: 'Tabler Icons', detail: t('settings.included'), preview: preview('tabler') },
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
    return t('settings.packageLoadedAndInUse', { name });
  };

  return (
    <div className="settings-row top">
      <span className="settings-label">{t('settings.iconSet')}</span>
      <PackageList
        kind="icons"
        label={t('settings.iconSet2')}
        builtins={builtinIconSets()}
        activeId={settings.iconPack === 'custom' ? settings.customIconPackId : settings.iconPack}
        selectedId={settings.customIconPackId}
        renderPreview={(pkg) => preview('custom', pkg.icons)}
        describe={(pkg) => {
          const count = Object.keys(pkg.icons ?? {}).length;
          return t('settings.iconsOf', { count: count, total: VALID_MAILBOX_IDS.length });
        }}
        fallbackName="Lucide"
        accept=".zip"
        uploadLabel={t('settings.loadPackageEllipsis')}
        uploadHint={t('settings.zipUpTo20Mb')}
        onUpload={upload}
        onSelectBuiltin={(id) => onChange({ ...settings, iconPack: id as IconPack })}
        onSelect={(pkg) => onChange(selectIconPackage(settings, pkg))}
        onDeleted={(pkg) => onChange(withoutPackage(settings, pkg))}
      />
    </div>
  );
};
