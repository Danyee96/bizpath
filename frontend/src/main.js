// One index.html serves two surfaces. The inline script in index.html has already decided which
// one this URL belongs to (html[data-surface]); load only that surface's code so the public
// website never downloads the client portal bundle, and vice versa. When it is already sending
// the visitor on to their home page (html[data-redirect]), load nothing.
const { dataset } = document.documentElement;

/**
 * Home pages arrive with their hero already in the HTML (scripts/static-home-hero.mjs). Let its
 * headline reach the screen before the site's code runs and replaces it: on a slow connection it
 * has long since painted, on a fast one this waits a frame or two (and never more than 800ms).
 */
function staticHeroPainted() {
    const hero = document.getElementById('bp-boot');
    if (!hero) return Promise.resolve();
    const heading = hero.querySelector('h1');
    return new Promise((done) => {
        let observer = null;
        const finish = () => {
            observer?.disconnect();
            clearTimeout(timer);
            done();
        };
        const timer = setTimeout(finish, 800);
        if (PerformanceObserver.supportedEntryTypes?.includes('largest-contentful-paint')) {
            observer = new PerformanceObserver((list) => list.getEntries().some((entry) => entry.element === heading) && finish());
            observer.observe({ type: 'largest-contentful-paint', buffered: true });
        } else {
            requestAnimationFrame(() => setTimeout(finish));
        }
    });
}

if (dataset.redirect === undefined) {
    if (dataset.surface === 'site') {
        staticHeroPainted().then(() => import('./site/main.js'));
    } else {
        import('./app/main.js');
    }
}
