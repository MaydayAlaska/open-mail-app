import JSZip from 'jszip';
import { MailboxId } from '../types';

export const VALID_MAILBOX_IDS: MailboxId[] = [
  'inbox',
  'vip',
  'flagged',
  'drafts',
  'sent',
  'archive',
  'junk',
  'trash',
  'smart_today',
];

const MAX_ICON_BYTES = 512 * 1024;
const MAX_FONT_BYTES = 15 * 1024 * 1024;

export interface IconPackManifest {
  name?: string;
  version?: string;
  icons?: Partial<Record<MailboxId, string>>;
}

export interface FontPackManifest {
  family?: string;
  file?: string;
  regular?: string;
}

function uint8ToDataUrl(bytes: Uint8Array, mime: string): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return `data:${mime};base64,${btoa(binary)}`;
}

/**
 * Parses and validates a .zip icon pack.
 * Rules:
 * - Optional manifest.json with { name, version, icons: { inbox: "path.svg", ... } }
 * - Or files named <mailboxId>.svg / <mailboxId>.png anywhere in the archive
 * - Max 512 KB per icon file
 */
export async function parseIconPackZip(file: File): Promise<{
  name: string;
  icons: Partial<Record<MailboxId, string>>;
}> {
  if (!file.name.toLowerCase().endsWith('.zip')) {
    throw new Error('Il pacchetto icone deve essere un file .zip.');
  }

  const zip = await JSZip.loadAsync(file);
  const icons: Partial<Record<MailboxId, string>> = {};
  let packName = file.name.replace(/\.zip$/i, '');

  const manifestEntry = zip.file('manifest.json');
  let manifestMap: Partial<Record<MailboxId, string>> = {};

  if (manifestEntry) {
    const raw = await manifestEntry.async('string');
    const parsed = JSON.parse(raw) as IconPackManifest;
    if (parsed.name) packName = parsed.name;
    if (parsed.icons) manifestMap = parsed.icons;
  }

  const loadEntry = async (id: MailboxId, entry: JSZip.JSZipObject) => {
    const lower = entry.name.toLowerCase();
    const mime = lower.endsWith('.svg')
      ? 'image/svg+xml'
      : lower.endsWith('.png')
      ? 'image/png'
      : null;
    if (!mime) return;
    const bytes = await entry.async('uint8array');
    if (bytes.byteLength > MAX_ICON_BYTES) {
      throw new Error(`L’icona ${entry.name} supera il limite di 512 KB.`);
    }
    icons[id] = uint8ToDataUrl(bytes, mime);
  };

  for (const id of VALID_MAILBOX_IDS) {
    const mappedPath = manifestMap[id];
    if (mappedPath) {
      const cleanPath = mappedPath.replace(/^\.?\//, '');
      const entry = zip.file(cleanPath);
      if (entry && !entry.dir) {
        await loadEntry(id, entry);
      }
    }
  }

  if (Object.keys(icons).length === 0) {
    const entries = Object.values(zip.files).filter((e) => !e.dir);
    for (const entry of entries) {
      const base = entry.name.split('/').pop()?.replace(/\.[^.]+$/, '').toLowerCase();
      if (base && VALID_MAILBOX_IDS.includes(base as MailboxId)) {
        await loadEntry(base as MailboxId, entry);
      }
    }
  }

  if (Object.keys(icons).length === 0) {
    throw new Error(
      'Nessuna icona valida trovata nello .zip (usa inbox.svg, sent.svg, ecc. o manifest.json).'
    );
  }

  return { name: packName, icons };
}

/**
 * Parses and validates a font package (.zip or single .ttf/.otf/.woff/.woff2).
 */
export async function parseFontPackage(file: File): Promise<{
  displayName: string;
  fontFamily: string;
  buffer: ArrayBuffer;
}> {
  const lower = file.name.toLowerCase();
  const isFontExt = (name: string) =>
    /\.(ttf|otf|woff|woff2)$/i.test(name);

  if (isFontExt(lower)) {
    const buffer = await file.arrayBuffer();
    if (buffer.byteLength > MAX_FONT_BYTES) {
      throw new Error('Il file font supera il limite di 15 MB.');
    }
    const fontFamily = `CustomFont_${Date.now()}`;
    return { displayName: file.name, fontFamily, buffer };
  }

  if (!lower.endsWith('.zip')) {
    throw new Error('Seleziona un pacchetto .zip o un file .ttf/.otf/.woff/.woff2.');
  }

  const zip = await JSZip.loadAsync(file);
  let targetEntry: JSZip.JSZipObject | null = null;
  let displayName = file.name.replace(/\.zip$/i, '');

  const manifestEntry = zip.file('manifest.json');
  if (manifestEntry) {
    const parsed = JSON.parse(await manifestEntry.async('string')) as FontPackManifest;
    if (parsed.family) displayName = parsed.family;
    const rel = (parsed.file || parsed.regular)?.replace(/^\.?\//, '');
    if (rel) {
      targetEntry = zip.file(rel);
    }
  }

  if (!targetEntry) {
    targetEntry =
      Object.values(zip.files).find((e) => !e.dir && isFontExt(e.name)) ?? null;
  }

  if (!targetEntry) {
    throw new Error(
      'Nessun file font (.ttf, .otf, .woff, .woff2) trovato nel pacchetto .zip.'
    );
  }

  const buffer = await targetEntry.async('arraybuffer');
  if (buffer.byteLength > MAX_FONT_BYTES) {
    throw new Error('Il font nel pacchetto supera il limite di 15 MB.');
  }

  return {
    displayName,
    fontFamily: `CustomFont_${Date.now()}`,
    buffer,
  };
}
