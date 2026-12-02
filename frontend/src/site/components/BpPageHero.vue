<script setup>
// Page header for every page except home, animated in the home hero's sequence (HomeHero.vue):
//   1. the background photograph (if any) settles from a slight zoom
//   2. the eyebrow's rule draws and its label slides in
//   3. headline lines rise into place; a gold brushstroke then underlines the accent word
//   4. the BizPath mark grows across the hero behind two points of light (BpHeroMark)
//   5. lead, actions and the aside follow
// On client-side navigation the page mounts behind SiteApp's curtain, so the sequence starts as
// the curtain lifts (bp:page-enter); on a first load it starts once fonts are ready.
// Reduced motion shows the finished state.
import { onBeforeUnmount, onMounted, ref } from 'vue';
import { accent, useSite } from '../i18n';
import { fontsReady, gsap, reducedMotion, SplitText } from '../motion';
import BpBreadcrumbs from './BpBreadcrumbs.vue';
import BpHeroMark from './BpHeroMark.vue';

defineProps({
    eyebrow: { type: String, default: '' },
    title: { type: String, required: true },
    lead: { type: String, default: '' },
    crumbs: { type: Array, default: () => [] },
    image: { type: Object, default: null },
    imageAlt: { type: String, default: '' },
    /** Leave out the drawn BizPath mark (for heroes whose aside is already a visual, like the globe). */
    hidePathLines: Boolean,
    compact: { type: Boolean, default: false },
    /** A jurisdiction's accent colour for the eyebrow rule (config JURISDICTIONS[].accent). */
    countryAccent: { type: String, default: '' }
});

const { isRtl } = useSite();
const root = ref(null);
const titleEl = ref(null);
const logo = ref(null);
const still = reducedMotion();
const drawn = ref(still);

let ctx;
let split;

/** Resolves when the page is on screen: at once on a first load, or as the curtain starts to lift. */
function onScreen() {
    const curtain = document.querySelector('.bp-curtain');
    if (!curtain || getComputedStyle(curtain).visibility !== 'visible') return Promise.resolve(0.1);
    return new Promise((resolve) => {
        const done = () => {
            window.removeEventListener('bp:page-enter', done);
            clearTimeout(fallback);
            resolve(0.2);
        };
        const fallback = setTimeout(done, 1600);
        window.addEventListener('bp:page-enter', done);
    });
}

function play(delay) {
    const q = gsap.utils.selector(root.value);
    // Masked line reveal; the split is reverted afterwards so the heading is plain text again.
    // SplitText 3.13 starts a new line at any word whose box top is lower than the previous one's
    // and that is no further right — in right-to-left text, any lower word at all. The accent's
    // padded paint box and its smaller type sit at a different top from the words around it, which
    // broke Arabic headlines in two. While measuring, it is a bare inline-block aligned to the
    // line top, so on any line every box shares one top.
    titleEl.value.classList.add('is-measuring');
    // One-word class: SplitText names each line's mask wrapper `<class>-mask` (styled below).
    split = SplitText.create(titleEl.value, { type: 'lines', mask: 'lines', linesClass: 'pheroline' });
    titleEl.value.classList.replace('is-measuring', 'is-split');
    gsap.set(split.lines, { yPercent: 120 });
    gsap.set(titleEl.value, { opacity: 1 });
    // As on the home page, the mark starts growing a beat before the headline.
    logo.value?.play(delay + 0.15);

    gsap.timeline({ delay })
        .to(q('.bp-phero__media'), { scale: 1, duration: 2.55, ease: 'power3.out', clearProps: 'transform' }, 0)
        .to(q('.bp-phero__crumbs'), { opacity: 1, y: 0, duration: 0.9, ease: 'expo.out' }, 0.15)
        .to(q('.bp-phero__rule'), { scaleX: 1, duration: 0.8, ease: 'expo.out' }, 0.3)
        .to(q('.bp-phero__eyebrow span'), { opacity: 1, x: 0, duration: 0.8, ease: 'expo.out' }, 0.41)
        .to(
            split.lines,
            {
                yPercent: 0,
                duration: 1.3,
                ease: 'expo.out',
                stagger: 0.12,
                onComplete: () => {
                    titleEl.value?.classList.remove('is-split');
                    split?.revert();
                    split = null;
                    drawn.value = true;
                }
            },
            0.47
        )
        .to(q('[data-in]'), { opacity: 1, y: 0, duration: 1.05, ease: 'expo.out', stagger: 0.14 }, 0.97);
}

onMounted(() => {
    if (still) return;
    const q = gsap.utils.selector(root.value);

    // Start states, applied before the first paint.
    ctx = gsap.context(() => {
        gsap.set(titleEl.value, { opacity: 0 });
        gsap.set(q('.bp-phero__media'), { scale: 1.11 });
        gsap.set(q('.bp-phero__crumbs'), { opacity: 0, y: 12 });
        gsap.set(q('.bp-phero__rule'), { scaleX: 0 });
        gsap.set(q('.bp-phero__eyebrow span'), { opacity: 0, x: isRtl.value ? 12 : -12 });
        gsap.set(q('[data-in]'), { opacity: 0, y: 26 });
    }, root.value);

    Promise.all([onScreen(), fontsReady()]).then(([delay]) => {
        if (root.value) ctx.add(() => play(delay));
    });
});

onBeforeUnmount(() => {
    split?.revert();
    ctx?.revert();
});
</script>

<template>
    <section ref="root" class="bp-phero bp-dark" :class="{ 'is-compact': compact, 'has-image': image, 'is-drawn': drawn }" :style="countryAccent ? { '--country': countryAccent } : null" data-hero>
        <div v-if="image" class="bp-phero__media" aria-hidden="true">
            <img v-parallax="7" :src="image.src" :srcset="image.srcset" sizes="100vw" :width="image.width" :height="image.height" :alt="imageAlt" fetchpriority="high" />
        </div>
        <div v-if="image" class="bp-phero__shade" aria-hidden="true"></div>
        <div class="bp-phero__glow" aria-hidden="true"></div>
        <BpHeroMark v-if="!hidePathLines" ref="logo" :autoplay="false" />
        <div class="bp-phero__grain" aria-hidden="true"></div>

        <div class="bp-container bp-phero__inner">
            <BpBreadcrumbs v-if="crumbs.length" class="bp-phero__crumbs" :items="crumbs" />
            <div class="bp-phero__grid">
                <div class="bp-phero__copy">
                    <p v-if="eyebrow" class="bp-phero__eyebrow"><i class="bp-phero__rule" aria-hidden="true"></i><span>{{ eyebrow }}</span></p>
                    <h1 ref="titleEl" class="bp-h1 bp-phero__title" v-html="accent(title)" />
                    <p v-if="lead" data-in class="bp-lead bp-phero__lead">{{ lead }}</p>
                    <div v-if="$slots.actions" data-in class="bp-phero__actions">
                        <slot name="actions" />
                    </div>
                </div>
                <div v-if="$slots.aside" data-in class="bp-phero__aside">
                    <slot name="aside" />
                </div>
            </div>
            <slot />
        </div>
    </section>
</template>

<style scoped>
.bp-phero {
    position: relative;
    overflow: hidden;
    min-height: min(88svh, 860px);
    display: flex;
    align-items: flex-end;
    padding-top: calc(var(--header-h) + 64px);
    padding-bottom: clamp(64px, 8vw, 112px);
}

.bp-phero.is-compact {
    min-height: min(64svh, 620px);
}

/* ---------- Background: photograph, shade, light, mark, grain ---------- */
.bp-phero__media {
    position: absolute;
    inset: -10% 0;
    z-index: -1;
}

.bp-phero__media img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

/* Legibility over a photograph: dark on the copy side and at the base. An element after the
   photograph (not a ::before on the section, which painted underneath it). */
.bp-phero__shade {
    position: absolute;
    inset: 0;
    z-index: -1;
    --side: 90deg;
    background:
        linear-gradient(180deg, rgba(2, 26, 20, 0.72) 0%, rgba(2, 26, 20, 0.35) 40%, rgba(2, 26, 20, 0.94) 100%),
        linear-gradient(var(--side), rgba(2, 26, 20, 0.6), transparent 70%);
}

html[dir='rtl'] .bp-phero__shade {
    --side: 270deg;
}

/* Warm light drifting across the hero, as over the home skyline */
.bp-phero__glow {
    position: absolute;
    top: -34%;
    inset-inline-end: -16%;
    z-index: -1;
    width: min(70vw, 1100px);
    aspect-ratio: 1;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(236, 206, 146, 0.2) 0%, rgba(200, 155, 72, 0.08) 34%, transparent 64%);
    animation: bp-phero-drift 18s var(--ease-in-out) infinite alternate;
    pointer-events: none;
}

@keyframes bp-phero-drift {
    to {
        transform: translate3d(-6%, 10%, 0) scale(1.12);
    }
}

/* Film grain, moved on the compositor */
.bp-phero__grain {
    position: absolute;
    inset: -60%;
    z-index: 0;
    background-image: var(--grain);
    opacity: 0.08;
    mix-blend-mode: overlay;
    animation: bp-phero-grain 1.2s steps(6) infinite;
    pointer-events: none;
}

@keyframes bp-phero-grain {
    0% { transform: translate3d(0, 0, 0); }
    20% { transform: translate3d(-4%, 3%, 0); }
    40% { transform: translate3d(3%, -5%, 0); }
    60% { transform: translate3d(-6%, -2%, 0); }
    80% { transform: translate3d(5%, 4%, 0); }
    100% { transform: translate3d(-2%, 6%, 0); }
}

/* ---------- Copy ---------- */
.bp-phero__inner {
    position: relative;
    z-index: 1;
    display: grid;
    gap: clamp(40px, 6vw, 72px);
}

.bp-phero__grid {
    display: grid;
    gap: 48px;
    align-items: end;
}

@media (min-width: 1024px) {
    .bp-phero__grid:has(.bp-phero__aside) {
        grid-template-columns: minmax(0, 1.35fr) minmax(0, 0.65fr);
    }
}

.bp-phero__copy {
    display: grid;
    gap: 26px;
    justify-items: start;
    max-width: 58rem;
}

.bp-phero__eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 14px;
    font-size: 0.76rem;
    font-weight: 600;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: var(--gold);
}

html[lang='ar'] .bp-phero__eyebrow {
    letter-spacing: 0;
    text-transform: none;
    font-size: 0.95rem;
}

.bp-phero__rule {
    flex: none;
    width: 40px;
    height: 1px;
    background: var(--country, currentColor);
    transform-origin: left center;
}

html[dir='rtl'] .bp-phero__rule {
    transform-origin: right center;
}

@media (max-width: 480px) {
    .bp-phero__eyebrow {
        font-size: 0.68rem;
        letter-spacing: 0.14em;
        gap: 12px;
    }
    .bp-phero__rule {
        width: 28px;
    }
}

/* While SplitText runs, its line masks get room for ascenders and descenders (layout unchanged).
   A column flex container stops adjacent masks' negative margins collapsing into one, which
   would open each line gap by the padding and make the headline jump when the split reverts.
   Set by play() once the split exists: during SplitText's own measuring it would break lines. */
.bp-phero__title.is-split {
    display: flex;
    flex-direction: column;
}

/* Masks only: a bare `> div` also matched SplitText's temporary word boxes while it measured,
   moving their tops and so the line breaks. */
.bp-phero__title > :deep(.pheroline-mask) {
    padding-block: 0.16em;
    margin-block: -0.16em;
}

html[lang='ar'] .bp-phero__title > :deep(.pheroline-mask) {
    padding-block: 0.24em;
    margin-block: -0.24em;
}

/* Accent word: gold with a passing sheen, underlined by a brushstroke once the headline lands
   (the home hero's treatment). The gold is painted with background-clip: text, so the padding
   gives italic descenders and tails room inside the painted box; negative margins keep layout.
   Off while SplitText measures lines (.is-measuring, see play()). */
.bp-phero__title.is-measuring :deep(.bp-accent) {
    display: inline-block;
    vertical-align: top;
}

/* SplitText's line test also expects each line to start left of where the last one ended, so it
   never finds a break in right-to-left text. Measured in logical order laid out left to right,
   the same words break in the same places (widths are unchanged) and the test holds; the lines
   render right to left again as soon as the split is made. */
html[dir='rtl'] .bp-phero__title.is-measuring {
    direction: ltr;
    unicode-bidi: bidi-override;
}

.bp-phero__title:not(.is-measuring) :deep(.bp-accent) {
    --pad-t: 0.06em;
    --pad-b: 0.3em;
    --pad-s: 0.14em;
    --pad-e: 0.08em;
    position: relative;
    display: inline-block;
    padding: var(--pad-t) 0 var(--pad-b);
    padding-inline: var(--pad-s) var(--pad-e);
    margin-block: calc(-1 * var(--pad-t)) calc(-1 * var(--pad-b));
    margin-inline: calc(-1 * var(--pad-s)) calc(0.04em - var(--pad-e));
    color: transparent;
    background: linear-gradient(105deg, #c89b48 0%, #c89b48 40%, #f6e4b8 50%, #c89b48 60%, #c89b48 100%) 100% 0 / 300% 100%;
    -webkit-background-clip: text;
    background-clip: text;
    animation: bp-phero-sheen 8s var(--ease-in-out) 3s infinite;
}

@keyframes bp-phero-sheen {
    0% {
        background-position: 100% 0;
    }
    30%,
    100% {
        background-position: 0% 0;
    }
}

.bp-phero__title :deep(.bp-accent)::after {
    content: '';
    position: absolute;
    inset-inline: calc(var(--pad-s) - 2%) calc(var(--pad-e) - 0.04em);
    bottom: calc(var(--pad-b) - 0.2em);
    height: 0.16em;
    background: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 20' preserveAspectRatio='none'><path d='M3 15C48 7 118 3 197 6' fill='none' stroke='%23C89B48' stroke-width='3' stroke-linecap='round'/></svg>")
        no-repeat center / 100% 100%;
    clip-path: inset(0 100% 0 0);
    transition: clip-path 1.1s var(--ease-out);
}

html[dir='rtl'] .bp-phero__title :deep(.bp-accent)::after {
    transform: scaleX(-1);
    bottom: calc(var(--pad-b) - 0.12em);
}

.bp-phero.is-drawn .bp-phero__title :deep(.bp-accent)::after {
    clip-path: inset(0 0 0 0);
}

.bp-phero__lead {
    max-width: 40rem;
}

.bp-phero__actions {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    padding-top: 8px;
}

@media (prefers-reduced-motion: reduce) {
    .bp-phero__glow,
    .bp-phero__grain,
    .bp-phero__title :deep(.bp-accent) {
        animation: none;
    }
}
</style>
