import type { Prompt } from '../components/PromptDialog';
import type { EmailMessage } from '../types';
import { backendAvailable, unsubscribeOneClick } from '../utils/mailBackend';
import { t } from '../i18n';

export type Unsubscribe = (message: EmailMessage, doubtful?: boolean) => void;

/**
 * Annulla l'iscrizione dopo una conferma: con un clic se il mittente lo permette, altrimenti
 * aprendo la sua pagina o una mail già pronta.
 */
export function useUnsubscribe(open: (url: string) => void, ask: (prompt: Prompt) => void): Unsubscribe {
  return (message, doubtful = false) => {
    const url = message.unsubscribe;
    if (!url) return;
    const direct = Boolean(message.oneClick) && backendAvailable();
    const caution = doubtful
      ? t('reader.theSenderIsSuspiciousReplying')
      : '';
    const send = () =>
      void unsubscribeOneClick(url).then(
        () => ask({ title: t('reader.requestSent'), message: t('reader.hasReceivedTheUnsubscribeRequest', { fromName: message.fromName }), confirmLabel: 'OK', onConfirm: () => {} }),
        (error) => ask({ title: t('reader.unsubscribeFailed'), message: t('reader.youCanTryFromThe', { error, url }), confirmLabel: t('reader.openThePage'), onConfirm: () => open(url), cautious: true })
      );
    ask({
      title: t('reader.unsubscribe2'),
      message: caution + (direct ? t('reader.theRequestGoesDirectlyTo', { host: new URL(url).host }) : url),
      confirmLabel: direct ? t('reader.unsubscribe') : t('reader.continue'),
      onConfirm: direct ? send : () => open(url),
      cautious: doubtful,
    });
  };
}
