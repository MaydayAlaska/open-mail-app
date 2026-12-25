import { t } from '../i18n';
/** Da dove arrivano le foto dei mittenti: ogni scelta è un elenco di fonti, in ordine. */
export type PhotoBackend = 'carddav' | 'gravatar';
export type PhotoSource = 'initials' | 'carddav' | 'gravatar' | 'carddav-gravatar';

export const photoSources = (): { value: PhotoSource; label: string; backends: PhotoBackend[] }[] => [
  { value: 'initials', label: t('settings.initialsOnly'), backends: [] },
  { value: 'carddav', label: t('settings.addressBookCarddav'), backends: ['carddav'] },
  { value: 'gravatar', label: 'Gravatar', backends: ['gravatar'] },
  { value: 'carddav-gravatar', label: t('settings.addressBookThenGravatar'), backends: ['carddav', 'gravatar'] },
];

export const backendsOf = (source: PhotoSource) =>
  photoSources().find((s) => s.value === source)?.backends ?? [];
