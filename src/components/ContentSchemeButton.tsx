import React from 'react';
import { AppIcon } from './AppIcon';
import { t } from '../i18n';

interface Props {
  /** Il contenuto è mostrato ora con lo sfondo scuro. */
  dark: boolean;
  onToggle: () => void;
}

/** Nell'angolo del corpo del messaggio: passa il solo contenuto da sfondo chiaro a scuro e viceversa. */
export const ContentSchemeButton: React.FC<Props> = ({ dark, onToggle }) => {
  const label = dark ? t('reader.showWithLightBackground') : t('reader.showWithDarkBackground');
  return (
    <button type="button" className={`content-scheme-btn ${dark ? 'on-dark' : 'on-light'}`} title={label} aria-label={label} onClick={onToggle}>
      <AppIcon id={dark ? 'contentLight' : 'contentDark'} size={15} />
    </button>
  );
};
