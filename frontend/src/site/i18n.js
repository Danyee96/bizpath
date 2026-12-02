import { computed, ref, shallowRef } from 'vue';
import { LOCALE_META, SITE_LOCALES, marketHomePath, sitePath } from './slugs';

// Each language's copy is its own chunk, so visitors only download the language they read.
const loaders = {
    en: () => import('./content/en.js'),
    ar: () => import('./content/ar.js'),
    tr: () => import('./content/tr.js')
};
const cache = {};

export const locale = ref(SITE_LOCALES.includes(document.documentElement.lang) ? document.documentElement.lang : 'en');
export const content = shallowRef(null);
/** The visitor's remembered market code (sa, us, uk, pk, bvi) or ''. Set by the router. */
export const activeMarket = ref('');

export async function setLocale(next) {
    const lang = loaders[next] ? next : 'en';
    cache[lang] ??= (await loaders[lang]()).default;
    content.value = cache[lang];
    locale.value = lang;

    const html = document.documentElement;
    html.lang = lang;
    html.dir = LOCALE_META[lang].dir;
    try {
        // Shared with the client portal so both surfaces open in the visitor's language.
        localStorage.setItem('app-language', lang);
        localStorage.setItem('app-direction', html.dir);
    } catch {
        /* storage unavailable */
    }
}

/** '/services/x' → '/en/services/x/' for the current (or given) language; see sitePath. */
export function localePath(path = '', lang = locale.value) {
    const [, base, rest] = String(path || '').match(/^([^?#]*)(.*)$/);
    return sitePath(lang, base) + rest;
}

/** Same page in another language (a country home stays in its country: /en/sa/ → /ar/sa/). */
export function alternatePath(fullPath, lang) {
    return fullPath.replace(new RegExp(`^\\/(${SITE_LOCALES.join('|')})(?=\\/|$|\\?|#)`), `/${lang}`);
}

/** Escape copy and turn *word* into the brand's accent style. Copy is authored in ./content. */
export function accent(text = '') {
    return String(text)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/\*(.+?)\*/g, '<em class="bp-accent">$1</em>');
}

export function plain(text = '') {
    return String(text).replace(/\*(.+?)\*/g, '$1');
}

export function useSite() {
    return {
        c: content,
        locale,
        isRtl: computed(() => LOCALE_META[locale.value].dir === 'rtl'),
        lp: (path) => localePath(path),
        /** Home link: the visitor's country home when they have one, else the language home. */
        home: computed(() => (activeMarket.value ? marketHomePath(activeMarket.value, locale.value) : sitePath(locale.value)))
    };
}
