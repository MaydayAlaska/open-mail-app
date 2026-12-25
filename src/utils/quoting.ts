import { t } from '../i18n';
import type { EmailMessage } from '../types';
import { fullDate } from './dates';
import { realSubject } from './subject';

// «Re:» e «Fwd:» non si traducono: sono le sigle che i programmi di posta riconoscono.
export const replySubject = (msg: EmailMessage) => {
  const subject = realSubject(msg.subject);
  return subject.startsWith('Re:') ? subject : `Re: ${subject}`;
};

export const forwardSubject = (msg: EmailMessage) => `Fwd: ${realSubject(msg.subject)}`;

export const replyBody = (msg: EmailMessage) =>
  `\n\n${t('compose.quoteIntro', { date: fullDate(msg.date), name: msg.fromName })}\n> ${msg.body.replace(/\n/g, '\n> ')}`;

export const forwardBody = (msg: EmailMessage) =>
  [
    '',
    '',
    t('compose.forwardedMessage'),
    t('compose.quoteFrom', { sender: `${msg.fromName} <${msg.fromEmail}>` }),
    t('compose.quoteSubject', { subject: realSubject(msg.subject) }),
    '',
    msg.body,
  ].join('\n');
