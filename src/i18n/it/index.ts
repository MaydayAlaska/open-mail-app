import { dates } from './dates';
import { settings } from './settings';

/** L'italiano è il riferimento: le sue chiavi sono quelle che ogni altra lingua deve avere. */
export const it = { ...dates, ...settings };
