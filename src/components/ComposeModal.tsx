import React, { useState } from 'react';
import {
  Send,
  Paperclip,
  Type,
  Smile,
  Image as ImageIcon,
  SlidersHorizontal,
} from 'lucide-react';

interface ComposeModalProps {
  initialTo?: string;
  initialSubject?: string;
  initialBody?: string;
  from: string;
  onClose: () => void;
  onSend: (to: string, cc: string, subject: string, body: string) => void;
}

export const ComposeModal: React.FC<ComposeModalProps> = ({
  initialTo = '',
  initialSubject = '',
  initialBody = '',
  from,
  onClose,
  onSend,
}) => {
  const [to, setTo] = useState(initialTo);
  const [cc, setCc] = useState('');
  const [subject, setSubject] = useState(initialSubject);
  const [body, setBody] = useState(initialBody);
  const [showFormatBar, setShowFormatBar] = useState(false);

  const handleSend = () => {
    if (!to.trim() && !subject.trim()) return;
    onSend(
      to.trim() || 'destinatario@icloud.com',
      cc,
      subject.trim() || '(Nessun oggetto)',
      body
    );
  };

  return (
    <div className="compose-overlay" onClick={onClose}>
      <div className="compose-window" onClick={(e) => e.stopPropagation()}>
        <div className="compose-toolbar">
          <div className="traffic-lights">
            <button className="traffic-btn traffic-close" onClick={onClose} title="Chiudi" />
            <button className="traffic-btn traffic-min" onClick={onClose} title="Riduci" />
            <button className="traffic-btn traffic-max" title="Espandi" />
          </div>

          <button
            className="tb-btn"
            onClick={handleSend}
            title="Invia (send:)"
            style={{ marginLeft: 8, gap: 5, fontWeight: 500 }}
          >
            <Send size={15} />
            <span style={{ fontSize: 12 }}>Invia</span>
          </button>

          <button className="tb-btn" title="Campi intestazione">
            <SlidersHorizontal size={15} />
          </button>

          <div className="toolbar-spacer" />

          <button className="tb-btn" title="Allega file (insertFile:)">
            <Paperclip size={15} />
          </button>
          <button
            className={`tb-btn ${showFormatBar ? 'active' : ''}`}
            onClick={() => setShowFormatBar((v) => !v)}
            title="Barra formattazione"
          >
            <Type size={15} />
          </button>
          <button
            className="tb-btn"
            onClick={() => setBody((b) => b + ' 😊')}
            title="Inserisci emoji"
          >
            <Smile size={15} />
          </button>
          <button className="tb-btn" title="Browser multimedia">
            <ImageIcon size={15} />
          </button>
        </div>

        {showFormatBar && (
          <div
            style={{
              padding: '6px 16px',
              borderBottom: '1px solid var(--border-subtle)',
              fontSize: 12,
              color: 'var(--text-secondary)',
              display: 'flex',
              gap: 14,
            }}
          >
            <span>SF Pro Text</span>
            <span>13 pt</span>
            <span style={{ fontWeight: 700 }}>B</span>
            <span style={{ fontStyle: 'italic' }}>I</span>
            <span style={{ textDecoration: 'underline' }}>U</span>
          </div>
        )}

        <div className="compose-field">
          <label>A:</label>
          <input
            value={to}
            onChange={(e) => setTo(e.target.value)}
            placeholder="nome@esempio.com"
            autoFocus
          />
        </div>
        <div className="compose-field">
          <label>Cc:</label>
          <input value={cc} onChange={(e) => setCc(e.target.value)} />
        </div>
        <div className="compose-field">
          <label>Oggetto:</label>
          <input
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Oggetto del messaggio"
          />
        </div>
        <div className="compose-field">
          <label>Da:</label>
          <span style={{ color: 'var(--text-secondary)' }}>{from}</span>
        </div>

        <textarea
          className="compose-textarea"
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Scrivi il messaggio..."
        />
      </div>
    </div>
  );
};
