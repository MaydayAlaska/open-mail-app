import React, { useState } from 'react';
import { AccountAssistant, MailAccount } from './AddAccountModal';
import { LanguageSetting } from './settings/LanguageSetting';
import { MacSelect } from './MacSelect';
import { MailSettings } from './SettingsModal';
import { WindowControls } from './WindowControls';
import { t } from '../i18n';

export interface OnboardingResult {
  accounts: MailAccount[];
  /** Testo della firma scelta, se l'utente ne ha scritta una. */
  signature?: string;
}

interface OnboardingProps {
  theme: MailSettings['theme'];
  onThemeChange: (theme: MailSettings['theme']) => void;
  language: MailSettings['language'];
  onLanguageChange: (language: MailSettings['language']) => void;
  onFinish: (result: OnboardingResult) => void;
  /** "Salta per ora": entra nell'app senza account. */
  onSkip: () => void;
  onStartDemo: () => void;
  windowControlsStyle: 'apple' | 'standard';
  onWindowControl: (action: 'close' | 'minimize' | 'maximize') => void;
}

type Step = 'welcome' | 'account' | 'signature' | 'done';

/** Configurazione guidata mostrata al primo avvio, finché non è completata o saltata. */
export const Onboarding: React.FC<OnboardingProps> = ({
  theme,
  onThemeChange,
  language,
  onLanguageChange,
  onFinish,
  onSkip,
  onStartDemo,
  windowControlsStyle,
  onWindowControl,
}) => {
  const [step, setStep] = useState<Step>('welcome');
  const [account, setAccount] = useState<MailAccount | null>(null);
  const [signature, setSignature] = useState('');

  const steps: Step[] = ['welcome', 'account', 'signature', 'done'];

  return (
    <div className="onboarding" data-tauri-drag-region>
      <div className="onboarding-controls">
        <WindowControls variant={windowControlsStyle} onAction={onWindowControl} />
      </div>
      <div className="onboarding-card">
        <div className="onboarding-dots" aria-hidden>
          {steps.map((s) => (
            <span key={s} className={s === step ? 'active' : ''} />
          ))}
        </div>

        {step === 'welcome' && (
          <div className="assistant-body">
            <div className="onboarding-title">{t('settings.welcomeToMail')}</div>
            <div className="onboarding-text">
              {t('settings.letsSetUpTheApp')}
            </div>
            <LanguageSetting value={language} onChange={onLanguageChange} />
            <div className="settings-row">
              <span className="settings-label">{t('settings.appearance')}</span>
              <MacSelect
                value={theme}
                onChange={onThemeChange}
                options={[
                  { value: 'system', label: t('settings.system') },
                  { value: 'light', label: t('settings.light') },
                  { value: 'dark', label: t('settings.dark') },
                ]}
              />
            </div>
            <div className="assistant-footer">
              <button type="button" className="mac-btn" onClick={onStartDemo}>
                {t('settings.tryTheDemo')}
              </button>
              <div className="assistant-actions">
                <button type="button" className="mac-btn" onClick={onSkip}>
                  {t('settings.skipForNow')}
                </button>
                <button type="button" className="mac-btn primary" onClick={() => setStep('account')}>
                  {t('reader.continue')}
                </button>
              </div>
            </div>
          </div>
        )}

        {step === 'account' && (
          <AccountAssistant
            cancelLabel={t('settings.skipForNow')}
            onCancel={onSkip}
            onAdd={(acc) => {
              setAccount(acc);
              setSignature(t('settings.bestRegards2', { name: acc.name }));
              setStep('signature');
            }}
          />
        )}

        {step === 'signature' && (
          <div className="assistant-body">
            <div className="onboarding-title">{t('settings.signatureOptional')}</div>
            <div className="onboarding-text">
              {t('settings.itWillBeAddedTo')}
            </div>
            <textarea
              className="mac-input"
              style={{ width: '100%', height: 90, padding: 8, resize: 'none' }}
              value={signature}
              onChange={(e) => setSignature(e.target.value)}
            />
            <div className="assistant-footer">
              <button type="button" className="mac-btn" onClick={() => setStep('account')}>
                {t('account.back')}
              </button>
              <button type="button" className="mac-btn primary" onClick={() => setStep('done')}>
                {t('reader.continue')}
              </button>
            </div>
          </div>
        )}

        {step === 'done' && (
          <div className="assistant-body">
            <div className="onboarding-title">{t('settings.allSet')}</div>
            <div className="onboarding-text">
              {t('settings.theAccount')} {account?.email} {t('settings.hasBeenAddedMessageSynchronization')}
            </div>
            <div className="assistant-footer">
              <div />
              <button
                type="button"
                className="mac-btn primary"
                onClick={() =>
                  onFinish({
                    accounts: account ? [account] : [],
                    signature: signature.trim() || undefined,
                  })
                }
              >
                {t('settings.start')}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
