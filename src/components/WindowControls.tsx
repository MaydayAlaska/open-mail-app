import React, { createContext, useContext } from 'react';
import { AppIcon } from './AppIcon';
import { useMaximized } from '../hooks/useMaximized';
import { t } from '../i18n';

export type ControlsSide = 'left' | 'right';

const Side = createContext<ControlsSide>('left');

/** Da che lato stanno i pulsanti della finestra: chi li ospita (o la ricerca) lo legge da qui. */
export const WindowControlsSideProvider = Side.Provider;
export const useControlsSide = () => useContext(Side);

interface WindowControlsProps {
  variant: 'apple' | 'standard';
  onAction: (action: 'close' | 'minimize' | 'maximize') => void;
}

export const WindowControls: React.FC<WindowControlsProps> = ({ variant, onAction }) => {
  const maximized = useMaximized();
  if (variant === 'standard') {
    return (
      <div className="win-controls-std">
        <button
          className="win-std-btn"
          onClick={() => onAction('minimize')}
          title={t('app.minimize')}
        >
          <AppIcon id="windowMinimize" size={13} />
        </button>
        <button
          className="win-std-btn"
          onClick={() => onAction('maximize')}
          title={t('app.zoom')}
        >
          <AppIcon id="windowMaximize" size={11} />
        </button>
        <button
          className="win-std-btn win-std-close"
          onClick={() => onAction('close')}
          title={t('reader.close')}
        >
          <AppIcon id="windowClose" size={13} />
        </button>
      </div>
    );
  }

  return (
    <div className="traffic-lights">
      <button
        className="traffic-btn traffic-close"
        onClick={() => onAction('close')}
        title={t('reader.close')}
      />
      <button
        className="traffic-btn traffic-min"
        onClick={() => onAction('minimize')}
        title={t('app.minimize')}
      />
      <button
        className={`traffic-btn traffic-max ${maximized ? 'maximized' : ''}`}
        onClick={() => onAction('maximize')}
        title={t('app.zoom')}
      />
    </div>
  );
};
