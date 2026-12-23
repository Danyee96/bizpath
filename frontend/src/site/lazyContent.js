// Long-form copy (resource library, Saudi setup guides, immigration guides) lives in its own chunk per language, so it
// is only downloaded on the pages that use it. Routes list what they need in `meta.content`; the
// router waits for it before rendering (see ./router.js). Sections shown on other pages call
// useLazyContent(), which loads the chunk on demand and renders once it arrives.
import { computed, shallowReactive, watchEffect } from 'vue';
import { locale } from './i18n';

const LOADERS = {
    resources: {
        en: () => import('./content/resources.en.js'),
        ar: () => import('./content/resources.ar.js'),
        tr: () => import('./content/resources.tr.js')
    },
    saudi: {
        en: () => import('./content/saudi.en.js'),
        ar: () => import('./content/saudi.ar.js'),
        tr: () => import('./content/saudi.tr.js')
    },
    news: {
        en: () => import('./content/news.en.js'),
        ar: () => import('./content/news.ar.js'),
        tr: () => import('./content/news.tr.js')
    },
    immigration: {
        en: () => import('./content/immigration.en.js'),
        ar: () => import('./content/immigration.ar.js'),
        tr: () => import('./content/immigration.tr.js')
    }
};

const loaded = shallowReactive({});
const pending = {};

export function loadLazyContent(name, lang = locale.value) {
    const l = LOADERS[name][lang] ? lang : 'en';
    const key = `${name}:${l}`;
    if (loaded[key]) return Promise.resolve(loaded[key]);
    pending[key] ??= LOADERS[name][l]().then((m) => {
        loaded[key] = m.default;
        delete pending[key];
        return m.default;
    });
    return pending[key];
}

/** Reactive content for the current language; null until its chunk has loaded. */
export function useLazyContent(name) {
    const data = computed(() => loaded[`${name}:${locale.value}`] || null);
    watchEffect(() => {
        if (!data.value) loadLazyContent(name, locale.value);
    });
    return data;
}
