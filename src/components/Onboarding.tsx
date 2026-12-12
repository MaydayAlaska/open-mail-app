import React, { useState } from 'react';
import { AccountAssistant, MailAccount } from './AddAccountModal';
import { MacSelect } from './MacSelect';
import { MailSettings } from './SettingsModal';
import { WindowControls } from './WindowControls';

export interface OnboardingResult {
  accounts: MailAccount[];
  /** Testo della firma scelta, se l'utente ne ha scritta una. */
  signature?: string;
}

interface OnboardingProps {
  theme: MailSettings['theme'];
  onThemeChange: (theme: MailSettings['theme']) => void;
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
      <div style={{ position: 'absolute', top: 14, left: 14 }}>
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
            <div className="onboarding-title">Benvenuto in Mail</div>
            <div className="onboarding-text">
              Prepariamo l’app in pochi passaggi. Potrai cambiare tutto più tardi dalle
              Impostazioni.
            </div>
            <div className="settings-row">
              <span className="settings-label">Aspetto:</span>
              <MacSelect
                value={theme}
                onChange={onThemeChange}
                options={[
                  { value: 'system', label: 'Sistema' },
                  { value: 'light', label: 'Chiaro' },
                  { value: 'dark', label: 'Scuro' },
                ]}
              />
            </div>
            <div className="assistant-footer">
              <button type="button" className="mac-btn" onClick={onStartDemo}>
                Prova la demo
              </button>
              <div className="assistant-actions">
                <button type="button" className="mac-btn" onClick={onSkip}>
                  Salta per ora
                </button>
                <button type="button" className="mac-btn primary" onClick={() => setStep('account')}>
                  Continua
                </button>
              </div>
            </div>
          </div>
        )}

        {step === 'account' && (
          <AccountAssistant
            cancelLabel="Salta per ora"
            onCancel={onSkip}
            onAdd={(acc) => {
              setAccount(acc);
              setSignature(`Cordiali saluti,\n${acc.name}`);
              setStep('signature');
            }}
          />
        )}

        {step === 'signature' && (
          <div className="assistant-body">
            <div className="onboarding-title">Firma (facoltativa)</div>
            <div className="onboarding-text">
              Verrà aggiunta ai nuovi messaggi. Lascia vuoto per non usarne una.
            </div>
            <textarea
              className="mac-input"
              style={{ width: '100%', height: 90, padding: 8, resize: 'none' }}
              value={signature}
              onChange={(e) => setSignature(e.target.value)}
            />
            <div className="assistant-footer">
              <button type="button" className="mac-btn" onClick={() => setStep('account')}>
                Indietro
              </button>
              <button type="button" className="mac-btn primary" onClick={() => setStep('done')}>
                Continua
              </button>
            </div>
          </div>
        )}

        {step === 'done' && (
          <div className="assistant-body">
            <div className="onboarding-title">Tutto pronto</div>
            <div className="onboarding-text">
              L’account {account?.email} è stato aggiunto. La sincronizzazione dei messaggi non è
              ancora disponibile in questa versione.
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
                Inizia
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
