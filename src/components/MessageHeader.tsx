import { SenderAvatar } from './SenderAvatar';
import React, { useLayoutEffect, useRef, useState } from 'react';
import { AppIcon } from './AppIcon';
import { EmailMessage } from '../types';
import { headerDate } from '../utils/dates';
import { headerFields } from '../utils/headerFields';
import { t } from '../i18n';
import { subjectLabel } from '../utils/subject';

/** Sotto questa larghezza Mail.app usa la data breve e nasconde la casella. */
const WIDE = 640;

interface Props {
  message: EmailMessage;
  /** Il messaggio è l'unico mostrato: compaiono la casella e «Rispondi a» anche con i dettagli chiusi. */
  singleton: boolean;
  showSubject: boolean;
  hasAttachments: boolean;
  /** Nome della casella in cui sta il messaggio, solo per il messaggio singolo. */
  mailboxLabel?: string;
}

/**
 * L'intestazione di un messaggio, come `HeaderViewController` di Mail.app: avatar, mittente,
 * oggetto e destinatari a sinistra; casella, data, graffetta e «Dettagli» a destra. A dettagli
 * chiusi A/Cc/Ccn stanno in un solo paragrafo su una riga, tagliato con «…»; aperti, ogni campo
 * va a capo e niente è tagliato.
 */
export const MessageHeader: React.FC<Props> = ({ message: m, singleton, showSubject, hasAttachments, mailboxLabel }) => {
  const [expanded, setExpanded] = useState(false);
  const [truncated, setTruncated] = useState(false);
  const line = useRef<HTMLDivElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(Infinity);
  const fields = headerFields(m, singleton || expanded);
  // Mail mostra il pulsante se la riga è tagliata o se il messaggio ha Cc o Ccn.
  const hasCopies = Boolean(m.cc?.length || m.bcc?.length);
  const showButton = expanded || truncated || hasCopies;

  useLayoutEffect(() => {
    const el = line.current;
    if (!el) return;
    const measure = () => setTruncated(!expanded && el.scrollWidth > el.clientWidth + 1);
    measure();
    const watch = new ResizeObserver(measure);
    watch.observe(el);
    return () => watch.disconnect();
  }, [expanded, m.id, m.to, m.cc, m.bcc]);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const watch = new ResizeObserver(() => setWidth(el.clientWidth));
    watch.observe(el);
    return () => watch.disconnect();
  }, []);

  const toggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    setExpanded((v) => !v);
  };

  return (
    <div className="mh" ref={root}>
      <SenderAvatar message={m} className="avatar-circle mh-avatar" editable />
      <div className="mh-text">
        <div className="mh-from">
          {m.fromName || m.fromEmail}
          {/* L'indirizzo è sempre in vista: il nome lo sceglie chi spedisce e può essere falso. */}
          {m.fromName && m.fromEmail && m.fromName !== m.fromEmail && (
            <span className="mh-address"> &lt;{m.fromEmail}&gt;</span>
          )}
        </div>
        {showSubject && <div className="mh-subject">{subjectLabel(m.subject)}</div>}
        <div ref={line} className={expanded ? 'mh-fields' : 'mh-fields mh-collapsed'}>
          {fields.map((f) => (
            <div key={f.label} className={expanded ? 'mh-field' : 'mh-field mh-inline'}>
              <span className="mh-label">{f.label}:</span> <span className="mh-value">{f.value}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="mh-side">
        <div className="mh-when">
          {singleton && mailboxLabel && width >= WIDE && (
            <span className="mh-mailbox">
              <AppIcon id="mailbox" size={11} /> {mailboxLabel}
            </span>
          )}
          <span className="mh-date">
            {m.scheduledLabel ?? headerDate(m.date, width >= WIDE)}
          </span>
        </div>
        {hasAttachments && <AppIcon id="attachment" size={12} className="mh-clip" />}
        {showButton && (
          <button type="button" className="mh-details" onClick={toggle}>
            {expanded ? t('reader.hide') : t('reader.details')}
          </button>
        )}
      </div>
    </div>
  );
};
