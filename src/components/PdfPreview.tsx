import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { PDF_MAX_PAGES, renderPdf } from '../utils/pdf';

/** Le anteprime sotto il messaggio: lo stato aperto o chiuso vale per tutte e resta salvato. */
export interface PdfPreviews<T> {
  expanded: boolean;
  onToggle: () => void;
  /** Nella demo i messaggi non stanno su un server: l'anteprima vale anche per loro. */
  demo?: boolean;
  load: (source: T, index: number) => Promise<ArrayBuffer>;
}

interface Props {
  name: string;
  expanded: boolean;
  onToggle: () => void;
  load: () => Promise<ArrayBuffer>;
}

export const PdfPreview: React.FC<Props> = ({ name, expanded, onToggle, load }) => {
  const pages = useRef<HTMLDivElement>(null);
  const loadRef = useRef(load);
  loadRef.current = load;
  const [status, setStatus] = useState('');

  useEffect(() => {
    const target = pages.current;
    if (!expanded || !target) return;
    const abort = new AbortController();
    // Un riquadro per tentativo: un disegno annullato non lascia pagine in quello nuovo.
    const sheet = target.appendChild(document.createElement('div'));
    setStatus('Carico l’anteprima…');
    loadRef
      .current()
      .then((data) => renderPdf(data, sheet, abort.signal))
      .then((total) => {
        if (abort.signal.aborted) return;
        setStatus(
          total > PDF_MAX_PAGES
            ? `Mostrate ${PDF_MAX_PAGES} pagine di ${total}: apri l’allegato per leggerle tutte.`
            : ''
        );
      })
      .catch((err) => {
        console.error('Anteprima PDF non riuscita', err);
        if (!abort.signal.aborted) setStatus('Non è possibile mostrare l’anteprima di questo PDF.');
      });
    return () => {
      abort.abort();
      sheet.remove();
    };
  }, [expanded]);

  return (
    <section className="pdf-preview">
      <button
        type="button"
        className="pdf-preview-toggle"
        onClick={onToggle}
        aria-expanded={expanded}
        title={expanded ? 'Comprimi le anteprime PDF' : 'Espandi le anteprime PDF'}
      >
        {expanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
        <span>{name}</span>
      </button>
      {expanded && status && <div className="pdf-preview-status">{status}</div>}
      <div className="pdf-preview-pages" ref={pages} hidden={!expanded} />
    </section>
  );
};
