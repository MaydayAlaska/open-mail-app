import React, { useState } from 'react';
import { AppIcon } from '../AppIcon';
import { MacSelect } from '../MacSelect';
import { MailAccount } from '../AddAccountModal';
import { MailSettings, MailSignature } from '../SettingsModal';
import { SignatureEditor } from './SignatureEditor';
import { signatureToText } from '../../utils/signatureHtml';
import { t } from '../../i18n';

interface SignaturesTabProps {
  settings: MailSettings;
  accounts: MailAccount[];
  onChange: (next: MailSettings) => void;
}

export const SignaturesTab: React.FC<SignaturesTabProps> = ({
  settings,
  accounts,
  onChange,
}) => {
  const [accountFilter, setAccountFilter] = useState('all');
  const [selectedSigId, setSelectedSigId] = useState(settings.signatures[0]?.id ?? '');

  const update = <K extends keyof MailSettings>(key: K, val: MailSettings[K]) =>
    onChange({ ...settings, [key]: val });

  const visibleSigs = settings.signatures.filter(
    (s) => accountFilter === 'all' || s.accountId === accountFilter
  );
  const activeSig = visibleSigs.find((s) => s.id === selectedSigId) ?? visibleSigs[0] ?? null;

  const addSignature = () => {
    const newSig: MailSignature = {
      id: `sig-${Date.now()}`,
      accountId: accountFilter,
      name: t('settings.newSignatureName', { count: settings.signatures.length + 1 }),
      content: t('settings.bestRegards'),
      html: `<div>${t('settings.bestRegards')}</div>`,
    };
    update('signatures', [...settings.signatures, newSig]);
    setSelectedSigId(newSig.id);
  };

  const removeSignature = () => {
    if (!activeSig) return;
    const next = settings.signatures.filter((s) => s.id !== activeSig.id);
    update('signatures', next);
    setSelectedSigId(next[0]?.id ?? '');
  };

  const updateSig = (patch: Partial<MailSignature>) => {
    if (!activeSig) return;
    update(
      'signatures',
      settings.signatures.map((s) => (s.id === activeSig.id ? { ...s, ...patch } : s))
    );
  };

  return (
    <div className="settings-group">
      <div className="signatures-3col">
        <div className="accounts-list-col" style={{ width: 190 }}>
          <div className="accounts-list-scroll">
            <div
              className={`accounts-list-item ${accountFilter === 'all' ? 'active' : ''}`}
              onClick={() => setAccountFilter('all')}
            >
              {t('settings.allAccounts')}
            </div>
            {accounts.map((acc) => (
              <div
                key={acc.id}
                className={`accounts-list-item ${accountFilter === acc.id ? 'active' : ''}`}
                onClick={() => setAccountFilter(acc.id)}
              >
                {acc.description}
              </div>
            ))}
          </div>
        </div>

        <div className="accounts-list-col" style={{ width: 150 }}>
          <div className="accounts-list-scroll">
            {visibleSigs.map((sig) => (
              <div
                key={sig.id}
                className={`accounts-list-item ${activeSig?.id === sig.id ? 'active' : ''}`}
                onClick={() => setSelectedSigId(sig.id)}
              >
                {sig.name}
              </div>
            ))}
            {visibleSigs.length === 0 && (
              <div style={{ padding: 8, fontSize: 11.5, opacity: 0.6 }}>{t('settings.noSignatures')}</div>
            )}
          </div>
          <div className="accounts-list-footer">
            <button type="button" className="accounts-pm-btn" onClick={addSignature} title={t('settings.newSignature')}>
              <AppIcon id="plus" size={13} />
            </button>
            <button
              type="button"
              className="accounts-pm-btn"
              disabled={!activeSig}
              onClick={removeSignature}
              title={t('settings.deleteSignature')}
            >
              <AppIcon id="minus" size={13} />
            </button>
          </div>
        </div>

        <div className="sig-editor-col">
          {activeSig ? (
            <>
              <input
                className="mac-input"
                style={{ width: '100%' }}
                value={activeSig.name}
                onChange={(e) => updateSig({ name: e.target.value })}
                placeholder={t('settings.signatureName')}
              />
              <SignatureEditor
                signatureId={activeSig.id}
                html={activeSig.html ?? activeSig.content.replace(/\n/g, '<br>')}
                onChange={(html) => updateSig({ html, content: signatureToText(html) })}
              />
            </>
          ) : (
            <div style={{ color: 'var(--text-muted)', fontSize: 12.5, padding: 12 }}>
              {t('settings.selectOrCreateASignature')}
            </div>
          )}
        </div>
      </div>

      <div className="settings-row">
        <span className="settings-label">{t('settings.chooseSignature')}</span>
        <MacSelect
          value={settings.defaultSignatureMode}
          onChange={(v) => update('defaultSignatureMode', v)}
          options={[
            { value: 'none', label: t('compose.none') },
            ...settings.signatures.map((s) => ({ value: s.id, label: s.name })),
            { value: 'random', label: t('settings.atRandom') },
            { value: 'sequential', label: t('settings.inSequentialOrder') },
          ]}
        />
      </div>

      <label className="settings-check in-col">
        <input
          type="checkbox"
          checked={settings.signatureUseDefaultFont}
          onChange={(e) => update('signatureUseDefaultFont', e.target.checked)}
        />
        <span>{t('settings.alwaysUseMyDefaultFont')}</span>
      </label>

      <label className="settings-check in-col">
        <input
          type="checkbox"
          checked={settings.signatureBeforeQuote}
          onChange={(e) => update('signatureBeforeQuote', e.target.checked)}
        />
        <span>{t('settings.signatureBeforeQuotedText')}</span>
      </label>
    </div>
  );
};
