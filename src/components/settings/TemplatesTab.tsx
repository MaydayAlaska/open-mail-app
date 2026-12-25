import React, { useState } from 'react';
import type { MailSettings } from '../SettingsModal';
import type { MailTemplate } from '../../utils/templates';
import { t } from '../../i18n';

interface Props {
  settings: MailSettings;
  onChange: (next: MailSettings) => void;
}

export const TemplatesTab: React.FC<Props> = ({ settings, onChange }) => {
  const templates = settings.templates;
  const save = (next: MailTemplate[]) => onChange({ ...settings, templates: next });
  const [selectedId, setSelectedId] = useState('');
  const template = templates.find((t) => t.id === selectedId) ?? templates[0];
  const update = (patch: Partial<MailTemplate>) =>
    save(templates.map((t) => (t.id === template.id ? { ...t, ...patch } : t)));
  const add = () => {
    const next = { id: `tpl-${Date.now()}`, name: `Modello ${templates.length + 1}`, subject: '', text: '' };
    save([...templates, next]);
    setSelectedId(next.id);
  };

  return (
    <>
      <div className="settings-note">
        {t('settings.templatesAreInsertedFromThe')}
      </div>
      <div className="rules-layout">
        <div className="rules-table">
          <div className="rules-table-head">{t('settings.name')}</div>
          <div className="rules-table-body">
            {templates.map((t) => (
              <div
                key={t.id}
                className={`accounts-list-item ${template?.id === t.id ? 'active' : ''}`}
                onClick={() => setSelectedId(t.id)}
              >
                {t.name}
              </div>
            ))}
          </div>
        </div>
        <div className="rules-buttons">
          <button type="button" className="mac-btn" onClick={add}>
            {t('settings.addTemplate')}
          </button>
          <button
            type="button"
            className="mac-btn"
            disabled={!template}
            onClick={() => template && save(templates.filter((t) => t.id !== template.id))}
          >
            {t('settings.remove')}
          </button>
        </div>
      </div>
      {template && (
        <div className="settings-group rule-card" key={template.id}>
          <div className="settings-row">
            <span className="settings-label">{t('account.name')}</span>
            <input className="mac-input" value={template.name} onChange={(e) => update({ name: e.target.value })} />
          </div>
          <div className="settings-row">
            <span className="settings-label">{t('compose.subject')}</span>
            <input
              className="mac-input"
              value={template.subject}
              placeholder={t('settings.optional')}
              onChange={(e) => update({ subject: e.target.value })}
            />
          </div>
          <div className="settings-row">
            <span className="settings-label">{t('settings.text')}</span>
            <textarea
              className="mac-input"
              rows={7}
              style={{ resize: 'vertical', height: 'auto' }}
              value={template.text}
              onChange={(e) => update({ text: e.target.value })}
            />
          </div>
        </div>
      )}
    </>
  );
};
