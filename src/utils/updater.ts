/** Ponte verso l'installazione degli aggiornamenti (`src-tauri/src/updater.rs`). */
import { backendAvailable } from './mailBackend';

export async function canInstallUpdates(): Promise<boolean> {
  if (!backendAvailable()) return false;
  const { invoke } = await import('@tauri-apps/api/core');
  return invoke<boolean>('update_install_supported');
}

export async function installUpdate(releaseId: number, onProgress: (percent: number) => void): Promise<void> {
  const { invoke } = await import('@tauri-apps/api/core');
  const { listen } = await import('@tauri-apps/api/event');
  const stop = await listen<{ percent: number }>('update-progress', (e) => onProgress(e.payload.percent));
  try {
    await invoke('update_install', { releaseId });
  } finally {
    stop();
  }
}

export async function restartToUpdate(): Promise<void> {
  const { invoke } = await import('@tauri-apps/api/core');
  await invoke('update_restart');
}
