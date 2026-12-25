import React from 'react';
import { t } from '../../i18n';
import { languageName } from '../../utils/writing';
import { MacSelect } from '../MacSelect';

interface SpellLanguageMenuProps {
  language: string;
  /** La scelta fatta a mano; `null` se la lingua è riconosciuta da sé. */
  manual: string | null;
  options: string[];
  missing: boolean;
  onChoose: (code: string | null) => void;
}

/** Indica la lingua del correttore e permette di sceglierne un'altra. */
export const SpellLanguageMenu: React.FC<SpellLanguageMenuProps> = ({
  language,
  manual,
  options,
  missing,
  onChoose,
}) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
    <label style={{ minWidth: 'auto' }}>{t('compose.spelling')}</label>
    <MacSelect
      value={manual ?? 'auto'}
      onChange={(value) => onChoose(value === 'auto' ? null : value)}
      options={[
        {
          value: 'auto',
          label: manual ? t('compose.automatic') : t('compose.autoLanguage', { language: languageName(language) }),
        },
        ...options.map((code) => ({ value: code, label: languageName(code) })),
      ]}
    />
    {missing && (
      <span role="status" style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>
        {t('compose.noDictionary', { language: languageName(language) })}
      </span>
    )}
  </div>
);
