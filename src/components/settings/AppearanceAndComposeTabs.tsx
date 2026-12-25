import React from 'react';
import { MacSelect } from '../MacSelect';
import { MailSettings } from '../SettingsModal';
import { FontSetting } from './FontSetting';
import { backendsOf, photoSources } from '../../data/photoSources';
import { LANGUAGES, t } from '../../i18n';
import { useSpellInfo } from '../../hooks/useSpellInfo';
import { baseLanguage, languageName } from '../../utils/writing';

interface TabProps {
  settings: MailSettings;
  onChange: (next: MailSettings) => void;
}

export const ViewerTab: React.FC<TabProps> = ({ settings, onChange }) => {
  const update = <K extends keyof MailSettings>(key: K, val: MailSettings[K]) =>
    onChange({ ...settings, [key]: val });

  return (
    <div className="settings-group">
      <div className="settings-row">
        <span className="settings-label">{t('settings.listPreview')}</span>
        <MacSelect
          value={settings.previewLines}
          onChange={(v) => update('previewLines', v)}
          options={[
            { value: 0, label: t('compose.none') },
            { value: 1, label: '1 linea' },
            { value: 2, label: '2 linee' },
            { value: 3, label: '3 linee' },
          ]}
        />
      </div>
      <div className="settings-row">
        <span className="settings-label">{t('settings.senderPhotos')}</span>
        <MacSelect value={settings.photoSource} onChange={(v) => update('photoSource', v)} options={photoSources()} />
      </div>
      {backendsOf(settings.photoSource).includes('gravatar') && (
        <div className="settings-note nested">
          {t('settings.gravatarReceivesAHashOf')}
        </div>
      )}
      {backendsOf(settings.photoSource).includes('carddav') && (
        <div className="settings-note nested">
          {t('settings.photosComeWithTheAccounts')}
        </div>
      )}
      <div className="settings-heading gap-above">{t('settings.viewConversations')}</div>
      <label className="settings-check">
        <input
          type="checkbox"
          checked={settings.threaded}
          onChange={(e) => update('threaded', e.target.checked)}
        />
        <span>{t('settings.organizeByConversation')}</span>
      </label>
      <label className="settings-check">
        <input
          type="checkbox"
          checked={settings.boldUnread}
          onChange={(e) => update('boldUnread', e.target.checked)}
        />
        <span>{t('settings.showUnreadMessagesInBold')}</span>
      </label>
      <label className="settings-check">
        <input
          type="checkbox"
          checked={settings.smartAddresses}
          onChange={(e) => update('smartAddresses', e.target.checked)}
        />
        <span>{t('settings.useSmartAddresses')}</span>
      </label>
      <div className="settings-note nested">{t('settings.turnThisOffToAlways')}</div>
      <label className="settings-check">
        <input
          type="checkbox"
          checked={settings.newestOnTop}
          onChange={(e) => update('newestOnTop', e.target.checked)}
        />
        <span>{t('settings.showMostRecentMessageAt')}</span>
      </label>
      <label className="settings-check">
        <input
          type="checkbox"
          checked={settings.darkMessages}
          onChange={(e) => update('darkMessages', e.target.checked)}
        />
        <span>{t('settings.useDarkBackgroundsForMessages')}</span>
      </label>
    </div>
  );
};

export const FontsTab: React.FC<TabProps> = ({ settings, onChange }) => {
  const update = <K extends keyof MailSettings>(key: K, val: MailSettings[K]) =>
    onChange({ ...settings, [key]: val });

  return (
    <div className="settings-group">
      <FontSetting settings={settings} onChange={onChange} />
      <div className="settings-row">
        <span className="settings-label">{t('settings.fixedWidthFont')}</span>
        <MacSelect
          value={settings.monoFont}
          onChange={(v) => update('monoFont', v)}
          options={[
            { value: 'SF Mono / Menlo', label: 'SF Mono / Menlo (12 pt)' },
            { value: 'Monaco', label: 'Monaco (12 pt)' },
          ]}
        />
      </div>
      <label className="settings-check">
        <input
          type="checkbox"
          checked={settings.useMonoForPlain}
          onChange={(e) => update('useMonoForPlain', e.target.checked)}
        />
        <span>{t('settings.useFixedWidthFontFor')}</span>
      </label>
      <label className="settings-check">
        <input
          type="checkbox"
          checked={settings.colorQuotedText}
          onChange={(e) => update('colorQuotedText', e.target.checked)}
        />
        <span>{t('settings.colorQuotedText')}</span>
      </label>
    </div>
  );
};

export const ComposeTab: React.FC<TabProps> = ({ settings, onChange }) => {
  const update = <K extends keyof MailSettings>(key: K, val: MailSettings[K]) =>
    onChange({ ...settings, [key]: val });
  const spelling = useSpellInfo();
  const languages = [
    ...new Set([...Object.keys(LANGUAGES), ...spelling.dictionaries].map(baseLanguage)),
  ];

  return (
    <div className="settings-group">
      <div className="settings-heading">{t('settings.composing')}</div>
      <div className="settings-row">
        <span className="settings-label">{t('settings.messageFormat')}</span>
        <MacSelect
          value={settings.composeFormat}
          onChange={(v) => update('composeFormat', v)}
          options={[
            { value: 'rtf', label: t('settings.richTextRtf') },
            { value: 'plain', label: t('settings.plainText') },
          ]}
        />
      </div>
      {spelling.supported && (
        <div className="settings-row">
          <span className="settings-label">{t('settings.spellingLanguage')}</span>
          <MacSelect
            value={settings.spellLanguage}
            onChange={(v) => update('spellLanguage', v)}
            options={[
              { value: 'app', label: t('settings.sameAsApp') },
              ...languages.map((code) => ({ value: code, label: languageName(code) })),
            ]}
          />
        </div>
      )}
      <div className="settings-heading gap-above">{t('settings.sending')}</div>
      <div className="settings-row">
        <span className="settings-label">{t('settings.undoSendDelay')}</span>
        <MacSelect
          value={settings.undoSendDelay}
          onChange={(v) => update('undoSendDelay', v)}
          options={[
            { value: 'off', label: t('settings.off') },
            { value: '10s', label: '10 secondi' },
            { value: '30s', label: '30 secondi' },
          ]}
        />
      </div>
      <label className="settings-check">
        <input
          type="checkbox"
          checked={settings.linkPreviews}
          onChange={(e) => update('linkPreviews', e.target.checked)}
        />
        <span>{t('settings.addLinkPreviews')}</span>
      </label>
    </div>
  );
};
