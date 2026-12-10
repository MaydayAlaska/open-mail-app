import { useCallback, useEffect, useRef, useState } from 'react';

export interface ActivityState {
  title: string;
  current: number;
  total: number;
}

/**
 * Manages timed background activity progress for the sidebar status indicator.
 */
export function useActivity() {
  const [activity, setActivity] = useState<ActivityState | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, []);

  const runActivity = useCallback((title: string, total = 3) => {
    if (timerRef.current) window.clearInterval(timerRef.current);
    let step = 1;
    setActivity({ title, current: 1, total });
    timerRef.current = window.setInterval(() => {
      step += 1;
      if (step <= total) {
        setActivity({ title, current: step, total });
      } else {
        if (timerRef.current) window.clearInterval(timerRef.current);
        timerRef.current = null;
        setActivity(null);
      }
    }, 450);
  }, []);

  return { activity, runActivity };
}
