import { useEffect, useState } from 'react';
import { getCurrentWindow } from '@tauri-apps/api/window';

const inTauri = () => '__TAURI_INTERNALS__' in window;

/** Nel browser: vero se la finestra occupa tutto lo schermo utile (con un margine per le barre di sistema). */
const fills = () =>
  window.innerWidth >= window.screen.availWidth - 4 &&
  window.innerHeight >= window.screen.availHeight - 40;

/** Vero se la finestra è ingrandita o a tutto schermo. */
export function useMaximized() {
  const [maximized, setMaximized] = useState(false);
  useEffect(() => {
    let timer = 0;
    let alive = true;
    const read = async () => {
      let next = fills();
      if (inTauri()) {
        const win = getCurrentWindow();
        next = (await win.isMaximized()) || (await win.isFullscreen());
      }
      if (alive) setMaximized(next);
    };
    // Il window manager può aggiornare lo stato dopo il ridimensionamento: si rilegge a cose ferme.
    const update = () => {
      void read();
      window.clearTimeout(timer);
      timer = window.setTimeout(read, 200);
    };
    update();
    window.addEventListener('resize', update);
    return () => {
      alive = false;
      window.clearTimeout(timer);
      window.removeEventListener('resize', update);
    };
  }, []);
  return maximized;
}
