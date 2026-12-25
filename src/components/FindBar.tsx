import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AppIcon } from './AppIcon';
import { findRanges, paint, reveal } from '../utils/find';
import { t } from '../i18n';

export type FindCommand =
  | 'open' | 'next' | 'previous' | 'useSelection' | 'jumpSelection' | 'jumpStart';

/** Il testo selezionato nell'app o dentro un messaggio HTML. */
const selection = (scope: HTMLElement) => {
  const documents = [
    document,
    ...[...scope.querySelectorAll('iframe')].map((f) => f.contentDocument),
  ];
  for (const doc of documents) {
    const found = doc?.getSelection();
    if (doc && found && found.rangeCount && found.toString().trim()) return { doc, found };
  }
  return null;
};

/** «Trova» nel messaggio aperto. Risponde ai comandi `mail-find` del menu. */
export const FindBar: React.FC<{
  scope: React.RefObject<HTMLElement>;
  /** Cambia quando cambia ciò che è mostrato. */
  content: string;
}> = ({ scope, content }) => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [index, setIndex] = useState(0);
  const [count, setCount] = useState(0);
  const input = useRef<HTMLInputElement>(null);

  const documents = useCallback(
    () =>
      [
        document,
        ...[...(scope.current?.querySelectorAll('iframe') ?? [])].map((f) => f.contentDocument),
      ].filter((d): d is Document => Boolean(d)),
    [scope]
  );

  const ranges = useCallback(
    (text: string) => {
      const root = scope.current;
      if (!root) return [];
      return [
        ...findRanges(root, text),
        ...[...root.querySelectorAll('iframe')].flatMap((f) =>
          f.contentDocument?.body ? findRanges(f.contentDocument.body, text) : []
        ),
      ];
    },
    [scope]
  );

  const show = useCallback(
    (text: string, wanted: number) => {
      const all = ranges(text);
      const next = all.length ? ((wanted % all.length) + all.length) % all.length : 0;
      documents().forEach((doc) =>
        paint(
          doc,
          all.filter((r) => r.startContainer.ownerDocument === doc),
          all[next]?.startContainer.ownerDocument === doc ? all[next] : undefined
        )
      );
      if (all[next]) reveal(all[next]);
      setCount(all.length);
      setIndex(next);
    },
    [ranges, documents]
  );

  const clear = useCallback(() => documents().forEach((doc) => paint(doc, [])), [documents]);

  useEffect(() => {
    if (!open) return clear();
    // I messaggi HTML si caricano dopo: si aspetta che il riquadro ci sia.
    const timer = window.setTimeout(() => show(query, 0), 150);
    return () => window.clearTimeout(timer);
  }, [open, query, content, show, clear]);

  useEffect(() => {
    const onCommand = (e: Event) => {
      const root = scope.current;
      if (!root) return;
      const command = (e as CustomEvent<FindCommand>).detail;
      if (command === 'open') {
        setOpen(true);
        requestAnimationFrame(() => input.current?.select());
      } else if (command === 'next' || command === 'previous') {
        if (!query) return;
        setOpen(true);
        show(query, index + (command === 'next' ? 1 : -1));
      } else if (command === 'useSelection') {
        const found = selection(root);
        if (found) setQuery(found.found.toString().trim());
      } else if (command === 'jumpSelection') {
        const found = selection(root);
        if (found) reveal(found.found.getRangeAt(0));
      } else {
        root.scrollTo({ top: 0 });
      }
    };
    window.addEventListener('mail-find', onCommand);
    return () => window.removeEventListener('mail-find', onCommand);
  }, [scope, query, index, show]);

  if (!open) return null;
  return (
    <div
      className="find-bar"
      onKeyDown={(e) => {
        if (e.key === 'Escape') setOpen(false);
        if (e.key === 'Enter') show(query, index + (e.shiftKey ? -1 : 1));
      }}
    >
      <input
        ref={input}
        className="mac-input"
        autoFocus
        placeholder={t('reader.findInMessage')}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <span className="find-count">{query ? (count ? t('reader.matchOf', { current: index + 1, count }) : t('reader.noResults')) : ''}</span>
      <button type="button" className="pill-btn" title={t('reader.previous')} onClick={() => show(query, index - 1)}>
        <AppIcon id="chevronUp" size={14} />
      </button>
      <button type="button" className="pill-btn" title={t('reader.next')} onClick={() => show(query, index + 1)}>
        <AppIcon id="chevronDown" size={14} />
      </button>
      <button type="button" className="pill-btn" title={t('reader.close')} onClick={() => setOpen(false)}>
        <AppIcon id="close" size={14} />
      </button>
    </div>
  );
};
