import { useEffect, useState } from 'react';

/** Registra un font in archivio per mostrarne un campione; ritorna il nome della famiglia. */
export function useFontPreview(id: string, data?: ArrayBuffer): string | undefined {
  const [family, setFamily] = useState<string>();

  useEffect(() => {
    if (!data) return;
    const name = `Preview_${id}`;
    const face = new FontFace(name, data);
    let cancelled = false;
    void face
      .load()
      .then(() => {
        if (cancelled) return;
        document.fonts.add(face);
        setFamily(name);
      })
      .catch((err) => console.error('Impossibile mostrare il font', err));
    return () => {
      cancelled = true;
      document.fonts.delete(face);
    };
  }, [id, data]);

  return family;
}
