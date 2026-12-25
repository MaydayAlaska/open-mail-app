import type { Dictionary } from '../types';
import { dates } from './dates';
import { settings } from './settings';

export const en: Dictionary = { ...dates, ...settings };
