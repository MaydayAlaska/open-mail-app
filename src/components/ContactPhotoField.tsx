import React, { useRef, useState } from 'react';
import type { useContactPhoto } from '../hooks/useContactPhoto';

/** Il cerchio con l'anteprima e i modi per scegliere la foto. */
export const ContactPhotoField: React.FC<{ photo: ReturnType<typeof useContactPhoto>; initial: string }> = ({
  photo,
  initial,
}) => {
  const file = useRef<HTMLInputElement>(null);
  const [link, setLink] = useState<string | null>(null);
  const download = () => {
    if (!link?.trim()) return;
    void photo.fromLink(link.trim());
    setLink(null);
  };

  return (
    <div className="contact-photo">
      <span className="avatar-circle contact-photo-preview sender-avatar">
        {photo.preview ? <img src={photo.preview} alt="Foto del contatto" /> : initial}
      </span>
      <div className="contact-photo-actions">
        <button type="button" className="mac-btn" disabled={!photo.available || photo.busy} onClick={() => file.current?.click()}>
          Scegli file…
        </button>
        <button
          type="button"
          className="mac-btn"
          disabled={!photo.available || photo.busy}
          onClick={() => setLink(link === null ? '' : null)}
        >
          Da un link…
        </button>
        {photo.preview && (
          <button type="button" className="mac-btn" disabled={photo.busy} onClick={photo.remove}>
            Rimuovi
          </button>
        )}
      </div>
      <input
        ref={file}
        type="file"
        hidden
        accept="image/jpeg,image/png,image/webp,image/gif"
        onChange={(e) => {
          const chosen = e.target.files?.[0];
          e.target.value = '';
          if (chosen) void photo.fromFile(chosen);
        }}
      />
      {link !== null && (
        <div className="contact-photo-link">
          <input
            className="mac-input"
            autoFocus
            aria-label="Link dell’immagine"
            placeholder="https://…"
            value={link}
            onChange={(e) => setLink(e.target.value)}
            onKeyDown={(e) => {
              if (e.key !== 'Enter') return;
              // Invio scarica l'immagine, non salva il contatto.
              e.preventDefault();
              download();
            }}
          />
          <button type="button" className="mac-btn" onClick={download}>
            Scarica
          </button>
        </div>
      )}
      {photo.busy && <div className="settings-note">Carico l’immagine…</div>}
      {photo.error && <div className="settings-note" role="alert">{photo.error}</div>}
    </div>
  );
};
