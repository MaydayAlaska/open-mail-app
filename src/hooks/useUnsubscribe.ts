import type { Prompt } from '../components/PromptDialog';
import type { EmailMessage } from '../types';
import { backendAvailable, unsubscribeOneClick } from '../utils/mailBackend';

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
      ? 'Il mittente è sospetto: rispondere gli conferma che il tuo indirizzo è attivo. '
      : '';
    const send = () =>
      void unsubscribeOneClick(url).then(
        () => ask({ title: 'Richiesta inviata', message: `${message.fromName} ha ricevuto la richiesta di disiscrizione.`, confirmLabel: 'OK', onConfirm: () => {} }),
        (error) => ask({ title: 'Disiscrizione non riuscita', message: `${error} Puoi provare dalla pagina del mittente: ${url}`, confirmLabel: 'Apri la pagina', onConfirm: () => open(url), cautious: true })
      );
    ask({
      title: 'Annullare l’iscrizione?',
      message: caution + (direct ? `La richiesta va direttamente a ${new URL(url).host}, senza aprire il browser.` : url),
      confirmLabel: direct ? 'Annulla iscrizione' : 'Continua',
      onConfirm: direct ? send : () => open(url),
      cautious: doubtful,
    });
  };
}
