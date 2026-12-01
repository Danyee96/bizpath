// Helpers for the news pages and the home page's latest-news section (copy in ./content/news.*.js).
import { computed } from 'vue';
import { readingMinutes } from './articles';
import { JURISDICTIONS } from './config';
import { useSite } from './i18n';
import { useLazyContent } from './lazyContent';
import { NEWS_SLUGS } from './slugs';

/** "24 Nov 2026" / "24 نوفمبر 2026" (Gregorian calendar, Latin digits, to match the rest of the site). */
export function formatDay(iso, lang) {
    return new Intl.DateTimeFormat(lang === 'ar' ? 'ar-u-ca-gregory-nu-latn' : 'en-GB', {
        day: 'numeric',
        month: lang === 'ar' ? 'long' : 'short',
        year: 'numeric',
        timeZone: 'UTC'
    }).format(new Date(`${iso}T00:00:00Z`));
}

/**
 * Every story, newest first, with the labels the cards need resolved for the current language.
 * `lib` is null until the news chunk has loaded.
 */
export function useNews() {
    const { c, locale } = useSite();
    const lib = useLazyContent('news');

    const stories = computed(() => {
        if (!lib.value) return [];
        return NEWS_SLUGS.map((slug) => {
            const a = lib.value.articles[slug];
            return {
                slug,
                ...a,
                code: JURISDICTIONS.find((j) => j.slug === a.jurisdiction)?.code || '',
                place: c.value.jurisdictions[a.jurisdiction]?.name || '',
                topicLabel: lib.value.topics[a.topic],
                day: formatDay(a.date, locale.value),
                minutes: readingMinutes(a, locale.value)
            };
        }).sort((x, y) => y.date.localeCompare(x.date));
    });

    return { lib, stories };
}
