import { computed, ref, shallowRef } from 'vue';

// Each language's copy is its own chunk, so visitors only download the language they read.
const loaders = {
    en: () => import('./content/en.js'),
    ar: () => import('./content/ar.js')
};
const cache = {};

export const locale = ref(document.documentElement.lang === 'ar' ? 'ar' : 'en');
export const content = shallowRef(null);

export async function setLocale(next) {
    const lang = loaders[next] ? next : 'en';
    cache[lang] ??= (await loaders[lang]()).default;
    content.value = cache[lang];
    locale.value = lang;

    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';
    try {
        // Shared with the client portal so both surfaces open in the visitor's language.
        localStorage.setItem('app-language', lang);
        localStorage.setItem('app-direction', html.dir);
    } catch {
        /* storage unavailable */
    }
}

/** '/services/x' → '/en/services/x' for the current (or given) language. */
export function localePath(path = '', lang = locale.value) {
    const clean = String(path || '').replace(/^\/+/, '');
    return clean ? `/${lang}/${clean}` : `/${lang}`;
}

/** Same page in the other language. */
export function alternatePath(fullPath, lang) {
    return fullPath.replace(/^\/(en|ar)(?=\/|$|\?|#)/, `/${lang}`);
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
        isRtl: computed(() => locale.value === 'ar'),
        lp: (path) => localePath(path)
    };
}
