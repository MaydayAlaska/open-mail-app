/** Un testo pronto da riusare quando si scrive. */
export interface MailTemplate {
  id: string;
  name: string;
  /** Usato solo se il messaggio non ha ancora un oggetto. */
  subject: string;
  text: string;
}

/** Inserisce il testo dove sta il cursore; senza cursore nel messaggio, in cima (sopra il testo citato). */
export function insertInEditor(editor: HTMLElement, text: string) {
  const selection = window.getSelection();
  const inside = selection?.rangeCount && editor.contains(selection.anchorNode);
  const range = inside ? selection!.getRangeAt(0) : document.createRange();
  if (!inside) range.setStart(editor, 0);
  editor.focus();
  selection?.removeAllRanges();
  selection?.addRange(range);
  document.execCommand('insertText', false, text);
}
