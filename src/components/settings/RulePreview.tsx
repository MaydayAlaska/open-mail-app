import React, { useState } from 'react';
import type { EmailMessage } from '../../types';
import type { MailRule } from '../../utils/rules';
import { changed, ruleEffect } from '../../utils/ruleApply';

interface Props {
  rule: MailRule;
  messages: EmailMessage[];
  onApply: (rule: MailRule) => void;
}

/** Quanti messaggi prenderebbe la regola, e il pulsante per applicarla a quelli che ci sono già. */
export const RulePreview: React.FC<Props> = ({ rule, messages, onApply }) => {
  // La conferma vale per la regola com'era quando è stata chiesta.
  const [asked, setAsked] = useState<MailRule | null>(null);
  const effect = ruleEffect(messages, rule);
  const count = changed(effect);
  const confirming = asked === rule && count > 0;
  const found = effect.found.length;

  return (
    <div className="settings-row" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <span style={{ flex: 1, color: 'var(--text-secondary)' }}>
        {found === 1 ? 'Corrisponde 1 messaggio' : `Corrispondono ${found} messaggi`} tra quelli ricevuti
      </span>
      <button
        type="button"
        className={`mac-btn${confirming ? ' primary' : ''}`}
        disabled={count === 0}
        onClick={() => {
          if (!confirming) return setAsked(rule);
          setAsked(null);
          onApply(rule);
        }}
      >
        {confirming ? `Conferma: modifica ${count}` : 'Applica a quelli esistenti'}
      </button>
    </div>
  );
};
