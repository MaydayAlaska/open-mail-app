import React, { useEffect, useRef, useState } from 'react';
import { AppIcon } from '../AppIcon';
import {
  checkSignatureSize,
  readImageAsDataUrl,
  adaptSignatureColors,
} from '../../utils/signatureHtml';
import { sanitizeSignature } from '../../utils/mailBackend';
import { t } from '../../i18n';

interface SignatureEditorProps {
  /** Cambia quando si seleziona un'altra firma: riallinea l'editor. */
  signatureId: string;
  html: string;
  onChange: (html: string) => void;
}

type Mode = 'preview' | 'html';

const exec = (name: string, value?: string) => void document.execCommand(name, false, value);

export const SignatureEditor: React.FC<SignatureEditorProps> = ({ signatureId, html, onChange }) => {
  const [mode, setMode] = useState<Mode>('preview');
  const [error, setError] = useState('');
  const editorRef = useRef<HTMLDivElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  // L'editor è non controllato: lo riempio solo al cambio di firma o di scheda.
  useEffect(() => {
    let current = true;
    if (mode === 'preview') {
      void sanitizeSignature(html).then((clean) => {
        if (current && editorRef.current) editorRef.current.innerHTML = adaptSignatureColors(clean);
      });
    }
    setError('');
    return () => {
      current = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [signatureId, mode]);

  const turn = useRef(0);
  const commit = async () => {
    const mine = ++turn.current;
    const next = await sanitizeSignature(editorRef.current?.innerHTML ?? '');
    // Una modifica più recente ha già avviato la sua pulizia: questa risposta è superata.
    if (mine !== turn.current) return;
    const problem = checkSignatureSize(next);
    setError(problem ?? '');
    if (!problem) onChange(next);
  };

  const run = (name: string, value?: string) => {
    editorRef.current?.focus();
    exec(name, value);
    void commit();
  };

  const addLink = () => {
    const url = window.prompt(t('settings.linkAddress'), 'https://');
    if (url) run('createLink', url);
  };

  const addImage = async (file?: File) => {
    if (!file) return;
    try {
      run('insertImage', await readImageAsDataUrl(file));
    } catch (e) {
      setError(e instanceof Error ? e.message : t('settings.invalidImage'));
    }
    if (fileRef.current) fileRef.current.value = '';
  };

  return (
    <div className="sig-rich">
      <div className="sig-tabs">
        <button type="button" className={mode === 'preview' ? 'active' : ''} onClick={() => setMode('preview')}>
          {t('settings.preview')}
        </button>
        <button type="button" className={mode === 'html' ? 'active' : ''} onClick={() => setMode('html')}>
          HTML
        </button>
      </div>

      {mode === 'preview' ? (
        <>
          <div className="sig-toolbar">
            <button type="button" title={t('compose.bold')} onMouseDown={(e) => e.preventDefault()} onClick={() => run('bold')}><AppIcon id="bold" size={13} /></button>
            <button type="button" title={t('compose.italic')} onMouseDown={(e) => e.preventDefault()} onClick={() => run('italic')}><AppIcon id="italic" size={13} /></button>
            <button type="button" title={t('compose.underline')} onMouseDown={(e) => e.preventDefault()} onClick={() => run('underline')}><AppIcon id="underline" size={13} /></button>
            <button type="button" title={t('settings.link')} onMouseDown={(e) => e.preventDefault()} onClick={addLink}><AppIcon id="link" size={13} /></button>
            <button type="button" title={t('settings.image')} onClick={() => fileRef.current?.click()}><AppIcon id="image" size={13} /></button>
            <input
              ref={fileRef}
              type="file"
              accept="image/png,image/jpeg,image/gif,image/webp"
              hidden
              onChange={(e) => void addImage(e.target.files?.[0])}
            />
          </div>
          <div
            ref={editorRef}
            className="sig-visual"
            contentEditable
            suppressContentEditableWarning
            onInput={commit}
            onBlur={commit}
          />
        </>
      ) : (
        <textarea
          className="sig-textarea"
          spellCheck={false}
          value={html}
          onChange={(e) => {
            const problem = checkSignatureSize(e.target.value);
            setError(problem ?? '');
            if (!problem) onChange(e.target.value);
          }}
          placeholder={t('settings.yourHtml')}
        />
      )}
      <div className="sig-hint">
        {error || t('settings.theMaximumSizeIs100')}
      </div>
    </div>
  );
};
