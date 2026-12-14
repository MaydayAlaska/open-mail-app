import type React from 'react';
import { backendAvailable, sanitizeHtml } from '../utils/mailBackend';

/** Ciò che, inserito nella pagina, farebbe scaricare qualcosa dalla rete. */
const LOADS = /<(img|image|video|audio|source|picture|svg|iframe|object|embed|link)\b|url\s*\(/i;

/** L'HTML incollato o trascinato passa dallo stesso filtro usato per l'invio: niente risorse remote. */
export function useSafePaste() {
  const insert = (html: string, text: string) => {
    const asText = () => document.execCommand('insertText', false, text);
    if (!backendAvailable()) return void asText();
    void sanitizeHtml(html).then((clean) => document.execCommand('insertHTML', false, clean), asText);
  };

  const onPaste = (e: React.ClipboardEvent) => {
    const html = e.clipboardData.getData('text/html');
    if (!html) return;
    e.preventDefault();
    insert(html, e.clipboardData.getData('text/plain'));
  };

  // Trascinando si interviene solo se serve: spostare testo nell'editor resta com'è.
  const onDrop = (e: React.DragEvent) => {
    const html = e.dataTransfer.getData('text/html');
    if (!LOADS.test(html)) return;
    e.preventDefault();
    const at = document.caretRangeFromPoint(e.clientX, e.clientY);
    const selection = window.getSelection();
    if (at && selection) {
      selection.removeAllRanges();
      selection.addRange(at);
    }
    insert(html, e.dataTransfer.getData('text/plain'));
  };

  return { onPaste, onDrop };
}
