import React, { useState } from 'react';
import { MacSelect } from '../MacSelect';
import { MailSettings } from '../SettingsModal';
import { IconSetSetting } from './IconSetSetting';
import { useAutostart } from '../../hooks/useAutostart';
import { LanguageSetting } from './LanguageSetting';
import { t } from '../../i18n';

interface GeneralTabProps {
  settings: MailSettings;
  onChange: (next: MailSettings) => void;
  onResetData: () => void;
}

export const GeneralTab: React.FC<GeneralTabProps> = ({ settings, onChange, onResetData }) => {
  const [confirmReset, setConfirmReset] = useState(false);
  const autostart = useAutostart();

  const update = <K extends keyof MailSettings>(key: K, val: MailSettings[K]) =>
    onChange({ ...settings, [key]: val });

  return (
    <div className="settings-group">
      <div className="settings-row">
        <span className="settings-label">{t('settings.checkForNewMessages')}</span>
        <MacSelect
          value={settings.checkFrequency}
          onChange={(v) => update('checkFrequency', v)}
          options={[
            { value: 'auto', label: t('settings.automatically') },
            { value: 'manual', label: t('settings.manually') },
            { value: '1m', label: t('settings.everyMinute') },
            { value: '5m', label: t('settings.every5Minutes') },
            { value: '15m', label: t('settings.every15Minutes') },
            { value: '30m', label: t('settings.every30Minutes') },
            { value: '1h', label: t('settings.everyHour') },
          ]}
        />
      </div>
      <label className="settings-check in-col">
        <input
          type="checkbox"
          checked={settings.notifications}
          onChange={(e) => update('notifications', e.target.checked)}
        />
        <span>{t('settings.notifyMeOfIncomingMail')}</span>
      </label>
      <label className="settings-check in-col">
        <input
          type="checkbox"
          checked={settings.closeBehavior === 'tray'}
          onChange={(e) => update('closeBehavior', e.target.checked ? 'tray' : 'quit')}
        />
        <span>{t('settings.whenClosedStayActiveIn')}</span>
      </label>
      {autostart.enabled !== null && (
        <label className="settings-check in-col">
          <input
            type="checkbox"
            checked={autostart.enabled}
            onChange={(e) => autostart.set(e.target.checked)}
          />
          <span>{t('settings.openMailAtLogin')}</span>
        </label>
      )}
      {autostart.enabled && (
        <label className="settings-check in-col">
          <input
            type="checkbox"
            checked={settings.startMinimized}
            onChange={(e) => update('startMinimized', e.target.checked)}
          />
          <span>{t('settings.startMinimized')}</span>
        </label>
      )}
      {autostart.error && <div className="settings-note in-col">{autostart.error}</div>}
      <LanguageSetting value={settings.language} onChange={(v) => update('language', v)} />
      <div className="settings-row gap-above">
        <span className="settings-label">{t('settings.interfaceAppearance')}</span>
        <MacSelect
          value={settings.theme}
          onChange={(v) => update('theme', v)}
          options={[
            { value: 'system', label: t('settings.system') },
            { value: 'light', label: t('settings.light') },
            { value: 'dark', label: t('settings.dark') },
          ]}
        />
      </div>
      <div className="settings-row">
        <span className="settings-label">{t('settings.interfaceVersion')}</span>
        <MacSelect
          value={settings.uiStyle}
          onChange={(v) => update('uiStyle', v as '12.7' | '27.2')}
          options={[
            { value: '12.7', label: 'macOS 12.7 (Monterey)' },
            { value: '27.2', label: 'macOS 27.2 (vetro)' },
          ]}
        />
      </div>
      <div className="settings-row">
        <span className="settings-label">{t('settings.windowButtonStyle')}</span>
        <MacSelect
          value={settings.windowControlsStyle}
          onChange={(v) => update('windowControlsStyle', v as 'apple' | 'standard')}
          options={[
            { value: 'apple', label: t('settings.appleStyleColoredCircles') },
            { value: 'standard', label: t('settings.standardIconsXSquaresLine') },
          ]}
        />
      </div>
      <div className="settings-row">
        <span className="settings-label">{t('settings.windowButtonPosition')}</span>
        <MacSelect
          value={settings.windowControlsSide}
          onChange={(v) => update('windowControlsSide', v as 'left' | 'right')}
          options={[
            { value: 'left', label: t('settings.leftAsOnMac') },
            { value: 'right', label: t('settings.onTheRight') },
          ]}
        />
      </div>
      <div className="settings-row">
        <span className="settings-label">{t('settings.menuBar')}</span>
        <MacSelect
          value={settings.menuBar}
          onChange={(v) => update('menuBar', v as 'hover' | 'system')}
          options={[
            { value: 'hover', label: t('settings.popUpFromTheTop') },
            { value: 'system', label: t('settings.systemAlwaysVisible') },
          ]}
        />
      </div>
      {settings.menuBar === 'hover' && /Linux/.test(navigator.userAgent) && (
        <div className="settings-note in-col">
          {t('settings.onWaylandThePopUp')}
        </div>
      )}
      <IconSetSetting settings={settings} onChange={onChange} />
      <label className="settings-check gap-above">
        <input
          type="checkbox"
          checked={settings.followUpSuggestions}
          onChange={(e) => update('followUpSuggestions', e.target.checked)}
        />
        <span>{t('settings.suggestFollowUps')}</span>
      </label>
      <label className="settings-check">
        <input
          type="checkbox"
          checked={settings.mailDrop}
          onChange={(e) => update('mailDrop', e.target.checked)}
        />
        <span>{t('settings.sendLargeAttachmentsWithMail')}</span>
      </label>
      <div className="settings-row gap-above">
        <span className="settings-label">{t('settings.appData')}</span>
        {confirmReset ? (
          <div className="settings-confirm">
            <span className="settings-note">
              {t('settings.accountsSignaturesAndSettingsWill')}
            </span>
            <button
              type="button"
              className="mac-btn"
              onClick={() => {
                setConfirmReset(false);
                onResetData();
              }}
            >
              {t('settings.deleteEverything')}
            </button>
            <button type="button" className="mac-btn" onClick={() => setConfirmReset(false)}>
              {t('account.cancel')}
            </button>
          </div>
        ) : (
          <button type="button" className="mac-btn" onClick={() => setConfirmReset(true)}>
            {t('settings.resetAppEllipsis')}
          </button>
        )}
      </div>
    </div>
  );
};
