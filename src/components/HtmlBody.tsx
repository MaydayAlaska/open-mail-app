import React, { useEffect, useRef, useState } from 'react';
import { useDarkMessages } from '../hooks/useDarkMessages';
import { t } from '../i18n';

const REMOTE = /(?:src|background)\s*=\s*["']?\s*https?:|url\(\s*["']?\s*https?:/i;

/** La regola interna al riquadro: niente script, moduli o richieste di rete se non richieste. */
const policy = (remote: boolean) =>
  `default-src 'none'; style-src 'unsafe-inline'; font-src data:; img-src data:${remote ? ` https: ${location.origin}` : ''}`;

/** Con lo sfondo scuro il fondo del riquadro resta trasparente: si vede quello dell'app. */
const DARK = `<style>html,body{background:transparent!important}a:link,a:visited{color:#4aa3ff}</style>`;

type Rgb = [number, number, number];

const parse = (color: string) => (color.match(/[\d.]+/g) ?? []).map(Number);
const light = ([r, g, b]: number[]) => (Math.max(r, g, b) + Math.min(r, g, b)) / 510;
/** Inverte la luminosità lasciando tinta e saturazione. */
const flip = ([r, g, b]: number[]): Rgb => {
  const shift = 255 - Math.max(r, g, b) - Math.min(r, g, b);
  return [r + shift, g + shift, b + shift];
};
/** Luminosità del fondo dell'app, sotto i messaggi. */
const APP_LIGHT = 0.12;
/** Il fondo scuro dietro un messaggio mostrato con sfondo scuro a mano. */
const DARK_BACKDROP = '#1f1f1f';

/**
 * Sfondi scuri per i messaggi, come `apple-invert-lightness` in Mail: i fondi bianchi spariscono,
 * quelli chiari si scuriscono, i testi poco leggibili si schiariscono. Immagini e riquadri con
 * un'immagine di sfondo restano come sono.
 */
function darken(doc: Document) {
  const view = doc.defaultView!;
  // Lo stile in linea del <body> con !important batte il nostro foglio: va forzato qui.
  for (const root of [doc.documentElement, doc.body]) {
    root.style.setProperty('background', 'transparent', 'important');
  }
  // Prima si leggono tutti i colori originali, poi si scrive: il colore del testo si eredita.
  const found = [doc.body, ...doc.body.querySelectorAll<HTMLElement>('*')].map((el) => {
    const style = view.getComputedStyle(el);
    const url = style.backgroundImage.startsWith('url(');
    // Le immagini url() ripetute (spesso un pixel «spaziatore» quasi bianco) sono texture, non foto.
    const texture = url && style.backgroundRepeat.includes('repeat') && !style.backgroundRepeat.includes('no-repeat');
    return {
      el,
      color: parse(style.color),
      bg: parse(style.backgroundColor),
      image: style.backgroundImage !== 'none' && !texture,
      texture,
    };
  });
  /** Il fondo su cui sta ogni elemento. */
  const behind = new Map<Element, number>();
  for (const { el, color, bg, image, texture } of found) {
    let under = behind.has(el.parentElement!) ? behind.get(el.parentElement!)! : APP_LIGHT;
    const set = (prop: string, value: string) => el.style.setProperty(prop, value, 'important');
    const [r, g, b, a = 1] = bg;
    if (texture) {
      set('background-image', 'none');
      el.removeAttribute('background');
    }
    if ((image || el.hasAttribute('background')) && !(a > 0.5)) {
      // Immagine di sfondo senza colore pieno: spesso è bloccata (rete) o è un gradiente. Il fondo
      // si deduce dal testo: chiaro vuol dire che l'autore pensava a uno sfondo scuro.
      const dark = light(color) > 0.6;
      under = dark ? 0.1 : 1;
      set('background-color', dark ? '#1a1a1f' : '#fff');
    } else if (a > 0.5 && el !== doc.body) {
      if (Math.min(r, g, b) >= 240) {
        set('background-color', 'transparent');
        under = APP_LIGHT;
      } else if (light(bg) > 0.75) {
        const next = flip(bg);
        set('background-color', `rgb(${next})`);
        under = light(next);
      } else under = light(bg);
    }
    behind.set(el, under);
    const poor = Math.abs(light(color) - under) < 0.4;
    const next = poor && under < 0.5 ? flip(color) : color;
    // Un colore rimasto troppo vicino al fondo va portato al chiaro.
    const readable = poor && under < 0.5 && light(next) - under < 0.4 ? [200, 200, 205] : next;
    set('color', `rgb(${readable.slice(0, 3)})`);
  }
}

const page = (html: string, remote: boolean, dark: boolean) =>
  `<!doctype html><html><head><meta http-equiv="Content-Security-Policy" content="${policy(remote)}">` +
  `<meta name="referrer" content="no-referrer">` +
  `<style>html,body{margin:0;background:#fff;color:#1d1d1f;overflow-y:hidden}` +
  // Con `height:100%` del messaggio il corpo resterebbe alto quanto il riquadro e il resto sparirebbe.
  `html,body{height:auto!important;min-height:0!important;max-height:none!important}` +
  `body{padding:22px 26px;font:13.5px/1.6 sans-serif;overflow-wrap:break-word}img{max-width:100%;height:auto}` +
  `::highlight(find){background:#ffe066;color:#000}::highlight(find-current){background:#ff9f0a;color:#000}</style>` +
  (dark ? DARK : '') +
  // Lo stile scuro proprio del messaggio si sommerebbe al nostro.
  `</head><body>${dark ? html.replace(/prefers-color-scheme/gi, 'prefers-color-off') : html}</body></html>`;

/**
 * Mostra l'HTML di un messaggio, isolato dall'app. L'HTML arriva già ripulito; qui si aggiungono
 * la regola che vieta script e rete e il controllo sui collegamenti.
 * `allow-scripts` non fa eseguire nulla (lo vieta la regola): serve perché WebKit, senza,
 * non consegna i clic all'app.
 */
export const HtmlBody: React.FC<{
  html: string;
  /** `shown` è il testo del collegamento. */
  onLink: (url: string, shown: string) => void;
  /** Per il testo decifrato: una richiesta di rete potrebbe rivelarne il contenuto. */
  offline?: boolean;
  /** Sfondo scelto per questo messaggio; senza, vale l'impostazione generale. */
  scheme?: 'light' | 'dark';
}> = ({ html, onLink, offline, scheme }) => {
  const [remote, setRemote] = useState(false);
  const frame = useRef<HTMLIFrameElement>(null);
  const onLinkRef = useRef(onLink);
  onLinkRef.current = onLink;
  const observer = useRef<ResizeObserver>();
  const appDark = useDarkMessages();
  const dark = scheme ? scheme === 'dark' : appDark;
  useEffect(() => () => observer.current?.disconnect(), []);

  const wire = () => {
    const el = frame.current;
    const doc = el?.contentDocument;
    if (!el || !doc?.body) return;
    // La mail che non dice il suo verso lo prende da come comincia.
    if (!doc.body.hasAttribute('dir')) doc.body.dir = 'auto';
    if (dark) darken(doc);
    // Certe mail impongono `height: 100% !important`, che ferma il riquadro alla sua altezza iniziale:
    // solo uno stile sull'elemento vince su quello del messaggio.
    for (const node of [doc.documentElement, doc.body]) {
      node.style.setProperty('height', 'auto', 'important');
      node.style.setProperty('min-height', '0', 'important');
      node.style.setProperty('max-height', 'none', 'important');
    }
    const fit = () => {
      el.style.height = `${doc.documentElement.scrollHeight}px`;
    };
    fit();
    observer.current?.disconnect();
    observer.current = new ResizeObserver(fit);
    observer.current.observe(doc.body);
    // Passandoci sopra si vede dove porta davvero un collegamento.
    doc.querySelectorAll('a[href]').forEach((a) => a.setAttribute('title', a.getAttribute('href')!));
    const follow = (e: Event) => {
      const link = (e.target as Element).closest?.('a[href]');
      if (!link) return;
      e.preventDefault();
      if (e.type === 'click') onLinkRef.current(link.getAttribute('href')!, link.textContent ?? '');
    };
    doc.addEventListener('click', follow);
    doc.addEventListener('auxclick', follow);
    doc.addEventListener('contextmenu', (e) => e.preventDefault());
    // Le scorciatoie dell'app valgono anche dopo un clic dentro il messaggio.
    doc.addEventListener('keydown', (e) => {
      if (!(e.ctrlKey || e.metaKey) || ['c', 'a'].includes(e.key.toLowerCase())) return;
      const copy = new KeyboardEvent('keydown', e);
      if (!window.dispatchEvent(copy)) e.preventDefault();
    });
  };

  return (
    <>
      {!offline && !remote && REMOTE.test(html) && (
        <div className="remote-content-bar">
          <span>{t('reader.remoteContentIsBlockedTo')}</span>
          <button type="button" className="mac-btn" onClick={() => setRemote(true)}>
            {t('reader.loadRemoteContent')}
          </button>
        </div>
      )}
      <iframe
        ref={frame}
        className="viewer-html"
        title={t('reader.messageContent')}
        sandbox="allow-same-origin allow-scripts"
        // Con lo sfondo scelto a mano il fondo non è più quello dell'app.
        style={scheme ? { background: dark ? DARK_BACKDROP : '#fff' } : undefined}
        srcDoc={page(html, remote, dark)}
        onLoad={wire}
      />
    </>
  );
};
