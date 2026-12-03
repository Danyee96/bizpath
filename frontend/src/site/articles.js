// Helpers for resource library articles (copy in ./content/resources.*.js).
import { LOCALE_META } from './slugs';

/** Reading time from the article's own text, so it stays right when the copy changes. */
export function readingMinutes(a, lang) {
    const text = [a.title, a.description, ...(a.keyPoints || []), ...a.sections.flatMap((s) => [s.h, ...(s.p || []), ...(s.list || []), s.note || ''])].join(' ');
    const words = text.trim().split(/\s+/).length;
    return Math.max(2, Math.round(words / LOCALE_META[lang].wpm));
}

/** "24 November 2026" / "24 نوفمبر 2026" (Gregorian calendar, Latin digits). */
export function formatArticleDate(iso, lang) {
    return new Intl.DateTimeFormat(LOCALE_META[lang].intl, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${iso}T00:00:00Z`));
}
