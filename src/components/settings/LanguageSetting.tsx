import React from 'react';
import { LanguagePreference, LANGUAGES, t } from '../../i18n';
import { MacSelect } from '../MacSelect';

/** La scelta della lingua dell'interfaccia; ogni lingua è scritta col proprio nome. */
export const LanguageSetting: React.FC<{
  value: LanguagePreference;
  onChange: (value: LanguagePreference) => void;
}> = ({ value, onChange }) => (
  <div className="settings-row gap-above">
    <span className="settings-label">{t('settings.language')}</span>
    <MacSelect<LanguagePreference>
      value={value}
      onChange={onChange}
      options={[
        { value: 'system', label: t('settings.language.system') },
        ...Object.entries(LANGUAGES).map(([code, { name }]) => ({ value: code as LanguagePreference, label: name })),
      ]}
    />
  </div>
);
