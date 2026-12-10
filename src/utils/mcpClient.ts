import { invoke } from '@tauri-apps/api/core';

export interface McpServerConfig {
  id: string;
  name: string;
  transport: 'http' | 'stdio';
  endpoint: string;
  command: string;
  args: string;
  enabled: boolean;
}

export interface McpToolInfo {
  name: string;
  description?: string;
}

export interface McpTestResult {
  ok: boolean;
  tools: McpToolInfo[];
  message: string;
}

/**
 * Tests connectivity against a configured MCP server (HTTP JSON-RPC or Tauri stdio).
 */
export async function testMcpConnection(server: McpServerConfig): Promise<McpTestResult> {
  const listReq = {
    jsonrpc: '2.0',
    id: 2,
    method: 'tools/list',
    params: {},
  };

  if (server.transport === 'http') {
    if (!server.endpoint.trim()) {
      return { ok: false, tools: [], message: 'Inserisci un URL endpoint MCP valido.' };
    }
    try {
      const res = await fetch(server.endpoint.trim(), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(listReq),
      });
      if (!res.ok) {
        return { ok: false, tools: [], message: `Errore HTTP ${res.status}` };
      }
      const data = await res.json();
      const tools: McpToolInfo[] = data?.result?.tools ?? [];
      return {
        ok: true,
        tools,
        message: `Connesso (${tools.length} tool disponibili).`,
      };
    } catch (err) {
      return {
        ok: false,
        tools: [],
        message: err instanceof Error ? err.message : 'Connessione HTTP fallita.',
      };
    }
  }

  if (!server.command.trim()) {
    return { ok: false, tools: [], message: 'Inserisci un comando eseguibile.' };
  }

  try {
    const args = server.args
      .split(/\s+/)
      .map((s) => s.trim())
      .filter(Boolean);
    const raw = await invoke<string>('mcp_stdio_call', {
      command: server.command.trim(),
      args,
      requestJson: JSON.stringify(listReq),
    });
    const lines = raw.split('\n').filter(Boolean);
    let tools: McpToolInfo[] = [];
    for (const line of lines) {
      try {
        const parsed = JSON.parse(line);
        if (parsed?.id === 2 && Array.isArray(parsed?.result?.tools)) {
          tools = parsed.result.tools;
        }
      } catch {
        // Skip non-JSON diagnostic lines
      }
    }
    return {
      ok: true,
      tools,
      message: `Server stdio attivo (${tools.length} tool rilevati).`,
    };
  } catch (err) {
    return {
      ok: false,
      tools: [],
      message:
        err instanceof Error
          ? err.message
          : typeof err === 'string'
          ? err
          : 'Errore avvio server MCP stdio.',
    };
  }
}
