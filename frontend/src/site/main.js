import { createApp } from 'vue';
import SiteApp from './SiteApp.vue';
import router from './router';
import { directives } from './motion';
import './styles/site.css';
import { installAnalytics } from './analytics';
import { registerSiteApp } from './primevue';

const app = createApp(SiteApp);
// PrimeVue is installed on this app only when a page needs it (see ./primevue.js).
registerSiteApp(app);
app.use(router);
for (const [name, directive] of Object.entries(directives)) app.directive(name, directive);

/**
 * Home pages arrive with a static copy of their hero (scripts/static-home-hero.mjs), so the
 * headline paints before the app loads. Mounting replaces #app, so lift that copy out first and
 * lay it over the page, where it covers the app's hero until it is ready.
 */
function liftStaticHero() {
    const hero = document.getElementById('bp-boot');
    if (!hero) return null;
    // From here it is only a picture of the hero: the app's own heading takes over.
    const heading = hero.querySelector('h1');
    if (heading) {
        const copy = document.createElement('p');
        copy.className = 'bpb-title';
        copy.innerHTML = heading.innerHTML;
        heading.replaceWith(copy);
    }
    hero.setAttribute('aria-hidden', 'true');
    hero.inert = true;
    hero.classList.add('is-lifted');
    document.body.append(hero);
    return hero;
}

/** Fade the static hero out once the app's hero shows the same photograph (cached by then). */
function releaseStaticHero(hero) {
    const shown = hero.querySelector('img[fetchpriority]');
    const photo = document.querySelector('.hh-scene.is-active img');
    const ready = shown?.complete && shown.naturalWidth && photo?.decode ? photo.decode().catch(() => {}) : null;
    const remove = () => hero.remove();
    Promise.race([ready, new Promise((done) => setTimeout(done, 1500))]).then(() => {
        requestAnimationFrame(() => {
            hero.classList.add('is-leaving');
            hero.addEventListener('transitionend', remove, { once: true });
            setTimeout(remove, 600);
        });
    });
}

// The router's beforeEach loads the page language before the first render.
router.isReady().then(() => {
    const hero = liftStaticHero();
    app.mount('#app');
    if (hero) releaseStaticHero(hero);
    installAnalytics(router);
    const loader = document.querySelector('.loader-container');
    if (loader) {
        loader.classList.add('is-done');
        setTimeout(() => loader.remove(), 600);
    }
});
