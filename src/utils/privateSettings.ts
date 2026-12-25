import type { MailSettings } from '../components/SettingsModal';

/** Ciò che non va nel profilo in chiaro: sta nell'archivio cifrato insieme alla posta. */
const PRIVATE_KEYS = [
  'contacts',
  'signatures',
  'rules',
  'smartMailboxes',
  'vipSenders',
  'blockedSenders',
  'trustedSenders',
  'autoReadSenders',
  'templates',
  'reminders',
  'mcpServers',
] as const;

export const privatePart = (settings: MailSettings) =>
  Object.fromEntries(PRIVATE_KEYS.map((key) => [key, settings[key]]));

/** Vero se il profilo letto dal disco ha ancora dati riservati in chiaro. */
export const hasPrivate = (stored: unknown) => {
  const settings = (stored as { settings?: object } | null)?.settings;
  return !!settings && PRIVATE_KEYS.some((key) => key in settings);
};

export function publicPart(settings: MailSettings): Partial<MailSettings> {
  const out: Partial<MailSettings> = { ...settings };
  for (const key of PRIVATE_KEYS) delete out[key];
  return out;
}

/** Ciò che sta nell'archivio vale più del profilo. Le versioni precedenti vi salvavano la sola rubrica. */
export function mergePrivate(settings: MailSettings, saved: string | null): MailSettings {
  if (!saved) return settings;
  const data: unknown = JSON.parse(saved);
  if (Array.isArray(data)) return { ...settings, contacts: data };
  const out: Record<string, unknown> = { ...settings };
  for (const key of PRIVATE_KEYS) {
    const value = (data as Record<string, unknown>)[key];
    if (value !== undefined) out[key] = value;
  }
  return out as unknown as MailSettings;
}
