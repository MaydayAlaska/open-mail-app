import { ATTACHMENT_LIMIT, decodedSize } from './attachments';
import { t } from '../i18n';

/** Il limite per un account: `declared` è vero se lo indica il server, falso se è un valore prudente. */
export interface SizeLimit {
  bytes: number;
  declared: boolean;
}

/** Il base64 di un messaggio va a capo ogni 76 caratteri: 4/3 più i ritorni a capo. */
const ENCODED = 1.37;
/** Intestazioni, delimitatori delle parti e simili. */
const OVERHEAD = 4 * 1024;

const DATA_IMAGE = /data:image\/[a-z]+;base64,[A-Za-z0-9+/=\s]*/gi;

const utf8 = (text: string) => new TextEncoder().encode(text).length;

interface Parts {
  body: string;
  html?: string;
  attachments: { data?: string }[];
  encrypted?: boolean;
}

/**
 * Misura approssimata del messaggio com'è sul filo (codificato), da confrontare con il limite del
 * server. Le immagini nel testo sono già in base64: contano come tali, non una seconda volta.
 */
export function estimateMessageBytes({ body, html, attachments, encrypted }: Parts): number {
  let images = 0;
  const text = (html ?? '').replace(DATA_IMAGE, (match) => {
    images += match.length;
    return '';
  });
  // Il testo e la sua versione HTML viaggiano entrambi.
  const written = utf8(body) + utf8(text);
  const files = attachments.reduce((n, a) => n + decodedSize(a.data ?? ''), 0);
  const total = OVERHEAD + written * 1.34 + images * 1.03 + files * ENCODED;
  // Cifrare un messaggio lo riscrive in testo ASCII.
  return Math.ceil(encrypted ? total * ENCODED : total);
}

/**
 * Il testo da mostrare se il messaggio non può partire, altrimenti `null`. Un limite dichiarato dal
 * server è vincolante; senza, decide il server e qui vale solo il tetto che il backend impone.
 */
export function sizeProblem(estimate: number, limit: SizeLimit | null): string | null {
  const max = limit?.declared ? limit.bytes : ATTACHMENT_LIMIT * ENCODED;
  if (estimate <= max) return null;
  const mb = (bytes: number) => `${(bytes / (1024 * 1024)).toFixed(1).replace('.', ',')} MB`;
  const source = limit?.declared ? t('compose.theMailServerAcceptsMessages') : t('compose.theLimitIsAbout');
  return t('compose.theMessageIsAboutRemove', { mb: mb(estimate), source, mb2: mb(max) });
}
