/** La barra laterale traslucida usa il materiale di sistema, che per ora c'è solo su macOS. */
import { getCurrentWindow } from '@tauri-apps/api/window';
import { backendAvailable } from './mailBackend';

const active = () => backendAvailable() && /Mac/.test(navigator.platform);

export function initVibrancy() {
  if (active()) document.documentElement.classList.add('vibrant');
}

/** Il materiale segue l'aspetto della finestra: va allineato al tema scelto nell'app. */
export function syncWindowTheme(theme: 'dark' | 'light' | null) {
  if (active()) void getCurrentWindow().setTheme(theme).catch(() => {});
}
