import type { Attachment } from '../types';

/** Stesso limite del backend. */
export const ATTACHMENT_LIMIT = 25 * 1024 * 1024;

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1).replace('.', ',')} MB`;
}

export function attachmentType(name: string): Attachment['type'] {
  const lower = name.toLowerCase();
  if (lower.endsWith('.pdf')) return 'pdf';
  if (/\.(png|jpe?g|gif|webp|svg)$/.test(lower)) return 'image';
  return /\.(zip|tar|gz)$/.test(lower) ? 'zip' : 'doc';
}

/** Dimensione reale di un contenuto in base64. */
export const decodedSize = (data: string) =>
  Math.floor((data.length * 3) / 4) - (data.endsWith('==') ? 2 : data.endsWith('=') ? 1 : 0);

const readBase64 = (file: File) =>
  new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result).split(',')[1] ?? '');
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });

export const fromFile = async (file: File): Promise<Attachment> => ({
  name: file.name,
  size: formatBytes(file.size),
  type: attachmentType(file.name),
  contentType: file.type,
  data: await readBase64(file),
});

export const fromRemote = (a: { name: string; contentType: string; data: string }): Attachment => ({
  ...a,
  size: formatBytes(decodedSize(a.data)),
  type: attachmentType(a.name),
});
