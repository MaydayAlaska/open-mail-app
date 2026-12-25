import { activeLanguage, LANGUAGES } from '../i18n';
import type { EmailMessage } from '../types';

export const demoTexts = () => LANGUAGES[activeLanguage()].demo;

/** Unisce a un messaggio finto i suoi testi nella lingua attiva. */
export const withTexts = (sample: Omit<EmailMessage, 'fromName' | 'subject' | 'body' | 'preview'>): EmailMessage => {
  const { html, preview, ...texts } = demoTexts().messages[sample.id];
  const { files } = demoTexts();
  return {
    ...sample,
    // Negli esempi l'allegato è indicato con la sua chiave: il nome del file cambia con la lingua.
    attachments: sample.attachments?.map((a) => ({ ...a, name: files[a.name as keyof typeof files] })),
    ...texts,
    preview: preview ?? texts.body.split('\n')[0],
    ...(html ? { html: html.replace('{banner}', new URL('demo/banner.png', document.baseURI).href) } : {}),
  };
};

/** Il percorso di un allegato finto. La lingua può essere cambiata dopo aver aperto la demo. */
export const demoFilePath = (name: string) => {
  const code = [activeLanguage(), ...Object.keys(LANGUAGES)].find((c) => Object.values(LANGUAGES[c].demo.files).includes(name));
  return `${code}/${name}`;
};
