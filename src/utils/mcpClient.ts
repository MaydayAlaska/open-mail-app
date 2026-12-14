import { invoke } from '@tauri-apps/api/core';
import { backendAvailable } from './mailBackend';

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

/** Collega il server configurato (HTTP o comando locale) e ne elenca i tool; il lavoro lo fa il backend. */
export async function testMcpConnection(server: McpServerConfig): Promise<McpTestResult> {
  const fail = (message: string): McpTestResult => ({ ok: false, tools: [], message });
  const http = server.transport === 'http';
  if (http && !server.endpoint.trim()) return fail('Inserisci un URL endpoint MCP valido.');
  if (!http && !server.command.trim()) return fail('Inserisci un comando eseguibile.');
  if (!backendAvailable()) return fail('La prova dei server MCP è disponibile solo nell’app.');
  try {
    const tools = await (http
      ? invoke<McpToolInfo[]>('mcp_http_tools', { url: server.endpoint })
      : invoke<McpToolInfo[]>('mcp_stdio_tools', { command: server.command.trim(), args: server.args }));
    return { ok: true, tools, message: `Connesso (${tools.length} tool disponibili).` };
  } catch (err) {
    return fail(String(err));
  }
}
