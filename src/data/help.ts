import changelog from '../../CHANGELOG.md?raw';
import readme from '../../README.md?raw';
import { sections } from '../utils/docSections';

/** Le novità della versione indicata, se descritte. */
export const releaseNotes = (version: string) =>
  sections(changelog, 2).find((s) => s.title === version);

/** Gli argomenti dell'aiuto: le parti del README che riguardano chi usa l'app. */
const TOPICS = ['Funzionalità principali', 'Limiti noti', 'Requisiti su Linux', 'Regole per i Pacchetti'];

export const HELP_TOPICS = [...sections(readme, 2), ...sections(readme, 3)].filter((s) =>
  TOPICS.some((t) => s.title.startsWith(t))
);
