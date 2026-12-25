import React from 'react';
import type { AppPasswordGuide as AppPasswordGuideData } from '../data/providers';

interface AppPasswordGuideProps {
  guide: AppPasswordGuideData;
  onOpenUrl: (url: string) => void;
  defaultOpen?: boolean;
}

/** Guida collassabile per creare e usare una password per le app del provider. */
export const AppPasswordGuide: React.FC<AppPasswordGuideProps> = ({
  guide,
  onOpenUrl,
  defaultOpen = true,
}) => (
  <details
    open={defaultOpen}
    style={{
      fontSize: 12,
      lineHeight: 1.5,
      color: 'var(--text-secondary)',
      marginTop: 4,
    }}
  >
    <summary
      style={{
        cursor: 'pointer',
        color: 'var(--accent, #0a84ff)',
        fontWeight: 500,
        userSelect: 'none',
      }}
    >
      {guide.summary}
    </summary>
    <div style={{ marginTop: 8, paddingInlineStart: 4 }}>
      <ol style={{ margin: '0 0 8px 0', paddingInlineStart: 18 }}>
        {guide.steps.map((step, index) => (
          <li key={index} style={{ marginBottom: 4 }}>
            {step}
          </li>
        ))}
      </ol>
      <div style={{ marginBottom: guide.fallbackNote ? 8 : 0 }}>
        <a
          href={guide.url}
          onClick={(e) => {
            e.preventDefault();
            onOpenUrl(guide.url);
          }}
          style={{
            color: 'var(--accent, #0a84ff)',
            textDecoration: 'none',
            fontWeight: 500,
          }}
        >
          {guide.urlLabel}
        </a>
      </div>
      {guide.fallbackNote && <div>{guide.fallbackNote}</div>}
    </div>
  </details>
);
