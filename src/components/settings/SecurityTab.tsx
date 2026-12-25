import React, { useState } from 'react';
import type { Blocklists } from '../../hooks/useBlocklists';
import type { BlocklistStatus } from '../../utils/mailBackend';
import { locale, t } from '../../i18n';

const when = (seconds: number) =>
  new Date(seconds * 1000).toLocaleString(locale(), { dateStyle: 'short', timeStyle: 'short' });

const KeyField: React.FC<{ source: BlocklistStatus; onSave: (key: string) => void }> = ({ source, onSave }) => {
  const [key, setKey] = useState('');
  return (
    <form
      className="settings-row"
      onSubmit={(e) => {
        e.preventDefault();
        onSave(key);
        setKey('');
      }}
    >
      <input
        type="password"
        aria-label={t('settings.key', { name: source.name })}
        placeholder={source.hasKey ? t('settings.keySaved') : t('settings.personalKey')}
        value={key}
        onChange={(e) => setKey(e.target.value)}
      />
      <button type="submit" className="mac-btn" disabled={!key.trim() && !source.hasKey}>
        {key.trim() || !source.hasKey ? t('settings.saveKey') : t('settings.removeKey')}
      </button>
    </form>
  );
};

export const SecurityTab: React.FC<{ lists: Blocklists }> = ({ lists }) => (
  <div className="settings-group">
    <div className="settings-heading">{t('settings.maliciousSiteLists')}</div>
    <div className="settings-note">
      {t('settings.mailDownloadsTheActiveLists')}
    </div>
    {!lists.sources.length && <div className="settings-note">{t('settings.availableOnlyInTheApp')}</div>}
    {lists.sources.map((source) => {
      const active = lists.enabled.includes(source.id);
      return (
        <div key={source.id} className="settings-account-card">
          <label className="settings-check">
            <input type="checkbox" checked={active} onChange={() => lists.toggle(source)} />
            <span>{source.name}</span>
          </label>
          <div className="settings-note">{source.description}</div>
          <div className="settings-note">{source.terms}</div>
          <button type="button" className="update-notes-link" onClick={() => lists.openTerms(source.termsUrl)}>
            {t('settings.termsOfService')}
          </button>
          {source.needsKey && <KeyField source={source} onSave={(key) => lists.saveKey(source.id, key)} />}
          {active && (
            <div className="settings-row">
              <span className="settings-note" role="status">
                {source.updated
                  ? t('settings.entriesUpdatedOn', { locale: source.entries.toLocaleString(locale()), when: when(source.updated) })
                  : lists.busy
                  ? t('settings.downloadingEllipsis')
                  : t('settings.notDownloadedYet')}
              </span>
              <button type="button" className="mac-btn" disabled={lists.busy} onClick={() => lists.refresh(source.id)}>
                {t('settings.updateNow')}
              </button>
            </div>
          )}
          {active && source.error && <div className="settings-note" style={{ color: '#ff453a' }}>{source.error}</div>}
        </div>
      );
    })}
    {lists.error && <div className="settings-note" style={{ color: '#ff453a' }}>{lists.error}</div>}
  </div>
);
