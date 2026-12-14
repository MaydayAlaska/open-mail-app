import React, { useState } from 'react';
import { InviteCard, MessageServices, ProtectedBar } from './MessageExtras';
import type { OpenedMessage } from '../utils/mailBackend';
import { Download, Paperclip } from 'lucide-react';
import { EmailMessage } from '../types';
import { fullDate } from '../utils/dates';
import { HtmlBody } from './HtmlBody';
import { PDF_MAX_PREVIEWS } from '../utils/pdf';
import { PdfPreview, PdfPreviews } from './PdfPreview';

interface Props {
  message: EmailMessage;
  /** Chiuso mostra solo mittente e anteprima; senza `onToggle` è sempre aperto. */
  open: boolean;
  showSubject: boolean;
  onToggle?: () => void;
  onAttachment?: (index: number, save: boolean) => void;
  onLink: (url: string) => void;
  onUnsubscribe: (url: string) => void;
  services?: MessageServices;
  /** Manca dove gli allegati non si possono scaricare. */
  pdf?: PdfPreviews<EmailMessage>;
}

export const ThreadMessage: React.FC<Props> = ({
  message: m,
  open,
  showSubject,
  onToggle,
  onAttachment,
  onLink,
  onUnsubscribe,
  services,
  pdf,
}) => {
  const [result, setResult] = useState<OpenedMessage | null>(null);
  // Dopo la decifratura si mostrano testo e allegati veri.
  const shown = result?.message;
  const attachments = shown ? shown.attachments : m.attachments;
  const html = shown ? shown.html : m.html;
  const body = shown ? shown.body : m.body;

  return (
  <article className="thread-message">
    <div className="viewer-header">
      <div
        className="viewer-header-top"
        onClick={onToggle}
        style={onToggle ? { cursor: 'pointer' } : undefined}
      >
        <div className="avatar-circle">{m.fromName.slice(0, 1).toUpperCase()}</div>
        <div className="viewer-sender-block">
          <div className="viewer-sender-row">
            <span className="viewer-sender-name">
              {m.fromName}{' '}
              <span style={{ fontWeight: 400, color: 'var(--text-secondary)' }}>
                &lt;{m.fromEmail}&gt;
              </span>
            </span>
            <span className="viewer-date">{m.scheduledLabel ?? fullDate(m.date)}</span>
          </div>
          <div className="viewer-to">
            {open ? (
              <>
                A: {m.to.join(', ')}
                {m.cc?.length ? ` • Cc: ${m.cc.join(', ')}` : ''}
                {m.bcc?.length ? ` • Ccn: ${m.bcc.join(', ')}` : ''}
                {m.replyTo ? ` • Rispondi a: ${m.replyTo}` : ''}
                {m.priority ? ` • Priorità ${m.priority === 'high' ? 'alta' : 'bassa'}` : ''}
              </>
            ) : (
              m.preview
            )}
          </div>
        </div>
      </div>
      {showSubject && <div className="viewer-subject">{m.subject}</div>}
      {open && m.unsubscribe && (
        <button
          type="button"
          className="mac-btn unsubscribe-btn"
          onClick={() => onUnsubscribe(m.unsubscribe!)}
        >
          Annulla iscrizione
        </button>
      )}
      {open && attachments && attachments.length > 0 && (
        <div className="viewer-attachments">
          {attachments.map((att, index) => (
            <span key={`${att.name}-${index}`} className="attachment-chip">
              <button
                type="button"
                className="attachment-open"
                disabled={!onAttachment}
                title="Apri"
                onClick={() => onAttachment?.(index, false)}
              >
                <Paperclip size={13} />
                <span>{att.name}</span>
                <span style={{ color: 'var(--text-muted)' }}>({att.size})</span>
              </button>
              {onAttachment && (
                <button
                  type="button"
                  className="attachment-open"
                  title="Salva nei Download"
                  onClick={() => onAttachment(index, true)}
                >
                  <Download size={13} />
                </button>
              )}
            </span>
          ))}
        </div>
      )}
    </div>
    {open && m.invite && <InviteCard message={m} services={services} />}
    {open && m.pgp && services && (
      <ProtectedBar
        message={m}
        services={services}
        opened={result !== null}
        signature={result?.signature ?? null}
        onOpened={setResult}
      />
    )}
    {open &&
      (html ? (
        <HtmlBody
          key={`${m.id}-${Boolean(shown)}`}
          html={html}
          onLink={onLink}
          offline={Boolean(shown)}
        />
      ) : (
        <div className="viewer-body">{body}</div>
      ))}
    {open &&
      pdf &&
      attachments
        // L'indice è quello dell'allegato nel messaggio, da prendere prima di filtrare.
        ?.map((att, index) => ({ att, index }))
        .filter(({ att }) => att.type === 'pdf')
        .slice(0, PDF_MAX_PREVIEWS)
        .map(({ att, index }) => (
          <PdfPreview
            key={`${m.id}-${att.name}-${index}`}
            name={att.name}
            expanded={pdf.expanded}
            onToggle={pdf.onToggle}
            load={() => pdf.load(m, index)}
          />
        ))}
  </article>
  );
};
