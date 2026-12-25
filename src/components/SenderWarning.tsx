import React from 'react';
import type { SenderWarningInfo } from '../utils/mailBackend';

interface Props {
  warning: SenderWarningInfo;
  onTrust?: () => void;
  onBlock?: () => void;
}

/** L'avviso sotto l'intestazione quando il mittente è dubbio. */
export const SenderWarning: React.FC<Props> = ({ warning, onTrust, onBlock }) => (
  <div className={`sender-warning${warning.strong ? ' strong' : ''}`} role="alert">
    <strong>{warning.title}</strong>
    <span>{warning.text}</span>
    {(onTrust || onBlock) && (
      <div className="sender-warning-actions">
        {onBlock && (
          <button type="button" className="mac-btn" onClick={onBlock}>
            Blocca mittente
          </button>
        )}
        {onTrust && (
          <button type="button" className="mac-btn" onClick={onTrust}>
            Mi fido
          </button>
        )}
      </div>
    )}
  </div>
);
