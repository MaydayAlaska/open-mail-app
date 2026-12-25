import React from 'react';
import { AppIcon } from './AppIcon';
import { t } from '../i18n';

/** I pannelli aperti; compare quando sono almeno due. */
export const TabBar: React.FC<{
  tabs: { id: number; label: string }[];
  active: number;
  onSelect: (id: number) => void;
  onClose: (id: number) => void;
}> = ({ tabs, active, onSelect, onClose }) => (
  <div className="tab-bar" role="tablist">
    {tabs.map((tab) => (
      <div key={tab.id} className={`tab ${tab.id === active ? 'active' : ''}`}>
        <button type="button" role="tab" aria-selected={tab.id === active} onClick={() => onSelect(tab.id)}>
          {tab.label}
        </button>
        <button type="button" title={t('tabs.close')} onClick={() => onClose(tab.id)}>
          <AppIcon id="close" size={11} />
        </button>
      </div>
    ))}
  </div>
);
