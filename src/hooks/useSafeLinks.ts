import type { Prompt } from '../components/PromptDialog';
import { backendAvailable, inspectLink, SenderWarningInfo } from '../utils/mailBackend';

export type FollowLink = (url: string, shown?: string, warning?: SenderWarningInfo | null) => void;

/**
 * Apre i collegamenti di un messaggio togliendo il tracciamento. Chiede conferma quando il testo
 * nomina un sito diverso o quando il mittente sembra falso.
 */
export function useSafeLinks(open: (url: string) => void, ask: (prompt: Prompt) => void): FollowLink {
  return (url, shown = '', warning = null) => {
    if (!backendAvailable() || !/^https?:/i.test(url)) return open(url);
    void inspectLink(url, shown).then(
      (link) => {
        const go = () => open(link.url);
        const confirm = (title: string, message: string) =>
          ask({ title, message, confirmLabel: `Apri ${link.real ?? 'il collegamento'}`, onConfirm: go, cautious: true });
        if (link.listed) {
          confirm(
            'Sito segnalato come pericoloso',
            `${link.real} compare nell’elenco ${link.listed}. Aprilo solo se sei certo che sia un errore.`
          );
        } else if (link.said) {
          confirm(
            'Questo collegamento porta altrove',
            `Il testo dice ${link.said}, ma il collegamento porta a ${link.real}. È un trucco comune per rubare le password.`
          );
        } else if (warning?.strong) {
          confirm(warning.title, `${warning.text} Il collegamento porta a ${link.real}: non inserire password se hai dubbi.`);
        } else go();
      },
      () => open(url)
    );
  };
}
