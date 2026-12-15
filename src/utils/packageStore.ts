import type { MailboxId } from '../types';

/** Archivio locale dei pacchetti caricati. Sta in IndexedDB: i font sono troppo grandi per il profilo. */
export type PackageKind = 'icons' | 'font';

export interface StoredPackage {
  id: string;
  kind: PackageKind;
  name: string;
  addedAt: number;
  icons?: Partial<Record<MailboxId, string>>;
  data?: ArrayBuffer;
}

const DB_NAME = 'open-mail-app:packages';
const STORE = 'packages';

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => {
      request.result.createObjectStore(STORE, { keyPath: 'id' });
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function run<T>(mode: IDBTransactionMode, op: (store: IDBObjectStore) => IDBRequest): Promise<T> {
  const db = await openDb();
  try {
    return await new Promise<T>((resolve, reject) => {
      const tx = db.transaction(STORE, mode);
      const request = op(tx.objectStore(STORE));
      tx.oncomplete = () => resolve(request.result as T);
      tx.onerror = () => reject(tx.error);
      tx.onabort = () => reject(tx.error);
    });
  } finally {
    db.close();
  }
}

export async function listPackages(kind: PackageKind): Promise<StoredPackage[]> {
  const all = await run<StoredPackage[]>('readonly', (s) => s.getAll());
  return all.filter((p) => p.kind === kind).sort((a, b) => a.addedAt - b.addedAt);
}

export const getPackage = (id: string) =>
  run<StoredPackage | undefined>('readonly', (s) => s.get(id));

/** Salva un pacchetto; uno con lo stesso tipo e nome viene sostituito. */
export async function savePackage(
  pkg: Omit<StoredPackage, 'id' | 'addedAt'>,
  fixedId?: string
): Promise<StoredPackage> {
  const previous = (await listPackages(pkg.kind)).find((p) => p.name === pkg.name);
  const stored: StoredPackage = {
    ...pkg,
    id: fixedId ?? previous?.id ?? `${pkg.kind}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`,
    addedAt: previous?.addedAt ?? Date.now(),
  };
  await run('readwrite', (s) => s.put(stored));
  return stored;
}

export const deletePackage = (id: string) => run<void>('readwrite', (s) => s.delete(id));

export const clearPackages = () => run<void>('readwrite', (s) => s.clear());
