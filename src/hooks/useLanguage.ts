import { useEffect, useState } from 'react';
import { Language, LanguagePreference, resolveLanguage, setActiveLanguage, textDirection } from '../i18n';
import { setBackendLanguage } from '../utils/mailBackend';

/** La lingua effettiva: la applica all'interfaccia, al documento e al backend. */
export function useLanguage(preference: LanguagePreference): Language {
  const [system, setSystem] = useState(() => [...navigator.languages]);

  useEffect(() => {
    const onChange = () => setSystem([...navigator.languages]);
    window.addEventListener('languagechange', onChange);
    return () => window.removeEventListener('languagechange', onChange);
  }, []);

  const language = resolveLanguage(preference, system);
  // Durante il disegno e non in un effetto: i figli devono già leggere la lingua giusta.
  setActiveLanguage(language);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = textDirection();
    void setBackendLanguage(language).catch((err) => console.error('Lingua del backend', err));
  }, [language]);

  return language;
}
