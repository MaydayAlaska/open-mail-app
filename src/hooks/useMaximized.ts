import { useEffect, useState } from 'react';

/** Vero se la finestra occupa tutto lo schermo utile (con un margine per le barre di sistema). */
const fills = () =>
  window.innerWidth >= window.screen.availWidth - 4 &&
  window.innerHeight >= window.screen.availHeight - 40;

export function useMaximized() {
  const [maximized, setMaximized] = useState(fills);
  useEffect(() => {
    const update = () => setMaximized(fills());
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);
  return maximized;
}
