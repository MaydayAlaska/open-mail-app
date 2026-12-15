import React, { useCallback, useEffect, useState } from 'react';
import { deletePackage, listPackages, PackageKind, StoredPackage } from '../../utils/packageStore';

interface PackageListProps {
  kind: PackageKind;
  selectedId?: string;
  /** Cambia quando si carica un pacchetto, per rileggere l'elenco. */
  revision: number;
  onSelect: (pkg: StoredPackage) => void;
  onDeleted: (pkg: StoredPackage) => void;
}

export const PackageList: React.FC<PackageListProps> = ({
  kind,
  selectedId,
  revision,
  onSelect,
  onDeleted,
}) => {
  const [packages, setPackages] = useState<StoredPackage[]>([]);
  const [confirmId, setConfirmId] = useState<string | null>(null);
  const [error, setError] = useState('');

  const reload = useCallback(() => {
    listPackages(kind)
      .then(setPackages)
      .catch(() => setError('Impossibile leggere i pacchetti caricati.'));
  }, [kind]);

  useEffect(reload, [reload, revision, selectedId]);

  const remove = async (pkg: StoredPackage) => {
    setConfirmId(null);
    try {
      await deletePackage(pkg.id);
      onDeleted(pkg);
      reload();
    } catch {
      setError('Impossibile eliminare il pacchetto.');
    }
  };

  if (error) return <div className="settings-note in-col">{error}</div>;
  if (packages.length === 0) return null;

  return (
    <ul className="package-list in-col" aria-label={kind === 'icons' ? 'Pacchetti icone' : 'Font caricati'}>
      {packages.map((pkg) => (
        <li key={pkg.id}>
          <label>
            <input
              type="radio"
              name={`package-${kind}`}
              checked={pkg.id === selectedId}
              onChange={() => onSelect(pkg)}
              // Un radio già scelto non emette onChange: serve per tornare a questo pacchetto.
              onClick={() => pkg.id === selectedId && onSelect(pkg)}
            />
            <span title={pkg.name}>{pkg.name}</span>
          </label>
          {confirmId === pkg.id ? (
            <>
              <button type="button" className="mac-btn" onClick={() => void remove(pkg)}>
                Conferma
              </button>
              <button type="button" className="mac-btn" onClick={() => setConfirmId(null)}>
                Annulla
              </button>
            </>
          ) : (
            <button
              type="button"
              className="mac-btn"
              aria-label={`Elimina ${pkg.name}`}
              onClick={() => setConfirmId(pkg.id)}
            >
              Elimina
            </button>
          )}
        </li>
      ))}
    </ul>
  );
};
