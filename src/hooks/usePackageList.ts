import { useCallback, useEffect, useState } from 'react';
import { deletePackage, listPackages, PackageKind, StoredPackage } from '../utils/packageStore';

/**
 * Pacchetti di un tipo presenti in archivio.
 * L'elenco si rilegge quando cambia quello in uso: un caricamento lo cambia sempre,
 * salvo ricaricare lo stesso, per cui c'è `reload`.
 */
export function usePackageList(kind: PackageKind, selectedId?: string) {
  const [packages, setPackages] = useState<StoredPackage[]>([]);
  const [error, setError] = useState('');

  const reload = useCallback(() => {
    listPackages(kind)
      .then(setPackages)
      .catch(() => setError('Impossibile leggere i pacchetti caricati.'));
  }, [kind]);

  useEffect(reload, [reload, selectedId]);

  /** Vero se il pacchetto è stato eliminato. */
  const remove = async (pkg: StoredPackage): Promise<boolean> => {
    setError('');
    try {
      await deletePackage(pkg.id);
      reload();
      return true;
    } catch {
      setError('Impossibile eliminare il pacchetto.');
      return false;
    }
  };

  return { packages, error, reload, remove };
}
