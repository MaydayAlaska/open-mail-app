import React, { useState } from 'react';
import { AppIcon } from '../AppIcon';
import { MacSelect } from '../MacSelect';
import { MailSettings } from '../SettingsModal';
import { McpServerConfig, McpTestResult, testMcpConnection } from '../../utils/mcpClient';

interface McpTabProps {
  settings: MailSettings;
  onChange: (next: MailSettings) => void;
}

export const McpTab: React.FC<McpTabProps> = ({ settings, onChange }) => {
  const [selectedId, setSelectedId] = useState(settings.mcpServers[0]?.id ?? '');
  const [testState, setTestState] = useState<McpTestResult | null>(null);
  const [testing, setTesting] = useState(false);

  const active =
    settings.mcpServers.find((s) => s.id === selectedId) ?? settings.mcpServers[0] ?? null;

  const updateServers = (next: McpServerConfig[]) =>
    onChange({ ...settings, mcpServers: next });

  const addServer = () => {
    const created: McpServerConfig = {
      id: `mcp-${Date.now()}`,
      name: `Server MCP ${settings.mcpServers.length + 1}`,
      transport: 'http',
      endpoint: 'http://localhost:3100/mcp',
      command: 'npx',
      args: '',
      enabled: true,
    };
    updateServers([...settings.mcpServers, created]);
    setSelectedId(created.id);
    setTestState(null);
  };

  const removeServer = () => {
    if (!active) return;
    const next = settings.mcpServers.filter((s) => s.id !== active.id);
    updateServers(next);
    setSelectedId(next[0]?.id ?? '');
    setTestState(null);
  };

  const patchServer = (patch: Partial<McpServerConfig>) => {
    if (!active) return;
    updateServers(
      settings.mcpServers.map((s) => (s.id === active.id ? { ...s, ...patch } : s))
    );
  };

  const runTest = async () => {
    if (!active) return;
    setTesting(true);
    setTestState(await testMcpConnection(active));
    setTesting(false);
  };

  return (
    <div className="accounts-split">
      <div className="accounts-list-col">
        <div className="accounts-list-scroll">
          {settings.mcpServers.map((srv) => (
            <div
              key={srv.id}
              className={`accounts-list-item ${active?.id === srv.id ? 'active' : ''}`}
              onClick={() => {
                setSelectedId(srv.id);
                setTestState(null);
              }}
            >
              <div style={{ fontWeight: 600, fontSize: 12.5 }}>{srv.name}</div>
              <div style={{ fontSize: 11, opacity: 0.75 }}>
                {srv.transport.toUpperCase()} • {srv.enabled ? 'Attivo' : 'Disattivato'}
              </div>
            </div>
          ))}
          {settings.mcpServers.length === 0 && (
            <div style={{ padding: 8, fontSize: 11.5, opacity: 0.6 }}>Nessun server MCP</div>
          )}
        </div>
        <div className="accounts-list-footer">
          <button type="button" className="accounts-pm-btn" onClick={addServer} title="Aggiungi server MCP">
            <AppIcon id="plus" size={13} />
          </button>
          <button
            type="button"
            className="accounts-pm-btn"
            disabled={!active}
            onClick={removeServer}
            title="Rimuovi server MCP"
          >
            <AppIcon id="minus" size={13} />
          </button>
        </div>
      </div>

      <div className="accounts-detail-col">
        {active ? (
          <div className="settings-group">
            <div className="settings-row">
              <span className="settings-label">Nome server:</span>
              <input
                className="mac-input"
                value={active.name}
                onChange={(e) => patchServer({ name: e.target.value })}
              />
            </div>
            <div className="settings-row">
              <span className="settings-label">Trasporto:</span>
              <MacSelect
                value={active.transport}
                onChange={(v) => patchServer({ transport: v })}
                options={[
                  { value: 'http', label: 'HTTP / Streamable MCP' },
                  { value: 'stdio', label: 'Stdio (comando locale)' },
                ]}
              />
            </div>
            {active.transport === 'http' ? (
              <div className="settings-row">
                <span className="settings-label">Endpoint URL:</span>
                <input
                  className="mac-input"
                  value={active.endpoint}
                  onChange={(e) => patchServer({ endpoint: e.target.value })}
                  placeholder="http://localhost:3100/mcp"
                />
              </div>
            ) : (
              <>
                <div className="settings-row">
                  <span className="settings-label">Comando:</span>
                  <input
                    className="mac-input"
                    value={active.command}
                    onChange={(e) => patchServer({ command: e.target.value })}
                    placeholder="npx / uvx / node"
                  />
                </div>
                <div className="settings-row">
                  <span className="settings-label">Argomenti:</span>
                  <input
                    className="mac-input"
                    value={active.args}
                    onChange={(e) => patchServer({ args: e.target.value })}
                    placeholder="-y @modelcontextprotocol/server-..."
                  />
                </div>
              </>
            )}
            <label className="settings-check">
              <input
                type="checkbox"
                checked={active.enabled}
                onChange={(e) => patchServer({ enabled: e.target.checked })}
              />
              <span>Abilita integrazione IA con questo server MCP</span>
            </label>
            <div className="settings-row">
              <button type="button" className="mac-btn primary" onClick={runTest} disabled={testing}>
                {testing ? 'Connessione…' : 'Testa connessione & Tool'}
              </button>
            </div>
            {testState && (
              <div style={{ fontSize: 12, color: testState.ok ? 'var(--accent)' : '#ff453a' }}>
                {testState.message}
              </div>
            )}
          </div>
        ) : (
          <div style={{ color: 'var(--text-muted)', fontSize: 12.5 }}>
            Aggiungi un server MCP con il tasto + per collegare un assistente IA.
          </div>
        )}
      </div>
    </div>
  );
};
