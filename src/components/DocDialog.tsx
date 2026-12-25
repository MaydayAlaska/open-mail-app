import React, { useEffect, useRef } from 'react';
import type { Section } from '../utils/docSections';
import { t } from '../i18n';

interface DocDialogProps {
  title: string;
  sections: Section[];
  /** La sezione da portare in vista. */
  focus?: string;
  onClose: () => void;
}

/** Un testo da leggere in una finestra: novità di versione e argomenti dell'aiuto. */
export const DocDialog: React.FC<DocDialogProps> = ({ title, sections, focus, onClose }) => {
  const body = useRef<HTMLDivElement>(null);
  useEffect(() => {
    body.current?.querySelector('[data-focus]')?.scrollIntoView({ block: 'start' });
  }, [focus]);
  return (
    <div className="compose-overlay" onMouseDown={onClose}>
      <div
        className="assistant-window doc-window"
        role="dialog"
        aria-label={title}
        onMouseDown={(e) => e.stopPropagation()}
        onKeyDown={(e) => e.key === 'Escape' && onClose()}
      >
        <div className="assistant-body">
          <div className="assistant-heading">{title}</div>
          <div className="doc-body" ref={body}>
            {sections.length === 0 && <p>{t('app.thereAreNoNotesFor')}</p>}
            {sections.map((section) => (
              <section key={section.title} data-focus={section.title === focus || undefined}>
                {sections.length > 1 && <h3>{section.title}</h3>}
                {section.blocks.map((block, i) =>
                  block.kind === 'heading' ? (
                    <h4 key={i}>{block.text}</h4>
                  ) : block.kind === 'item' ? (
                    <div key={i} className="doc-item">
                      {block.text}
                    </div>
                  ) : block.kind === 'code' ? (
                    <pre key={i}>{block.text}</pre>
                  ) : (
                    <p key={i}>{block.text}</p>
                  )
                )}
              </section>
            ))}
          </div>
          <div className="assistant-footer">
            <span />
            <button type="button" className="mac-btn primary" autoFocus onClick={onClose}>
              {t('reader.close')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
