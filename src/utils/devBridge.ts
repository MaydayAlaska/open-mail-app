/**
 * Solo in sviluppo: aperta nel browser con `#bridge=<token>`, la pagina usa il backend Rust tramite
 * il ponte (`src-tauri/src/bridge.rs`). Imita le interfacce interne su cui poggia `@tauri-apps/api`,
 * così il resto del frontend non cambia.
 */
const BRIDGE_URL = 'http://127.0.0.1:5199';
const TOKEN_KEY = 'mail-bridge-token';

type Callback = (data: unknown) => void;

function takeToken(): string | null {
  const given = /^#bridge=([0-9a-f]{64})$/.exec(window.location.hash)?.[1];
  if (given) {
    sessionStorage.setItem(TOKEN_KEY, given);
    // Il token non resta nella barra degli indirizzi né nella cronologia.
    history.replaceState(null, '', window.location.pathname);
  }
  return sessionStorage.getItem(TOKEN_KEY);
}

function install(token: string) {
  const authorization = `Bearer ${token}`;
  const callbacks = new Map<number, Callback>();
  const listeners = new Map<number, { event: string; handler: number }>();
  let nextId = 1;

  const call = async (cmd: string, args: unknown) => {
    const res = await fetch(`${BRIDGE_URL}/invoke`, {
      method: 'POST',
      headers: { authorization, 'content-type': 'application/json' },
      body: JSON.stringify({ cmd, args: args ?? {} }),
    });
    if (!res.ok) {
      const text = await res.text();
      throw text ? JSON.parse(text) : `Ponte: HTTP ${res.status}`;
    }
    return res.headers.get('content-type') === 'application/octet-stream' ? res.arrayBuffer() : res.json();
  };

  const invoke = async (cmd: string, args?: Record<string, unknown>) => {
    if (cmd === 'plugin:event|listen') {
      const id = nextId++;
      listeners.set(id, { event: String(args?.event), handler: Number(args?.handler) });
      return id;
    }
    if (cmd === 'plugin:event|unlisten') {
      listeners.delete(Number(args?.eventId));
      return null;
    }
    // Finestre e menu nativi non esistono nel browser.
    if (cmd.startsWith('plugin:')) return cmd.includes('|is_') ? false : null;
    return call(cmd, args);
  };

  const dispatch = (line: string) => {
    const { event, payload } = JSON.parse(line) as { event: string; payload: unknown };
    listeners.forEach((l, id) => {
      if (l.event === event) callbacks.get(l.handler)?.({ event, id, payload });
    });
  };

  const readEvents = async () => {
    for (;;) {
      try {
        const res = await fetch(`${BRIDGE_URL}/events`, { headers: { authorization } });
        if (res.status === 401) return;
        const reader = res.body!.pipeThrough(new TextDecoderStream()).getReader();
        let pending = '';
        for (let part = await reader.read(); !part.done; part = await reader.read()) {
          const lines = (pending + part.value).split('\n');
          pending = lines.pop()!;
          lines.forEach(dispatch);
        }
      } catch {
        // Il backend si sta riavviando: si riprova.
      }
      await new Promise((resolve) => setTimeout(resolve, 2000));
    }
  };

  Object.assign(window, {
    __TAURI_INTERNALS__: {
      metadata: { currentWindow: { label: 'main' }, currentWebview: { label: 'main', windowLabel: 'main' } },
      invoke,
      transformCallback: (callback: Callback) => {
        const id = nextId++;
        callbacks.set(id, callback);
        return id;
      },
      unregisterCallback: (id: number) => callbacks.delete(id),
    },
    __TAURI_EVENT_PLUGIN_INTERNALS__: {
      unregisterListener: (_event: string, id: number) => listeners.delete(id),
    },
  });
  void readEvents();
}

if (import.meta.env.DEV && !('__TAURI_INTERNALS__' in window)) {
  const token = takeToken();
  if (token) install(token);
}
