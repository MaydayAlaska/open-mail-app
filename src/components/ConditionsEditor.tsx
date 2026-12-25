import React from 'react';
import { AppIcon } from './AppIcon';
import { MacSelect } from './MacSelect';
import { Criteria, conditionFields } from '../utils/rules';
import { t } from '../i18n';

export const ConditionsEditor: React.FC<{
  value: Criteria;
  onChange: (next: Criteria) => void;
}> = ({ value, onChange }) => {
  const set = (conditions: Criteria['conditions']) => onChange({ ...value, conditions });
  return (
    <>
      <div className="settings-row">
        <span className="settings-label">{t('app.ifMet')}</span>
        <MacSelect
          value={value.match}
          onChange={(match) => onChange({ ...value, match })}
          options={[
            { value: 'all', label: t('app.allConditions') },
            { value: 'any', label: t('app.anyCondition') },
          ]}
        />
      </div>
      {value.conditions.map((c, i) => (
        <div className="condition-row" key={i}>
          <MacSelect
            value={c.field}
            onChange={(field) =>
              set(value.conditions.map((x, j) => (j === i ? { ...x, field } : x)))
            }
            options={conditionFields()}
          />
          <span>{t('app.contains')}</span>
          <input
            className="mac-input"
            value={c.value}
            onChange={(e) =>
              set(value.conditions.map((x, j) => (j === i ? { ...x, value: e.target.value } : x)))
            }
          />
          <button
            type="button"
            className="accounts-pm-btn"
            title={t('app.removeCondition')}
            disabled={value.conditions.length === 1}
            onClick={() => set(value.conditions.filter((_, j) => j !== i))}
          >
            <AppIcon id="minus" size={13} />
          </button>
          <button
            type="button"
            className="accounts-pm-btn"
            title={t('app.addCondition')}
            onClick={() => set([...value.conditions, { field: 'subject', value: '' }])}
          >
            <AppIcon id="plus" size={13} />
          </button>
        </div>
      ))}
    </>
  );
};
