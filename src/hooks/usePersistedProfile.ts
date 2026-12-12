import { useEffect, useRef } from 'react';
import { Profile, saveProfile, SCHEMA_VERSION } from '../utils/storage';

/** Salva il profilo a ogni modifica, con un breve debounce per non scrivere a raffica. */
export function usePersistedProfile(profile: Omit<Profile, 'schemaVersion'>, delayMs = 400, enabled = true) {
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (!enabled) return;
    const t = setTimeout(() => saveProfile({ schemaVersion: SCHEMA_VERSION, ...profile }), delayMs);
    return () => clearTimeout(t);
  }, [profile.accounts, profile.settings, profile.onboardingCompleted, delayMs, enabled]);
}
