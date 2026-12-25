import React, { useState } from 'react';
import { AppIcon } from '../AppIcon';
import { ConditionsEditor } from '../ConditionsEditor';
import { MacSelect } from '../MacSelect';
import type { MailSettings } from '../SettingsModal';
import type { EmailMessage, MailboxId } from '../../types';
import { RulePreview } from './RulePreview';
import type { MailRule } from '../../utils/rules';
import { t } from '../../i18n';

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
          title={t('settings.remove')}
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
        {t('settings.rulesActOnIncomingMail')}
      </div>
      <div className="rules-layout">
        <div className="rules-table">
          <div className="rules-table-head">{t('settings.description')}</div>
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
                name: t('settings.newRuleName', { count: rules.length + 1 }),
                match: 'all',
                conditions: [{ field: 'from', value: '' }],
                markRead: false,
                flag: false,
              })
            }
          >
            {t('settings.addRule')}
          </button>
          <button
            type="button"
            className="mac-btn"
            disabled={!rule}
            onClick={() => rule && add({ ...rule, id: `rule-${Date.now()}`, name: t('app.copyName', { name: rule.name }) })}
          >
            {t('settings.duplicate')}
          </button>
          <button
            type="button"
            className="mac-btn"
            disabled={!rule}
            onClick={() => rule && save(rules.filter((r) => r.id !== rule.id))}
          >
            {t('settings.remove')}
          </button>
        </div>
      </div>
      {rule && (
        <div className="settings-group rule-card" key={rule.id}>
          <div className="settings-row">
            <span className="settings-label">{t('account.description')}</span>
            <input
              className="mac-input"
              value={rule.name}
              onChange={(e) => update({ ...rule, name: e.target.value })}
            />
          </div>
        <ConditionsEditor value={rule} onChange={(c) => update({ ...rule, ...c })} />
        <div className="settings-row">
          <span className="settings-label">{t('settings.moveTo')}</span>
          <MacSelect
            value={rule.moveTo ?? ''}
            onChange={(v) => update({ ...rule, moveTo: (v || undefined) as MailboxId })}
            options={[{ value: '', label: t('settings.dontMove') }, ...targets]}
          />
        </div>
        <label className="settings-check">
          <input
            type="checkbox"
            checked={rule.markRead}
            onChange={(e) => update({ ...rule, markRead: e.target.checked })}
          />
          <span>{t('settings.markAsRead')}</span>
        </label>
        <label className="settings-check">
          <input
            type="checkbox"
            checked={rule.flag}
            onChange={(e) => update({ ...rule, flag: e.target.checked })}
          />
          <span>{t('settings.flag')}</span>
        </label>
        <RulePreview rule={rule} messages={messages} onApply={onApply} />
        </div>
      )}
      <AddressList
        title={t('settings.vipSenders')}
        empty={t('settings.noVipsAddThemFrom')}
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
        <span>{t('settings.filterJunkMail')}</span>
      </label>
      <div style={{ color: 'var(--text-secondary)', lineHeight: 1.5 }}>
        {t('settings.theFilterLearnsOnYour')}
      </div>
    </div>
    <AddressList
      title={t('settings.blockedSenders')}
      empty={t('settings.noBlockedSenderYouCan')}
      items={settings.blockedSenders}
      onChange={(blockedSenders) => onChange({ ...settings, blockedSenders })}
    />
    <AddressList
      title={t('settings.trustedSenders')}
      empty={t('settings.noTrustedSenderYouCan')}
      items={settings.trustedSenders}
      onChange={(trustedSenders) => onChange({ ...settings, trustedSenders })}
    />
  </>
);
