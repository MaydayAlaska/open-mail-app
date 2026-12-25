import { t } from '../i18n';

/** Come si salvava l'oggetto mancante prima delle traduzioni: nei profili può esserci ancora. */
const LEGACY = '(nessun oggetto)';

/** L'oggetto del messaggio, vuoto se manca. */
export const realSubject = (subject: string) => (subject === LEGACY ? '' : subject);

/** L'oggetto da mostrare a schermo. */
export const subjectLabel = (subject: string) => realSubject(subject) || t('app.noSubject');
