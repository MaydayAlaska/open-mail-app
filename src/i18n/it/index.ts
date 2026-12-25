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
  keywords: {
    transaction: [String.raw`\bfattur\w*`, String.raw`\bricevut\w*`, String.raw`\bordine\b`, String.raw`\bpagamento\b`, String.raw`\bspedizione\b`, String.raw`\bspedit\w*`, String.raw`\bbonifico\b`, String.raw`\bestratto conto\b`, String.raw`\bscontrino\b`],
    promotion: [String.raw`\bscont\w*`, String.raw`\boffert\w*`, String.raw`\bpromo\w*`, String.raw`\bsaldi\b`],
    urgent: [String.raw`\burgent\w*`, String.raw`\bscadenza\b`, String.raw`\bscade\b`, String.raw`\bentro (oggi|domani)\b`, String.raw`\bazione richiesta\b`, String.raw`\bimportante\b`],
  },
};
