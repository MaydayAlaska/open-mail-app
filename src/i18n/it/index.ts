import changelog from '../../../CHANGELOG.md?raw';
import readme from '../../../README.it.md?raw';
import demo from './demo.json';
import { account } from './account';
import { app } from './app';
import { compose } from './compose';
import { dates } from './dates';
import { mail } from './mail';
import { menu } from './menu';
import { reader } from './reader';
import { settings } from './settings';

/** L'italiano è il riferimento: le sue chiavi sono quelle che ogni altra lingua deve avere. */
export const it = { ...account, ...app, ...compose, ...dates, ...mail, ...menu, ...reader, ...settings };

export const language = {
  name: 'Italiano',
  locale: 'it-IT',
  dictionary: it,
  // In italiano fanno da fonte i file del progetto.
  demo,
  docs: { changelog, help: readme, topics: ['Funzionalità principali', 'Limiti noti', 'Requisiti su Linux', 'Regole per i Pacchetti'] },
};
