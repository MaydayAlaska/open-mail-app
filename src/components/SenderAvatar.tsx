import React from 'react';
import { useSenderPhoto } from '../hooks/useSenderPhoto';
import type { EmailMessage } from '../types';

/** Il cerchio del mittente: la sua foto, se c'è, altrimenti l'iniziale. */
export const SenderAvatar: React.FC<{ message: EmailMessage; className: string }> = ({ message, className }) => {
  const photo = useSenderPhoto(message);
  return (
    <span className={`${className} sender-avatar`} aria-hidden="true">
      {photo ? <img src={photo} alt="" /> : (message.fromName || message.fromEmail).charAt(0).toUpperCase()}
    </span>
  );
};
