import { useEffect, useState } from 'react';
import { backendAvailable, chosenPhoto, photoFromFile, photoFromLink, senderPhoto } from '../utils/mailBackend';
import { t } from '../i18n';

const MAX_FILE = 10 * 1024 * 1024;

const readFile = (file: File) =>
  new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error(t('account.unreadableFile')));
    reader.readAsDataURL(file);
  });

/** La foto nel modulo del contatto: `value` è assente finché l'utente non la cambia. */
export function useContactPhoto(email: string, book?: string) {
  const [saved, setSaved] = useState<string | null>(null);
  const [value, setValue] = useState<string | null>();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!email || !backendAvailable()) return;
    // Di un contatto sul server conta anche la foto che sta nella sua scheda.
    (book ? senderPhoto(email, ['carddav'], [book]) : chosenPhoto(email)).then(setSaved, () => {});
  }, [email, book]);

  const load = async (job: () => Promise<string>) => {
    setBusy(true);
    setError('');
    try {
      setValue(await job());
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setBusy(false);
    }
  };

  return {
    value,
    preview: value === undefined ? saved : value,
    busy,
    error,
    available: backendAvailable(),
    fromFile: (file: File) =>
      load(async () => {
        if (file.size > MAX_FILE) throw new Error(t('account.theImageExceeds10Mb'));
        return photoFromFile(await readFile(file));
      }),
    fromLink: (url: string) => load(() => photoFromLink(url)),
    remove: () => setValue(null),
  };
}
