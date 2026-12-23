import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { access, mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { after, before, test } from 'node:test';
import { promisify } from 'node:util';
import { chromium, devices } from 'playwright-core';
import { preview } from 'vite';
import { NEWS_PUBLICATION_DATES } from '../src/site/content/publication-dates.js';
import { MARKETS, NEWS_SLUGS, RESOURCE_SLUGS, SITE_LOCALES, marketHomePath, sitePath } from '../src/site/slugs.js';

const root = resolve(import.meta.dirname, '..');
const exec = promisify(execFile);
const mobile = { ...devices['Pixel 7'], deviceScaleFactor: 2 };
const timeout = { timeout: 30_000 };
let temporaryBuild;
let dist;
let manifest;
let server;
let browser;
let origin;

before(async () => {
    if (process.env.LANDING_BUILD_DIR) {
        dist = resolve(process.env.LANDING_BUILD_DIR);
    } else {
        temporaryBuild = await mkdtemp(join(tmpdir(), 'bizpath-landing-test-'));
        dist = temporaryBuild;
        const env = {
            ...process.env,
            VITE_SITE_URL: 'https://bizpath.org',
            VITE_API_BASE_URL: '/api',
            VITE_CAL_LINK: 'bizpath-consultation/meeting',
            VITE_GTM_CONTAINER_ID: 'GTM-LANDINGTEST',
            VITE_CLARITY_PROJECT_ID: 'landingtest'
        };
        for (const args of [
            ['node_modules/vite/bin/vite.js', 'build', '--outDir', dist],
            ['scripts/generate-static-site.mjs', dist],
            ['scripts/validate-seo.mjs', dist]
        ]) {
            try {
                await exec(process.execPath, args, { cwd: root, env, timeout: 120_000 });
            } catch (error) {
                throw new Error(error.stderr || error.message, { cause: error });
            }
        }
    }
    manifest = JSON.parse(await readFile(join(dist, '.vite/manifest.json'), 'utf8'));
    server = await preview({ root, build: { outDir: dist }, preview: { host: '127.0.0.1', port: 0 } });
    origin = `http://127.0.0.1:${server.httpServer.address().port}`;
    browser = await chromium.launch({ channel: process.env.LANDING_CHROME_CHANNEL || undefined });
}, { timeout: 180_000 });

after(async () => {
    await browser?.close();
    if (server) await new Promise((done) => server.httpServer.close(done));
    if (temporaryBuild) await rm(temporaryBuild, { recursive: true });
});

async function openPage(t, options) {
    const context = await browser.newContext({ locale: 'en-US', timezoneId: 'Asia/Riyadh', viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce', ...options });
    // All remote services are simulated, including requests accidentally introduced by a regression.
    await context.route(/^https?:/, (route) => {
        if (new URL(route.request().url()).origin === origin) return route.continue();
        return route.fulfill({ status: 200, body: '' });
    });
    const page = await context.newPage();
    page.setDefaultTimeout(7000);
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    t.after(async () => {
        await context.close();
        assert.deepEqual(errors, [], 'no uncaught JavaScript errors');
    });
    return page;
}

async function home(page, path = '/en/') {
    const response = await page.goto(`${origin}${path}`, { waitUntil: 'domcontentloaded' });
    assert.ok(response.ok(), `${path} responds successfully`);
    await page.locator('.hh-title').waitFor();
}

async function waitForUrl(page, expected) {
    await page.waitForURL((url) => url.pathname + url.search + url.hash === expected);
}

async function expectFocused(locator) {
    await locator.and(locator.page().locator(':focus')).waitFor();
}

async function chooseOption(picker, name) {
    await picker.click();
    await picker.page().getByRole('option', { name, exact: true }).click();
}

function heroPhotoRequests(page) {
    const photos = [];
    page.on('request', (request) => {
        const path = new URL(request.url()).pathname;
        if (/^\/media\/hero-.+\.webp$/.test(path)) photos.push(path);
    });
    return photos;
}

test('localized home HTML preloads its route and assets without loading the portal or another locale', async () => {
    const homeAsset = manifest['src/site/views/HomeView.vue'].file;
    const entryImports = manifest['index.html'].dynamicImports;
    const portalChunks = manifest['src/views/system/LoginView.vue'].imports.filter((key) => entryImports.includes(key));
    assert.ok(portalChunks.length);
    for (const lang of SITE_LOCALES) {
        const localeAsset = manifest[`src/site/content/${lang}.js`].file;
        const paths = [sitePath(lang), ...MARKETS.map((market) => marketHomePath(market.code, lang))];
        for (const path of paths) {
            const source = await readFile(join(dist, path, 'index.html'), 'utf8');
            const modules = [...source.matchAll(/rel="modulepreload" crossorigin href="\/([^"]+)"/g)].map((match) => match[1]);
            const styles = [...source.matchAll(/rel="preload" as="style" href="\/([^"]+)"/g)].map((match) => match[1]);
            assert.ok(modules.includes(homeAsset), path);
            assert.ok(modules.includes(localeAsset), path);
            assert.ok(portalChunks.every((key) => !modules.includes(manifest[key].file)), path);
            assert.ok(styles.includes(manifest['src/site/views/HomeView.vue'].css[0]), path);
            for (const other of SITE_LOCALES.filter((item) => item !== lang)) assert.ok(!modules.includes(manifest[`src/site/content/${other}.js`].file), path);
            for (const file of [...modules, ...styles]) await access(join(dist, file));
            // The static hero's headline, its accent set in the serif as on the live page.
            assert.match(source, /<h1>(?:[^<]|<em class="bpb-accent">[^<]+<\/em>)+<\/h1>/, path);
            assert.doesNotMatch(source, /class="loader-container"/, `${path} paints its hero instead of the loader`);
            assert.doesNotMatch(source, /bp-home-opening|googletagmanager\.com|clarity\.ms/, path);
        }
    }
    const shell = await readFile(join(dist, 'index.html'), 'utf8');
    assert.ok(!shell.includes(homeAsset), 'shared portal shell has no home preload');
});

test('portal login still renders without downloading the home route or photos', timeout, async (t) => {
    const page = await openPage(t);
    const photos = heroPhotoRequests(page);
    const homeAsset = manifest['src/site/views/HomeView.vue'].file;
    const scripts = [];
    page.on('request', (request) => {
        if (request.resourceType() === 'script') scripts.push(request.url());
    });
    await page.goto(`${origin}/auth/login`, { waitUntil: 'domcontentloaded' });
    await page.locator('.login-form').waitFor();
    assert.equal(await page.locator('html').getAttribute('data-surface'), 'app');
    assert.match(await page.locator('meta[name="robots"]').getAttribute('content'), /noindex/);
    assert.ok(scripts.every((url) => !url.endsWith(homeAsset) && !/googletagmanager\.com|clarity\.ms/.test(url)));
    assert.deepEqual(photos, []);
});

test('the bare and legacy landing URLs resolve to the preferred market home', timeout, async (t) => {
    const page = await openPage(t);
    await home(page, '/?campaign=test');
    await waitForUrl(page, '/en/sa/?campaign=test');
    assert.equal(await page.locator('html').getAttribute('data-surface'), 'site');
    await home(page, '/landing/');
    await waitForUrl(page, '/en/sa/');
    assert.equal(await page.locator('html').getAttribute('data-market'), 'sa');

    const tr = await openPage(t, { locale: 'tr-TR', timezoneId: 'Europe/Istanbul' });
    await home(tr, '/');
    await waitForUrl(tr, '/tr/tr/');
    assert.equal(await tr.locator('.hh-carousel__current').innerText(), 'Türkiye');
    await tr.locator('.hh-scene.is-active img[src*="hero-istanbul"]').waitFor();
});

test('localized FAQ answers and article sources remain visible without JavaScript', timeout, async (t) => {
    const page = await openPage(t, { javaScriptEnabled: false });
    for (const lang of SITE_LOCALES) {
        await page.goto(`${origin}/${lang}/faq/`);
        const firstAnswer = page.locator('.bp-prerender section h3 + p').first();
        await firstAnswer.waitFor();
        assert.ok((await firstAnswer.textContent()).trim().length > 25);
        assert.equal(await page.locator('html').getAttribute('dir'), lang === 'ar' ? 'rtl' : 'ltr');
        assert.equal(await page.locator('html').getAttribute('data-surface'), 'site');

        const news = page.locator(`.bp-prerender nav a[href="/${lang}/news/"]`);
        await news.click();
        await page.locator('.bp-prerender section a').first().click();
        await page.locator('.bp-prerender article #section-1 p').first().waitFor();
        const source = page.locator('.bp-prerender #sources a').first();
        await source.waitFor();
        assert.match(await source.getAttribute('href'), /^https?:\/\//);
        await page.locator('.bp-prerender time').waitFor();
    }
});

test('legacy contact links resolve to the canonical contact page with referral parameters intact', timeout, async (t) => {
    const page = await openPage(t);
    await page.goto(`${origin}/contacts/?campaign=test`);
    await waitForUrl(page, '/en/contact/?campaign=test');
    await page.locator('#main h1').waitFor();
    assert.equal(await page.locator('link[rel="canonical"]').getAttribute('href'), 'https://bizpath.org/en/contact/');
});

test('related guide links are canonical and available before and after the app loads', timeout, async (t) => {
    const page = await openPage(t);
    const pairs = [
        ['/en/resources/market-entry-go-no-go-memo/', '/en/resources/market-entry-budget-scenarios/'],
        ['/ar/resources/assign-local-team-cover/', '/ar/resources/prepare-a-business-travel-brief/'],
        ['/tr/resources/hand-over-payroll-inputs/', '/tr/resources/record-role-and-pay-changes/']
    ];
    for (const [from, to] of pairs) {
        const response = await page.goto(origin + from);
        assert.match(await response.text(), new RegExp(`href="${to}"`));
        await page.locator(`.rd-more a[href="${to}"]`).waitFor();
    }
});

test('new localized news and guides are reachable from their listings and expose official sources', timeout, async (t) => {
    const page = await openPage(t);
    for (const lang of SITE_LOCALES) {
        const news = `/${lang}/news/eu-cbam-first-declaration-turkiye-2027/`;
        await page.goto(`${origin}/${lang}/news/?in=turkiye`);
        await page.locator(`.nv-grid a[href="${news}"]`).click();
        await waitForUrl(page, news);
        await page.locator('#main #sources a[href^="https://taxation-customs.ec.europa.eu/"]').first().waitFor();
        assert.equal(await page.locator('#main time').first().getAttribute('datetime'), NEWS_PUBLICATION_DATES['eu-cbam-first-declaration-turkiye-2027']);

        const guide = `/${lang}/resources/us-ein-for-founders-outside-the-us/`;
        await page.goto(`${origin}/${lang}/resources/`);
        await page.locator(`.rl-grid a[href="${guide}"]`).click();
        await waitForUrl(page, guide);
        await page.locator('#main #sources a[href="https://www.irs.gov/instructions/iss4"]').waitFor();
        const graph = JSON.parse(await page.locator('script[data-bp-seo="jsonld"]').textContent())['@graph'];
        const webPage = graph.find((node) => node['@type'] === 'WebPage');
        assert.deepEqual(webPage.spatialCoverage.map((country) => country.identifier), ['US']);
        assert.equal(webPage.inLanguage, lang);
    }
});

test('the expanded guide library supports search, topic filters, and paging in all languages', timeout, async (t) => {
    const page = await openPage(t, mobile);
    const queries = { en: '13-WEEK', ar: '13 أسبوعاً', tr: '13 HAFTALIK' };
    const setup = { en: 'Business setup', ar: 'تأسيس الأعمال', tr: 'Şirket kuruluşu' };
    for (const lang of SITE_LOCALES) {
        const guide = `/${lang}/resources/build-a-thirteen-week-cash-forecast/`;
        await page.goto(`${origin}/${lang}/resources/`);
        await page.locator('.rl-grid li').first().waitFor();
        assert.equal(await page.locator('.rl-grid li').count(), 12);
        await page.locator('.rl-more button').click();
        await page.locator('.rl-grid li').nth(23).waitFor();

        const search = page.getByRole('searchbox');
        await search.fill('xyzzy-no-article');
        await page.locator('.rl p[role="status"]').waitFor();
        await search.fill(queries[lang]);
        const match = page.locator(`.rl-grid a[href="${guide}"]`);
        await match.waitFor();

        await page.getByRole('button', { name: setup[lang], exact: true }).click();
        await page.locator('.rl p[role="status"]').waitFor();
        await page.locator('.rl-chip').first().click();
        await match.click();
        await waitForUrl(page, guide);
        await page.locator('#main #section-3 p').waitFor();
        assert.equal(await page.locator('#main .ba-section').count(), 3);
    }
});

test('News links to the full article library, which displays every guide and story', timeout, async (t) => {
    const page = await openPage(t, mobile);
    const total = NEWS_SLUGS.length + RESOURCE_SLUGS.length;
    const copy = {
        en: { all: 'Show all', news: 'News', articles: 'Articles' },
        ar: { all: 'اعرض الكل', news: 'الأخبار', articles: 'المقالات' },
        tr: { all: 'Tümünü göster', news: 'Haberler', articles: 'Makaleler' }
    };
    assert.ok(total > 100);
    for (const lang of SITE_LOCALES) {
        const library = `/${lang}/resources/`;
        const count = new Intl.NumberFormat(lang).format(total);
        await page.goto(`${origin}/${lang}/news/`);
        const browse = page.locator(`#main .bp-phero a[href="${library}"]`);
        assert.ok((await browse.innerText()).includes(count));
        await browse.click();
        await waitForUrl(page, library);
        await page.getByRole('button', { name: copy[lang].all, exact: true }).click();
        const links = await page.locator('.rl-feature, .rl-card').evaluateAll((items) => items.map((item) => item.getAttribute('href')));
        const expected = [
            ...RESOURCE_SLUGS.map((slug) => `/${lang}/resources/${slug}/`),
            ...NEWS_SLUGS.map((slug) => `/${lang}/news/${slug}/`)
        ];
        assert.equal(links.length, total);
        assert.deepEqual(new Set(links), new Set(expected));
        const response = await page.request.get(`${origin}${library}`);
        const html = (await response.text()).match(/<main class="bp-prerender"[^>]*>([\s\S]*?)<\/main>/)?.[1];
        assert.ok(html && expected.every((href) => html.includes(`href="${href}"`)));

        await page.getByRole('button', { name: copy[lang].news, exact: true }).click();
        await waitForUrl(page, `${library}?topic=news`);
        await page.locator('.rl-card').first().waitFor();
        assert.ok((await page.locator('.rl-card').first().getAttribute('href')).startsWith(`/${lang}/news/`));
        await page.evaluate(() => window.scrollTo(0, 0));
        await page.locator('.bp-header:not(.is-hidden) .bp-burger').click();
        await page.locator('#bp-mobile-menu').getByRole('link', { name: copy[lang].articles, exact: true }).click();
        await waitForUrl(page, library);
    }
});

test('hero and navigation can be used before the first photo and fonts finish', timeout, async (t) => {
    const page = await openPage(t, { ...mobile, reducedMotion: 'no-preference' });
    const photos = heroPhotoRequests(page);
    let release;
    const gate = new Promise((done) => (release = done));
    await page.route(/\/(?:media\/hero-kingdom-.*\.webp|fonts\/.*\.woff2)$/, async (route) => {
        await gate;
        await route.continue();
    });

    try {
        await home(page, '/en/sa/');
        await page.locator('.hh-actions a[href^="/en/contact/"]').waitFor();
        assert.equal(await page.locator('.hh-title').evaluate((el) => getComputedStyle(el).opacity), '1');
        assert.equal(await page.locator('.hh [role="combobox"]').count(), 0);
        assert.equal(await page.locator('.hsv-market [role="combobox"]').innerText(), 'Saudi Arabia');
        assert.equal(await page.locator('.hh-scene.is-active img').evaluate((img) => img.complete), false);
        const burger = page.locator('.bp-burger');
        await burger.click();
        const menu = page.locator('#bp-mobile-menu');
        await menu.waitFor();
        await expectFocused(menu.locator('.bp-mmenu__close'));
        await page.keyboard.press('Escape');
        await menu.waitFor({ state: 'hidden' });
        await expectFocused(burger);
    } finally {
        release();
    }
    await page.waitForFunction(() => document.querySelector('.hh-scene.is-active img')?.naturalWidth > 0);
    assert.equal(photos.length, 1);
    assert.match(photos[0], /hero-kingdom-portrait-/);
});

test('desktop, square and mobile homes load the matching crop with no horizontal overflow', timeout, async (t) => {
    const cases = [
        { path: '/en/uk/', options: {}, lang: 'en', dir: 'ltr', photo: /hero-london-\d+\.webp/ },
        { path: '/tr/tr/', options: { viewport: { width: 900, height: 900 } }, lang: 'tr', dir: 'ltr', photo: /hero-istanbul-portrait-/ },
        { path: '/ar/sa/', options: mobile, lang: 'ar', dir: 'rtl', photo: /hero-kingdom-portrait-/ },
        { path: '/en/bvi/', options: { ...mobile, viewport: { width: 320, height: 640 } }, lang: 'en', dir: 'ltr', photo: /hero-tortola-portrait-/ }
    ];
    for (const { path, options, lang, dir, photo } of cases) {
        const page = await openPage(t, options);
        const photos = heroPhotoRequests(page);
        await home(page, path);
        await page.waitForFunction(() => document.querySelector('.hh-scene.is-active img')?.naturalWidth > 0);
        assert.equal(await page.locator('html').getAttribute('lang'), lang);
        assert.equal(await page.locator('html').getAttribute('dir'), dir);
        assert.equal(await page.locator('head link[rel="canonical"]').getAttribute('href'), `https://bizpath.org${path}`);
        assert.equal(await page.locator('h1').count(), 1);
        assert.equal(await page.locator('.hh-actions > .bp-btn').count(), 1);
        assert.equal(await page.locator('.hh-actions > .hh-carousel a').count(), 2);
        if (path === '/en/uk/') {
            const [button, slider] = await Promise.all([
                page.locator('.hh-actions > .bp-btn').boundingBox(),
                page.locator('.hh-carousel').boundingBox()
            ]);
            assert.ok(button.x + button.width < slider.x);
            assert.ok(Math.abs(button.y + button.height / 2 - (slider.y + slider.height / 2)) < 1);
        }
        const { default: copy } = await import(`../src/site/content/${lang}.js`);
        const { jurisdiction } = MARKETS.find(({ code }) => code === path.split('/')[2]);
        assert.equal(await page.locator('.hsv-market [role="combobox"]').innerText(), copy.jurisdictions[jurisdiction].name);
        assert.ok(await page.locator('.hh-scene.is-active img').getAttribute('alt'));
        assert.deepEqual(photos, [await page.locator('.hh-scene img').evaluate((img) => new URL(img.currentSrc).pathname)], path);
        assert.match(photos[0], photo);
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), path);
    }
});

test('mobile home keeps its controls visible and content within the viewport in each language', timeout, async (t) => {
    for (const [lang, code] of [['en', 'bvi'], ['ar', 'sa'], ['tr', 'tr']]) {
        const page = await openPage(t, { ...mobile, viewport: { width: 320, height: 640 } });
        await home(page, `/${lang}/${code}/`);
        await page.evaluate(() => document.fonts.ready);

        const consent = page.locator('.bp-consent');
        const buttons = await consent.locator('button').evaluateAll((items) => items.map((item) => {
            const { top, height } = item.getBoundingClientRect();
            return { top, height };
        }));
        assert.equal(buttons.length, 2);
        assert.ok(Math.abs(buttons[0].top - buttons[1].top) < 1, `${lang} privacy actions share one row`);
        assert.ok(buttons.every(({ height }) => height >= 44));
        await page.locator('.bp-consent__decline').click();
        assert.equal(await page.locator('footer .bp-consent__settings').count(), 1);

        const fits = async (selector) => page.locator(selector).evaluateAll((items) => items.every((item) => {
            const { left, right, width } = item.getBoundingClientRect();
            return width > 0 && left >= -1 && right <= document.documentElement.clientWidth + 1;
        }));
        assert.ok(await fits('.hh-actions > *, .hsv-grid, .ha-seg__btn, .ha-tile, .hpr-tile, .hf, .bp-footer__cols > div, .bp-footer__tools'), lang);
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth === document.documentElement.clientWidth), lang);

        const tabs = page.locator('.ha-seg__btn');
        assert.equal(await tabs.count(), 3);
        assert.ok(await tabs.evaluateAll((items) => items.every((item) => item.getBoundingClientRect().height >= 44)));
        await tabs.last().click();
        assert.equal(await tabs.last().getAttribute('aria-selected'), 'true');

        const previous = page.locator('.hj-controls button').first();
        assert.equal(await previous.isDisabled(), true);
        await page.locator('.hj-controls button').last().click();
        await page.waitForFunction(() => Math.abs(document.querySelector('.hj-viewport').scrollLeft) > 20);
        await previous.and(page.locator(':enabled')).click();
        await page.waitForFunction(() => Math.abs(document.querySelector('.hj-viewport').scrollLeft) <= 2);

        const question = page.locator('.hf .bp-faq__q').first();
        await question.click();
        assert.equal(await question.getAttribute('aria-expanded'), 'true');
        await page.locator('.hf .bp-faq__a:visible').waitFor();
        assert.ok(await fits('.hf .bp-faq__a:visible'), lang);
    }
});

test('mobile first load stays within the layout-shift budget', timeout, async (t) => {
    const page = await openPage(t, { ...mobile, reducedMotion: 'no-preference' });
    await page.addInitScript(() => {
        const shifts = { first: 0, last: 0, current: 0, max: 0 };
        window.landingShifts = shifts;
        new PerformanceObserver((list) => {
            for (const entry of list.getEntries()) {
                if (entry.hadRecentInput) continue;
                if (entry.startTime - shifts.last >= 1000 || entry.startTime - shifts.first >= 5000) {
                    shifts.first = entry.startTime;
                    shifts.current = 0;
                }
                shifts.last = entry.startTime;
                shifts.current += entry.value;
                shifts.max = Math.max(shifts.max, shifts.current);
            }
        }).observe({ type: 'layout-shift', buffered: true });
    });
    await home(page, '/en/sa/');
    await page.waitForFunction(() => document.querySelector('.hh-scene.is-active img')?.naturalWidth > 0);
    await page.evaluate(async () => {
        await document.fonts.ready;
        await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
    });
    const cls = await page.evaluate(() => window.landingShifts.max);
    assert.ok(cls <= 0.1, `initial mobile CLS ${cls.toFixed(3)} exceeds 0.1`);
});

test('legacy country links, desktop menu and language switches preserve navigation and focus', timeout, async (t) => {
    const page = await openPage(t, { reducedMotion: 'no-preference' });
    await home(page, '/gb/en/?campaign=test');
    await waitForUrl(page, '/en/uk/?campaign=test');
    assert.match(await page.locator('.hh-actions a').first().getAttribute('href'), /jurisdiction=united-kingdom/);
    await page.locator('.bp-header .bp-lang__btn').press('ArrowDown');
    await expectFocused(page.locator('.bp-header .bp-lang__opt[aria-current="true"]'));
    await page.locator('.bp-header .bp-lang__opt[lang="ar"]').click();
    await waitForUrl(page, '/ar/uk/?campaign=test');
    await page.waitForFunction(() => document.documentElement.dir === 'rtl' && getComputedStyle(document.querySelector('.bp-curtain')).visibility === 'hidden');
    await expectFocused(page.locator('#main'));
    const services = page.locator('.bp-nav [aria-controls="bp-panel-services"]');
    await services.press('ArrowDown');
    const firstLink = page.locator('#bp-panel-services a').first();
    await expectFocused(firstLink);
    await page.keyboard.press('Escape');
    await expectFocused(services);
    assert.equal(await services.getAttribute('aria-expanded'), 'false');
    await page.goBack({ waitUntil: 'domcontentloaded' });
    await waitForUrl(page, '/en/uk/?campaign=test');
    await page.waitForFunction(() => document.documentElement.dir === 'ltr');
});

test('changing the services market keeps the country hero and consultation intact', timeout, async (t) => {
    const page = await openPage(t, mobile);
    const photos = heroPhotoRequests(page);
    await home(page, '/en/sa/');
    const picker = page.locator('.hsv-market [role="combobox"]');
    const heroHeading = await page.locator('.hh-title').innerText();
    assert.equal(await picker.innerText(), 'Saudi Arabia');
    await page.locator('.bp-consent__decline').click();
    await chooseOption(picker, 'Pakistan');
    assert.equal(await page.locator('.hsv-card--all').getAttribute('href'), '/en/services/?in=pakistan');
    assert.equal(await page.locator('.hh-title').innerText(), heroHeading);
    assert.match(await page.locator('.hh-actions a').first().getAttribute('href'), /jurisdiction=saudi-arabia/);
    assert.equal(await page.locator('.hh-carousel__current').innerText(), 'Saudi Arabia');
    assert.ok(photos.every((path) => /hero-kingdom-/.test(path)));
    await chooseOption(picker, 'All markets');
    assert.equal(await page.locator('.hsv-card--all').getAttribute('href'), '/en/services/');
});

test('country slides start in the visitor’s market and update the whole landing page', timeout, async (t) => {
    const page = await openPage(t, { timezoneId: 'Europe/Istanbul', reducedMotion: 'no-preference' });
    const { default: copy } = await import('../src/site/content/en.js');
    const photos = heroPhotoRequests(page);
    await home(page, '/en/?campaign=slider');
    await page.locator('.bp-consent__decline').click();
    await page.locator('.hh-scene.is-active img[src*="hero-istanbul"]').waitFor();
    assert.equal(await page.locator('.hh-carousel__current').innerText(), 'Türkiye');
    assert.equal(await page.locator('.hsv-market [role="combobox"]').innerText(), 'Türkiye');
    assert.equal(photos.length, 1, 'only the opening photograph loads initially');
    await chooseOption(page.locator('.hsv-market [role="combobox"]'), copy.servicesPage.allMarkets);

    const next = page.locator('.hh-carousel__next');
    for (const [code, photo] of [['pk', 'islamabad'], ['bvi', 'tortola'], ['sa', 'kingdom'], ['us', 'new-york'], ['uk', 'london'], ['tr', 'istanbul']]) {
        const { jurisdiction } = MARKETS.find((market) => market.code === code);
        const country = copy.jurisdictions[jurisdiction];
        // Scroll back from the services filter before focusing the hero.
        await next.scrollIntoViewIfNeeded();
        await next.press('Enter');
        await waitForUrl(page, `/en/${code}/?campaign=slider`);
        await page.locator(`.hh-scene.is-active img[src*="hero-${photo}"]`).waitFor();
        await expectFocused(next);
        assert.equal(await page.locator('.hh-carousel__current').innerText(), country.name);
        assert.ok((await page.locator('.hh-title').innerText()).includes(country.name));
        assert.equal(await page.locator('.hsv-market [role="combobox"]').innerText(), country.name);
        assert.equal(await page.locator('#home-agencies-title').textContent(), copy.home.agencies.sets[jurisdiction].title);
        assert.equal(await page.locator('.hf .bp-faq__q').first().innerText(), country.faqs[0].q);
        assert.equal(await page.locator('.hh-actions a').first().getAttribute('href'), `/en/contact/?jurisdiction=${jurisdiction}`);
        assert.equal(await page.locator('.hsv-card--all').getAttribute('href'), `/en/services/?in=${jurisdiction}`);
        assert.equal(await page.locator('head link[rel="canonical"]').getAttribute('href'), `https://bizpath.org/en/${code}/`);
    }
    await page.locator('.hh-carousel__prev').click();
    await waitForUrl(page, '/en/uk/?campaign=slider');
    await page.goBack();
    await waitForUrl(page, '/en/tr/?campaign=slider');
    assert.equal(await page.locator('.hh-carousel__current').innerText(), 'Türkiye');
});

test('market choices fit on small screens and carry through services to the consultation in every language', timeout, async (t) => {
    const page = await openPage(t, { ...mobile, viewport: { width: 320, height: 720 } });
    for (const lang of SITE_LOCALES) {
        const { default: copy } = await import(`../src/site/content/${lang}.js`);
        await home(page, `/${lang}/`);
        const consent = page.locator('.bp-consent__decline');
        if (await consent.isVisible()) await consent.click();
        const picker = page.getByRole('combobox', { name: copy.servicesPage.marketFilter, exact: true });
        assert.ok(await page.locator('.hsv-market .bp-market-select__field').evaluate((field) => {
            const { left, right, height } = field.getBoundingClientRect();
            return left >= 0 && right <= document.documentElement.clientWidth && height >= 44;
        }), 'the market filter fits without horizontal scrolling and has a full touch target');
        const country = copy.jurisdictions['united-states'].name;
        await picker.click();
        const markets = page.getByRole('listbox');
        await markets.waitFor();
        assert.equal(await markets.getByRole('option').count(), MARKETS.length + 1);
        await markets.getByRole('option', { name: country, exact: true }).click();
        assert.equal(await picker.innerText(), country);
        assert.equal(await page.locator('.hsv-grid a[href*="premium-residency"]').count(), 0);
        await page.locator('.hsv-card--all').click();
        await waitForUrl(page, `/${lang}/services/?in=united-states`);

        const filter = page.locator('.sv-market [role="combobox"]');
        await filter.waitFor();
        assert.equal(await filter.innerText(), country);
        assert.equal(await page.locator('.sv-list a[href*="premium-residency"]').count(), 0);
        await chooseOption(filter, copy.servicesPage.allMarkets);
        await waitForUrl(page, `/${lang}/services/`);
        await page.locator('.sv-list a[href*="premium-residency"]').waitFor();
        await chooseOption(filter, country);
        await waitForUrl(page, `/${lang}/services/?in=united-states`);
        await page.reload();
        await filter.waitFor();
        assert.equal(await filter.innerText(), country);

        await page.locator('.sv-list a[href*="company-formation/"]').click();
        await waitForUrl(page, `/${lang}/services/company-formation/?jurisdiction=united-states`);
        await page.locator('#main .bp-phero a[href*="/contact/"]').click();
        await waitForUrl(page, `/${lang}/contact/?service=company-formation&jurisdiction=united-states`);
        const jurisdiction = page.locator('input[name="jurisdictions"][value="united-states"]');
        await jurisdiction.waitFor({ state: 'attached' });
        assert.equal(await jurisdiction.isChecked(), true);
        assert.equal(await page.locator('input[name="services"][value="company-formation"]').isChecked(), true);
    }
});

test('landing sections, keyboard tabs, process controls and contact links work on mobile', timeout, async (t) => {
    const page = await openPage(t, mobile);
    await home(page, '/en/sa/?campaign=business-paths');
    await page.locator('.bp-consent__decline').click();
    await page.locator('.hh-path').click();
    await waitForUrl(page, '/en/sa/?campaign=business-paths#business-paths');
    await page.waitForFunction(() => {
        const { top } = document.querySelector('#business-paths').getBoundingClientRect();
        return top >= 0 && top < innerHeight / 2;
    });
    const tabs = page.locator('.ha-seg [role="tab"]');
    await tabs.first().press('ArrowRight');
    await expectFocused(tabs.nth(1));
    assert.equal(await tabs.nth(1).getAttribute('aria-selected'), 'true');
    assert.equal(await page.locator('.ha [role="tabpanel"]').getAttribute('aria-labelledby'), await tabs.nth(1).getAttribute('id'));
    await page.getByRole('heading', { name: 'Choose how to enter your next market.' }).waitFor();
    const pathContact = new URL(await page.locator('.ha-cta a').getAttribute('href'), origin);
    assert.equal(pathContact.pathname, '/en/contact/');
    assert.equal(pathContact.searchParams.get('jurisdiction'), 'saudi-arabia');
    assert.equal(pathContact.searchParams.get('service'), 'market-entry-consulting');
    assert.equal(await page.locator('.ha-row').first().getAttribute('href'), '/en/services/market-entry-consulting/?jurisdiction=saudi-arabia');
    await tabs.nth(1).press('End');
    await expectFocused(tabs.last());
    await page.getByRole('heading', { name: 'Get support after launch.' }).waitFor();

    const process = page.locator('.hp-track');
    await page.locator('.hp-paddle').last().click();
    await page.waitForFunction(() => document.querySelector('.hp-track').scrollLeft > 0);
    assert.ok(await process.locator('li').count() >= 3);
    assert.equal(await page.locator('.hj-card__img[loading="lazy"]').count(), MARKETS.length);

    for (const selector of ['.hag-more', '.hsv-grid a[href*="/services/"]', '.hj-card__link[href*="/jurisdictions/"]', '.ha-row', '.hg-library', '.hn-all', 'footer a[href*="/legal/"]']) {
        const link = page.locator(selector).first();
        const href = await link.getAttribute('href');
        assert.match(href, /^\/en\//, selector);
        const response = await page.request.get(`${origin}${href}`);
        assert.ok(response.ok(), href);
        assert.match(await response.text(), /<link rel="canonical"/, href);
    }
    assert.ok(await page.locator('a[href^="https://wa.me/"]').count());
    assert.ok(await page.locator('footer a[href^="mailto:"]').count());
    await page.locator('.hsv-card--all').click();
    await waitForUrl(page, '/en/services/?in=saudi-arabia');
    await page.locator('#main h1').waitFor();
});

test('Arabic and English mirror mobile navigation and directional controls', timeout, async (t) => {
    const page = await openPage(t, { ...mobile, viewport: { width: 320, height: 720 } });
    await home(page, '/en/sa/?campaign=direction');
    await page.locator('.bp-consent__decline').click();

    for (const [lang, target, direction] of [['en', 'ar', 1], ['ar', 'en', -1]]) {
        assert.equal(await page.locator('html').getAttribute('lang'), lang);
        assert.equal(await page.locator('html').getAttribute('dir'), direction === 1 ? 'ltr' : 'rtl');
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
        assert.equal(await page.locator('.hsv-market [role="combobox"]').evaluate((el) => getComputedStyle(el).direction), direction === 1 ? 'ltr' : 'rtl');
        const buttonArrow = page.locator('.hh-actions .bp-btn__icon').first();
        assert.equal(await buttonArrow.evaluate((arrow) => new DOMMatrixReadOnly(getComputedStyle(arrow).transform).a), direction);

        const tabs = page.locator('.ha-seg [role="tab"]');
        await tabs.first().press(direction === 1 ? 'ArrowRight' : 'ArrowLeft');
        await expectFocused(tabs.nth(1));
        assert.equal(await tabs.nth(1).getAttribute('aria-selected'), 'true');
        await tabs.nth(1).press(direction === 1 ? 'ArrowLeft' : 'ArrowRight');
        await expectFocused(tabs.first());

        const next = page.locator('.hp-paddle').last();
        const previous = page.locator('.hp-paddle').first();
        assert.equal(await previous.isDisabled(), true);
        await next.click();
        await page.waitForFunction((sign) => sign * document.querySelector('.hp-track').scrollLeft > 4, direction);
        await previous.click();
        await page.waitForFunction(() => Math.abs(document.querySelector('.hp-track').scrollLeft) <= 2);

        await page.evaluate(() => window.scrollTo(0, 0));
        await page.locator('.bp-header:not(.is-hidden) .bp-burger').click();
        const menu = page.locator('#bp-mobile-menu');
        const language = menu.locator('.bp-lang__btn');
        await language.press('ArrowDown');
        const active = menu.locator('.bp-lang__opt[aria-current="true"]');
        await expectFocused(active);
        const languageMenu = menu.locator('.bp-lang__menu');
        assert.ok(await languageMenu.evaluate((element) => {
            const { left, right, top } = element.getBoundingClientRect();
            return left >= 0 && right <= innerWidth && top >= 0;
        }), 'the language options fit inside the narrow viewport');
        await active.press('Escape');
        await expectFocused(language);
        await menu.waitFor({ state: 'visible' });

        await language.press('ArrowDown');
        await menu.locator(`.bp-lang__opt[lang="${target}"]`).click();
        await waitForUrl(page, `/${target}/sa/?campaign=direction`);
        await menu.waitFor({ state: 'hidden' });
        await page.waitForFunction((code) => document.documentElement.lang === code, target);
    }
});

test('Arabic consultation keeps phone and email LTR and follows the language typed in text fields', timeout, async (t) => {
    const page = await openPage(t, mobile);
    await page.goto(`${origin}/ar/contact/?jurisdiction=saudi-arabia&service=company-formation`);
    await page.locator('.bp-consent__decline').click();
    await page.locator('.bf-step button[type="submit"]').click();
    const form = page.locator('.bf-step');
    const direction = (input) => input.evaluate((element) => getComputedStyle(element).direction);
    for (const field of ['phone', 'email']) {
        assert.equal(await direction(form.locator(`[name="${field}"]`)), 'ltr');
    }
    for (const field of ['name', 'company', 'message']) {
        const input = form.locator(`[name="${field}"]`);
        await input.fill('شركة BizPath');
        assert.equal(await direction(input), 'rtl');
        await input.fill('BizPath شركة');
        assert.equal(await direction(input), 'ltr');
    }
});

test('analytics stays off until consent, records the current page and honors withdrawal', timeout, async (t) => {
    const page = await openPage(t);
    const trackers = [];
    page.on('request', (request) => {
        if (/googletagmanager\.com|clarity\.ms/.test(request.url())) trackers.push(request.url());
    });
    await home(page);
    await page.locator('.bp-consent__decline').click();
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.locator('.bp-consent__settings').waitFor();
    assert.deepEqual(trackers, []);

    await page.locator('.bp-consent__settings').click();
    await page.locator('.bp-consent__accept').click();
    await page.waitForFunction(() => document.querySelectorAll('script[src*="googletagmanager.com"], script[src*="clarity.ms"]').length === 2);
    assert.equal(trackers.length, 2);
    assert.deepEqual(await page.evaluate(() => window.dataLayer.filter((item) => item.event === 'page_view').map((item) => item.page_path)), ['/en/']);
    assert.equal(await page.evaluate(() => window.clarity.q.at(-1)[1].analytics_Storage), 'granted');

    await page.locator('.bp-consent__settings').click();
    await page.locator('.bp-consent__decline').click();
    assert.deepEqual(
        await page.evaluate(() => window.clarity.q.slice(-2).map((entry) => [entry[0], entry[1]?.analytics_Storage])),
        [['consentv2', 'denied'], ['stop', undefined]]
    );
    await page.locator('.hsv-card--all').click();
    await waitForUrl(page, '/en/services/?in=saudi-arabia');
    assert.equal(await page.evaluate(() => window.dataLayer.filter((item) => item.event === 'page_view').length), 1);

    await page.locator('.bp-consent__settings').click();
    await page.locator('.bp-consent__accept').click();
    assert.deepEqual(await page.evaluate(() => window.clarity.q.slice(-2).map((entry) => entry[0])), ['start', 'consentv2']);
    assert.equal(await page.evaluate(() => window.dataLayer.filter((item) => item.event === 'page_view').at(-1).page_path), '/en/services/?in=saudi-arabia');
    await page.locator('.bp-consent__settings').click();
    await page.locator('.bp-consent__decline').click();
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.locator('.bp-consent__settings').waitFor();
    assert.equal(trackers.length, 2, 'withdrawal persists across reload');
});

async function fillInquiry(page) {
    await home(page, '/en/uk/');
    await page.locator('.bp-consent__decline').click();
    await page.locator('.hh-actions a').first().click();
    await waitForUrl(page, '/en/contact/?jurisdiction=united-kingdom');
    await page.locator('.bf-step label').filter({ hasText: 'United Kingdom' }).locator('input:checked').waitFor({ state: 'attached' });
    await page.locator('.bf-step button[type="submit"]').click();
    const form = page.locator('.bf-step');
    await form.locator('[name="name"]').fill('Landing Test');
    await form.locator('[name="email"]').fill('landing@example.test');
    await form.locator('[name="phone"]').fill('+1 202 555 0194');
    await chooseOption(form.locator('[name="country"]'), 'United Kingdom');
    await form.locator('[name="consent"]').press('Space');
    return form.locator('button[type="submit"]');
}

test('immigration navigation and consultation carry the selected country through to the enquiry', timeout, async (t) => {
    const page = await openPage(t);
    const payloads = [];
    await page.route('**/api/inquiries', (route) => {
        payloads.push(route.request().postDataJSON());
        return route.fulfill({ status: 201, json: { reference: 'BP-IMMIGRATION' } });
    });
    await page.route('https://app.cal.com/embed/embed.js', (route) => route.abort());
    await home(page);
    await page.locator('.bp-consent__decline').click();
    assert.equal(await page.locator('#main .him__tile').count(), 5);
    await page.locator('.bp-nav [aria-controls="bp-panel-immigration"]').click();
    await page.locator('#bp-panel-immigration a[href="/en/immigration/"]').click();
    await waitForUrl(page, '/en/immigration/');
    assert.equal(await page.locator('#main .im-cards a').count(), 5);
    await page.locator('#main .im-cards a[href="/en/immigration/canada/"]').click();
    await waitForUrl(page, '/en/immigration/canada/');
    assert.ok(await page.locator('#main .im-route').count() >= 6);
    assert.equal(await page.locator('#main .im-sources a').count(), 6);
    await page.locator('#main a[href="https://www.canada.ca/en/services/immigration-citizenship.html"]').waitFor();
    await page.locator('#main a[href="/en/contact/?immigration=canada"]').first().click();
    await waitForUrl(page, '/en/contact/?immigration=canada');
    await page.locator('.bf-step .bf-intro').filter({ hasText: 'Canada immigration' }).waitFor();
    await page.locator('.bf-step button[type="submit"]').click();
    const form = page.locator('.bf-step');
    await form.locator('[name="name"]').fill('Landing Test');
    await form.locator('[name="email"]').fill('landing@example.test');
    await form.locator('[name="phone"]').fill('+1 202 555 0194');
    await chooseOption(form.locator('[name="country"]'), 'United Kingdom');
    await form.locator('[name="message"]').fill('Planning a work assignment.');
    await form.locator('[name="consent"]').press('Space');
    await form.locator('button[type="submit"]').click();
    await page.locator('.bc-fallback a').waitFor();
    assert.equal(payloads[0].message, 'Canada immigration\n\nPlanning a work assignment.');
    assert.deepEqual(payloads[0].jurisdictions, []);
});

test('consultation validates input, retries a failed save and offers a prefilled booking fallback', timeout, async (t) => {
    const page = await openPage(t, mobile);
    const payloads = [];
    await page.route('**/api/inquiries', (route) => {
        payloads.push(route.request().postDataJSON());
        return route.fulfill(payloads.length === 1 ? { status: 500, json: {} } : { status: 201, json: { reference: 'BP-TEST42' } });
    });
    await page.route('https://app.cal.com/embed/embed.js', (route) => route.abort());
    const submit = await fillInquiry(page);
    const email = page.locator('.bf-step [name="email"]');
    await email.fill('invalid');
    await submit.click();
    await expectFocused(email);
    assert.equal(await email.getAttribute('aria-invalid'), 'true');
    assert.equal(payloads.length, 0);

    await email.fill('landing@example.test');
    await submit.click();
    await page.locator('.bf-banner[role="alert"]').waitFor();
    await submit.click();
    const fallback = page.locator('.bc-fallback a');
    await fallback.waitFor();
    assert.equal(payloads.length, 2);
    assert.deepEqual(payloads[1].jurisdictions, ['united-kingdom']);
    assert.equal(payloads[1].locale, 'en');
    const link = new URL(await fallback.getAttribute('href'));
    assert.equal(link.hostname, 'cal.com');
    assert.equal(link.searchParams.get('email'), 'landing@example.test');
    assert.equal(link.searchParams.get('metadata[reference]'), 'BP-TEST42');
    await page.locator('.bf-step button').filter({ hasText: /skip|later/i }).click();
    await expectFocused(page.locator('.bf-success h3'));
    assert.match(await page.locator('.bf-success').innerText(), /BP-TEST42/);
});

test('booking embed receives the saved lead reference and shows a confirmation', timeout, async (t) => {
    const page = await openPage(t);
    await page.route('**/api/inquiries', (route) => route.fulfill({ status: 201, json: { reference: 'BP-BOOKED' } }));
    await page.route('https://app.cal.com/embed/embed.js', (route) =>
        route.fulfill({
            contentType: 'text/javascript',
            body: `
                const commands = window.Cal.ns['bizpath-consultation'].q;
                const [, inline] = commands.find(([action]) => action === 'inline');
                const handlers = Object.fromEntries(commands.filter(([action]) => action === 'on').map(([, event]) => [event.action, event.callback]));
                const button = document.createElement('button');
                button.type = 'button';
                button.textContent = 'Finish test booking';
                button.dataset.reference = inline.config['metadata[reference]'];
                button.onclick = () => {
                    const detail = { data: { startTime: '2026-12-10T13:00:00Z', uid: 'test-booking' } };
                    handlers.bookingSuccessfulV2({ detail });
                    handlers.bookingSuccessful({ detail });
                };
                inline.elementOrSelector.append(button);
                handlers.linkReady();
            `
        })
    );
    await (await fillInquiry(page)).click();
    const complete = page.getByRole('button', { name: 'Finish test booking' });
    await complete.waitFor();
    assert.equal(await complete.getAttribute('data-reference'), 'BP-BOOKED');
    await complete.click();
    await expectFocused(page.locator('.bf-success h3'));
    assert.match(await page.locator('.bf-success').innerText(), /December|Dec/);
});
