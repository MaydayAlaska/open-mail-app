import type { MailAccount } from '../components/AddAccountModal';
import type { MailSettings } from '../components/SettingsModal';
import { DEFAULT_SETTINGS } from '../data/defaults';
import { hasPrivate, mergePrivate, privatePart, publicPart } from './privateSettings';

/** Versione corrente dello schema salvato su disco. Incrementala e aggiungi una migrazione. */
export const SCHEMA_VERSION = 1;

const LS_KEY = 'open-mail-app:profile';

export interface Profile {
  schemaVersion: number;
  onboardingCompleted: boolean;
  accounts: MailAccount[];
  settings: MailSettings;
}

export const emptyProfile = (): Profile => ({
  schemaVersion: SCHEMA_VERSION,
  onboardingCompleted: false,
  accounts: [],
  settings: DEFAULT_SETTINGS,
});

/** Una funzione per ogni salto di versione: migrations[n] porta da n a n+1. */
const migrations: Record<number, (raw: Record<string, unknown>) => Record<string, unknown>> = {};

export function migrate(raw: unknown): Profile {
  if (!raw || typeof raw !== 'object') return emptyProfile();
  let data = raw as Record<string, unknown>;
  let version = typeof data.schemaVersion === 'number' ? data.schemaVersion : 0;
  while (version < SCHEMA_VERSION) {
    const step = migrations[version];
    if (!step) return emptyProfile();
    data = step(data);
    version += 1;
  }
  const base = emptyProfile();
  const accounts = Array.isArray(data.accounts) ? (data.accounts as MailAccount[]) : base.accounts;
  return {
    schemaVersion: SCHEMA_VERSION,
    // Chi ha già degli account non deve rivedere la configurazione iniziale.
    onboardingCompleted: data.onboardingCompleted === true || accounts.length > 0,
    accounts,
    // I default coprono eventuali chiavi aggiunte dopo il primo salvataggio.
    settings: { ...base.settings, ...((data.settings as Partial<MailSettings>) ?? {}) },
  };
}

/** Se l'archivio non si legge, non va riscritto: cancellerebbe ciò che contiene. */
let archiveReadable = true;

/** Il profilo su disco ha ancora dati riservati in chiaro (versioni precedenti): non si cancellano. */
let legacyPrivate = false;

const inTauri = () => typeof window !== 'undefined' && '__TAURI_INTERNALS__' in window;

export async function loadProfile(): Promise<Profile> {
  try {
    if (inTauri()) {
      const { invoke } = await import('@tauri-apps/api/core');
      const stored = await invoke<unknown>('profile_load');
      const profile = migrate(stored);
      // I dati riservati stanno nell'archivio cifrato; nel profilo restano solo quelli di versioni precedenti.
      try {
        profile.settings = mergePrivate(profile.settings, await invoke<string | null>('private_load'));
      } catch (err) {
        archiveReadable = false;
        console.error('Impossibile leggere l’archivio', err);
      }
      legacyPrivate = hasPrivate(stored);
      // I profili delle versioni precedenti si spostano subito, senza aspettare una modifica.
      if (legacyPrivate) await saveProfile(profile);
      return profile;
    }
    const text = localStorage.getItem(LS_KEY);
    return migrate(text ? JSON.parse(text) : null);
  } catch (err) {
    console.error('Impossibile leggere il profilo salvato', err);
    return emptyProfile();
  }
}

export async function saveProfile(profile: Profile): Promise<void> {
  try {
    if (inTauri()) {
      const { invoke } = await import('@tauri-apps/api/core');
      const archived =
        archiveReadable &&
        (await invoke<boolean>('private_save', { json: JSON.stringify(privatePart(profile.settings)) }));
      // Senza un archivio cifrato su disco (si lavora in memoria) i dati riservati restano solo in
      // memoria: non vanno in chiaro nel profilo. Fa eccezione ciò che il profilo già conteneva.
      const settings = archived ? (legacyPrivate = false, publicPart(profile.settings)) : legacyPrivate ? profile.settings : publicPart(profile.settings);
      await invoke('profile_save', { profile: { ...profile, settings } });
    } else {
      localStorage.setItem(LS_KEY, JSON.stringify(profile));
    }
  } catch (err) {
    console.error('Impossibile salvare il profilo', err);
  }
}

export async function clearProfile(): Promise<void> {
  await saveProfile(emptyProfile());
}
