import { activeLanguage, LANGUAGES } from '../i18n';
import { sections, type Section } from '../utils/docSections';

/** Le novità della versione indicata, nella lingua attiva; se mancano, in inglese o in italiano. */
export const releaseNotes = (version: string): Section | undefined =>
  [activeLanguage(), 'en', 'it']
    .map((code) => sections(LANGUAGES[code].docs.changelog, 2).find((s) => s.title === version))
    .find(Boolean);

/** Gli argomenti dell'aiuto nella lingua attiva. */
export const helpTopics = (): Section[] => {
  const { help, topics } = LANGUAGES[activeLanguage()].docs;
  if (!topics) return sections(help, 2);
  return [...sections(help, 2), ...sections(help, 3)].filter((s) => topics.some((t) => s.title.startsWith(t)));
};
