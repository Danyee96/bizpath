// Formatting for the optional contact details in CONTACT (./config.js). Each helper returns an
// empty value while its detail is unset, so templates can hide it with a simple v-if.
import { CONTACT } from './config.js';

const SCHEMA_DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

/** e.g. "Sunday–Thursday · 09:00–18:00 (Arabia Standard Time)", in the given language. */
export function formatHours(lang) {
    const h = CONTACT.hours;
    if (!h?.days?.length) return '';
    // 7 January 2024 was a Sunday, so day index d maps to 7 + d.
    const dayName = (d) => new Intl.DateTimeFormat(lang, { weekday: 'long', timeZone: 'UTC' }).format(new Date(Date.UTC(2024, 0, 7 + d)));
    const days = [...h.days].sort((a, b) => a - b);
    const consecutive = days.every((d, i) => i === 0 || d === days[i - 1] + 1);
    const dayText = consecutive && days.length > 2 ? `${dayName(days[0])}–${dayName(days.at(-1))}` : days.map(dayName).join(lang === 'ar' ? '، ' : ', ');
    let zone = '';
    try {
        zone = new Intl.DateTimeFormat(lang, { timeZone: h.timeZone, timeZoneName: 'long' }).formatToParts(new Date()).find((p) => p.type === 'timeZoneName')?.value || '';
    } catch {
        /* unknown time zone: show the hours without it */
    }
    return `${dayText} · ${h.opens}–${h.closes}${zone ? ` (${zone})` : ''}`;
}

/** schema.org openingHoursSpecification, or undefined while hours are unset. */
export function openingHoursSchema() {
    const h = CONTACT.hours;
    if (!h?.days?.length) return undefined;
    return [{ '@type': 'OpeningHoursSpecification', dayOfWeek: h.days.map((d) => SCHEMA_DAYS[d]), opens: h.opens, closes: h.closes }];
}
