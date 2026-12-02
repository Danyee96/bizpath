// Helpers for resource library articles (copy in ./content/resources.*.js).
import { LOCALE_META } from './slugs';

/** Reading time from the article's own text, so it stays right when the copy changes. */
export function readingMinutes(a, lang) {
    const text = [a.title, a.description, ...(a.keyPoints || []), ...a.sections.flatMap((s) => [s.h, ...(s.p || []), ...(s.list || []), s.note || ''])].join(' ');
    const words = text.trim().split(/\s+/).length;
    return Math.max(2, Math.round(words / LOCALE_META[lang].wpm));
}

/** "November 2026" / "نوفمبر 2026" (Gregorian calendar, Latin digits, to match the rest of the site). */
export function formatMonth(iso, lang) {
    return new Intl.DateTimeFormat(LOCALE_META[lang].intl, { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${iso}T00:00:00Z`));
}
