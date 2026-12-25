import React, { useState } from 'react';
import type { Blocklists } from '../../hooks/useBlocklists';
import type { BlocklistStatus } from '../../utils/mailBackend';
import { locale } from '../../i18n';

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
        aria-label={`Chiave di ${source.name}`}
        placeholder={source.hasKey ? 'Chiave salvata' : 'Chiave personale'}
        value={key}
        onChange={(e) => setKey(e.target.value)}
      />
      <button type="submit" className="mac-btn" disabled={!key.trim() && !source.hasKey}>
        {key.trim() || !source.hasKey ? 'Salva chiave' : 'Rimuovi chiave'}
      </button>
    </form>
  );
};

export const SecurityTab: React.FC<{ lists: Blocklists }> = ({ lists }) => (
  <div className="settings-group">
    <div className="settings-heading">Elenchi di siti malevoli</div>
    <div className="settings-note">
      Mail scarica gli elenchi attivi e controlla sul tuo computer il dominio dei mittenti e i collegamenti: dei
      messaggi non esce nulla. Un sito nuovo può non essere ancora in elenco: l’assenza di avvisi non garantisce che un
      messaggio sia sicuro.
    </div>
    {!lists.sources.length && <div className="settings-note">Disponibili solo nell’app.</div>}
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
            Condizioni del servizio →
          </button>
          {source.needsKey && <KeyField source={source} onSave={(key) => lists.saveKey(source.id, key)} />}
          {active && (
            <div className="settings-row">
              <span className="settings-note" role="status">
                {source.updated
                  ? `${source.entries.toLocaleString(locale())} voci, aggiornato il ${when(source.updated)}`
                  : lists.busy
                  ? 'Scarico…'
                  : 'Non ancora scaricato'}
              </span>
              <button type="button" className="mac-btn" disabled={lists.busy} onClick={() => lists.refresh(source.id)}>
                Aggiorna ora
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
