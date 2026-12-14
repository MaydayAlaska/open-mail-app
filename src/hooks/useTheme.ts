import { useEffect, useState } from 'react';
import { syncWindowTheme } from '../utils/vibrancy';

export type ThemePreference = 'system' | 'dark' | 'light';

/**
 * Resolves the effective 'dark' | 'light' theme and syncs it with OS preferences and DOM.
 */
export function useTheme(preference: ThemePreference): 'dark' | 'light' {
  const [systemPrefersDark, setSystemPrefersDark] = useState(() =>
    window.matchMedia('(prefers-color-scheme: dark)').matches
  );

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (e: MediaQueryListEvent) => setSystemPrefersDark(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const resolved: 'dark' | 'light' =
    preference === 'system' ? (systemPrefersDark ? 'dark' : 'light') : preference;

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', resolved);
  }, [resolved]);

  useEffect(() => {
    syncWindowTheme(preference === 'system' ? null : preference);
  }, [preference]);

  return resolved;
}
