import React, { useEffect, useRef, useState } from 'react';
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  ArrowUp,
  Bold,
  Check,
  ChevronDown,
  Clock,
  Eye,
  FileCode2,
  Italic,
  LayoutList,
  List,
  Paperclip,
  Plus,
  RemoveFormatting,
  Reply,
  Smile,
  Strikethrough,
  Underline,
  X,
} from 'lucide-react';
import { Attachment } from '../types';
import { MailAccount } from './AddAccountModal';
import { MacSelect } from './MacSelect';
import { WindowControls } from './WindowControls';
import { renderMarkdownToHtml } from '../utils/markdown';
import { MailSignature } from './SettingsModal';

interface ComposeModalProps {
  accounts: MailAccount[];
  signatures: MailSignature[];
  defaultSignatureId: string;
  defaultAccountId?: string | null;
  windowControlsStyle: 'apple' | 'standard';
  initialTo?: string;
  initialSubject?: string;
  initialBody?: string;
  onOpenSignaturesSettings: () => void;
  onClose: () => void;
  onSend: (payload: {
    fromAccount: MailAccount;
    to: string;
    cc: string;
    bcc: string;
    replyTo: string;
    priority: 'normal' | 'high' | 'low';
    subject: string;
    body: string;
    attachments: Attachment[];
    scheduledLabel?: string;
  }) => void;
}

const QUICK_EMOJIS = ['😊', '👍', '🙏', '🎉', '❤️', '🔥', '✅', '📎', '📅', '👋', '💡', '🚀'];

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export const ComposeModal: React.FC<ComposeModalProps> = ({
  accounts,
  signatures,
  defaultSignatureId,
  defaultAccountId,
  windowControlsStyle,
  initialTo = '',
  initialSubject = '',
  initialBody = '',
  onOpenSignaturesSettings,
  onClose,
  onSend,
}) => {
  const [fromId, setFromId] = useState<string>(
    defaultAccountId || accounts[0]?.id || ''
  );
  const [to, setTo] = useState(initialTo);
  const [cc, setCc] = useState('');
  const [bcc, setBcc] = useState('');
  const [replyTo, setReplyTo] = useState('');
  const [priority, setPriority] = useState<'normal' | 'high' | 'low'>('normal');
  const [selectedSigId, setSelectedSigId] = useState<string>(defaultSignatureId || 'none');
  const [subject, setSubject] = useState(initialSubject);
  const [attachments, setAttachments] = useState<Attachment[]>([]);

  const [showCc, setShowCc] = useState(true);
  const [showBcc, setShowBcc] = useState(false);
  const [showReplyTo, setShowReplyTo] = useState(false);
  const [showPriority, setShowPriority] = useState(false);

  const [showFormatBar, setShowFormatBar] = useState(true);
  const [markdownMode, setMarkdownMode] = useState(false);
  const [markdownPreview, setMarkdownPreview] = useState(false);
  const [markdownText, setMarkdownText] = useState(initialBody);
  const [textStyle, setTextStyle] = useState<'p' | 'h1' | 'h2' | 'pre'>('p');
  const [fontFamily, setFontFamily] = useState('Helvetica');
  const [fontWeight, setFontWeight] = useState<'Regular' | 'Medium' | 'Bold'>('Regular');
  const [fontSize, setFontSize] = useState('12');
  const [textColor, setTextColor] = useState('#000000');
  const [alignment, setAlignment] = useState<'left' | 'center' | 'right'>('left');
  const [maximized, setMaximized] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const dragStartRef = useRef<{ mx: number; my: number; ox: number; oy: number } | null>(
    null
  );
  const [openPopover, setOpenPopover] = useState<
    'headers' | 'emoji' | 'sendLater' | 'color' | 'list' | 'contacts' | null
  >(null);

  const handleToolbarMouseDown = (e: React.MouseEvent) => {
    if (maximized) return;
    if ((e.target as HTMLElement).closest('button, input, .glass-pill')) return;
    dragStartRef.current = {
      mx: e.clientX,
      my: e.clientY,
      ox: dragOffset.x,
      oy: dragOffset.y,
    };
    const onMove = (ev: MouseEvent) => {
      if (!dragStartRef.current) return;
      setDragOffset({
        x: dragStartRef.current.ox + (ev.clientX - dragStartRef.current.mx),
        y: dragStartRef.current.oy + (ev.clientY - dragStartRef.current.my),
      });
    };
    const onUp = () => {
      dragStartRef.current = null;
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
    };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
  };

  const editorRef = useRef<HTMLDivElement>(null);
  const mdTextareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const toolbarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (editorRef.current && initialBody) {
      editorRef.current.innerText = initialBody;
    }
  }, [initialBody]);

  useEffect(() => {
    if (!openPopover) return;
    const onOutside = (e: MouseEvent) => {
      if (toolbarRef.current && !toolbarRef.current.contains(e.target as Node)) {
        setOpenPopover(null);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenPopover(null);
    };
    window.addEventListener('mousedown', onOutside);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('mousedown', onOutside);
      window.removeEventListener('keydown', onKey);
    };
  }, [openPopover]);

  const fromAccount = accounts.find((a) => a.id === fromId) ?? accounts[0];
  const activeSignature = signatures.find((s) => s.id === selectedSigId) ?? null;

  const bodyText = () => {
    const raw = markdownMode ? markdownText : editorRef.current?.innerText ?? '';
    return activeSignature ? `${raw}\n\n${activeSignature.content}` : raw;
  };

  const triggerSend = (scheduledLabel?: string) => {
    const cleanTo = to.trim();
    if (!cleanTo) {
      return;
    }
    onSend({
      fromAccount,
      to: cleanTo,
      cc: cc.trim(),
      bcc: bcc.trim(),
      replyTo: replyTo.trim(),
      priority,
      subject: subject.trim() || '(Nessun oggetto)',
      body: bodyText(),
      attachments,
      scheduledLabel,
    });
  };

  const handleAttachFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    const added: Attachment[] = Array.from(files).map((f) => {
      const lower = f.name.toLowerCase();
      const type: Attachment['type'] = lower.endsWith('.pdf')
        ? 'pdf'
        : /\.(png|jpe?g|gif|webp|svg)$/.test(lower)
        ? 'image'
        : /\.(zip|tar|gz)$/.test(lower)
        ? 'zip'
        : 'doc';
      return { name: f.name, size: formatBytes(f.size), type };
    });
    setAttachments((prev) => [...prev, ...added]);
    e.target.value = '';
  };

  const applyFormat = (cmd: string) => {
    if (markdownMode) {
      const ta = mdTextareaRef.current;
      if (!ta) return;
      const start = ta.selectionStart;
      const end = ta.selectionEnd;
      const selected = markdownText.slice(start, end) || 'testo';
      const wrapped =
        cmd === 'bold'
          ? `**${selected}**`
          : cmd === 'italic'
          ? `*${selected}*`
          : cmd === 'insertUnorderedList'
          ? `\n- ${selected}`
          : selected;
      const next =
        markdownText.slice(0, start) + wrapped + markdownText.slice(end);
      setMarkdownText(next);
      return;
    }
    editorRef.current?.focus();
    document.execCommand(cmd, false);
  };

  const toggleMarkdownMode = () => {
    if (!markdownMode) {
      setMarkdownText(editorRef.current?.innerText ?? '');
      setMarkdownMode(true);
      setMarkdownPreview(false);
    } else {
      setMarkdownMode(false);
      setMarkdownPreview(false);
      requestAnimationFrame(() => {
        if (editorRef.current) editorRef.current.innerText = markdownText;
      });
    }
  };

  const insertEmoji = (emoji: string) => {
    if (markdownMode) {
      setMarkdownText((prev) => prev + emoji);
      setOpenPopover(null);
      return;
    }
    const el = editorRef.current;
    if (!el) return;
    el.focus();
    document.execCommand('insertText', false, emoji);
    setOpenPopover(null);
  };

  return (
    <div className="compose-overlay compose-overlay-passthrough">
      <div
        className={`compose-window ${maximized ? 'maximized' : ''}`}
        style={
          maximized
            ? undefined
            : { transform: `translate(${dragOffset.x}px, ${dragOffset.y}px)` }
        }
        onClick={(e) => e.stopPropagation()}
      >
        {/* Mail2.app ComposeWindow.toolbar */}
        <div
          className="compose-toolbar"
          ref={toolbarRef}
          onMouseDown={handleToolbarMouseDown}
        >
          <WindowControls
            variant={windowControlsStyle}
            onAction={(action) => {
              if (action === 'close') onClose();
              else if (action === 'maximize') setMaximized((v) => !v);
            }}
          />

          <div className="toolbar-spacer" />

          <div className="toolbar-group" style={{ gap: 8 }}>
            {/* Pill 1: ReplyMode | Aa | Emoji | MD */}
            <div className="glass-pill">
              <button
                type="button"
                className="pill-btn"
                title="Modalità risposta"
              >
                <Reply size={14} />
              </button>
              <button
                type="button"
                className={`pill-btn ${showFormatBar ? 'active' : ''}`}
                onClick={() => setShowFormatBar((v) => !v)}
                title="Mostra/nascondi barra formato (Aa)"
                style={{ fontWeight: 600, fontSize: 13 }}
              >
                Aa
              </button>

              <div className="toolbar-dropdown-wrap">
                <button
                  type="button"
                  className={`pill-btn ${openPopover === 'emoji' ? 'active' : ''}`}
                  onClick={() =>
                    setOpenPopover((p) => (p === 'emoji' ? null : 'emoji'))
                  }
                  title="Inserisci emoji"
                >
                  <Smile size={14} />
                </button>
                {openPopover === 'emoji' && (
                  <div className="mac-select-menu compose-emoji-pop">
                    {QUICK_EMOJIS.map((em) => (
                      <button
                        key={em}
                        type="button"
                        className="compose-emoji-btn"
                        onClick={() => insertEmoji(em)}
                      >
                        {em}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button
                type="button"
                className={`pill-btn ${markdownMode ? 'active' : ''}`}
                onClick={toggleMarkdownMode}
                title="Modalità Markdown"
              >
                <FileCode2 size={14} />
              </button>

              {markdownMode && (
                <button
                  type="button"
                  className={`pill-btn ${markdownPreview ? 'active' : ''}`}
                  onClick={() => setMarkdownPreview((v) => !v)}
                  title="Anteprima Markdown"
                >
                  <Eye size={14} />
                </button>
              )}
            </div>

            {/* Pill 2: Header fields */}
            <div className="glass-pill toolbar-dropdown-wrap">
              <button
                type="button"
                className={`pill-btn ${openPopover === 'headers' ? 'active' : ''}`}
                onClick={() =>
                  setOpenPopover((p) => (p === 'headers' ? null : 'headers'))
                }
                title="Campi intestazione"
                style={{ gap: 2, padding: '0 8px' }}
              >
                <LayoutList size={14} />
                <ChevronDown size={11} />
              </button>
              {openPopover === 'headers' && (
                <div className="mac-select-menu toolbar-dropdown-menu">
                  {[
                    { label: 'Campo indirizzo Cc', state: showCc, set: setShowCc },
                    { label: 'Campo indirizzo Ccn', state: showBcc, set: setShowBcc },
                    {
                      label: 'Campo indirizzo Rispondi a',
                      state: showReplyTo,
                      set: setShowReplyTo,
                    },
                    {
                      label: 'Campo priorità',
                      state: showPriority,
                      set: setShowPriority,
                    },
                  ].map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      className="mac-select-option"
                      onClick={() => {
                        item.set((v) => !v);
                        setOpenPopover(null);
                      }}
                    >
                      <span className="mac-select-check">
                        {item.state && <Check size={12} strokeWidth={2.5} />}
                      </span>
                      <span>{item.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Pill 3: Attach */}
            <div className="glass-pill">
              <input
                ref={fileInputRef}
                type="file"
                multiple
                style={{ display: 'none' }}
                onChange={handleAttachFiles}
              />
              <button
                type="button"
                className="pill-btn"
                onClick={() => fileInputRef.current?.click()}
                title="Allega file"
                style={{ gap: 2, padding: '0 8px' }}
              >
                <Paperclip size={14} />
                <ChevronDown size={11} />
              </button>
            </div>

            {/* Pill 4: Send Later */}
            <div className="glass-pill toolbar-dropdown-wrap">
              <button
                type="button"
                className={`pill-btn ${openPopover === 'sendLater' ? 'active' : ''}`}
                disabled={!to.trim()}
                onClick={() =>
                  setOpenPopover((p) => (p === 'sendLater' ? null : 'sendLater'))
                }
                title="Salva in Bozze con un orario (l’invio automatico non è disponibile)"
                style={{ gap: 2, padding: '0 8px' }}
              >
                <Clock size={14} />
                <ChevronDown size={11} />
              </button>
              {openPopover === 'sendLater' && (
                <div className="mac-select-menu" style={{ right: 0 }}>
                  {[
                    'Stasera (21:00)',
                    'Domani mattina (08:00)',
                    'Lunedì mattina (08:00)',
                  ].map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      className="mac-select-option"
                      onClick={() => {
                        setOpenPopover(null);
                        triggerSend(opt);
                      }}
                    >
                      <span className="mac-select-check" />
                      <span>{opt}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="toolbar-spacer" />

          <button
            type="button"
            className="compose-send-pill"
            disabled={!to.trim()}
            onClick={() => triggerSend()}
            title="Invia"
          >
            <ArrowUp size={15} strokeWidth={2.5} />
          </button>
        </div>

        {/* Header Fields */}
        <div className="compose-field" style={{ justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flex: 1 }}>
            <label>A:</label>
            <input
              value={to}
              onChange={(e) => setTo(e.target.value)}
              placeholder="nome@esempio.com"
              autoFocus
            />
          </div>
          <div className="toolbar-dropdown-wrap">
            <button
              type="button"
              className="compose-add-contact-btn"
              onClick={() =>
                setOpenPopover((p) => (p === 'contacts' ? null : 'contacts'))
              }
              title="Aggiungi destinatario da Contatti"
            >
              <Plus size={12} />
            </button>
            {openPopover === 'contacts' && (
              <div className="mac-select-menu" style={{ right: 0, minWidth: 210 }}>
                {[
                  { name: 'Marco Bellini', email: 'marco.bellini@studioforma.it' },
                  { name: 'Elena Rossi', email: 'elena.rossi@archivio.org' },
                  { name: 'Apple Developer', email: 'developer@insideapple.apple.com' },
                ].map((c) => (
                  <button
                    key={c.email}
                    type="button"
                    className="mac-select-option"
                    onClick={() => {
                      setTo((prev) => (prev.trim() ? `${prev}, ${c.email}` : c.email));
                      setOpenPopover(null);
                    }}
                  >
                    <span className="mac-select-check" />
                    <span>{c.name}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
        {showCc && (
          <div className="compose-field">
            <label>Cc:</label>
            <input value={cc} onChange={(e) => setCc(e.target.value)} />
          </div>
        )}
        {showBcc && (
          <div className="compose-field">
            <label>Ccn:</label>
            <input value={bcc} onChange={(e) => setBcc(e.target.value)} />
          </div>
        )}
        {showReplyTo && (
          <div className="compose-field">
            <label>Rispondi a:</label>
            <input value={replyTo} onChange={(e) => setReplyTo(e.target.value)} />
          </div>
        )}
        <div className="compose-field">
          <label>Oggetto:</label>
          <input
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Oggetto del messaggio"
          />
        </div>
        <div className="compose-field" style={{ justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <label>Da:</label>
              <MacSelect
                value={fromAccount.id}
                onChange={setFromId}
                options={accounts.map((a) => ({
                  value: a.id,
                  label: `${a.name} <${a.email}>`,
                }))}
              />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <label style={{ minWidth: 'auto' }}>Firma:</label>
              <MacSelect
                value={selectedSigId}
                onChange={(v) => {
                  if (v === '__edit__') {
                    onOpenSignaturesSettings();
                    return;
                  }
                  setSelectedSigId(v);
                }}
                options={[
                  { value: 'none', label: 'Nessuna' },
                  ...signatures.map((s) => ({ value: s.id, label: s.name })),
                  { value: '__edit__', label: 'Modifica firme…' },
                ]}
              />
            </div>
          </div>
          {showPriority && (
            <MacSelect
              value={priority}
              onChange={setPriority}
              options={[
                { value: 'normal', label: 'Priorità normale' },
                { value: 'high', label: 'Priorità alta' },
                { value: 'low', label: 'Priorità bassa' },
              ]}
            />
          )}
        </div>

        {/* Mail2.app Format Inspector Bar (below Da:) */}
        {showFormatBar && (
          <div className="compose-format-bar">
            <MacSelect
              value={textStyle}
              onChange={(v) => {
                setTextStyle(v);
                if (!markdownMode) {
                  editorRef.current?.focus();
                  document.execCommand('formatBlock', false, v);
                }
              }}
              options={[
                { value: 'p', label: 'Body' },
                { value: 'h1', label: 'Titolo' },
                { value: 'h2', label: 'Sottotitolo' },
                { value: 'pre', label: 'Codice' },
              ]}
            />
            <MacSelect
              value={fontFamily}
              onChange={(v) => {
                setFontFamily(v);
                if (!markdownMode) {
                  editorRef.current?.focus();
                  document.execCommand('fontName', false, v);
                }
              }}
              options={[
                { value: 'Helvetica', label: 'Helvetica' },
                { value: 'SF Pro Text', label: 'SF Pro' },
                { value: 'Inter Variable', label: 'Inter' },
                { value: 'Menlo', label: 'Menlo' },
              ]}
            />
            <MacSelect
              value={fontWeight}
              onChange={(v) => {
                setFontWeight(v);
                if (!markdownMode && v === 'Bold') applyFormat('bold');
              }}
              options={[
                { value: 'Regular', label: 'Regular' },
                { value: 'Medium', label: 'Medium' },
                { value: 'Bold', label: 'Bold' },
              ]}
            />
            <MacSelect
              value={fontSize}
              onChange={(v) => setFontSize(v)}
              options={[
                { value: '10', label: '10' },
                { value: '12', label: '12' },
                { value: '14', label: '14' },
                { value: '16', label: '16' },
                { value: '18', label: '18' },
                { value: '24', label: '24' },
              ]}
            />

            <div className="toolbar-dropdown-wrap">
              <button
                type="button"
                className="compose-color-swatch"
                style={{ backgroundColor: textColor }}
                onClick={() =>
                  setOpenPopover((p) => (p === 'color' ? null : 'color'))
                }
                title="Colore testo"
              />
              {openPopover === 'color' && (
                <div className="mac-select-menu compose-color-pop">
                  {['#000000', '#1d1d1f', '#0a84ff', '#ff453a', '#30d158', '#ff9f0a'].map(
                    (hex) => (
                      <button
                        key={hex}
                        type="button"
                        className="compose-color-swatch"
                        style={{ backgroundColor: hex }}
                        onClick={() => {
                          setTextColor(hex);
                          if (!markdownMode) {
                            editorRef.current?.focus();
                            document.execCommand('foreColor', false, hex);
                          }
                          setOpenPopover(null);
                        }}
                      />
                    )
                  )}
                </div>
              )}
            </div>

            <button
              type="button"
              className="tb-btn"
              onClick={() => applyFormat('removeFormat')}
              title="Cancella formattazione"
            >
              <RemoveFormatting size={13} />
            </button>

            <div className="tb-segmented">
              <button
                type="button"
                className="tb-btn"
                onClick={() => applyFormat('bold')}
                title="Grassetto"
              >
                <Bold size={12} />
              </button>
              <button
                type="button"
                className="tb-btn"
                onClick={() => applyFormat('italic')}
                title="Corsivo"
              >
                <Italic size={12} />
              </button>
              <button
                type="button"
                className="tb-btn"
                onClick={() => applyFormat('underline')}
                title="Sottolineato"
              >
                <Underline size={12} />
              </button>
              <button
                type="button"
                className="tb-btn"
                onClick={() => applyFormat('strikeThrough')}
                title="Barrato"
              >
                <Strikethrough size={12} />
              </button>
            </div>

            <div className="tb-segmented">
              <button
                type="button"
                className={`tb-btn ${alignment === 'left' ? 'active' : ''}`}
                onClick={() => {
                  setAlignment('left');
                  applyFormat('justifyLeft');
                }}
                title="Allinea a sinistra"
              >
                <AlignLeft size={12} />
              </button>
              <button
                type="button"
                className={`tb-btn ${alignment === 'center' ? 'active' : ''}`}
                onClick={() => {
                  setAlignment('center');
                  applyFormat('justifyCenter');
                }}
                title="Centra"
              >
                <AlignCenter size={12} />
              </button>
              <button
                type="button"
                className={`tb-btn ${alignment === 'right' ? 'active' : ''}`}
                onClick={() => {
                  setAlignment('right');
                  applyFormat('justifyRight');
                }}
                title="Allinea a destra"
              >
                <AlignRight size={12} />
              </button>
            </div>

            <div className="tb-segmented toolbar-dropdown-wrap">
              <button
                type="button"
                className="tb-btn"
                onClick={() => applyFormat('insertUnorderedList')}
                title="Elenco puntato"
                style={{ gap: 2 }}
              >
                <List size={12} />
                <ChevronDown size={10} />
              </button>
            </div>
          </div>
        )}

        {attachments.length > 0 && (
          <div className="compose-attachments-bar">
            <span style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>
              Demo: i file non vengono caricati
            </span>
            {attachments.map((att, idx) => (
              <span key={`${att.name}-${idx}`} className="attachment-chip">
                <Paperclip size={12} />
                <span>{att.name}</span>
                <span style={{ color: 'var(--text-muted)' }}>({att.size})</span>
                <button
                  type="button"
                  className="search-token-x"
                  style={{ color: 'var(--text-muted)' }}
                  onClick={() =>
                    setAttachments((prev) => prev.filter((_, i) => i !== idx))
                  }
                  title="Rimuovi allegato"
                >
                  <X size={11} />
                </button>
              </span>
            ))}
          </div>
        )}

        {markdownMode ? (
          markdownPreview ? (
            <div
              className="compose-editor compose-md-preview"
              dangerouslySetInnerHTML={{
                __html: renderMarkdownToHtml(markdownText || '*Nessun contenuto*'),
              }}
            />
          ) : (
            <textarea
              ref={mdTextareaRef}
              className="compose-textarea compose-md-input"
              value={markdownText}
              onChange={(e) => setMarkdownText(e.target.value)}
              placeholder="Scrivi in Markdown (# Titolo, **grassetto**, *corsivo*, - lista, [link](https://...))"
            />
          )
        ) : (
          <div
            ref={editorRef}
            className="compose-editor"
            contentEditable
            suppressContentEditableWarning
            data-placeholder="Scrivi il messaggio..."
          />
        )}

        {activeSignature && (
          <div className="compose-signature-preview">
            {activeSignature.content}
          </div>
        )}
      </div>
    </div>
  );
};
