import React, { useState } from 'react';
import { t } from '../i18n';

/** Copia negli appunti il codice di accesso di un messaggio. */
export const CopyCodeButton: React.FC<{ code: string }> = ({ code }) => {
  const [copied, setCopied] = useState(false);
  const copy = () =>
    void navigator.clipboard.writeText(code).then(
      () => setCopied(true),
      () => {}
    );
  return (
    <button type="button" className="mac-btn unsubscribe-btn" onClick={copy}>
      {copied ? t('reader.copied', { code }) : t('reader.copyCode', { code })}
    </button>
  );
};
