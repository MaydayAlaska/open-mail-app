import { activeLanguage, LANGUAGES, translate, type Language } from '../i18n';
import type { EmailMessage } from '../types';
import { fullDate } from './dates';
import { realSubject } from './subject';

export interface Quote {
  kind: 'reply' | 'forward';
  message: EmailMessage;
}

// «Re:» e «Fwd:» non si traducono: sono le sigle che i programmi di posta riconoscono.
export const replySubject = (msg: EmailMessage) => {
  const subject = realSubject(msg.subject);
  return subject.startsWith('Re:') ? subject : `Re: ${subject}`;
};

export const forwardSubject = (msg: EmailMessage) => `Fwd: ${realSubject(msg.subject)}`;

/** La lingua dei testi citati per chi scrive in `code` (`fr`): senza dizionario, l'inglese. */
export const quoteLanguage = (code: string): Language =>
  Object.keys(LANGUAGES).find((language) => language.split('-')[0] === code) ?? 'en';

/** Le righe che l'app aggiunge attorno al messaggio citato. */
export function quoteLines({ kind, message }: Quote, language: Language = activeLanguage()): string[] {
  if (kind === 'reply') {
    const date = fullDate(message.date, language);
    return [translate(language, 'compose.quoteIntro', { date, name: message.fromName })];
  }
  return [
    translate(language, 'compose.forwardedMessage'),
    translate(language, 'compose.quoteFrom', { sender: `${message.fromName} <${message.fromEmail}>` }),
    translate(language, 'compose.quoteSubject', { subject: realSubject(message.subject) }),
  ];
}

export const replyBody = (message: EmailMessage) =>
  `\n\n${quoteLines({ kind: 'reply', message })[0]}\n> ${message.body.replace(/\n/g, '\n> ')}`;

export const forwardBody = (message: EmailMessage) =>
  ['', '', ...quoteLines({ kind: 'forward', message }), '', message.body].join('\n');
