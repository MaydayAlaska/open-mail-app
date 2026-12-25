import React from 'react';
import type { MailSettings } from '../SettingsModal';
import { useFontPreview } from '../../hooks/useFontPreview';
import { builtinFonts } from '../../utils/builtinFonts';
import { parseFontPackage } from '../../utils/packageLoader';
import { savePackage, StoredPackage } from '../../utils/packageStore';
import { selectBuiltinFont, selectFontPackage, withoutPackage } from '../../utils/packageSelection';
import { BuiltinChoice, PackageList } from './PackageList';
import { locale, t } from '../../i18n';

const sample = (family?: string) => (
  <span className="package-sample" style={{ fontFamily: family }} aria-hidden="true">
    AaBb 123
  </span>
);

const FontPackageSample: React.FC<{ pkg: StoredPackage }> = ({ pkg }) =>
  sample(useFontPreview(pkg.id, pkg.data));

const builtinChoices = (): BuiltinChoice[] => builtinFonts().map(({ id, name, detail, family }) => ({
  id,
  name,
  detail,
  preview: sample(family),
}));

const fontSize = (bytes: number) =>
  bytes < 1024 * 1024
    ? `${Math.max(1, Math.round(bytes / 1024))} KB`
    : `${(bytes / 1024 / 1024).toLocaleString(locale(), { maximumFractionDigits: 1 })} MB`;

interface FontSettingProps {
  settings: MailSettings;
  onChange: (next: MailSettings) => void;
}

export const FontSetting: React.FC<FontSettingProps> = ({ settings, onChange }) => {
  const upload = async (file: File) => {
    const { displayName, fontFamily, buffer } = await parseFontPackage(file);
    // Si controlla che il file sia un font valido prima di archiviarlo.
    await new FontFace(fontFamily, buffer).load().catch(() => {
      throw new Error(t('settings.theFileIsNotA'));
    });
    const pkg = await savePackage({ kind: 'font', name: displayName, data: buffer });
    onChange(selectFontPackage(settings, pkg));
    return t('settings.fontLoadedAndInUse', { displayName });
  };

  return (
    <div className="settings-row top">
      <span className="settings-label">{t('settings.messageFont')}</span>
      <PackageList
        kind="font"
        label={t('settings.messageFont2')}
        builtins={builtinChoices()}
        activeId={settings.customFontId ?? settings.messageFont}
        selectedId={settings.customFontId}
        renderPreview={(pkg) => <FontPackageSample pkg={pkg} />}
        describe={(pkg) => (pkg.data ? t('settings.loaded2', { fontSize: fontSize(pkg.data.byteLength) }) : t('settings.loaded'))}
        fallbackName="SF Pro Text / Inter"
        accept=".zip,.ttf,.otf,.woff,.woff2"
        uploadLabel={t('settings.loadFontEllipsis')}
        uploadHint=".zip, .ttf, .otf, .woff, .woff2"
        onUpload={upload}
        onSelectBuiltin={(id) => onChange(selectBuiltinFont(settings, id))}
        onSelect={(pkg) => onChange(selectFontPackage(settings, pkg))}
        onDeleted={(pkg) => onChange(withoutPackage(settings, pkg))}
      />
    </div>
  );
};
