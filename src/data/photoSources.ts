/** Da dove arrivano le foto dei mittenti: ogni scelta è un elenco di fonti, in ordine. */
export type PhotoBackend = 'carddav' | 'gravatar';
export type PhotoSource = 'initials' | 'carddav' | 'gravatar' | 'carddav-gravatar';

export const PHOTO_SOURCES: { value: PhotoSource; label: string; backends: PhotoBackend[] }[] = [
  { value: 'initials', label: 'Solo iniziali', backends: [] },
  { value: 'carddav', label: 'Rubrica (CardDAV)', backends: ['carddav'] },
  { value: 'gravatar', label: 'Gravatar', backends: ['gravatar'] },
  { value: 'carddav-gravatar', label: 'Rubrica, poi Gravatar', backends: ['carddav', 'gravatar'] },
];

export const backendsOf = (source: PhotoSource) =>
  PHOTO_SOURCES.find((s) => s.value === source)?.backends ?? [];
