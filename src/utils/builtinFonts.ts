import { t } from '../i18n';
export interface BuiltinFont {
  /** Valore di `messageFont` nelle impostazioni. */
  id: string;
  name: string;
  detail: string;
  family: string;
}

/** Il primo è il predefinito: è già il font dell'app, definito in `mail.css`. */
export const builtinFonts = (): BuiltinFont[] => [
  {
    id: 'SF Pro / Inter',
    name: 'SF Pro Text / Inter',
    detail: t('settings.included'),
    family: "'SF Pro Text', 'Inter Variable', sans-serif",
  },
  {
    id: 'Helvetica Neue',
    name: 'Helvetica Neue',
    detail: t('settings.systemFont'),
    family: "'Helvetica Neue', Helvetica, Arial, sans-serif",
  },
  { id: 'System', name: t('settings.systemFontName'), detail: t('settings.systemFont'), family: 'system-ui, sans-serif' },
];

/** Famiglia da mettere al posto di quella dell'app; `undefined` se resta il predefinito. */
export const fontOverride = (messageFont: string): string | undefined =>
  builtinFonts().slice(1).find((font) => font.id === messageFont)?.family;
