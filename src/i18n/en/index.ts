import type { LanguageDefinition } from '../types';
import changelog from './changelog.md?raw';
import help from './help.md?raw';
import demo from './demo.json';
import { account } from './account';
import { app } from './app';
import { compose } from './compose';
import { dates } from './dates';
import { mail } from './mail';
import { menu } from './menu';
import { reader } from './reader';
import { settings } from './settings';

const dictionary = { ...account, ...app, ...compose, ...dates, ...mail, ...menu, ...reader, ...settings };

export const language: LanguageDefinition = {
  name: 'English',
  locale: 'en-GB',
  dictionary,
  demo,
  docs: { changelog, help },
};
