import JSZip from 'jszip';
import { MailboxId } from '../types';
import { APP_ICON_IDS } from '../data/appIcons';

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

/** Ogni icona che un pacchetto può sostituire: le caselle e tutte le altre icone dell'app. */
export const VALID_ICON_IDS: string[] = [...new Set<string>([...VALID_MAILBOX_IDS, ...APP_ICON_IDS])];

/** `id` dell'icona → data URL. */
export type IconMap = Record<string, string>;

const MAX_ICON_BYTES = 512 * 1024;
const MAX_FONT_BYTES = 15 * 1024 * 1024;
const MAX_ICON_ZIP_BYTES = 20 * 1024 * 1024;
const MAX_FONT_ZIP_BYTES = 20 * 1024 * 1024;
const MAX_MANIFEST_BYTES = 64 * 1024;

export interface IconPackManifest {
  name?: string;
  version?: string;
  icons?: Record<string, string>;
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

/** Decomprime una voce fermandosi appena supera il limite. */
function readEntry(entry: JSZip.JSZipObject, maxBytes: number): Promise<Uint8Array> {
  // internalStream è API pubblica di JSZip, ma manca nei suoi tipi.
  const stream = (
    entry as unknown as {
      internalStream(type: 'uint8array'): JSZip.JSZipStreamHelper<Uint8Array>;
    }
  ).internalStream('uint8array');

  return new Promise((resolve, reject) => {
    const chunks: Uint8Array[] = [];
    let size = 0;
    let failed = false;
    stream
      .on('data', (chunk) => {
        if (failed) return;
        size += chunk.byteLength;
        if (size > maxBytes) {
          failed = true;
          stream.pause();
          reject(new Error(`Il file ${entry.name} nel pacchetto è troppo grande.`));
          return;
        }
        chunks.push(chunk);
      })
      .on('error', reject)
      .on('end', () => {
        const out = new Uint8Array(size);
        let offset = 0;
        for (const chunk of chunks) {
          out.set(chunk, offset);
          offset += chunk.byteLength;
        }
        resolve(out);
      })
      .resume();
  });
}

async function readManifest<T>(entry: JSZip.JSZipObject): Promise<T> {
  return JSON.parse(new TextDecoder().decode(await readEntry(entry, MAX_MANIFEST_BYTES))) as T;
}

/**
 * Parses and validates a .zip icon pack.
 * Rules:
 * - Optional manifest.json with { name, version, icons: { inbox: "path.svg", ... } }
 * - Or files named <iconId>.svg / <iconId>.png anywhere in the archive (mailbox and app icon ids)
 * - Max 512 KB per icon file
 */
export async function parseIconPackZip(file: File): Promise<{
  name: string;
  icons: IconMap;
}> {
  if (!file.name.toLowerCase().endsWith('.zip')) {
    throw new Error('Il pacchetto icone deve essere un file .zip.');
  }
  if (file.size > MAX_ICON_ZIP_BYTES) {
    throw new Error('Il pacchetto icone supera il limite di 20 MB.');
  }

  const zip = await JSZip.loadAsync(file);
  const icons: IconMap = {};
  let packName = file.name.replace(/\.zip$/i, '');

  const manifestEntry = zip.file('manifest.json');
  let manifestMap: Record<string, string> = {};

  if (manifestEntry) {
    const parsed = await readManifest<IconPackManifest>(manifestEntry);
    if (parsed.name) packName = parsed.name;
    if (parsed.icons) manifestMap = parsed.icons;
  }

  const loadEntry = async (id: string, entry: JSZip.JSZipObject) => {
    const lower = entry.name.toLowerCase();
    const mime = lower.endsWith('.svg')
      ? 'image/svg+xml'
      : lower.endsWith('.png')
      ? 'image/png'
      : null;
    if (!mime) return;
    const bytes = await readEntry(entry, MAX_ICON_BYTES);
    icons[id] = uint8ToDataUrl(bytes, mime);
  };

  for (const id of VALID_ICON_IDS) {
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
      const id = base && VALID_ICON_IDS.find((v) => v.toLowerCase() === base);
      if (id) {
        await loadEntry(id, entry);
      }
    }
  }

  if (Object.keys(icons).length === 0) {
    throw new Error(
      'Nessuna icona valida trovata nello .zip (usa inbox.svg, reply.svg, bold.svg, ecc. o manifest.json).'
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

  if (file.size > MAX_FONT_ZIP_BYTES) {
    throw new Error('Il pacchetto font supera il limite di 20 MB.');
  }

  const zip = await JSZip.loadAsync(file);
  let targetEntry: JSZip.JSZipObject | null = null;
  let displayName = file.name.replace(/\.zip$/i, '');

  const manifestEntry = zip.file('manifest.json');
  if (manifestEntry) {
    const parsed = await readManifest<FontPackManifest>(manifestEntry);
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

  const buffer = (await readEntry(targetEntry, MAX_FONT_BYTES)).buffer as ArrayBuffer;

  return {
    displayName,
    fontFamily: `CustomFont_${Date.now()}`,
    buffer,
  };
}
