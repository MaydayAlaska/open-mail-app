import React from 'react';
import type { SenderWarningInfo } from '../utils/mailBackend';

/** L'avviso sotto l'intestazione quando il mittente è dubbio. */
export const SenderWarning: React.FC<{ warning: SenderWarningInfo }> = ({ warning }) => (
  <div className={`sender-warning${warning.strong ? ' strong' : ''}`} role="alert">
    <strong>{warning.title}</strong>
    <span>{warning.text}</span>
  </div>
);
