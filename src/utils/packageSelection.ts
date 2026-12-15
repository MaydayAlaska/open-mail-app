import type { MailSettings } from '../components/SettingsModal';
import type { StoredPackage } from './packageStore';

export const selectIconPackage = (settings: MailSettings, pkg: StoredPackage): MailSettings => ({
  ...settings,
  iconPack: 'custom',
  customIconPackId: pkg.id,
  customIcons: pkg.icons ?? {},
});

export const selectFontPackage = (settings: MailSettings, pkg: StoredPackage): MailSettings => ({
  ...settings,
  customFontId: pkg.id,
  customFontName: pkg.name,
  messageFont: pkg.name,
});

/** Sceglie un font incluso: quello caricato, se c'era, smette di valere. */
export const selectBuiltinFont = (settings: MailSettings, messageFont: string): MailSettings => ({
  ...settings,
  customFontId: undefined,
  customFontName: undefined,
  messageFont,
});

export const dropFont = (settings: MailSettings): MailSettings =>
  selectBuiltinFont(settings, 'SF Pro / Inter');

/** Impostazioni dopo l'eliminazione di un pacchetto: se era in uso si torna al predefinito. */
export function withoutPackage(settings: MailSettings, pkg: StoredPackage): MailSettings {
  if (pkg.kind === 'font') {
    return settings.customFontId === pkg.id ? dropFont(settings) : settings;
  }
  if (settings.customIconPackId !== pkg.id) return settings;
  return {
    ...settings,
    iconPack: settings.iconPack === 'custom' ? 'lucide' : settings.iconPack,
    customIconPackId: undefined,
    customIcons: {},
  };
}
