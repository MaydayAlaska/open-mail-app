import React, { useState } from 'react';
import { AppIcon } from '../AppIcon';
import { ConditionsEditor } from '../ConditionsEditor';
import { MacSelect } from '../MacSelect';
import type { MailSettings } from '../SettingsModal';
import type { EmailMessage, MailboxId } from '../../types';
import { RulePreview } from './RulePreview';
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
          <AppIcon id="close" size={13} />
        </button>
      </div>
    ))}
  </div>
);

export const RulesTab: React.FC<
  Props & {
    targets: { value: MailboxId; label: string }[];
    messages: EmailMessage[];
    onApply: (rule: MailRule) => void;
  }
> = ({ settings, onChange, targets, messages, onApply }) => {
  const rules = settings.rules;
  const save = (next: MailRule[]) => onChange({ ...settings, rules: next });
  const update = (rule: MailRule) => save(rules.map((r) => (r.id === rule.id ? rule : r)));
  const [selectedId, setSelectedId] = useState('');
  const rule = rules.find((r) => r.id === selectedId) ?? rules[0];
  const add = (next: MailRule) => {
    save([...rules, next]);
    setSelectedId(next.id);
  };

  return (
    <>
      <div className="settings-note">
        Le regole agiscono sulla posta in arrivo mentre l’app è aperta, nell’ordine in cui sono
        elencate. Dopo il primo spostamento le successive si saltano.
      </div>
      <div className="rules-layout">
        <div className="rules-table">
          <div className="rules-table-head">Descrizione</div>
          <div className="rules-table-body">
            {rules.map((r) => (
              <div
                key={r.id}
                className={`accounts-list-item ${rule?.id === r.id ? 'active' : ''}`}
                onClick={() => setSelectedId(r.id)}
              >
                {r.name}
              </div>
            ))}
          </div>
        </div>
        <div className="rules-buttons">
          <button
            type="button"
            className="mac-btn"
            onClick={() =>
              add({
                id: `rule-${Date.now()}`,
                name: `Regola ${rules.length + 1}`,
                match: 'all',
                conditions: [{ field: 'from', value: '' }],
                markRead: false,
                flag: false,
              })
            }
          >
            Aggiungi regola
          </button>
          <button
            type="button"
            className="mac-btn"
            disabled={!rule}
            onClick={() => rule && add({ ...rule, id: `rule-${Date.now()}`, name: `${rule.name} copia` })}
          >
            Duplica
          </button>
          <button
            type="button"
            className="mac-btn"
            disabled={!rule}
            onClick={() => rule && save(rules.filter((r) => r.id !== rule.id))}
          >
            Rimuovi
          </button>
        </div>
      </div>
      {rule && (
        <div className="settings-group rule-card" key={rule.id}>
          <div className="settings-row">
            <span className="settings-label">Descrizione:</span>
            <input
              className="mac-input"
              value={rule.name}
              onChange={(e) => update({ ...rule, name: e.target.value })}
            />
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
        <RulePreview rule={rule} messages={messages} onApply={onApply} />
        </div>
      )}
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
    <AddressList
      title="Mittenti fidati"
      empty="Nessun mittente fidato. Puoi aggiungerlo dall’avviso su un messaggio."
      items={settings.trustedSenders}
      onChange={(trustedSenders) => onChange({ ...settings, trustedSenders })}
    />
  </>
);
