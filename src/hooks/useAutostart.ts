import { useEffect, useState } from 'react';
import { autostartEnabled, setAutostart } from '../utils/appWindow';

/** L'avvio all'accesso: fa fede il sistema, non il profilo. */
export function useAutostart() {
  const [enabled, setEnabled] = useState<boolean | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    void autostartEnabled().then(setEnabled, () => {});
  }, []);

  const set = async (value: boolean) => {
    setError('');
    try {
      await setAutostart(value);
      setEnabled(value);
    } catch (err) {
      setError(String(err));
    }
  };

  return { enabled, set: (value: boolean) => void set(value), error };
}
