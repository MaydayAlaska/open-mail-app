import React, { useEffect, useRef, useState } from 'react';
import { AppIcon } from './AppIcon';
import type { Attachment } from '../types';
import { PDF_MAX_PAGES, PDF_MAX_PREVIEWS, renderPdf } from '../utils/pdf';
import { ContextMenu, ContextMenuEntry } from './ContextMenu';
import { t } from '../i18n';

/** Come leggere un allegato per disegnarlo nel messaggio. */
export interface AttachmentPreviews<T> {
  /** Nella demo i messaggi non stanno su un server: l'anteprima vale anche per loro. */
  demo?: boolean;
  /** I PDF nascono aperti; si comprimono uno per uno e la scelta resta salvata. */
  isCollapsed: (source: T, index: number) => boolean;
  onToggle: (source: T, index: number) => void;
  load: (source: T, index: number) => Promise<ArrayBuffer>;
  /** "Salva allegato…": la finestra di sistema chiede dove. */
  saveAs?: (source: T, index: number) => void;
}

interface Props {
  attachments: Attachment[];
  load?: (index: number) => Promise<ArrayBuffer>;
  /** Apre l'allegato (`save` falso) o lo salva nei Download. */
  onAttachment?: (index: number, save: boolean) => void;
  onSaveAs?: (index: number) => void;
  isCollapsed: (index: number) => boolean;
  onToggle: (index: number) => void;
}

const IMAGE = /\.(png|jpe?g|gif|webp|bmp)$/i;
const isImage = (a: Attachment) => IMAGE.test(a.name);
const canPreview = (a: Attachment) => a.type === 'pdf' || isImage(a);

/** Il disegno di un PDF o di un'immagine (per questa solo in visualizzazione rapida); `onFail` rimette l'allegato come icona. */
const Preview: React.FC<{
  attachment: Attachment;
  load: () => Promise<ArrayBuffer>;
  onFail: () => void;
}> = ({ attachment, load, onFail }) => {
  const host = useRef<HTMLDivElement>(null);
  const loadRef = useRef(load);
  loadRef.current = load;
  const failRef = useRef(onFail);
  failRef.current = onFail;
  const [status, setStatus] = useState(t('reader.loadingPreviewEllipsis'));

  useEffect(() => {
    const target = host.current;
    if (!target) return;
    const abort = new AbortController();
    let url = '';
    // Un riquadro per tentativo: un disegno annullato non lascia pagine in quello nuovo.
    const sheet = target.appendChild(document.createElement('div'));
    loadRef
      .current()
      .then(async (data) => {
        if (abort.signal.aborted) return;
        if (attachment.type === 'pdf') {
          const total = await renderPdf(data, sheet, abort.signal);
          if (abort.signal.aborted) return;
          setStatus(
            total > PDF_MAX_PAGES
              ? t('reader.showingPagesOfOpenThe', { PDF_MAX_PAGES, total })
              : ''
          );
        } else {
          url = URL.createObjectURL(new Blob([data]));
          const img = new Image();
          img.alt = attachment.name;
          img.src = url;
          await img.decode();
          if (abort.signal.aborted) return;
          sheet.appendChild(img);
          setStatus('');
        }
      })
      .catch((err) => {
        console.error('Anteprima non riuscita', err);
        if (!abort.signal.aborted) failRef.current();
      });
    return () => {
      abort.abort();
      sheet.remove();
      if (url) URL.revokeObjectURL(url);
    };
  }, [attachment.name, attachment.type]);

  return (
    <>
      {status && <div className="attachment-status">{status}</div>}
      <div className="attachment-pages" ref={host} />
    </>
  );
};

/** Copia negli appunti la prima pagina (o l'immagine) disegnata dentro `box`. */
async function copyPicture(box: HTMLElement) {
  const drawn = box.querySelector<HTMLCanvasElement | HTMLImageElement>('canvas, img');
  if (!drawn) return;
  let canvas = drawn as HTMLCanvasElement;
  if (drawn instanceof HTMLImageElement) {
    canvas = document.createElement('canvas');
    canvas.width = drawn.naturalWidth;
    canvas.height = drawn.naturalHeight;
    canvas.getContext('2d')?.drawImage(drawn, 0, 0);
  }
  const blob = new Promise<Blob>((done, fail) =>
    canvas.toBlob((b) => (b ? done(b) : fail(new Error(t('reader.emptyImage')))), 'image/png')
  );
  await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
}

const Icon: React.FC<{ attachment: Attachment }> = ({ attachment }) => {
  const id =
    attachment.type === 'zip'
      ? 'fileArchive'
      : isImage(attachment)
        ? 'fileImage'
        : attachment.type === 'pdf' || attachment.type === 'doc'
          ? 'document'
          : 'file';
  return <AppIcon id={id} size={40} strokeWidth={1} />;
};

/** Gli allegati sotto il testo, come in Mail: i PDF disegnati, il resto a icona. */
export const AttachmentArea: React.FC<Props> = ({
  attachments,
  load,
  onAttachment,
  onSaveAs,
  isCollapsed,
  onToggle,
}) => {
  const [asIcon, setAsIcon] = useState<Set<number>>(new Set());
  const [selected, setSelected] = useState<number | null>(null);
  const [menu, setMenu] = useState<{ x: number; y: number; index: number } | null>(null);
  const [quickLook, setQuickLook] = useState<number | null>(null);
  const boxes = useRef(new Map<number, HTMLElement>());
  // Ciò che è già stato letto non si riscarica riaprendo l'anteprima, anche senza rete.
  const files = useRef(new Map<string, Promise<ArrayBuffer>>());
  const read = (index: number) => {
    const key = `${index}-${attachments[index].name}`;
    let file = files.current.get(key);
    if (!file) {
      file = load!(index);
      files.current.set(key, file);
      file.catch(() => files.current.delete(key));
    }
    // pdf.js si prende i byte che riceve: gli si dà una copia.
    return file.then((data) => data.slice(0));
  };

  const inline = new Set(
    attachments
      .map((a, i) => (load && a.type === 'pdf' && !asIcon.has(i) ? i : -1))
      .filter((i) => i >= 0)
      .slice(0, PDF_MAX_PREVIEWS)
  );
  // Un'anteprima che non si riesce a disegnare torna un'icona.
  const showAsIcon = (index: number) => setAsIcon((old) => new Set(old).add(index));

  // Un clic altrove toglie l'evidenziazione; quello nel menu no.
  useEffect(() => {
    if (selected === null) return;
    const away = (e: MouseEvent) => {
      if (!(e.target as HTMLElement).closest('.attachment-sheet, .attachment-file, .ctx-menu')) {
        setSelected(null);
      }
    };
    window.addEventListener('mousedown', away);
    return () => window.removeEventListener('mousedown', away);
  }, [selected]);

  useEffect(() => {
    if (quickLook === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setQuickLook(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [quickLook]);

  const entries = (index: number): ContextMenuEntry[] => {
    const previewable = Boolean(load && canPreview(attachments[index]));
    return [
      { label: t('attachment.open'), disabled: !onAttachment, onClick: () => onAttachment?.(index, false) },
      {
        label: t('attachment.quickLook'),
        disabled: !previewable,
        onClick: () => setQuickLook(index),
      },
      { divider: true },
      { label: t('attachment.save'), disabled: !onSaveAs, onClick: () => onSaveAs?.(index) },
      {
        label: t('attachment.download'),
        disabled: !onAttachment,
        onClick: () => onAttachment?.(index, true),
      },
      {
        label: t('attachment.copyImage'),
        disabled: !inline.has(index) || (attachments[index].type === 'pdf' && isCollapsed(index)),
        onClick: () => {
          const box = boxes.current.get(index);
          if (box) void copyPicture(box).catch((err) => console.error('Copia non riuscita', err));
        },
      },
    ];
  };

  const events = (index: number) => ({
    onClick: () => setSelected((current) => (current === index ? null : index)),
    onDoubleClick: () => onAttachment?.(index, false),
    onContextMenu: (e: React.MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setSelected(index);
      setMenu({ x: e.clientX, y: e.clientY, index });
    },
  });

  return (
    <div className="attachment-area">
      {attachments.map((att, index) =>
        inline.has(index) ? (
          <div key={`${index}-${att.name}`} className="attachment-inline">
            {att.type === 'pdf' && (
              <button
                type="button"
                className="pdf-preview-toggle"
                onClick={() => onToggle(index)}
                onContextMenu={events(index).onContextMenu}
                aria-expanded={!isCollapsed(index)}
                title={isCollapsed(index) ? t('reader.expandPreview') : t('reader.collapsePreview')}
              >
                {isCollapsed(index) ? <AppIcon id="chevronRight" size={14} /> : <AppIcon id="chevronDown" size={14} />}
                <span>{att.name}</span>
              </button>
            )}
            {!(att.type === 'pdf' && isCollapsed(index)) && (
              <div
                className={`attachment-sheet ${selected === index ? 'selected' : ''}`}
                title={att.name}
                ref={(el) => {
                  if (el) boxes.current.set(index, el);
                  else boxes.current.delete(index);
                }}
                {...events(index)}
              >
                <Preview attachment={att} load={() => read(index)} onFail={() => showAsIcon(index)} />
              </div>
            )}
          </div>
        ) : (
          <button
            type="button"
            key={`${index}-${att.name}`}
            className={`attachment-file ${selected === index ? 'selected' : ''}`}
            title={`${att.name} (${att.size})`}
            {...events(index)}
          >
            <span className="attachment-icon">
              <Icon attachment={att} />
            </span>
            <span className="attachment-name">{att.name}</span>
          </button>
        )
      )}
      {menu && (
        <ContextMenu x={menu.x} y={menu.y} items={entries(menu.index)} onClose={() => setMenu(null)} />
      )}
      {quickLook !== null && load && (
        <div className="quicklook" onClick={() => setQuickLook(null)}>
          <div className="quicklook-window" onClick={(e) => e.stopPropagation()}>
            <div className="quicklook-title">
              <button type="button" className="mac-btn" onClick={() => setQuickLook(null)}>
                {t('reader.close')}
              </button>
              <span>{attachments[quickLook].name}</span>
            </div>
            <div className="quicklook-body">
              <Preview
                attachment={attachments[quickLook]}
                load={() => read(quickLook)}
                onFail={() => setQuickLook(null)}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
