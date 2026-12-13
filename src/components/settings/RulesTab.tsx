import React from 'react';
import { Minus, Plus, X } from 'lucide-react';
import { ConditionsEditor } from '../ConditionsEditor';
import { MacSelect } from '../MacSelect';
import type { MailSettings } from '../SettingsModal';
import type { MailboxId } from '../../types';
import type { MailRule } from '../../utils/rules';

interface Props {
  settings: MailSettings;
  onChange: (next: MailSettings) => void;
}

/** Elenco di indirizzi con la possibilità di toglierli: VIP e mittenti bloccati. */
export const AddressList: React.FC<{
  title: string;
  empty: string;
  items: string[];
  onChange: (next: string[]) => void;
}> = ({ title, empty, items, onChange }) => (
  <div className="settings-group">
    <div style={{ fontWeight: 600 }}>{title}</div>
    {items.length === 0 && <div style={{ color: 'var(--text-secondary)' }}>{empty}</div>}
    {items.map((email) => (
      <div className="settings-row" key={email}>
        <span>{email}</span>
        <button
          type="button"
          className="accounts-pm-btn"
          title="Rimuovi"
          onClick={() => onChange(items.filter((e) => e !== email))}
        >
          <X size={13} />
        </button>
      </div>
    ))}
  </div>
);

export const RulesTab: React.FC<Props & { targets: { value: MailboxId; label: string }[] }> = ({
  settings,
  onChange,
  targets,
}) => {
  const rules = settings.rules;
  const save = (next: MailRule[]) => onChange({ ...settings, rules: next });
  const update = (rule: MailRule) => save(rules.map((r) => (r.id === rule.id ? rule : r)));

  return (
    <>
      <div className="settings-group">
        <div style={{ color: 'var(--text-secondary)', lineHeight: 1.5 }}>
          Le regole agiscono sulla posta in arrivo mentre l’app è aperta, nell’ordine in cui sono
          elencate. Dopo il primo spostamento le successive si saltano.
        </div>
      </div>
      {rules.map((rule) => (
        <div className="settings-group rule-card" key={rule.id}>
          <div className="settings-row">
            <span className="settings-label">Nome:</span>
            <input
              className="mac-input"
              value={rule.name}
              onChange={(e) => update({ ...rule, name: e.target.value })}
            />
            <button
              type="button"
              className="accounts-pm-btn"
              title="Elimina regola"
              onClick={() => save(rules.filter((r) => r.id !== rule.id))}
            >
              <Minus size={13} />
            </button>
          </div>
          <ConditionsEditor value={rule} onChange={(c) => update({ ...rule, ...c })} />
          <div className="settings-row">
            <span className="settings-label">Sposta in:</span>
            <MacSelect
              value={rule.moveTo ?? ''}
              onChange={(v) => update({ ...rule, moveTo: (v || undefined) as MailboxId })}
              options={[{ value: '', label: 'Non spostare' }, ...targets]}
            />
          </div>
          <label className="settings-check">
            <input
              type="checkbox"
              checked={rule.markRead}
              onChange={(e) => update({ ...rule, markRead: e.target.checked })}
            />
            <span>Segna come letto</span>
          </label>
          <label className="settings-check">
            <input
              type="checkbox"
              checked={rule.flag}
              onChange={(e) => update({ ...rule, flag: e.target.checked })}
            />
            <span>Contrassegna</span>
          </label>
        </div>
      ))}
      <div className="settings-group">
        <button
          type="button"
          className="mac-btn"
          onClick={() =>
            save([
              ...rules,
              {
                id: `rule-${Date.now()}`,
                name: `Regola ${rules.length + 1}`,
                match: 'all',
                conditions: [{ field: 'from', value: '' }],
                markRead: false,
                flag: false,
              },
            ])
          }
        >
          <Plus size={13} /> Aggiungi regola
        </button>
      </div>
      <AddressList
        title="Mittenti VIP"
        empty="Nessun VIP. Aggiungili dal menu di un messaggio."
        items={settings.vipSenders}
        onChange={(vipSenders) => onChange({ ...settings, vipSenders })}
      />
    </>
  );
};

export const JunkTab: React.FC<Props> = ({ settings, onChange }) => (
  <>
    <div className="settings-group">
      <label className="settings-check">
        <input
          type="checkbox"
          checked={settings.junkFilter}
          onChange={(e) => onChange({ ...settings, junkFilter: e.target.checked })}
        />
        <span>Filtra la posta indesiderata</span>
      </label>
      <div style={{ color: 'var(--text-secondary)', lineHeight: 1.5 }}>
        Il filtro impara sul tuo computer da ciò che sposti in Indesiderata. Inizia a decidere con
        almeno 10 messaggi indesiderati e 10 messaggi letti.
      </div>
    </div>
    <AddressList
      title="Mittenti bloccati"
      empty="Nessun mittente bloccato. Puoi bloccarlo dal menu di un messaggio."
      items={settings.blockedSenders}
      onChange={(blockedSenders) => onChange({ ...settings, blockedSenders })}
    />
  </>
);
