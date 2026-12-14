import { useEffect, useRef } from 'react';
import { substitute, TypingPrefs } from '../utils/substitutions';

/** Il testo del paragrafo prima del cursore, se il cursore è in un solo punto di testo. */
function beforeCaret() {
  const selection = window.getSelection();
  const node = selection?.anchorNode;
  if (!selection?.isCollapsed || node?.nodeType !== Node.TEXT_NODE) return '';
  return (node.textContent ?? '').slice(0, selection.anchorOffset).replace(/ /g, ' ');
}

export function useSubstitutions(editor: React.RefObject<HTMLElement>, prefs: TypingPrefs) {
  const latest = useRef(prefs);
  latest.current = prefs;
  useEffect(() => {
    const element = editor.current;
    if (!element) return;
    const onInput = (e: InputEvent) => {
      if (e.inputType !== 'insertText' || e.data?.length !== 1) return;
      const found = substitute(beforeCaret(), e.data, latest.current);
      if (!found) return;
      e.preventDefault();
      const selection = window.getSelection()!;
      for (let i = 0; i < found.remove; i++) selection.modify('extend', 'backward', 'character');
      if (found.remove) document.execCommand('delete');
      if (found.kind === 'text') document.execCommand('insertText', false, found.insert);
      else if (found.kind === 'list') {
        document.execCommand(found.ordered ? 'insertOrderedList' : 'insertUnorderedList');
      } else {
        const link = document.createElement('a');
        link.href = found.href;
        link.textContent = found.text;
        document.execCommand('insertHTML', false, `${link.outerHTML}&nbsp;`);
      }
    };
    element.addEventListener('beforeinput', onInput);
    return () => element.removeEventListener('beforeinput', onInput);
  }, [editor]);
}
