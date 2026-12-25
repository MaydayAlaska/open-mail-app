import React from 'react';
import { MacSelect } from '../MacSelect';
import type { MailTemplate } from '../../utils/templates';

interface Props {
  templates: MailTemplate[];
  onPick: (template: MailTemplate) => void;
  onEdit: () => void;
}

/** La scelta di un modello da inserire nel messaggio. */
export const TemplatePicker: React.FC<Props> = ({ templates, onPick, onEdit }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
    <label style={{ minWidth: 'auto' }}>Modello:</label>
    <MacSelect
      value=""
      onChange={(id) => {
        if (id === '__edit__') return onEdit();
        const found = templates.find((t) => t.id === id);
        if (found) onPick(found);
      }}
      options={[
        { value: '', label: 'Inserisci…' },
        ...templates.map((t) => ({ value: t.id, label: t.name })),
        { value: '__edit__', label: 'Modifica modelli…' },
      ]}
    />
  </div>
);
