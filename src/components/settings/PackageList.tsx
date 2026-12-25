import React, { useRef, useState } from 'react';
import { AppIcon } from '../AppIcon';
import { usePackageList } from '../../hooks/usePackageList';
import type { PackageKind, StoredPackage } from '../../utils/packageStore';
import { t } from '../../i18n';

/** Una voce inclusa nell'app, che si può scegliere ma non eliminare. */
export interface BuiltinChoice {
  id: string;
  name: string;
  detail: string;
  preview: React.ReactNode;
}

interface PackageListProps {
  kind: PackageKind;
  label: string;
  builtins: BuiltinChoice[];
  /** Voce in uso: l'id di una voce inclusa o di un pacchetto. */
  activeId?: string;
  /** Pacchetto collegato alle impostazioni: quando cambia si rilegge l'elenco. */
  selectedId?: string;
  renderPreview: (pkg: StoredPackage) => React.ReactNode;
  describe: (pkg: StoredPackage) => string;
  /** Cosa si userà se si elimina il pacchetto in uso. */
  fallbackName: string;
  accept: string;
  uploadLabel: string;
  uploadHint: string;
  /** Archivia il file e lo mette in uso; ritorna il messaggio di conferma. */
  onUpload: (file: File) => Promise<string>;
  onSelectBuiltin: (id: string) => void;
  onSelect: (pkg: StoredPackage) => void;
  onDeleted: (pkg: StoredPackage) => void;
}

interface Status {
  text: string;
  failed?: boolean;
}

export const PackageList: React.FC<PackageListProps> = ({
  kind,
  label,
  builtins,
  activeId,
  selectedId,
  renderPreview,
  describe,
  fallbackName,
  accept,
  uploadLabel,
  uploadHint,
  onUpload,
  onSelectBuiltin,
  onSelect,
  onDeleted,
}) => {
  const { packages, error, reload, remove } = usePackageList(kind, selectedId);
  const [confirmId, setConfirmId] = useState<string | null>(null);
  const [status, setStatus] = useState<Status | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const upload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const input = e.target;
    const file = input.files?.[0];
    if (!file) return;
    try {
      setStatus({ text: await onUpload(file) });
      reload();
    } catch (err) {
      setStatus({ text: err instanceof Error ? err.message : t('settings.errorWhileLoadingTheFile'), failed: true });
    } finally {
      input.value = '';
    }
  };

  const confirmDelete = async (pkg: StoredPackage) => {
    setConfirmId(null);
    setStatus(null);
    if (await remove(pkg)) onDeleted(pkg);
  };

  const choice = (id: string, name: string, detail: string, preview: React.ReactNode, select: () => void) => (
    <label className="package-choice">
      <input
        type="radio"
        name={`package-${kind}`}
        checked={id === activeId}
        onChange={() => {
          setStatus(null);
          select();
        }}
      />
      <span className="package-check" aria-hidden="true">
        {id === activeId && <AppIcon id="check" size={13} strokeWidth={2.8} />}
      </span>
      <span className="package-text">
        <span className="package-name" title={name}>{name}</span>
        <span className="package-detail">
          {id === activeId && <strong>{t('settings.inUse')} · </strong>}
          {detail}
        </span>
      </span>
      {preview}
    </label>
  );

  const message = error ? { text: error, failed: true } : status;

  return (
    <div className="package-picker">
      <ul className="package-list" role="radiogroup" aria-label={label}>
        {builtins.map((item) => (
          <li key={item.id} className={item.id === activeId ? 'active' : undefined}>
            {choice(item.id, item.name, item.detail, item.preview, () => onSelectBuiltin(item.id))}
            <span className="package-action" />
          </li>
        ))}
        {packages.map((pkg) =>
          confirmId === pkg.id ? (
            <li key={pkg.id} className="package-confirm">
              <span className="package-text">
                <span className="package-name" title={pkg.name}>{t('settings.delete2', { name: pkg.name })}</span>
                <span className="package-detail">
                  {pkg.id === activeId ? t('settings.itIsInUseWill', { fallbackName }) : t('settings.thisCantBeUndone')}
                </span>
              </span>
              <button type="button" className="mac-btn" autoFocus onClick={() => setConfirmId(null)}>
                {t('account.cancel')}
              </button>
              <button type="button" className="mac-btn danger" onClick={() => void confirmDelete(pkg)}>
                {t('account.delete')}
              </button>
            </li>
          ) : (
            <li key={pkg.id} className={pkg.id === activeId ? 'active' : undefined}>
              {choice(pkg.id, pkg.name, describe(pkg), renderPreview(pkg), () => onSelect(pkg))}
              <button
                type="button"
                className="package-action package-delete"
                aria-label={t('settings.delete', { name: pkg.name })}
                title={t('account.delete')}
                onClick={() => setConfirmId(pkg.id)}
              >
                <AppIcon id="trash" size={14} />
              </button>
            </li>
          )
        )}
      </ul>
      <div className="package-footer">
        <input ref={inputRef} type="file" accept={accept} hidden onChange={upload} />
        <button type="button" className="mac-btn" onClick={() => inputRef.current?.click()}>
          {uploadLabel}
        </button>
        <span className="settings-note">{uploadHint}</span>
      </div>
      {message && (
        <div role="status" className={`settings-note ${message.failed ? 'package-error' : ''}`}>
          {message.text}
        </div>
      )}
    </div>
  );
};
