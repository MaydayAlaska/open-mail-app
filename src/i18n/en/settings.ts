import type { settings as reference } from '../it/settings';
import type { Message } from '../types';

export const settings: Record<keyof typeof reference, Message> = {
  'settings.language': 'Language:',
  'settings.language.system': 'System',
};
