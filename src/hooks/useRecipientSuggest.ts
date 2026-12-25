import React, { useLayoutEffect, useRef, useState } from 'react';
import {
  addressAt,
  addressesIn,
  insertAddress,
  suggestRecipients,
  type Candidate,
} from '../utils/recipientSuggestions';

/** Stato e tastiera del menu dei suggerimenti di un campo destinatari. */
export function useRecipientSuggest(
  value: string,
  onChange: (value: string) => void,
  candidates: Candidate[],
  otherFields: string[]
) {
  const inputRef = useRef<HTMLInputElement>(null);
  /** Posizione del cursore mentre si scrive; `null` a menu chiuso. */
  const [caret, setCaret] = useState<number | null>(null);
  const [active, setActive] = useState(0);
  const nextCaret = useRef<number | null>(null);

  let items: Candidate[] = [];
  if (caret !== null) {
    const current = addressAt(value, caret);
    const others = value.slice(0, current.start) + value.slice(current.end + 1);
    items = suggestRecipients(candidates, current.text, [others, ...otherFields].flatMap(addressesIn));
  }

  useLayoutEffect(() => {
    if (nextCaret.current === null) return;
    inputRef.current?.setSelectionRange(nextCaret.current, nextCaret.current);
    nextCaret.current = null;
  }, [value]);

  const close = () => setCaret(null);

  const pick = (candidate: Candidate) => {
    if (caret === null) return;
    const next = insertAddress(value, caret, candidate.email);
    nextCaret.current = next.caret;
    onChange(next.value);
    close();
  };

  const onInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value);
    setCaret(e.target.selectionStart ?? e.target.value.length);
    setActive(0);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    // Spostando il cursore il menu non riguarda più l'indirizzo scritto.
    if (['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return close();
    if (items.length === 0 || e.nativeEvent.isComposing) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      const step = e.key === 'ArrowDown' ? 1 : -1;
      setActive((i) => (i + step + items.length) % items.length);
    } else if ((e.key === 'Enter' && !e.metaKey && !e.ctrlKey) || (e.key === 'Tab' && !e.shiftKey)) {
      pick(items[active] ?? items[0]);
    } else if (e.key === 'Escape') {
      close();
    } else {
      return;
    }
    e.preventDefault();
    e.stopPropagation();
  };

  return { inputRef, items, active, setActive, pick, close, onInput, onKeyDown };
}
