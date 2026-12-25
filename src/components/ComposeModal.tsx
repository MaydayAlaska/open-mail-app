import React, { useEffect, useRef, useState } from 'react';
import { useSafePaste } from '../hooks/useSafePaste';
import { useBodyImage } from '../hooks/useBodyImage';
import { useSizeLimit } from '../hooks/useSizeLimit';
import { estimateMessageBytes, sizeProblem } from '../utils/messageSize';
import { AppIcon } from './AppIcon';
import { Attachment } from '../types';
import { ComposeFormatBar } from './compose/ComposeFormatBar';
import { TemplatePicker } from './compose/TemplatePicker';
import { insertInEditor, MailTemplate } from '../utils/templates';
import { RecipientInput } from './compose/RecipientInput';
import type { Candidate } from '../utils/recipientSuggestions';
import { MailAccount } from './AddAccountModal';
import { MacSelect } from './MacSelect';
import { WindowControls } from './WindowControls';
import { ATTACHMENT_LIMIT, decodedSize, fromFile } from '../utils/attachments';
import { renderMarkdownToHtml } from '../utils/markdown';
import { MailSignature } from './SettingsModal';
import { adaptSignatureColors, sanitizeSignatureHtml } from '../utils/signatureHtml';
import { useCleanSignature } from '../hooks/useCleanSignature';
import { useSubstitutions } from '../hooks/useSubstitutions';
import type { TypingPrefs } from '../utils/substitutions';
import { t } from '../i18n';
import { useWritingLanguage } from '../hooks/useWritingLanguage';
import { useQuoteLanguage } from '../hooks/useQuoteLanguage';
import { SpellLanguageMenu } from './compose/SpellLanguageMenu';
import type { Quote } from '../utils/quoting';
import { keepDirection } from '../utils/direction';

interface ComposeModalProps {
  accounts: MailAccount[];
  signatures: MailSignature[];
  defaultSignatureId: string;
  defaultAccountId?: string | null;
  windowControlsStyle: 'apple' | 'standard';
  initialTo?: string;
  initialSubject?: string;
  initialBody?: string;
  initialCc?: string;
  /** HTML da modificare, al posto del testo semplice. */
  initialHtml?: string;
  initialAttachments?: Attachment[];
  initialReplyTo?: string;
  /** Intestazioni che legano il messaggio alla conversazione. */
  inReplyTo?: string;
  references?: string[];
  /** Falso se il formato scelto è "Solo testo". */
  richText: boolean;
  initialPgp?: { sign: boolean; encrypt: boolean };
  /** Si inoltra un messaggio che era cifrato. */
  fromEncrypted?: boolean;
  /** Indirizzi proposti mentre si scrive. */
  contacts: Candidate[];
  initialBcc?: string;
  /** Correttore e sostituzioni mentre si scrive. */
  typing: TypingPrefs;
  /** Lingua del correttore quando non se ne riconosce una: `'app'` o un codice. */
  spellLanguage: string;
  /** Il messaggio citato, in risposte e inoltri. */
  quote?: Quote;
  /** Allegati da aggiungere se si scrive a qualcuno che non c'era. */
  recipientAttachments?: { known: string[]; load: () => Promise<Attachment[]> };
  /** Salva sul server; se torna un messaggio d'errore la finestra resta aperta. */
  onSaveDraft: (payload: Parameters<ComposeModalProps['onSend']>[0]) => Promise<string | null>;
  onOpenSignaturesSettings: () => void;
  templates: MailTemplate[];
  onOpenTemplatesSettings: () => void;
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
    html?: string;
    inReplyTo?: string;
    references?: string[];
    scheduledAt?: number;
    scheduledLabel?: string;
    pgp?: { sign: boolean; encrypt: boolean };
  }) => Promise<string | null> | void;
}

const QUICK_EMOJIS = ['😊', '👍', '🙏', '🎉', '❤️', '🔥', '✅', '📎', '📅', '👋', '💡', '🚀'];

/** Gli orari proposti per l'invio programmato, sempre nel futuro. */
function laterOptions() {
  const at = (days: number, hour: number) => {
    const d = new Date();
    d.setDate(d.getDate() + days);
    d.setHours(hour, 0, 0, 0);
    return d;
  };
  const tonight = at(0, 21);
  const monday = (8 - new Date().getDay()) % 7 || 7;
  return [
    ...(tonight.getTime() > Date.now() ? [{ at: tonight, label: t('compose.tonight2100') }] : []),
    { at: at(1, 8), label: t('compose.tomorrowMorning0800') },
    { at: at(monday, 8), label: t('compose.mondayMorning0800') },
  ];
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
  initialCc = '',
  initialHtml,
  initialAttachments,
  initialReplyTo = '',
  inReplyTo,
  references,
  richText,
  initialPgp,
  fromEncrypted,
  contacts,
  initialBcc = '',
  typing,
  spellLanguage,
  quote,
  recipientAttachments,
  onSaveDraft,
  onOpenSignaturesSettings,
  templates,
  onOpenTemplatesSettings,
  onClose,
  onSend,
}) => {
  const [fromId, setFromId] = useState<string>(
    defaultAccountId || accounts[0]?.id || ''
  );
  const [to, setTo] = useState(initialTo);
  const [cc, setCc] = useState(initialCc);
  const [bcc, setBcc] = useState(initialBcc);
  const [replyTo, setReplyTo] = useState(initialReplyTo);
  const [priority, setPriority] = useState<'normal' | 'high' | 'low'>('normal');
  const [selectedSigId, setSelectedSigId] = useState<string>(defaultSignatureId || 'none');
  const [subject, setSubject] = useState(initialSubject);
  const [attachments, setAttachments] = useState<Attachment[]>(initialAttachments ?? []);

  const [showCc, setShowCc] = useState(true);
  const [showBcc, setShowBcc] = useState(Boolean(initialBcc));
  const [showReplyTo, setShowReplyTo] = useState(Boolean(initialReplyTo));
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
  useSubstitutions(editorRef, typing);
  const mdTextareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const toolbarRef = useRef<HTMLDivElement>(null);

  // Il testo di partenza, com'è nell'editor, per capire se è stato modificato.
  const pristine = useRef('');
  const [written, setWritten] = useState('');
  useEffect(() => {
    const editor = editorRef.current;
    if (!editor) return;
    if (initialHtml) editor.innerHTML = initialHtml;
    else if (initialBody) editor.innerText = initialBody;
    pristine.current = editor.innerText.trim();
    setWritten(editor.innerText);
  }, [initialBody, initialHtml]);

  const writing = useWritingLanguage({
    text: markdownMode ? markdownText : written,
    preferred: spellLanguage,
    original: quote?.message.body,
    editor: editorRef,
    spellcheck: typing.spellcheck,
  });
  useQuoteLanguage(
    quote,
    writing.written,
    editorRef,
    { active: markdownMode, text: markdownText, setText: setMarkdownText },
    pristine
  );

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
  const sizeLimitOfAccount = useSizeLimit(fromAccount);
  const activeSignature = signatures.find((s) => s.id === selectedSigId) ?? null;
  const cleanSignature = useCleanSignature(activeSignature?.html);

  const bodyText = () => {
    const raw = markdownMode ? markdownText : editorRef.current?.innerText ?? '';
    return activeSignature ? `${raw}\n\n${activeSignature.content}` : raw;
  };

  /** La versione HTML, solo se c'è una formattazione da conservare. */
  const formattedHtml = () => {
    if (!richText) return undefined;
    const source = markdownMode
      ? renderMarkdownToHtml(markdownText)
      : editorRef.current?.innerHTML ?? '';
    const formatted =
      /<(b|i|u|strong|em|font|span|ul|ol|h\d|a|blockquote|pre|strike|table|img)\b|style=|align=/i;
    if (activeSignature?.html) {
      // Se la pulizia nel backend non è ancora pronta, quella locale; alla spedizione ripassa dal backend.
      return `${source}<br><br>${cleanSignature ?? sanitizeSignatureHtml(activeSignature.html)}`;
    }
    if (!formatted.test(source)) return undefined;
    if (!activeSignature) return source;
    const signature = document.createElement('div');
    signature.innerText = activeSignature.content;
    return `${source}<br><br>${signature.innerHTML}`;
  };

  const bodyHtml = () => {
    const html = formattedHtml();
    return html === undefined ? undefined : keepDirection(html, bodyText());
  };

  const payload = () => ({
    fromAccount,
    to: to.trim(),
    cc: cc.trim(),
    bcc: bcc.trim(),
    replyTo: replyTo.trim(),
    priority,
    subject: subject.trim(),
    body: bodyText(),
    html: bodyHtml(),
    attachments,
    inReplyTo,
    references,
    pgp,
  });

  const [pgp, setPgp] = useState(initialPgp ?? { sign: false, encrypt: false });
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState('');
  // Le immagini nel testo valgono solo nel testo formattato; in Markdown o in testo semplice no.
  const insertImage = useBodyImage(editorRef, setSendError);
  const safePaste = useSafePaste(richText && !markdownMode ? insertImage : undefined);
  const imageInputRef = useRef<HTMLInputElement>(null);

  const triggerSend = async (later?: { at: Date; label: string }) => {
    if (!to.trim() || sending) {
      return;
    }
    const base = payload();
    // Meglio dirlo prima: un messaggio troppo grande verrebbe rifiutato dal server dopo l'invio.
    const problem = sizeProblem(
      estimateMessageBytes({ ...base, encrypted: pgp.encrypt }),
      sizeLimitOfAccount
    );
    if (problem) {
      setSendError(problem);
      return;
    }
    setSending(true);
    setSendError('');
    const result = await onSend({
      ...base,
      scheduledAt: later?.at.getTime(),
      scheduledLabel: later?.label,
    });
    // Se l'invio fallisce la finestra resta aperta e il testo non va perso.
    if (typeof result === 'string') {
      setSendError(result);
      setSending(false);
    }
  };

  const [askDraft, setAskDraft] = useState(false);

  const requestClose = () => {
    const raw = markdownMode ? markdownText : editorRef.current?.innerText ?? '';
    const dirty =
      to !== initialTo ||
      cc !== initialCc ||
      bcc !== initialBcc ||
      subject !== initialSubject ||
      attachments.length !== (initialAttachments?.length ?? 0) ||
      raw.trim() !== pristine.current;
    // Demo e finestra intatta: si chiude senza domande.
    if (dirty && fromAccount && !fromAccount.demo) setAskDraft(true);
    else onClose();
  };

  const storeDraft = async () => {
    if (pgp.encrypt) {
      setAskDraft(false);
      setSendError(
        t('compose.theDraftWouldBeSaved')
      );
      return;
    }
    setSending(true);
    setSendError('');
    const result = await onSaveDraft(payload());
    if (typeof result === 'string') {
      setAskDraft(false);
      setSendError(result);
      setSending(false);
    }
  };

  const handleAttachFiles = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    e.target.value = '';
    const current = attachments.reduce((n, a) => n + decodedSize(a.data ?? ''), 0);
    if (files.reduce((n, f) => n + f.size, current) > ATTACHMENT_LIMIT) {
      setSendError(t('compose.attachmentsExceed25Mb'));
      return;
    }
    try {
      const added = await Promise.all(files.map(fromFile));
      setAttachments((prev) => [...prev, ...added]);
      setSendError('');
    } catch {
      setSendError(t('compose.couldNotReadTheFile'));
    }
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
        setWritten(markdownText);
      });
    }
  };

  const insertTemplate = (template: MailTemplate) => {
    if (!subject.trim() && template.subject) setSubject(template.subject);
    if (markdownMode) {
      const at = mdTextareaRef.current?.selectionStart ?? 0;
      setMarkdownText((prev) => prev.slice(0, at) + template.text + prev.slice(at));
    } else if (editorRef.current) {
      insertInEditor(editorRef.current, template.text);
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

  // «Aggiungi i messaggi selezionati»: l'allegato arriva da fuori.
  useEffect(() => {
    const onAttach = (e: Event) =>
      setAttachments((list) => [...list, (e as CustomEvent<Attachment>).detail]);
    window.addEventListener('mail-attach', onAttach);
    return () => window.removeEventListener('mail-attach', onAttach);
  }, []);

  const added = useRef(false);
  useEffect(() => {
    if (!recipientAttachments || added.current) return;
    const known = new Set(recipientAttachments.known.map((a) => a.toLowerCase()));
    const timer = window.setTimeout(() => {
      const fresh = `${to},${cc},${bcc}`
        .match(/[^\s,;<>]+@[^\s,;<>]+\.[^\s,;<>]{2,}/g)
        ?.some((a) => !known.has(a.toLowerCase()));
      if (!fresh || added.current) return;
      added.current = true;
      recipientAttachments.load().then(
        (files) => setAttachments((list) => [...list, ...files]),
        () => (added.current = false)
      );
    }, 1200);
    return () => window.clearTimeout(timer);
  }, [to, cc, bcc]);

  // Le voci dei menu che agiscono su questa finestra.
  const menuCommands = useRef<Record<string, () => void>>({});
  menuCommands.current = {
    send: () => void triggerSend(),
    saveDraft: () => void storeDraft(),
    close: requestClose,
    attach: () => fileInputRef.current?.click(),
    showCc: () => setShowCc((v) => !v),
    showBcc: () => setShowBcc((v) => !v),
    showReplyTo: () => setShowReplyTo((v) => !v),
    showPriority: () => setShowPriority((v) => !v),
    priority_low: () => setPriority('low'),
    priority_normal: () => setPriority('normal'),
    priority_high: () => setPriority('high'),
    showColors: () => {
      setShowFormatBar(true);
      setOpenPopover('color');
    },
    showFonts: () => {
      setShowFormatBar(true);
      // La barra di formattazione fa da pannello dei font: si fa notare.
      requestAnimationFrame(() => {
        const bar = document.querySelector('.compose-format-bar');
        bar?.classList.add('flash');
        window.setTimeout(() => bar?.classList.remove('flash'), 1200);
      });
    },
  };
  useEffect(() => {
    const onCommand = (e: Event) => menuCommands.current[(e as CustomEvent<string>).detail]?.();
    window.addEventListener('mail-compose', onCommand);
    return () => window.removeEventListener('mail-compose', onCommand);
  }, []);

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
              if (action === 'close') requestClose();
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
                title={t('compose.replyMode')}
              >
                <AppIcon id="reply" size={14} />
              </button>
              <button
                type="button"
                className={`pill-btn ${showFormatBar ? 'active' : ''}`}
                onClick={() => setShowFormatBar((v) => !v)}
                title={t('compose.showHideFormatBarAa')}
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
                  title={t('compose.insertEmoji')}
                >
                  <AppIcon id="emoji" size={14} />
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
                title={t('compose.markdownMode')}
              >
                <AppIcon id="markdown" size={14} />
              </button>

              {markdownMode && (
                <button
                  type="button"
                  className={`pill-btn ${markdownPreview ? 'active' : ''}`}
                  onClick={() => setMarkdownPreview((v) => !v)}
                  title={t('compose.markdownPreview')}
                >
                  <AppIcon id="preview" size={14} />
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
                title={t('compose.headerFields')}
                style={{ gap: 2, padding: '0 8px' }}
              >
                <AppIcon id="headerFields" size={14} />
                <AppIcon id="chevronDown" size={11} />
              </button>
              {openPopover === 'headers' && (
                <div className="mac-select-menu toolbar-dropdown-menu">
                  {[
                    { label: t('compose.ccAddressField'), state: showCc, set: setShowCc },
                    { label: t('compose.bccAddressField'), state: showBcc, set: setShowBcc },
                    {
                      label: t('compose.replyToAddressField'),
                      state: showReplyTo,
                      set: setShowReplyTo,
                    },
                    {
                      label: t('compose.priorityField'),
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
                        {item.state && <AppIcon id="check" size={12} strokeWidth={2.5} />}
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
                title={t('compose.attachFile')}
                style={{ gap: 2, padding: '0 8px' }}
              >
                <AppIcon id="attachment" size={14} />
                <AppIcon id="chevronDown" size={11} />
              </button>
              <input
                ref={imageInputRef}
                type="file"
                accept="image/png,image/jpeg,image/gif,image/webp"
                style={{ display: 'none' }}
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  e.target.value = '';
                  if (file) void insertImage(file);
                }}
              />
              <button
                type="button"
                className="pill-btn"
                disabled={!richText || markdownMode}
                onClick={() => imageInputRef.current?.click()}
                title={richText && !markdownMode ? t('compose.insertImageInText') : t('compose.imagesInTheTextRequire')}
                style={{ padding: '0 8px' }}
              >
                <AppIcon id="image" size={14} />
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
                title={t('compose.sendLater')}
                style={{ gap: 2, padding: '0 8px' }}
              >
                <AppIcon id="sendLater" size={14} />
                <AppIcon id="chevronDown" size={11} />
              </button>
              {openPopover === 'sendLater' && (
                <div className="mac-select-menu" style={{ insetInlineEnd: 0 }}>
                  {laterOptions().map((opt) => (
                    <button
                      key={opt.label}
                      type="button"
                      className="mac-select-option"
                      onClick={() => {
                        setOpenPopover(null);
                        triggerSend(opt);
                      }}
                    >
                      <span className="mac-select-check" />
                      <span>{opt.label}</span>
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
            disabled={!to.trim() || sending}
            onClick={() => triggerSend()}
            title={t('compose.send')}
          >
            <AppIcon id="send" size={15} strokeWidth={2.5} />
          </button>
        </div>

        {askDraft && (
          <div
            role="alertdialog"
            style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 14px', fontSize: 12 }}
          >
            <span style={{ flex: 1 }}>{t('compose.doYouWantToSave')}</span>
            <button type="button" className="mac-btn" disabled={sending} onClick={onClose}>
              {t('compose.dontSave')}
            </button>
            <button type="button" className="mac-btn" disabled={sending} onClick={() => setAskDraft(false)}>
              {t('account.cancel')}
            </button>
            <button type="button" className="mac-btn primary" disabled={sending} onClick={storeDraft}>
              {t('compose.saveDraft')}
            </button>
          </div>
        )}

        {fromEncrypted && !pgp.encrypt && (
          <div
            role="alert"
            style={{ padding: '6px 14px', fontSize: 12, color: '#ff453a', lineHeight: 1.4 }}
          >
            {t('compose.theOriginalMessageWasEncrypted')}
          </div>
        )}

        {sendError && (
          <div
            role="alert"
            style={{ padding: '6px 14px', fontSize: 12, color: '#ff453a', lineHeight: 1.4 }}
          >
            {sendError}
          </div>
        )}

        {/* Header Fields */}
        <div className="compose-field" style={{ justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flex: 1 }}>
            <label>{t('reader.to')}:</label>
            <RecipientInput
              value={to}
              onChange={setTo}
              candidates={contacts}
              otherFields={[cc, bcc]}
              placeholder={t('compose.addressExample')}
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
              title={t('compose.addRecipientFromContacts')}
            >
              <AppIcon id="plus" size={12} />
            </button>
            {openPopover === 'contacts' && (
              <div className="mac-select-menu" style={{ insetInlineEnd: 0, minWidth: 210 }}>
                {contacts.length === 0 && (
                  <button type="button" className="mac-select-option" disabled>
                    <span className="mac-select-check" />
                    {t('compose.noContacts')}
                  </button>
                )}
                {contacts.slice(0, 12).map((c) => (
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
                    <span>{c.name || c.email}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
        {showCc && (
          <div className="compose-field">
            <label>Cc:</label>
            <RecipientInput
              value={cc}
              onChange={setCc}
              candidates={contacts}
              otherFields={[to, bcc]}
            />
          </div>
        )}
        {showBcc && (
          <div className="compose-field">
            <label>{t('compose.bcc')}</label>
            <RecipientInput
              value={bcc}
              onChange={setBcc}
              candidates={contacts}
              otherFields={[to, cc]}
            />
          </div>
        )}
        {showReplyTo && (
          <div className="compose-field">
            <label>{t('compose.replyTo')}</label>
            <input value={replyTo} onChange={(e) => setReplyTo(e.target.value)} />
          </div>
        )}
        <div className="compose-field">
          <label>{t('compose.subject')}</label>
          <input
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder={t('compose.messageSubject')}
          />
        </div>
        <div className="compose-field" style={{ justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <label>{t('compose.from')}:</label>
              <MacSelect
                value={fromAccount.id}
                onChange={setFromId}
                options={accounts.map((a) => ({
                  value: a.id,
                  label: `${a.name} <${a.email}>`,
                }))}
              />
            </div>
            {!fromAccount.demo && (
              <>
                <label className="settings-check">
                  <input
                    type="checkbox"
                    checked={pgp.sign}
                    onChange={(e) => setPgp({ ...pgp, sign: e.target.checked })}
                  />
                  <span>{t('compose.pgpSignature')}</span>
                </label>
                <label className="settings-check">
                  <input
                    type="checkbox"
                    checked={pgp.encrypt}
                    onChange={(e) => setPgp({ ...pgp, encrypt: e.target.checked })}
                  />
                  <span>{t('compose.encrypt')}</span>
                </label>
              </>
            )}
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <label style={{ minWidth: 'auto' }}>{t('compose.signature')}</label>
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
                  { value: 'none', label: t('compose.none') },
                  ...signatures.map((s) => ({ value: s.id, label: s.name })),
                  { value: '__edit__', label: t('compose.editSignaturesEllipsis') },
                ]}
              />
            </div>
            <TemplatePicker templates={templates} onPick={insertTemplate} onEdit={onOpenTemplatesSettings} />
            {writing.supported && typing.spellcheck && (
              <SpellLanguageMenu
                language={writing.language}
                manual={writing.manual}
                options={writing.options}
                missing={writing.missing}
                onChoose={writing.choose}
              />
            )}
          </div>
          {showPriority && (
            <MacSelect
              value={priority}
              onChange={setPriority}
              options={[
                { value: 'normal', label: t('compose.normalPriority') },
                { value: 'high', label: t('compose.highPriority') },
                { value: 'low', label: t('compose.lowPriority') },
              ]}
            />
          )}
        </div>

        {/* Mail2.app Format Inspector Bar (below Da:) */}
        {showFormatBar && (
          <ComposeFormatBar
            textStyle={textStyle}
            fontFamily={fontFamily}
            fontWeight={fontWeight}
            fontSize={fontSize}
            textColor={textColor}
            alignment={alignment}
            colorOpen={openPopover === 'color'}
            onToggleColorOpen={() =>
              setOpenPopover((p) => (p === 'color' ? null : 'color'))
            }
            onChangeTextStyle={(v) => {
              setTextStyle(v);
              if (!markdownMode) {
                editorRef.current?.focus();
                document.execCommand('formatBlock', false, v);
              }
            }}
            onChangeFontFamily={(v) => {
              setFontFamily(v);
              if (!markdownMode) {
                editorRef.current?.focus();
                document.execCommand('fontName', false, v);
              }
            }}
            onChangeFontWeight={(v) => {
              setFontWeight(v);
              if (!markdownMode && v === 'Bold') applyFormat('bold');
            }}
            onChangeFontSize={setFontSize}
            onSelectColor={(hex) => {
              setTextColor(hex);
              if (!markdownMode) {
                editorRef.current?.focus();
                document.execCommand('foreColor', false, hex);
              }
              setOpenPopover(null);
            }}
            onChangeAlignment={(align) => {
              setAlignment(align);
              applyFormat(
                align === 'left'
                  ? 'justifyLeft'
                  : align === 'center'
                  ? 'justifyCenter'
                  : 'justifyRight'
              );
            }}
            onApplyFormat={applyFormat}
          />
        )}

        {attachments.length > 0 && (
          <div className="compose-attachments-bar">
            {fromAccount?.demo && (
              <span style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>
                {t('compose.demoFilesAreNotSent')}
              </span>
            )}
            {attachments.map((att, idx) => (
              <span key={`${att.name}-${idx}`} className="attachment-chip">
                <AppIcon id="attachment" size={12} />
                <span>{att.name}</span>
                <span style={{ color: 'var(--text-muted)' }}>({att.size})</span>
                <button
                  type="button"
                  className="search-token-x"
                  style={{ color: 'var(--text-muted)' }}
                  onClick={() =>
                    setAttachments((prev) => prev.filter((_, i) => i !== idx))
                  }
                  title={t('compose.removeAttachment')}
                >
                  <AppIcon id="close" size={11} />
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
                __html: renderMarkdownToHtml(markdownText || t('compose.noContent')),
              }}
            />
          ) : (
            <textarea
              ref={mdTextareaRef}
              className="compose-textarea compose-md-input"
              value={markdownText}
              onChange={(e) => setMarkdownText(e.target.value)}
              placeholder={t('compose.writeInMarkdownHeadingBold')}
            />
          )
        ) : (
          <div
            ref={editorRef}
            className="compose-editor"
            spellCheck={typing.spellcheck}
            lang={writing.language}
            contentEditable
            onInput={(e) => setWritten(e.currentTarget.innerText)}
            onPaste={safePaste.onPaste}
            onDrop={safePaste.onDrop}
            suppressContentEditableWarning
            data-placeholder={t('compose.writeYourMessage')}
          />
        )}

        {activeSignature && (
          activeSignature.html ? (
            <div
              className="compose-signature-preview html"
              dangerouslySetInnerHTML={{ __html: cleanSignature === null ? '' : adaptSignatureColors(cleanSignature) }}
            />
          ) : (
            <div className="compose-signature-preview">{activeSignature.content}</div>
          )
        )}
      </div>
    </div>
  );
};
