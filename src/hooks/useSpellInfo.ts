import { useEffect, useState } from 'react';
import { backendAvailable, SpellInfo, spellInfo } from '../utils/mailBackend';

/** Nell'anteprima del browser il correttore è quello del browser: nessun dizionario da elencare. */
const PREVIEW: SpellInfo = { supported: true, dictionaries: [] };

export function useSpellInfo(): SpellInfo {
  const [info, setInfo] = useState(PREVIEW);
  useEffect(() => {
    if (backendAvailable()) void spellInfo().then(setInfo, (err) => console.error('spell_info', err));
  }, []);
  return info;
}
