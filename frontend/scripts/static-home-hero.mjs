// A static copy of the home hero (src/site/sections/home/HomeHero.vue) written into each home
// page's HTML, so the headline and photograph paint from the HTML itself instead of waiting for
// the whole app to download and mount. src/site/main.js keeps it over the app's own hero until
// that hero shows the same photograph, then fades it out.
//
// Keep the markup and styles in step with HomeHero.vue (and the header bar with SiteHeader.vue):
// the two are on screen together for a moment, so they should match.
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { HERO_SCENES, JURISDICTIONS, marketHomeCopy } from '../src/site/config.js';
import { MARKETS, marketHomePath, sitePath } from '../src/site/slugs.js';

const root = resolve(import.meta.dirname, '..');
const FONTS_CSS = readFileSync(resolve(root, 'src/site/styles/fonts.css'), 'utf8');

const escape = (value = '') =>
    String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const plain = (value = '') => String(value).replace(/\*(.+?)\*/g, '$1');
/** The hero headline, its *accent* set in the serif as accent() in src/site/i18n.js does. */
const accent = (value = '') => escape(value).replace(/\*(.+?)\*/g, '<em class="bpb-accent">$1</em>');
const codeOf = (slug) => MARKETS.find((market) => market.jurisdiction === slug).code;
/** The region key index.html's head script detects (data-boot-region): the ISO code in lower case. */
const regionOf = (slug) => JURISDICTIONS.find((j) => j.slug === slug).iso.toLowerCase();

const ARROW = '<svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true"><path d="M2.5 9h12.2M10 4.2 14.8 9 10 13.8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const PREV = '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="m10 3-5 5 5 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const NEXT = '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="m6 3 5 5-5 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';

/** The faces the hero copy is set in, per element (as the styles below set them), to wait for. */
const COPY_FONTS = {
    latin: [['h1', '600 16px Inter'], ['h1 em', 'italic 400 16px "Instrument Serif"'], ['.bpb-eyebrow', '600 16px Inter'], ['.bpb-lead', '400 16px Inter'], ['.bpb-btn', '600 16px Inter']],
    ar: [['h1', '700 16px "IBM Plex Sans Arabic", Inter'], ['.bpb-eyebrow', '600 16px "IBM Plex Sans Arabic", Inter'], ['.bpb-lead', '400 16px "IBM Plex Sans Arabic", Inter'], ['.bpb-btn', '600 16px "IBM Plex Sans Arabic", Inter']]
};

/** What the hero shows for one market (a jurisdiction slug), or for none: the copy HomeHero computes. */
function heroVariant(c, lang, slug) {
    const n = JURISDICTIONS.length;
    // HomeHero opens on the market's scene, or on the first one when there is no market.
    const index = slug ? JURISDICTIONS.findIndex((j) => j.slug === slug) : 0;
    const jurisdiction = JURISDICTIONS[index];
    const scene = HERO_SCENES[jurisdiction.slug];
    const copy = slug ? marketHomeCopy(c, slug) : null;
    const hero = c.home.hero;
    const adjacent = (offset, label) => {
        const i = slug ? (index + offset + n) % n : offset > 0 ? 0 : n - 1;
        const other = JURISDICTIONS[i].slug;
        return { href: marketHomePath(codeOf(other), lang), label: label.replace('{country}', c.jurisdictions[other].name) };
    };
    return {
        country: jurisdiction.accent,
        pos: [scene.ltr, scene.rtl],
        wide: { src: scene.src, srcset: scene.srcset, sizes: scene.sizes, width: scene.width, height: scene.height },
        tall: scene.portrait,
        eyebrow: copy ? copy.eyebrow : hero.eyebrow,
        title: accent(copy ? copy.heading : hero.title),
        lead: slug ? plain(c.jurisdictions[slug].chosenFor) : hero.lead,
        cta: slug ? `${sitePath(lang, 'contact')}?jurisdiction=${slug}` : sitePath(lang, 'contact'),
        prev: adjacent(-1, hero.previousMarket),
        next: adjacent(1, hero.nextMarket),
        current: slug ? c.jurisdictions[slug].name : c.servicesPage.allMarkets
    };
}

/**
 * The hero for a home page. A country home (`market` set) always shows that market. A language
 * home shows the visitor's market, which only the browser knows. A small inline script after the
 * markup fills in the photograph, and on a language home the copy, from the variants embedded in
 * it, choosing the market the way the app does (see data-boot-region in index.html).
 */
export function renderStaticHero({ lang, c, market, logo }) {
    const variant = heroVariant(c, lang, market || null);
    const v = variant;
    // The photograph's sources are set by the script below, never written into the HTML: the
    // preload scanner would pick a candidate before the page has its viewport (a larger file than
    // the hero shows), on top of the one index.html preloads. The script picks the preloaded one.
    const photo = `<source media="${v.tall.media}" width="${v.tall.width}" height="${v.tall.height}" data-bpb="tall" /><img alt="" width="${v.wide.width}" height="${v.wide.height}" fetchpriority="high" data-bpb="wide" />`;
    const home = market ? marketHomePath(codeOf(market), lang) : sitePath(lang);
    const markup = `<div id="bp-boot" class="bpb is-waiting" style="--country:${v.country}">
        <div class="bpb-bar"><div class="bpb-container"><a class="bpb-logo" href="${home}" aria-label="${escape(c.ui.homeLabel)}"><img src="${logo[360]}" srcset="${logo[180]} 180w, ${logo[360]} 360w, ${logo[720]} 720w" sizes="153px" width="153" height="28" alt="BizPath" /></a></div></div>
        <section class="bpb-hero">
            <div class="bpb-scene" aria-hidden="true">
                <picture class="bpb-photo" style="--pos-ltr:${v.pos[0]};--pos-rtl:${v.pos[1]}" data-bpb="photo">${photo}</picture>
                <span class="bpb-glow"></span><span class="bpb-shade"></span>
            </div>
            <div class="bpb-container bpb-body">
                <div class="bpb-copy">
                    <p class="bpb-eyebrow"><i aria-hidden="true"></i><span data-bpb="eyebrow">${escape(v.eyebrow)}</span></p>
                    <h1>${v.title}</h1>
                    <p class="bpb-lead" data-bpb="lead">${escape(v.lead)}</p>
                    <div class="bpb-actions">
                        <a class="bpb-btn" href="${v.cta}" data-bpb="cta"><span>${escape(c.cta.book)}</span><span class="bpb-btn__icon">${ARROW}</span></a>
                        <nav class="bpb-carousel" aria-label="${escape(c.home.hero.markets)}">
                            <a href="${v.prev.href}" aria-label="${escape(v.prev.label)}" data-bpb="prev">${PREV}</a>
                            <span data-bpb="current">${escape(v.current)}</span>
                            <a href="${v.next.href}" aria-label="${escape(v.next.label)}" data-bpb="next">${NEXT}</a>
                        </nav>
                        <a class="bpb-path" href="#business-paths">${escape(c.home.hero.explore)}
                            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 3v9m-4-4 4 4 4-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    </div>`;

    // A country home shows its own market whoever visits; a language home, the visitor's.
    const variants = { '': variant };
    if (!market) for (const { slug } of JURISDICTIONS) variants[regionOf(slug)] = heroVariant(c, lang, slug);
    const data = JSON.stringify(variants).replace(/</g, '\\u003c');
    return `${markup}
    <script>
        (function (all, fonts) {
            var d = document, boot = d.getElementById('bp-boot');
            var v = all[d.documentElement.getAttribute('data-boot-region') || ''] || all[''];
            var q = function (k) { return boot.querySelector('[data-bpb="' + k + '"]'); };
            var link = function (k, l) { var a = q(k); a.href = l.href; a.setAttribute('aria-label', l.label); };
            boot.style.setProperty('--country', v.country);
            q('photo').style.setProperty('--pos-ltr', v.pos[0]);
            q('photo').style.setProperty('--pos-rtl', v.pos[1]);
            var tall = q('tall'), wide = q('wide');
            tall.sizes = v.tall.sizes; tall.srcset = v.tall.srcset;
            wide.sizes = v.wide.sizes; wide.srcset = v.wide.srcset; wide.src = v.wide.src;
            q('eyebrow').textContent = v.eyebrow;
            boot.querySelector('h1').innerHTML = v.title;
            q('lead').textContent = v.lead;
            q('cta').href = v.cta;
            link('prev', v.prev);
            link('next', v.next);
            q('current').textContent = v.current;
            // Show the copy once its own fonts are in, so it first paints at its final size: the
            // app's hero takes over at that size without a jump (and without a later, larger paint).
            var show = function () { boot.classList.remove('is-waiting'); };
            try {
                Promise.race([
                    Promise.all(fonts.map(function (f) { return d.fonts.load(f[1], boot.querySelector(f[0]).textContent); })),
                    new Promise(function (done) { setTimeout(done, 2500); })
                ]).then(show, show);
            } catch (e) { show(); }
        })(${data}, ${JSON.stringify(COPY_FONTS[lang === 'ar' ? 'ar' : 'latin'])});
    </script>`;
}

/**
 * Styles for the static hero, inlined in the head of home pages: the app's stylesheet arrives with
 * its code. Values are HomeHero.vue's and site.css's, resolved (it cannot rely on their variables).
 * The fallback face is Arial resized to Inter's metrics, so the headline barely moves when Inter
 * arrives.
 */
export const STATIC_HERO_CSS = `${FONTS_CSS}
@font-face { font-family: 'BP Inter Fallback'; src: local('Arial'), local('Helvetica'), local('Liberation Sans'); ascent-override: 90.44%; descent-override: 22.52%; line-gap-override: 0%; size-adjust: 107.12%; }
.bpb { --bpb-gutter: clamp(20px, 5vw, 64px); --bpb-dir: 1; position: relative; z-index: 0; color: #f6f3ec; font-family: 'Inter', 'BP Inter Fallback', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, Arial, sans-serif; font-size: 1.0625rem; line-height: 1.6; font-optical-sizing: auto; -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; text-rendering: optimizeLegibility; }
html[dir='rtl'] .bpb { --bpb-dir: -1; }
html[lang='ar'] .bpb { font-family: 'IBM Plex Sans Arabic', 'Inter', 'BP Inter Fallback', ui-sans-serif, system-ui, 'Segoe UI', Tahoma, sans-serif; line-height: 1.85; }
.bpb *, .bpb *::before, .bpb *::after { box-sizing: border-box; }
.bpb a { color: inherit; text-decoration: none; }
.bpb svg { display: block; }
.bpb-container { width: 100%; max-width: calc(1320px + 2 * var(--bpb-gutter)); margin-inline: auto; padding-inline: var(--bpb-gutter); }
.bpb-bar { position: absolute; inset: 0 0 auto; z-index: 2; }
.bpb-bar::after { content: ''; position: absolute; inset: 0; height: 116px; z-index: -1; background: linear-gradient(180deg, rgba(2, 26, 20, 0.55), transparent); pointer-events: none; }
.bpb-bar .bpb-container { display: flex; align-items: center; height: 76px; }
.bpb-logo { flex: none; display: inline-flex; padding: 6px 0; }
.bpb-logo img { display: block; width: auto; height: 28px; max-width: none; }
.bpb-hero { position: relative; isolation: isolate; min-height: 100svh; display: grid; grid-template-columns: minmax(0, 1fr); grid-template-rows: 1fr; overflow: hidden; background: #021a14; }
.bpb-scene { position: absolute; inset: 0; z-index: -1; overflow: hidden; background: #021a14; }
.bpb-photo { position: absolute; inset: 0; }
.bpb-photo img { display: block; width: 100%; height: 100%; max-width: none; object-fit: cover; object-position: var(--pos-ltr, 0% 40%); }
html[dir='rtl'] .bpb-photo img { object-position: var(--pos-rtl, 49% 40%); }
@media (max-aspect-ratio: 1/1) { .bpb-photo img, html[dir='rtl'] .bpb-photo img { object-position: 50% 15%; } }
.bpb-glow { position: absolute; top: -26%; inset-inline-end: -16%; width: min(70vw, 1100px); aspect-ratio: 1; pointer-events: none; background: radial-gradient(circle, color-mix(in srgb, var(--country) 52%, transparent), color-mix(in srgb, var(--country) 22%, transparent) 34%, transparent 68%); }
.bpb-shade { position: absolute; inset: 0; --side: 90deg; background: linear-gradient(180deg, rgba(2, 26, 20, 0.55) 0%, rgba(2, 26, 20, 0) 24%, rgba(2, 26, 20, 0.2) 55%, rgba(2, 26, 20, 0.95) 100%), linear-gradient(var(--side), rgba(2, 26, 20, 0.9) 0%, rgba(2, 26, 20, 0.62) 34%, rgba(2, 26, 20, 0.12) 66%, rgba(2, 26, 20, 0) 100%); }
.bpb-shade::after { content: ''; position: absolute; inset: 0; background: radial-gradient(120% 90% at 60% 45%, transparent 55%, rgba(1, 14, 11, 0.45) 100%); }
html[dir='rtl'] .bpb-shade { --side: 270deg; }
.bpb-body { position: relative; z-index: 1; align-self: end; display: grid; grid-template-columns: minmax(0, 1fr); align-items: end; padding-top: 148px; padding-bottom: clamp(44px, 5.5vw, 80px); }
.bpb-copy { display: grid; justify-items: start; }
.bpb-eyebrow { display: inline-flex; align-items: center; gap: 14px; margin: 0 0 clamp(18px, 1.8vw, 24px); font-size: 0.75rem; font-weight: 600; letter-spacing: 0.16em; text-transform: uppercase; color: #c89b48; }
.bpb-eyebrow i { flex: none; width: 40px; height: 1px; background: var(--country, currentColor); }
@media (max-width: 480px) { .bpb-eyebrow { font-size: 0.68rem; letter-spacing: 0.14em; gap: 12px; } }
html[lang='ar'] .bpb-eyebrow { letter-spacing: 0; text-transform: none; font-size: 0.9375rem; }
.bpb h1, .bpb .bpb-title { margin: 0; max-width: 15ch; font-size: clamp(2.5rem, 5.2vw, 5rem); font-weight: 600; line-height: 1.05; letter-spacing: -0.03em; color: #f6f3ec; text-shadow: 0 2px 28px rgba(1, 14, 11, 0.28); text-wrap: balance; font-kerning: normal; }
.bpb-accent { font-family: 'Instrument Serif', 'Iowan Old Style', 'Palatino Linotype', Georgia, serif; font-style: italic; font-weight: 400; color: #ddbe82; text-shadow: none; font-size: 1.07em; letter-spacing: -0.01em; padding-inline-end: 0.04em; }
html[lang='ar'] .bpb h1, html[lang='ar'] .bpb .bpb-title { max-width: min(100%, 38rem); font-size: clamp(2rem, 4.6vw, 4.5rem); font-weight: 700; line-height: 1.3; letter-spacing: 0; }
html[lang='ar'] .bpb-accent { font-family: inherit; font-size: 1em; font-style: normal; font-weight: inherit; letter-spacing: 0; padding: 0; }
.bpb-lead { margin: clamp(20px, 2vw, 28px) 0 0; max-width: 33rem; font-size: clamp(1.0625rem, 1.3vw, 1.3125rem); font-weight: 400; line-height: 1.45; letter-spacing: -0.012em; color: rgba(246, 243, 236, 0.78); text-shadow: 0 1px 18px rgba(1, 14, 11, 0.3); text-wrap: pretty; }
html[lang='ar'] .bpb-lead { max-width: 36rem; line-height: 1.8; letter-spacing: 0; }
.bpb-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 16px; margin-top: clamp(28px, 2.8vw, 40px); }
.bpb .bpb-btn { display: inline-flex; align-items: center; justify-content: center; gap: 12px; height: 54px; padding-inline: 26px 22px; border: 1px solid transparent; border-radius: 999px; background: #c89b48; color: #0f1512; font-size: 0.98rem; font-weight: 600; letter-spacing: -0.005em; white-space: nowrap; overflow: hidden; }
.bpb-btn__icon { flex: none; display: inline-flex; width: 18px; height: 18px; transform: scaleX(var(--bpb-dir)); }
.bpb-carousel { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; align-items: center; gap: 4px; max-inline-size: 100%; padding: 3px; border: 1px solid rgba(246, 243, 236, 0.14); border-radius: 999px; background: rgba(2, 26, 20, 0.5); }
.bpb-carousel a { display: grid; place-items: center; inline-size: 44px; block-size: 44px; border-radius: 50%; }
.bpb-carousel svg { transform: scaleX(var(--bpb-dir)); }
.bpb-carousel span { padding-inline: 6px; font-size: 0.9rem; font-weight: 600; line-height: 1.3; text-align: center; }
.bpb .bpb-path { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 44px; padding-inline: 10px; color: #f6f3ec; font-size: 0.9rem; font-weight: 600; text-align: center; }
.bpb-path svg { flex: none; color: #ddbe82; }
.bpb .bpb-path:hover { color: #ddbe82; }
@media (max-width: 579px) {
    .bpb-body { padding-top: 104px; padding-bottom: max(24px, env(safe-area-inset-bottom)); }
    .bpb h1, .bpb .bpb-title { max-width: 100%; font-size: clamp(2rem, 9.5vw, 2.75rem); }
    html[lang='ar'] .bpb h1, html[lang='ar'] .bpb .bpb-title { font-size: clamp(1.875rem, 8vw, 2.5rem); }
    .bpb-lead { margin-top: 16px; }
    .bpb-actions { display: grid; grid-template-columns: minmax(0, 1fr); width: 100%; margin-top: 20px; gap: 10px; }
    .bpb .bpb-btn { height: auto; min-height: 48px; padding-block: 10px; white-space: normal; text-align: center; }
    .bpb-carousel, .bpb-path { justify-self: center; }
}
@media (max-width: 1023px) {
    .bpb-shade { background: linear-gradient(180deg, rgba(2, 26, 20, 0.55) 0%, rgba(2, 26, 20, 0.2) 20%, rgba(2, 26, 20, 0.62) 42%, rgba(2, 26, 20, 0.88) 64%, rgba(2, 26, 20, 0.97) 100%); }
    .bpb-glow { top: -10%; inset-inline-end: -25%; width: 120vw; }
}
@media (min-width: 1024px) and (max-height: 760px) {
    .bpb-body { padding-top: 116px; padding-bottom: 36px; }
    .bpb h1, .bpb .bpb-title { font-size: clamp(2.5rem, 4.6vw, 4.25rem); }
    html[lang='ar'] .bpb h1, html[lang='ar'] .bpb .bpb-title { font-size: clamp(2.25rem, 4.1vw, 3.75rem); }
}
/* Until its fonts are in (scripted above; the animation shows it anyway after 3s). */
.bpb.is-waiting .bpb-copy { visibility: hidden; animation: bpb-show 0s 3s forwards; }
@keyframes bpb-show { to { visibility: visible; } }
.bpb.is-lifted { position: absolute; inset: 0 0 auto; z-index: 45; pointer-events: none; }
.bpb.is-lifted .bpb-bar { display: none; }
.bpb.is-leaving { opacity: 0; }
@media (prefers-reduced-motion: no-preference) { .bpb.is-leaving { transition: opacity 0.45s cubic-bezier(0.16, 1, 0.3, 1); } }
`;
