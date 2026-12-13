import { useEffect, useRef } from 'react';
import { backendAvailable, LaunchTarget, setBadge, takeLaunchTargets } from '../utils/mailBackend';

/** Le scorciatoie: la chiave è "ctrl+shift+r", "delete", "arrowdown". */
export type Shortcuts = Record<string, () => void>;

const typing = (target: EventTarget | null) =>
  target instanceof HTMLElement &&
  (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName));

export function useShortcuts(shortcuts: Shortcuts, enabled: boolean) {
  const ref = useRef(shortcuts);
  ref.current = shortcuts;
  useEffect(() => {
    if (!enabled) return;
    const onKey = (e: KeyboardEvent) => {
      // Scrivendo, o dentro una finestra aperta sopra, le scorciatoie non valgono.
      if (e.defaultPrevented || typing(e.target) || document.querySelector('.compose-overlay')) return;
      const combo = [
        e.ctrlKey || e.metaKey ? 'ctrl+' : '',
        e.altKey ? 'alt+' : '',
        e.shiftKey ? 'shift+' : '',
        e.key.toLowerCase(),
      ].join('');
      const run = ref.current[combo];
      if (!run) return;
      e.preventDefault();
      run();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [enabled]);
}

/** Il numero sull'icona e ciò con cui l'app è stata aperta (`mailto:`, `.eml`). */
export function useDesktop(unread: number, onTarget: (target: LaunchTarget) => void, ready: boolean) {
  useEffect(() => {
    if (backendAvailable()) void setBadge(unread).catch(() => {});
  }, [unread]);

  const ref = useRef(onTarget);
  ref.current = onTarget;
  useEffect(() => {
    if (!backendAvailable() || !ready) return;
    const take = () => void takeLaunchTargets().then((list) => list?.forEach((t) => ref.current(t)));
    const stop = import('@tauri-apps/api/event').then(({ listen }) => listen('launch-target', take));
    void stop.then(take);
    return () => void stop.then((s) => s());
  }, [ready]);
}
