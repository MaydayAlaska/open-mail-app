export type ContentScheme = 'light' | 'dark';

/** Quanti messaggi si ricordano: oltre, si dimenticano i più vecchi. */
const MAX_REMEMBERED = 500;

/** La scelta di sfondo per `id` aggiunta a `schemes`, in coda, senza superare il limite. */
export function withContentScheme(
  schemes: Record<string, ContentScheme>,
  id: string,
  scheme: ContentScheme
): Record<string, ContentScheme> {
  const { [id]: _old, ...rest } = schemes;
  const entries = Object.entries({ ...rest, [id]: scheme });
  return Object.fromEntries(entries.slice(-MAX_REMEMBERED));
}
