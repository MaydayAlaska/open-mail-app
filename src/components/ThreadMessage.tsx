import React, { useState } from 'react';
import { InviteCard, MessageServices, ProtectedBar } from './MessageExtras';
import type { OpenedMessage } from '../utils/mailBackend';
import { Paperclip } from 'lucide-react';
import { EmailMessage } from '../types';
import { fullDate } from '../utils/dates';
import { HtmlBody } from './HtmlBody';
import { AttachmentArea, AttachmentPreviews } from './AttachmentArea';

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
  pdf?: AttachmentPreviews<EmailMessage>;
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
            <span className="viewer-date">
              {attachments && attachments.length > 0 && <Paperclip size={12} />}{' '}
              {m.scheduledLabel ?? fullDate(m.date)}
            </span>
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
    {open && attachments && attachments.length > 0 && (
      <AttachmentArea
        key={m.id}
        attachments={attachments}
        load={pdf && ((index) => pdf.load(m, index))}
        collapsed={pdf?.collapsed ?? false}
        onToggle={() => pdf?.onToggle()}
        onAttachment={onAttachment}
        onSaveAs={onAttachment && pdf?.saveAs && ((index) => pdf.saveAs!(m, index))}
      />
    )}
  </article>
  );
};
