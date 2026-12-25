import React, { useEffect, useState } from 'react';
import type { EmailMessage } from '../types';
import { useTheme } from '../hooks/useTheme';
import { useLanguage } from '../hooks/useLanguage';
import { openAttachment, openLink } from '../utils/mailBackend';
import type { MailAccount } from './AddAccountModal';
import type { MailSettings } from './SettingsModal';
import { ThreadMessage } from './ThreadMessage';
import { Prompt, PromptDialog } from './PromptDialog';
import { useSafeLinks } from '../hooks/useSafeLinks';
import { useUnsubscribe } from '../hooks/useUnsubscribe';
import { SenderTrust } from '../hooks/useSenderTrust';

export interface OpenedWindow {
  message: EmailMessage;
  account: MailAccount | null;
  theme: MailSettings['theme'];
  darkMessages: boolean;
  language: MailSettings['language'];
  trustedSenders: string[];
}

/** La finestra di un solo messaggio, in sola lettura. */
export const MessageWindow: React.FC<{ data: OpenedWindow }> = ({ data }) => {
  useLanguage(data.language);
  const theme = useTheme(data.theme);
  const [error, setError] = useState('');
  useEffect(() => {
    document.documentElement.setAttribute('data-dark-messages', data.darkMessages === false ? 'off' : 'on');
  }, [data.darkMessages]);
  const { message, account } = data;
  const fail = (err: unknown) => setError(err instanceof Error ? err.message : String(err));
  const link = (url: string) => {
    if (/^https?:/i.test(url)) openLink(url).catch(fail);
  };
  const [prompt, setPrompt] = useState<Prompt | null>(null);
  const follow = useSafeLinks(link, setPrompt);
  const unsubscribe = useUnsubscribe(link, setPrompt);
  return (
    <div className="mail-shell message-window" data-theme={theme}>
      <div className="viewer-scroll">
        {error && <div className="remote-content-bar">{error}</div>}
        <SenderTrust.Provider value={{ trusted: data.trustedSenders ?? [], blocked: [] }}>
          <ThreadMessage
            message={message}
            open
            showSubject
            onLink={follow}
            onUnsubscribe={unsubscribe}
            onAttachment={
              account && message.folder
                ? (index, save) => void openAttachment(account, message.id, index, save).catch(fail)
                : undefined
            }
          />
        </SenderTrust.Provider>
      </div>
      {prompt && <PromptDialog {...prompt} onClose={() => setPrompt(null)} />}
    </div>
  );
};
