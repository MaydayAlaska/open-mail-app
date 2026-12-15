import { useEffect, useState } from 'react';
import { sanitizeSignature } from '../utils/mailBackend';

/** L'HTML di una firma dopo la pulizia nel backend; `null` finché non è pronto. */
export function useCleanSignature(html: string | undefined): string | null {
  const [clean, setClean] = useState<{ source: string; html: string } | null>(null);
  useEffect(() => {
    if (!html) return;
    let current = true;
    void sanitizeSignature(html).then((result) => current && setClean({ source: html, html: result }));
    return () => {
      current = false;
    };
  }, [html]);
  return html && clean?.source === html ? clean.html : null;
}
