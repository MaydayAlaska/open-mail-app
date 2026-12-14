import React, { useEffect, useRef, useState } from 'react';

const REMOTE = /(?:src|background)\s*=\s*["']?\s*https?:|url\(\s*["']?\s*https?:/i;

/** La regola interna al riquadro: niente script, moduli o richieste di rete se non richieste. */
const policy = (remote: boolean) =>
  `default-src 'none'; style-src 'unsafe-inline'; font-src data:; img-src data:${remote ? ' https:' : ''}`;

const page = (html: string, remote: boolean) =>
  `<!doctype html><html><head><meta http-equiv="Content-Security-Policy" content="${policy(remote)}">` +
  `<meta name="referrer" content="no-referrer">` +
  `<style>html,body{margin:0;background:#fff;color:#1d1d1f;overflow-y:hidden}` +
  `body{padding:22px 26px;font:13.5px/1.6 sans-serif;overflow-wrap:break-word}img{max-width:100%;height:auto}` +
  `::highlight(find){background:#ffe066;color:#000}::highlight(find-current){background:#ff9f0a;color:#000}</style>` +
  `</head><body>${html}</body></html>`;

/**
 * Mostra l'HTML di un messaggio, isolato dall'app. L'HTML arriva già ripulito; qui si aggiungono
 * la regola che vieta script e rete e il controllo sui collegamenti.
 * `allow-scripts` non fa eseguire nulla (lo vieta la regola): serve perché WebKit, senza,
 * non consegna i clic all'app.
 */
export const HtmlBody: React.FC<{
  html: string;
  onLink: (url: string) => void;
  /** Per il testo decifrato: una richiesta di rete potrebbe rivelarne il contenuto. */
  offline?: boolean;
}> = ({ html, onLink, offline }) => {
  const [remote, setRemote] = useState(false);
  const frame = useRef<HTMLIFrameElement>(null);
  const onLinkRef = useRef(onLink);
  onLinkRef.current = onLink;
  const observer = useRef<ResizeObserver>();
  useEffect(() => () => observer.current?.disconnect(), []);

  const wire = () => {
    const el = frame.current;
    const doc = el?.contentDocument;
    if (!el || !doc?.body) return;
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
      if (e.type === 'click') onLinkRef.current(link.getAttribute('href')!);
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
          <span>I contenuti remoti sono bloccati per proteggere la tua privacy.</span>
          <button type="button" className="mac-btn" onClick={() => setRemote(true)}>
            Carica contenuti remoti
          </button>
        </div>
      )}
      <iframe
        ref={frame}
        className="viewer-html"
        title="Contenuto del messaggio"
        sandbox="allow-same-origin allow-scripts"
        srcDoc={page(html, remote)}
        onLoad={wire}
      />
    </>
  );
};
