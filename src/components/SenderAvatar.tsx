import React, { useContext } from 'react';
import { SenderPhotos, useSenderPhoto } from '../hooks/useSenderPhoto';
import type { EmailMessage } from '../types';
import { t } from '../i18n';

/** Il cerchio del mittente: la sua foto, se c'è, altrimenti l'iniziale. */
export const SenderAvatar: React.FC<{ message: EmailMessage; className: string; editable?: boolean }> = ({
  message,
  className,
  editable,
}) => {
  const photo = useSenderPhoto(message);
  const { onPick } = useContext(SenderPhotos);
  const content = photo ? <img src={photo} alt="" /> : (message.fromName || message.fromEmail).charAt(0).toUpperCase();
  return editable && onPick ? (
    <button
      type="button"
      className={`${className} sender-avatar editable`}
      title={t('reader.addOrEditContact')}
      aria-label={t('reader.contactOf', { fromEmail: message.fromName || message.fromEmail })}
      onClick={() => onPick(message.fromName, message.fromEmail)}
    >
      {content}
    </button>
  ) : (
    <span className={`${className} sender-avatar`} aria-hidden="true">
      {content}
    </span>
  );
};
