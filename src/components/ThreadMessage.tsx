import React, { useContext, useState } from 'react';
import { InviteCard, MessageServices, ProtectedBar } from './MessageExtras';
import type { OpenedMessage } from '../utils/mailBackend';
import { MessageHeader } from './MessageHeader';
import { EmailMessage } from '../types';
import { HtmlBody } from './HtmlBody';
import { SenderWarning } from './SenderWarning';
import { CopyCodeButton } from './CopyCodeButton';
import { useLoginCode } from '../hooks/useLoginCode';
import { useSenderCheck } from '../hooks/useSenderCheck';
import { SenderTrust } from '../hooks/useSenderTrust';
import { addressKey } from '../utils/rules';
import type { FollowLink } from '../hooks/useSafeLinks';
import type { Unsubscribe } from '../hooks/useUnsubscribe';
import { AttachmentArea, AttachmentPreviews } from './AttachmentArea';
import { ContentSchemeButton } from './ContentSchemeButton';
import { useDarkMessages, useDarkTheme } from '../hooks/useDarkMessages';
import type { ContentScheme } from '../utils/contentSchemes';
import { t } from '../i18n';

interface Props {
  message: EmailMessage;
  /** Chiuso mostra solo mittente e anteprima; senza `onToggle` è sempre aperto. */
  open: boolean;
  showSubject: boolean;
  /** Lo sfondo scelto per il contenuto; con `onSchemeChange` lo conserva chi chiama, altrimenti dura finché il messaggio è aperto. */
  scheme?: ContentScheme;
  onSchemeChange?: (scheme: ContentScheme) => void;
  /** Dove sta il messaggio: «Casella - Account». */
  mailboxLabel?: string;
  onToggle?: () => void;
  onAttachment?: (index: number, save: boolean) => void;
  onLink: FollowLink;
  onUnsubscribe: Unsubscribe;
  services?: MessageServices;
  /** Manca dove gli allegati non si possono scaricare. */
  pdf?: AttachmentPreviews<EmailMessage>;
}

export const ThreadMessage: React.FC<Props> = ({
  message: m,
  open,
  showSubject,
  scheme: savedScheme,
  onSchemeChange,
  mailboxLabel,
  onToggle,
  onAttachment,
  onLink,
  onUnsubscribe,
  services,
  pdf,
}) => {
  const [result, setResult] = useState<OpenedMessage | null>(null);
  const warning = useSenderCheck(m);
  const { trust, block, blocked } = useContext(SenderTrust);
  // Lo sfondo del solo contenuto: sceglie l'utente per questo messaggio, altrimenti vale l'impostazione generale.
  const appDark = useDarkMessages();
  const [localScheme, setLocalScheme] = useState<ContentScheme | undefined>();
  // Il pulsante c'è solo col tema scuro: senza, una scelta fatta in precedenza non si potrebbe più annullare.
  const themeDark = useDarkTheme();
  const chosen = onSchemeChange ? savedScheme : localScheme;
  const scheme = themeDark ? chosen : undefined;
  const setScheme = onSchemeChange ?? setLocalScheme;
  const contentDark = scheme ? scheme === 'dark' : appDark;
  // Dopo la decifratura si mostrano testo e allegati veri.
  const shown = result?.message;
  const attachments = shown ? shown.attachments : m.attachments;
  const html = shown ? shown.html : m.html;
  const body = shown ? shown.body : m.body;
  const code = useLoginCode(m.subject, body, m.mailbox);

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
      {open && code && !warning?.strong && <CopyCodeButton key={code} code={code} />}
      {open && m.unsubscribe && (
        <button
          type="button"
          className="mac-btn unsubscribe-btn"
          onClick={() => onUnsubscribe(m, warning?.strong)}
        >
          {t('reader.unsubscribe')}
        </button>
      )}
    </div>
    {open && warning && (
      <SenderWarning
        warning={warning}
        onTrust={trust && warning.excused ? () => trust(m) : undefined}
        onBlock={block && !blocked.includes(addressKey(m.fromEmail)) ? () => block(m) : undefined}
      />
    )}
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
    {open && (
      <div className="content-scheme-wrap">
        {themeDark && (
          <ContentSchemeButton dark={contentDark} onToggle={() => setScheme(contentDark ? 'light' : 'dark')} />
        )}
        {html ? (
          <HtmlBody
            key={`${m.id}-${Boolean(shown)}`}
            html={html}
            onLink={(url, shown) => onLink(url, shown, warning)}
            offline={Boolean(shown)}
            scheme={scheme}
          />
        ) : (
          <div className={`viewer-body${scheme ? ` content-${scheme}` : ''}`}>{body}</div>
        )}
      </div>
    )}
    {open && attachments && attachments.length > 0 && (
      <AttachmentArea
        key={m.id}
        attachments={attachments}
        load={pdf && ((index) => pdf.load(m, index))}
        isCollapsed={(index) => pdf?.isCollapsed(m, index) ?? false}
        onToggle={(index) => pdf?.onToggle(m, index)}
        onAttachment={onAttachment}
        onSaveAs={onAttachment && pdf?.saveAs && ((index) => pdf.saveAs!(m, index))}
      />
    )}
  </article>
  );
};
