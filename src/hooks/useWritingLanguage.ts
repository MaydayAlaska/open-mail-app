import { RefObject, useEffect, useState } from 'react';
import { activeLanguage, LANGUAGES } from '../i18n';
import { backendAvailable, detectLanguage, setSpellLanguage } from '../utils/mailBackend';
import { baseLanguage, ownText } from '../utils/writing';
import { useSpellInfo } from './useSpellInfo';

/** Quanto si aspetta, dopo l'ultimo tasto, prima di riconoscere la lingua. */
const PAUSE = 600;

interface Options {
  /** Il testo scritto finora. */
  text: string;
  /** `'app'` o il codice scelto nelle impostazioni. */
  preferred: string;
  /** Il messaggio a cui si risponde o che si inoltra. */
  original?: string;
  editor: RefObject<HTMLElement>;
  spellcheck: boolean;
}

/**
 * La lingua in cui si scrive: quella scelta a mano, altrimenti quella riconosciuta, altrimenti
 * quella predefinita. La applica al correttore.
 */
export function useWritingLanguage({ text, preferred, original, editor, spellcheck }: Options) {
  const info = useSpellInfo();
  const [manual, setManual] = useState<string | null>(null);
  const [detected, setDetected] = useState<string | null>(null);
  const [originalLanguage, setOriginalLanguage] = useState<string | null>(null);
  const [missing, setMissing] = useState(false);
  const app = baseLanguage(activeLanguage());

  // Le lingue plausibili: fra queste si riconosce quello che si scrive.
  const candidates = [
    ...new Set(
      [app, ...navigator.languages, 'en', ...info.dictionaries, originalLanguage ?? app].map(baseLanguage)
    ),
  ].sort();
  const known = candidates.join();

  useEffect(() => {
    if (!original || !backendAvailable()) return;
    void detectLanguage(ownText(original), []).then(setOriginalLanguage, () => {});
  }, [original]);

  useEffect(() => {
    const own = ownText(text);
    if (!own) {
      setDetected(null);
      return;
    }
    if (!backendAvailable()) return;
    let current = true;
    const timer = window.setTimeout(() => {
      // Se il testo non basta per decidere, resta l'ultimo riconoscimento.
      void detectLanguage(own, known.split(',')).then((code) => current && code && setDetected(code), () => {});
    }, PAUSE);
    return () => {
      current = false;
      window.clearTimeout(timer);
    };
  }, [text, known]);

  const language = manual ?? detected ?? (preferred === 'app' ? app : preferred);

  useEffect(() => {
    if (!backendAvailable() || !spellcheck) return;
    let current = true;
    void setSpellLanguage(language).then((found) => {
      if (!current) return;
      setMissing(!found);
      // WebKit non sempre ricontrolla il testo già scritto: si spegne e si riaccende.
      const element = editor.current;
      if (!element) return;
      element.spellcheck = false;
      window.setTimeout(() => (element.spellcheck = true), 50);
    }, (err) => console.error('set_spell_language', err));
    return () => {
      current = false;
    };
  }, [language, spellcheck, editor]);

  // Il contesto del correttore è di tutta l'app: chiusa la finestra si torna com'era.
  useEffect(
    () => () => {
      if (backendAvailable()) void setSpellLanguage(null).catch(() => {});
    },
    []
  );

  return {
    language,
    manual,
    choose: setManual,
    supported: info.supported,
    missing,
    /** Le lingue fra cui scegliere a mano. */
    options: [...new Set([...candidates, ...Object.keys(LANGUAGES).map(baseLanguage), language])],
    /** Per le intestazioni di risposta: prima di scrivere vale la lingua dell'originale. */
    written: manual ?? detected ?? originalLanguage ?? app,
  };
}
