import { useEffect, useRef } from 'react';
import type { MailSettings } from '../components/SettingsModal';
import type { Prompt } from '../components/PromptDialog';
import { closeWindow, hideToTray, onCloseRequested } from '../utils/appWindow';
import { t } from '../i18n';

type Choice = Exclude<MailSettings['closeBehavior'], 'ask'>;

interface Options {
  behavior: MailSettings['closeBehavior'];
  /** Durante la configurazione iniziale la finestra si chiude e basta. */
  enabled: boolean;
  ask: (prompt: Prompt) => void;
  /** Registra la scelta; si risolve quando è al sicuro su disco. */
  remember: (choice: Choice) => Promise<void>;
}

/** Alla chiusura della finestra: chiede la prima volta, poi fa quel che si è scelto. */
export function useCloseBehavior(options: Options) {
  const ref = useRef(options);
  ref.current = options;

  useEffect(() => {
    const apply = (choice: Choice) => void (choice === 'tray' ? hideToTray() : closeWindow());
    const stop = onCloseRequested(() => {
      const { behavior, enabled, ask, remember } = ref.current;
      if (!enabled || behavior === 'quit') return false;
      if (behavior === 'tray') {
        apply('tray');
        return true;
      }
      const choose = (choice: Choice) => void remember(choice).finally(() => apply(choice));
      ask({
        title: t('settings.keepMailRunningWhenYou'),
        message:
          t('settings.mailStaysInTheNotification'),
        confirmLabel: t('settings.keepRunning'),
        onConfirm: () => choose('tray'),
        alternative: { label: t('settings.quitTheApp'), run: () => choose('quit') },
      });
      return true;
    });
    return () => void stop.then((s) => s());
  }, []);
}
