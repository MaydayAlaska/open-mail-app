/** La vita della finestra principale: chiusura intercettata, area di notifica, uscita. */
import { backendAvailable } from './mailBackend';

/** `keepOpen` viene interrogata a ogni richiesta di chiusura: se risponde `true` la finestra resta. */
export async function onCloseRequested(keepOpen: () => boolean): Promise<() => void> {
  if (!backendAvailable()) return () => {};
  const { getCurrentWindow } = await import('@tauri-apps/api/window');
  return getCurrentWindow().onCloseRequested((event) => {
    if (keepOpen()) event.preventDefault();
  });
}

/** Nasconde nell'area di notifica; se non c'è, riduce la finestra nella barra. */
export async function hideToTray(): Promise<void> {
  const { invoke } = await import('@tauri-apps/api/core');
  try {
    await invoke('hide_to_tray');
  } catch {
    const { getCurrentWindow } = await import('@tauri-apps/api/window');
    await getCurrentWindow().minimize();
  }
}

export async function closeWindow(): Promise<void> {
  const { getCurrentWindow } = await import('@tauri-apps/api/window');
  await getCurrentWindow().destroy();
}

export async function quitApp(): Promise<void> {
  const { invoke } = await import('@tauri-apps/api/core');
  await invoke('quit_app');
}

/** `null` dove l'avvio all'accesso non è disponibile (anteprima nel browser, Flatpak). */
export async function autostartEnabled(): Promise<boolean | null> {
  if (!backendAvailable()) return null;
  const { invoke } = await import('@tauri-apps/api/core');
  return invoke<boolean | null>('autostart_enabled');
}

export async function setAutostart(enabled: boolean): Promise<void> {
  const { invoke } = await import('@tauri-apps/api/core');
  await invoke('autostart_set', { enabled });
}

export async function markTrayNewMail(): Promise<void> {
  if (!backendAvailable()) return;
  const { invoke } = await import('@tauri-apps/api/core');
  await invoke('tray_new_mail');
}
