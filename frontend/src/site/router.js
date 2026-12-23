import { createRouter, createWebHistory } from 'vue-router';
import { setLocale } from './i18n';
import { loadLazyContent } from './lazyContent';
import { withPrimeVue } from './primevue';
import { preferredSiteLocale, rememberMarket, rememberedMarket, siteHomePath, syncRegionOnDocument } from './siteUrl';
import { activeMarket } from './i18n';
import { IMMIGRATION_SLUGS } from './content/immigration';
import { MARKET_ALIASES, MARKET_CODES, SAUDI_ELIGIBILITY_SLUG, SITE_LOCALES, marketHomePath, sitePath } from './slugs';

const L = `:lang(${SITE_LOCALES.join('|')})`;
const M = `:market(${MARKET_CODES.join('|')})`;
const ALIAS = `:alias(${Object.keys(MARKET_ALIASES).join('|')})`;
/** Market spellings used by the earlier country-first URLs (/sa/en/...). Türkiye ('tr') never had one,
    and /tr/... is the Turkish language, so it is not listed. */
const LEGACY_MARKET = ':market(sa|ksa|us|uk|gb|pk|bvi|vg)';
const canonicalMarket = (code) => MARKET_ALIASES[code] || code;
const restOf = (to) => [to.params.rest].flat().filter(Boolean).join('/');

const routes = [
    { path: '/', redirect: () => siteHomePath(preferredSiteLocale()) },
    { path: '/landing/:rest(.*)*', redirect: () => siteHomePath(preferredSiteLocale()) },
    {
        // Earlier country-first URLs (/sa/en, /uk/ar/services/...): the home goes to its country home,
        // anything deeper to the shared page, remembering the market.
        path: `/${LEGACY_MARKET}/${L}/:rest(.*)*`,
        redirect: (to) => {
            const market = canonicalMarket(to.params.market);
            rememberMarket(market);
            const rest = restOf(to);
            return { path: rest ? sitePath(to.params.lang, rest) : marketHomePath(market, to.params.lang), query: to.query, hash: to.hash };
        }
    },
    {
        // Other spellings of a market (/en/ksa/, /ar/gb/...) → the canonical code.
        path: `/${L}/${ALIAS}/:rest(.*)*`,
        redirect: (to) => ({ path: `/${to.params.lang}/${MARKET_ALIASES[to.params.alias]}/${restOf(to)}`.replace(/\/*$/, '/'), query: to.query, hash: to.hash })
    },
    // Country home pages (/en/sa/, /ar/uk/, /tr/us/...): indexable, each with its own country copy.
    { path: `/${L}/${M}`, name: 'market-home', component: () => import('./views/HomeView.vue') },
    {
        // Every other page is shared by all markets: /en/uk/services/ → /en/services/, keeping the market.
        // (.+), not (.*)+: the latter also matches the empty rest of /en/uk/ and outranks the home route.
        path: `/${L}/${M}/:rest(.+)`,
        redirect: (to) => {
            rememberMarket(to.params.market);
            return { path: sitePath(to.params.lang, restOf(to)), query: to.query, hash: to.hash };
        }
    },
    { path: `/${L}`, name: 'home', component: () => import('./views/HomeView.vue') },
    { path: `/${L}/services`, name: 'services', component: () => import('./views/ServicesView.vue') },
    { path: `/${L}/services/:slug`, name: 'service', component: () => import('./views/ServiceDetailView.vue') },
    { path: `/${L}/immigration`, name: 'immigration', component: () => import('./views/ImmigrationView.vue'), meta: { content: ['immigration'] } },
    {
        path: `/${L}/immigration/:destination(${IMMIGRATION_SLUGS.join('|')})`,
        name: 'immigration-destination',
        component: () => import('./views/ImmigrationView.vue'),
        meta: { content: ['immigration'] }
    },
    { path: `/${L}/jurisdictions`, name: 'jurisdictions', component: () => import('./views/JurisdictionsView.vue') },
    {
        path: `/${L}/jurisdictions/:slug`,
        name: 'jurisdiction',
        component: () => import('./views/JurisdictionDetailView.vue'),
        meta: { content: (to) => (to.params.slug === 'saudi-arabia' ? ['saudi'] : []) }
    },
    {
        path: `/${L}/jurisdictions/saudi-arabia/${SAUDI_ELIGIBILITY_SLUG}`,
        name: 'saudi-eligibility',
        component: withPrimeVue(() => import('./views/EligibilityView.vue')),
        meta: { content: ['saudi'] }
    },
    { path: `/${L}/jurisdictions/saudi-arabia/:guide`, name: 'saudi-guide', component: () => import('./views/SaudiGuideView.vue'), meta: { content: ['saudi'] } },
    { path: `/${L}/authorities`, name: 'authorities', component: () => import('./views/AuthoritiesView.vue') },
    { path: `/${L}/resources`, name: 'resources', component: withPrimeVue(() => import('./views/ResourcesView.vue')), meta: { content: ['resources', 'news'] } },
    { path: `/${L}/resources/:slug`, name: 'resource', component: () => import('./views/ResourceDetailView.vue'), meta: { content: ['resources'] } },
    { path: `/${L}/news`, name: 'news', component: withPrimeVue(() => import('./views/NewsView.vue')), meta: { content: ['news'] } },
    { path: `/${L}/news/:slug`, name: 'news-article', component: () => import('./views/NewsArticleView.vue'), meta: { content: ['news'] } },
    { path: `/${L}/why-bizpath`, name: 'why', component: () => import('./views/WhyView.vue') },
    { path: `/${L}/about`, name: 'about', component: () => import('./views/AboutView.vue') },
    { path: `/${L}/contact`, name: 'contact', component: withPrimeVue(() => import('./views/ContactView.vue')) },
    { path: `/${L}/faq`, name: 'faq', component: () => import('./views/FaqView.vue') },
    { path: `/${L}/legal/:doc(privacy|terms|disclaimer)`, name: 'legal', component: () => import('./views/LegalView.vue') },
    { path: `/${L}/:rest(.*)*`, name: 'not-found', component: () => import('./views/NotFoundView.vue') },
    {
        // Everything outside /en and /ar belongs to the client portal bundle: hand over with a full load.
        path: '/:rest(.*)*',
        name: 'portal',
        component: { render: () => null },
        beforeEnter: (to) => {
            window.location.assign(to.fullPath);
            return false;
        }
    }
];

/** Where the next page should start; consumed by SiteApp once the page transition swaps pages. */
export const pendingScroll = { top: 0, hash: '' };

const router = createRouter({
    history: createWebHistory(),
    routes,
    scrollBehavior(to, from, saved) {
        pendingScroll.top = saved ? saved.top : 0;
        pendingScroll.hash = to.hash || '';
        // Same page, new hash: let SiteApp scroll without a page transition.
        if (to.path === from.path && to.hash) window.dispatchEvent(new CustomEvent('bp:hash', { detail: to.hash }));
        return false;
    }
});

router.beforeEach(async (to) => {
    // One URL per page: the trailing-slash form the host serves with a 200 (see sitePath).
    if (to.params.lang && !to.path.endsWith('/')) return { path: `${to.path}/`, query: to.query, hash: to.hash, replace: true };
    if (to.params.market) rememberMarket(to.params.market);
    activeMarket.value = rememberedMarket();
    syncRegionOnDocument(to.path);
    if (to.params.lang) await setLocale(to.params.lang);
    return true;
});

// Long-form pages name the lazy content chunks they need (see ./lazyContent.js); load them before rendering.
router.beforeResolve(async (to) => {
    const { content } = to.meta;
    const names = typeof content === 'function' ? content(to) : content || [];
    await Promise.all(names.map((name) => loadLazyContent(name, to.params.lang)));
    return true;
});

// After a deploy, an open tab may request chunks that no longer exist — reload into the new build.
router.onError((error, to) => {
    if (/Failed to fetch dynamically imported module|Importing a module script failed|Loading chunk/i.test(String(error?.message))) {
        window.location.assign(to.fullPath);
    }
});

export default router;
