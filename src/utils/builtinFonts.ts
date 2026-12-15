export interface BuiltinFont {
  /** Valore di `messageFont` nelle impostazioni. */
  id: string;
  name: string;
  detail: string;
  family: string;
}

/** Il primo è il predefinito: è già il font dell'app, definito in `mail.css`. */
export const BUILTIN_FONTS: BuiltinFont[] = [
  {
    id: 'SF Pro / Inter',
    name: 'SF Pro Text / Inter',
    detail: 'Incluso',
    family: "'SF Pro Text', 'Inter Variable', sans-serif",
  },
  {
    id: 'Helvetica Neue',
    name: 'Helvetica Neue',
    detail: 'Di sistema',
    family: "'Helvetica Neue', Helvetica, Arial, sans-serif",
  },
  { id: 'System', name: 'Sistema', detail: 'Di sistema', family: 'system-ui, sans-serif' },
];

/** Famiglia da mettere al posto di quella dell'app; `undefined` se resta il predefinito. */
export const fontOverride = (messageFont: string): string | undefined =>
  BUILTIN_FONTS.slice(1).find((font) => font.id === messageFont)?.family;
