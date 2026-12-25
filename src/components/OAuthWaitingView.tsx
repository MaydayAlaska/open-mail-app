import React, { useEffect, useRef, useState } from 'react';
import type { OAuthGuide } from '../data/providers';
import { t } from '../i18n';

interface OAuthWaitingViewProps {
  guide: OAuthGuide;
  email: string;
  clientId: string;
  onReopen: () => void;
  onCancel: () => void;
  onOpenUrl: (url: string) => void;
}

/** Schermata di attesa mentre l'utente completa l'accesso OAuth2 nel browser. */
export const OAuthWaitingView: React.FC<OAuthWaitingViewProps> = ({
  guide,
  email,
  clientId,
  onReopen,
  onCancel,
  onOpenUrl,
}) => {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopyMessage = async () => {
    if (!guide.adminConsent) return;
    const text = guide.adminConsent.buildMessage(clientId, email);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // L'utente può comunque usare il link diretto di approvazione.
    }
  };

  return (
    <div className="assistant-body">
      <div style={{ textAlign: 'center', padding: '12px 4px 8px' }}>
        <div
          aria-hidden="true"
          style={{
            display: 'flex',
            justifyContent: 'center',
            marginBottom: 12,
          }}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="var(--accent, #0a84ff)"
            strokeWidth="2.5"
            strokeLinecap="round"
          >
            <path d="M12 2a10 10 0 0 1 10 10">
              <animateTransform
                attributeName="transform"
                type="rotate"
                from="0 12 12"
                to="360 12 12"
                dur="0.9s"
                repeatCount="indefinite"
              />
            </path>
          </svg>
        </div>
        <div className="assistant-heading" style={{ marginBottom: 6 }}>
          {guide.waitingTitle}
        </div>
        <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
          {t('account.signInThereAs')} <strong>{email}</strong>{t('account.afterYouSignInThis')}
        </div>
        <div
          style={{
            fontSize: 12,
            color: 'var(--text-secondary)',
            lineHeight: 1.5,
            marginTop: 8,
          }}
        >
          {guide.waitingHint}
        </div>
      </div>

      {guide.adminConsent && (
        <div
          style={{
            marginTop: 8,
            paddingTop: 12,
            borderTop: '1px solid var(--border, rgba(128,128,128,0.25))',
            fontSize: 12,
            lineHeight: 1.5,
          }}
        >
          <div style={{ fontWeight: 600, marginBottom: 4 }}>{guide.adminConsent.heading}</div>
          <div style={{ color: 'var(--text-secondary)', marginBottom: 10 }}>
            {guide.adminConsent.description}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <button
              type="button"
              className="mac-btn"
              style={{ textAlign: 'start', color: 'var(--accent, #0a84ff)' }}
              onClick={() => onOpenUrl(guide.adminConsent!.buildConsentUrl(clientId))}
            >
              {guide.adminConsent.approveLabel}
            </button>
            <button
              type="button"
              className="mac-btn"
              style={{ textAlign: 'start', color: 'var(--accent, #0a84ff)' }}
              onClick={handleCopyMessage}
            >
              {copied ? guide.adminConsent.copiedLabel : guide.adminConsent.copyLabel}
            </button>
          </div>
          {guide.helpUrl && guide.helpLabel && (
            <div style={{ marginTop: 10 }}>
              <a
                href={guide.helpUrl}
                onClick={(e) => {
                  e.preventDefault();
                  onOpenUrl(guide.helpUrl!);
                }}
                style={{ color: 'var(--accent, #0a84ff)', textDecoration: 'none' }}
              >
                {guide.helpLabel}
              </a>
            </div>
          )}
        </div>
      )}

      <div className="assistant-footer">
        <div />
        <div className="assistant-actions">
          <button type="button" className="mac-btn" onClick={onReopen}>
            {t('account.openThePageAgain')}
          </button>
          <button type="button" className="mac-btn" onClick={onCancel}>
            {t('account.cancel')}
          </button>
        </div>
      </div>
    </div>
  );
};
