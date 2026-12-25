import { activeLanguage, LANGUAGES, locale, t, translate, type Language } from '../i18n';

const startOfDay = (d: Date): Date => new Date(d.getFullYear(), d.getMonth(), d.getDate());

/** Days between the calendar day of `date` and the one of `now` (0 = same day). */
const daysBetween = (date: Date, now: Date): number =>
  Math.round((startOfDay(now).getTime() - startOfDay(date).getTime()) / 86_400_000);

const parse = (iso: string): Date | null => {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? null : d;
};

const time = (d: Date, code: string = locale()): string =>
  d.toLocaleTimeString(code, { hour: '2-digit', minute: '2-digit', hour12: false });

/** The date column of a message list: the time today, "Ieri" yesterday, else "8 dic" (with the year before this one). */
export function listLabel(iso: string, now: Date = new Date()): string {
  const d = parse(iso);
  if (!d) return '';
  const days = daysBetween(d, now);
  if (days === 0) return time(d);
  if (days === 1) return t('date.yesterday');
  const opts: Intl.DateTimeFormatOptions =
    d.getFullYear() === now.getFullYear()
      ? { day: 'numeric', month: 'short' }
      : { day: 'numeric', month: 'short', year: 'numeric' };
  return d.toLocaleDateString(locale(), opts).replace(/\.$/, '');
}

/** Date and time together for a list row: "8 dic, 14:05". */
export function listDateTime(iso: string, now: Date = new Date()): string {
  const d = parse(iso);
  if (!d) return '';
  const label = listLabel(iso, now);
  return daysBetween(d, now) === 0 ? label : `${label}, ${time(d)}`;
}

/** The date line of an open message: "10 dicembre 2026 alle 21:42". */
export function fullDate(iso: string, language: Language = activeLanguage()): string {
  const d = parse(iso);
  if (!d) return '';
  const code = LANGUAGES[language].locale;
  const day = d.toLocaleDateString(code, { day: 'numeric', month: 'long', year: 'numeric' });
  return translate(language, 'date.dayAt', { day, time: time(d, code) });
}

/**
 * The date of a message header: the time today, "Ieri alle 08:00" yesterday, else the full date
 * ("10 dicembre 2026 alle 21:42") when there is room (`wide`) or the short one ("10 dic").
 */
export function headerDate(iso: string, wide: boolean, now: Date = new Date()): string {
  const d = parse(iso);
  if (!d) return '';
  const days = daysBetween(d, now);
  if (days === 0) return time(d);
  if (days === 1) return t('date.yesterdayAt', { time: time(d) });
  return wide ? fullDate(iso) : listLabel(iso, now);
}

/** Whether a message of `iso` was written on the same calendar day as `now`. */
export function isToday(iso: string, now: Date = new Date()): boolean {
  const d = parse(iso);
  return d !== null && daysBetween(d, now) === 0;
}
