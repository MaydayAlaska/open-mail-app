import type { Prompt } from '../components/PromptDialog';
import { backendAvailable, inspectLink, SenderWarningInfo } from '../utils/mailBackend';
import { t } from '../i18n';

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
          ask({ title, message, confirmLabel: t('reader.open', { link: link.real ?? t('reader.theLink') }), onConfirm: go, cautious: true });
        if (link.listed) {
          confirm(
            t('reader.siteReportedAsDangerous'),
            t('reader.isOnTheListOpen', { real: link.real ?? '', listed: link.listed })
          );
        } else if (link.said) {
          confirm(
            t('reader.thisLinkLeadsElsewhere'),
            t('reader.theTextSaysButThe', { said: link.said, real: link.real ?? '' })
          );
        } else if (warning?.strong) {
          confirm(warning.title, t('reader.theLinkLeadsToDont', { text: warning.text, real: link.real ?? '' }));
        } else go();
      },
      () => open(url)
    );
  };
}
