import { activeLanguage, LANGUAGES } from '../i18n';
import type { EmailMessage } from '../types';

export const demoTexts = () => LANGUAGES[activeLanguage()].demo;

/** Unisce a un messaggio finto i suoi testi nella lingua attiva. */
export const withTexts = (sample: Omit<EmailMessage, 'fromName' | 'subject' | 'body' | 'preview'>): EmailMessage => {
  const { html, preview, ...texts } = demoTexts().messages[sample.id];
  return {
    ...sample,
    ...texts,
    preview: preview ?? texts.body.split('\n')[0],
    ...(html ? { html: html.replace('{banner}', new URL('demo/banner.png', document.baseURI).href) } : {}),
  };
};
