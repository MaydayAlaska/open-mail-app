import React, { useState } from 'react';
import { InviteCard, MessageServices, ProtectedBar } from './MessageExtras';
import type { OpenedMessage } from '../utils/mailBackend';
import { MessageHeader } from './MessageHeader';
import { EmailMessage } from '../types';
import { MAILBOXES } from '../data/mailboxes';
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
  const mailboxLabel = MAILBOXES.find((b) => b.id === m.mailbox)?.label;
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
        <MessageHeader
          message={m}
          singleton={!onToggle}
          showSubject={showSubject}
          hasAttachments={Boolean(attachments && attachments.length > 0)}
          mailboxLabel={mailboxLabel}
        />
      </div>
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
