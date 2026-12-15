import { Dispatch, SetStateAction, useEffect } from 'react';
import type { MailSettings } from '../components/SettingsModal';
import { getPackage, savePackage } from '../utils/packageStore';
import { dropFont } from '../utils/packageSelection';
import { fontOverride } from '../utils/builtinFonts';

/** Applica il font scelto e porta nell'archivio ciò che salvavano le versioni precedenti. */
export function useCustomPackages(
  settings: MailSettings,
  setSettings: Dispatch<SetStateAction<MailSettings>>
): void {
  const { customFontId, customFontName, customIconPackId, customIcons, messageFont } = settings;

  // Le vecchie versioni tenevano un solo pacchetto icone, dentro le impostazioni.
  useEffect(() => {
    if (customIconPackId || Object.keys(customIcons).length === 0) return;
    // Identificativo fisso: se l'effetto parte due volte non nascono doppioni.
    void savePackage({ kind: 'icons', name: 'Pacchetto importato', icons: customIcons }, 'icons-legacy')
      .then((pkg) => setSettings((s) => ({ ...s, customIconPackId: pkg.id })))
      .catch((err) => console.error('Impossibile archiviare le icone', err));
  }, [customIconPackId, customIcons, setSettings]);

  // Del vecchio font restava solo il nome: senza il file non si può più applicare.
  useEffect(() => {
    if (customFontName && !customFontId) setSettings(dropFont);
  }, [customFontId, customFontName, setSettings]);

  // Un font incluso vale quando non ce n'è uno caricato.
  useEffect(() => {
    const family = customFontId ? undefined : fontOverride(messageFont);
    if (!family) return;
    const root = document.documentElement;
    root.style.setProperty('--font-sans', family);
    return () => {
      root.style.removeProperty('--font-sans');
    };
  }, [customFontId, messageFont]);

  useEffect(() => {
    if (!customFontId) return;
    let cancelled = false;
    let face: FontFace | undefined;
    const root = document.documentElement;
    void getPackage(customFontId)
      .then(async (pkg) => {
        if (!pkg?.data || cancelled) return;
        const family = `CustomFont_${customFontId}`;
        const loaded = await new FontFace(family, pkg.data).load();
        if (cancelled) return;
        face = loaded;
        document.fonts.add(face);
        root.style.setProperty('--font-sans', `'${family}', 'SF Pro Text', 'Inter Variable', sans-serif`);
      })
      .catch((err) => console.error('Impossibile applicare il font', err));
    return () => {
      cancelled = true;
      root.style.removeProperty('--font-sans');
      if (face) document.fonts.delete(face);
    };
  }, [customFontId]);
}
