import type { Dictionary } from '../types';
import { mail } from './mail';
import { menu } from './menu';
import { dates } from './dates';
import { settings } from './settings';

export const en: Dictionary = { ...dates, ...mail, ...menu, ...settings };
