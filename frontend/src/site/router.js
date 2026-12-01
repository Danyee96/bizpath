import { createRouter, createWebHistory } from 'vue-router';
import { setLocale } from './i18n';
import { loadLazyContent } from './lazyContent';
import { preferredSiteLocale, siteHomePath, syncRegionOnDocument } from './siteUrl';
import { SAUDI_ELIGIBILITY_SLUG } from './slugs';

const L = ':lang(en|ar)';
const M = ':market(ksa|sa|uk|gb|us|pk|bvi|vg)';

const routes = [
    { path: '/', redirect: () => siteHomePath(preferredSiteLocale()) },
    { path: '/landing/:rest(.*)*', redirect: () => siteHomePath(preferredSiteLocale()) },
    {
        // Market+language roots (e.g. /us/en, /uk/ar) canonicalize to language home.
        path: `/${M}/${L}`,
        redirect: (to) => ({
            path: `/${to.params.lang}`,
            query: { ...to.query, market: to.params.market },
            hash: to.hash
        })
    },
    {
        path: `/${M}/${L}/:rest(.*)*`,
        redirect: (to) => ({
            path: `/${to.params.lang}/${[to.params.rest].flat().filter(Boolean).join('/')}`.replace(/\/+$/, ''),
            query: to.query,
            hash: to.hash
        })
    },
    { path: `/${L}`, name: 'home', component: () => import('./views/HomeView.vue') },
    { path: `/${L}/services`, name: 'services', component: () => import('./views/ServicesView.vue') },
    { path: `/${L}/services/:slug`, name: 'service', component: () => import('./views/ServiceDetailView.vue') },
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
        component: () => import('./views/EligibilityView.vue'),
        meta: { content: ['saudi'] }
    },
    { path: `/${L}/jurisdictions/saudi-arabia/:guide`, name: 'saudi-guide', component: () => import('./views/SaudiGuideView.vue'), meta: { content: ['saudi'] } },
    { path: `/${L}/authorities`, name: 'authorities', component: () => import('./views/AuthoritiesView.vue') },
    { path: `/${L}/resources`, name: 'resources', component: () => import('./views/ResourcesView.vue'), meta: { content: ['resources'] } },
    { path: `/${L}/resources/:slug`, name: 'resource', component: () => import('./views/ResourceDetailView.vue'), meta: { content: ['resources'] } },
    { path: `/${L}/news`, name: 'news', component: () => import('./views/NewsView.vue'), meta: { content: ['news'] } },
    { path: `/${L}/news/:slug`, name: 'news-article', component: () => import('./views/NewsArticleView.vue'), meta: { content: ['news'] } },
    { path: `/${L}/why-bizpath`, name: 'why', component: () => import('./views/WhyView.vue') },
    { path: `/${L}/about`, name: 'about', component: () => import('./views/AboutView.vue') },
    { path: `/${L}/contact`, name: 'contact', component: () => import('./views/ContactView.vue') },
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
    syncRegionOnDocument(to.path, to.query.market ?? null);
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
