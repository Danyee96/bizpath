<script setup>
// The first photo is preloaded. Subsequent country photos load as visitors browse the slides.
import { computed, onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import { accent, plain, useSite } from '../../i18n';
import { HERO_SCENES, JURISDICTIONS, marketHomeCopy } from '../../config';
import { marketFromJurisdiction } from '../../siteUrl';
import { marketHomePath } from '../../slugs';
import { gsap, reducedMotion } from '../../motion';
import BpButton from '../../components/BpButton.vue';

const props = defineProps({
    market: { type: String, default: null },
    contactTarget: { type: Object, required: true }
});
const { c, locale, isRtl } = useSite();
const route = useRoute();
const hero = computed(() => {
    const base = c.value.home.hero;
    const slug = props.market;
    if (!slug) return base;
    const copy = marketHomeCopy(c.value, slug);
    return { ...base, eyebrow: copy.eyebrow, title: copy.heading, lead: plain(c.value.jurisdictions[slug].chosenFor) };
});

const root = ref(null);
const still = reducedMotion();

const scenes = JURISDICTIONS.map((j) => ({ slug: j.slug, ...HERO_SCENES[j.slug] }));
const selected = computed(() => scenes.findIndex((s) => s.slug === props.market));
const activeScene = computed(() => Math.max(0, selected.value));
const firstScene = activeScene.value;
const scene = ref(firstScene);
const requestedScenes = reactive(new Set([firstScene]));
const readyScenes = new Set();
const failedScenes = reactive(new Set());
const countryName = (slug) => c.value.jurisdictions[slug].name;
const adjacentSlide = (offset) => {
    const index = selected.value < 0 ? (offset > 0 ? 0 : scenes.length - 1) : (selected.value + offset + scenes.length) % scenes.length;
    const slug = scenes[index].slug;
    return { name: countryName(slug), to: { path: marketHomePath(marketFromJurisdiction(slug), locale.value), query: route.query } };
};
const previous = computed(() => adjacentSlide(-1));
const next = computed(() => adjacentSlide(1));
const inView = ref(true);
const pageVisible = ref(!document.hidden);
const live = computed(() => inView.value && pageVisible.value);
const sceneStyle = (s) => ({ '--pos-ltr': s.ltr, '--pos-rtl': s.rtl });
const sceneAlt = (slug) => hero.value.sceneAlts?.[slug] ?? '';

// Geometry of the BizPath mark (as BpMark) and the centre line of each blade, which carries
// both its reveal and its light. The centre lines run a little past the base and the tip along
// their tangents so a blade starts and finishes fully hidden (same rails as index.html's loader).
const MARK = {
    em: 'M197 902C330 640 640 380 1003 346C760 420 540 600 455 902Z',
    gold: 'M524 902C610 650 820 450 1071 348C880 470 752 680 746 902Z'
};
const RAIL = {
    em: 'M308 948L326 902C435 620 700 400 1003 346L1023 342',
    gold: 'M629 931L635 902C681 665 850 460 1071 348L1089 339'
};
// Seconds within one pass of the mark. The old mark leaves during the photo crossfade.
const MARK_TIMING = { exit: 0.6, exitStagger: 0.1, regrowAt: 0.75, grow: 2.4, stagger: 0.4, glint: 1.5 };

let ctx;
let observer;
let decorationFrame;
let blades = [];
let glint = null;
let markTl = null;

function updateVisibility() {
    pageVisible.value = !document.hidden;
}

function photoSettled(index, loaded) {
    if (loaded) readyScenes.add(index);
    else failedScenes.add(index);
    if (index === activeScene.value) scene.value = index;
}

watch(activeScene, (index) => {
    requestedScenes.add(index);
    if (readyScenes.has(index) || failedScenes.has(index) || still) scene.value = index;
});
watch(live, (on) => markTl && (on ? markTl.resume() : markTl.pause()));
watch(scene, drawMark);

// The mark, one pass per jurisdiction, in the page loader's motion (.bp-loader in index.html) at
// hero pace. If a mark is showing it first leaves through its tips while the photographs
// crossfade; then each blade grows from the city, base to tip, behind a soft point of light
// (gold a beat after emerald), a glint travels up the finished mark, and it rests until the
// visitor advances to another slide. One progress value per blade
// (0 hidden, 1 drawn, 2 gone through the tip) drives both its reveal mask and its light, so the
// light always sits on the growing edge. Each rail is measured once, here, on a path outside the
// page (the same user space: the RTL flip is on the parent group), so measuring never lays the
// page out; the drawn rail is the fallback where a detached path cannot be measured.
const RAIL_SAMPLES = 120;

function sampleRail(d, drawn) {
    let rail = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    rail.setAttribute('d', d);
    let len = 0;
    try {
        len = rail.getTotalLength();
    } catch {
        len = 0;
    }
    if (!len) {
        rail = drawn;
        len = rail.getTotalLength();
    }
    return Array.from({ length: RAIL_SAMPLES + 1 }, (_, i) => {
        const pt = rail.getPointAtLength((i / RAIL_SAMPLES) * len);
        return [pt.x, pt.y];
    });
}

function pointOnRail(points, p) {
    const at = Math.min(Math.max(p, 0), 1) * RAIL_SAMPLES;
    const i = Math.min(Math.floor(at), RAIL_SAMPLES - 1);
    const t = at - i;
    const [x0, y0] = points[i];
    const [x1, y1] = points[i + 1];
    return [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t];
}

function setupMark(q) {
    blades = ['em', 'gold'].map((k) => {
        const reveal = q(`.hh-draw.is-${k}`)[0];
        const points = sampleRail(RAIL[k], q(`.hh-rail.is-${k}`)[0]);
        const light = q(`.hh-comet.is-${k}`)[0];
        const s = { p: 0 };
        const render = () => {
            reveal.style.strokeDashoffset = (1 - s.p).toFixed(4);
            const [x, y] = pointOnRail(points, s.p);
            light.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
        };
        render();
        return { s, render, light };
    });
    glint = q('.hh-glint')[0];
    markTl = gsap.timeline({ paused: true });
}

function drawMark() {
    if (!markTl) return;
    const T = MARK_TIMING;
    const showing = blades.some(({ s }) => s.p > 0 && s.p < 2);
    const growAt = showing ? T.regrowAt : 0;
    markTl.clear();
    if (showing) {
        blades.forEach((b, i) => {
            markTl.to(b.s, { p: 2, duration: T.exit, ease: 'sine.in', onUpdate: b.render }, i * T.exitStagger);
            markTl.to(b.light, { opacity: 0, duration: 0.25, ease: 'none' }, 0);
        });
        markTl.to(glint, { opacity: 0, duration: 0.25, ease: 'none' }, 0);
    }
    blades.forEach((b, i) => {
        const at = growAt + i * T.stagger;
        markTl
            .fromTo(b.s, { p: 0 }, { p: 1, duration: T.grow, ease: 'sine.inOut', onUpdate: b.render, immediateRender: false }, at)
            .fromTo(b.light, { opacity: 0 }, { opacity: 1, duration: 0.5, ease: 'sine.out', immediateRender: false }, at)
            .to(b.light, { opacity: 0, duration: 0.7, ease: 'sine.in' }, at + T.grow - 0.25);
    });
    const glintAt = growAt + T.stagger + T.grow + 0.1;
    markTl
        .fromTo(glint, { x: -640 }, { x: 640, duration: T.glint, ease: 'sine.inOut', immediateRender: false }, glintAt)
        .fromTo(glint, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: 'none', immediateRender: false }, glintAt)
        .to(glint, { opacity: 0, duration: 0.45, ease: 'none' }, glintAt + T.glint - 0.45);
    markTl.restart();
    if (!live.value) markTl.pause();
}

onMounted(() => {
    if (still) return;
    decorationFrame = requestAnimationFrame(() => {
        decorationFrame = requestAnimationFrame(() => {
            const q = gsap.utils.selector(root.value);
            ctx = gsap.context(() => {
                setupMark(q);
                drawMark();
            }, root.value);
        });
    });
    observer = new IntersectionObserver(([entry]) => (inView.value = entry.isIntersecting));
    observer.observe(root.value);
    document.addEventListener('visibilitychange', updateVisibility);
});

onBeforeUnmount(() => {
    cancelAnimationFrame(decorationFrame);
    observer?.disconnect();
    document.removeEventListener('visibilitychange', updateVisibility);
    ctx?.revert();
});
</script>

<template>
    <section
        ref="root"
        class="hh"
        :class="{ 'is-still': still }"
        :style="{ '--country': JURISDICTIONS[activeScene].accent }"
        data-hero
    >
        <div class="hh-frame bp-dark">
            <!-- Scene -->
            <div class="hh-reveal">
                <div class="hh-media">
                    <div class="hh-media__inner">
                        <!-- Keep previously loaded photos for crossfades and revisits. -->
                        <picture
                            v-for="(s, i) in scenes"
                            :key="s.slug"
                            class="hh-scene"
                            :class="{ 'is-active': i === scene }"
                            :style="sceneStyle(s)"
                        >
                            <template v-if="requestedScenes.has(i) && !failedScenes.has(i)">
                                <source
                                    :media="s.portrait.media"
                                    :srcset="s.portrait.srcset"
                                    :sizes="s.portrait.sizes"
                                    :width="s.portrait.width"
                                    :height="s.portrait.height"
                                />
                                <img
                                    :src="s.src"
                                    :srcset="s.srcset"
                                    :sizes="s.sizes"
                                    :width="s.width"
                                    :height="s.height"
                                    :alt="i === scene && i === activeScene ? sceneAlt(s.slug) : ''"
                                    :fetchpriority="i === firstScene ? 'high' : 'low'"
                                    decoding="async"
                                    @load="photoSettled(i, true)"
                                    @error="photoSettled(i, false)"
                                />
                            </template>
                        </picture>
                    </div>
                </div>
                <div class="hh-glow" aria-hidden="true">
                    <span
                        v-for="(j, i) in JURISDICTIONS"
                        :key="j.slug"
                        class="hh-glow__wash"
                        :class="{ 'is-active': i === scene }"
                        :style="{ '--glow-color': j.accent }"
                    ></span>
                </div>
                <div class="hh-shade" aria-hidden="true"></div>
                <div class="hh-mark-wrap" aria-hidden="true">
                    <svg class="hh-mark" viewBox="180 330 910 590" fill="none">
                        <defs>
                            <linearGradient id="hh-fill-em" x1="1" y1="0" x2="0" y2="1">
                                <stop offset="0" stop-color="#22A47C" stop-opacity="0.3" />
                                <stop offset="1" stop-color="#006B4F" stop-opacity="0" />
                            </linearGradient>
                            <linearGradient id="hh-fill-gold" x1="1" y1="0" x2="0" y2="1">
                                <stop offset="0" stop-color="#E3C68C" stop-opacity="0.3" />
                                <stop offset="1" stop-color="#C89B48" stop-opacity="0" />
                            </linearGradient>
                            <radialGradient id="hh-halo">
                                <stop class="hh-light-core" offset="0" stop-opacity="0.8" />
                                <stop class="hh-light-color" offset="0.38" stop-opacity="0.48" />
                                <stop class="hh-light-color" offset="1" stop-opacity="0" />
                            </radialGradient>
                            <linearGradient id="hh-shine">
                                <stop class="hh-light-core" offset="0" stop-opacity="0" />
                                <stop class="hh-light-core" offset="0.5" stop-opacity="0.34" />
                                <stop class="hh-light-core" offset="1" stop-opacity="0" />
                            </linearGradient>
                            <linearGradient id="hh-base-fade" x1="0" y1="1" x2="0" y2="0">
                                <stop offset="0" stop-color="#fff" stop-opacity="0" />
                                <stop offset="0.42" stop-color="#fff" />
                                <stop offset="1" stop-color="#fff" />
                            </linearGradient>
                            <!-- The mask is wider than the visible mark so its moving halos can
                                 pass the blade tips without being clipped in either direction. -->
                            <mask id="hh-base-mask" maskUnits="userSpaceOnUse" x="120" y="290" width="1040" height="660">
                                <rect x="120" y="330" width="1040" height="590" fill="url(#hh-base-fade)" />
                            </mask>
                            <!-- Each blade shows through a wide stroke along its centre line; drawMark moves its dash. -->
                            <mask id="hh-draw-em"><path class="hh-draw is-em" pathLength="1" :d="RAIL.em" /></mask>
                            <mask id="hh-draw-gold"><path class="hh-draw is-gold" pathLength="1" :d="RAIL.gold" /></mask>
                            <clipPath id="hh-blades">
                                <path :d="MARK.em" />
                                <path :d="MARK.gold" />
                            </clipPath>
                        </defs>
                        <g mask="url(#hh-base-mask)">
                            <g :transform="isRtl ? 'translate(1270 0) scale(-1 1)' : undefined">
                                <g mask="url(#hh-draw-em)">
                                    <path class="is-fill" fill="url(#hh-fill-em)" :d="MARK.em" />
                                    <path class="hh-rim" :d="MARK.em" />
                                    <path class="is-line is-em" :d="MARK.em" />
                                </g>
                                <g mask="url(#hh-draw-gold)">
                                    <path class="is-fill" fill="url(#hh-fill-gold)" :d="MARK.gold" />
                                    <path class="hh-rim" :d="MARK.gold" />
                                    <path class="is-line is-gold" :d="MARK.gold" />
                                </g>
                                <g clip-path="url(#hh-blades)">
                                    <g transform="translate(634 624) rotate(-30)">
                                        <rect class="hh-glint" x="-90" y="-700" width="180" height="1400" fill="url(#hh-shine)" />
                                    </g>
                                </g>
                                <path class="hh-rail is-em" :d="RAIL.em" />
                                <path class="hh-rail is-gold" :d="RAIL.gold" />
                                <g class="hh-comet is-em">
                                    <circle r="30" fill="url(#hh-halo)" />
                                    <circle r="3.2" fill="#FFF8E8" />
                                </g>
                                <g class="hh-comet is-gold">
                                    <circle r="30" fill="url(#hh-halo)" />
                                    <circle r="3.2" fill="#FFF8E8" />
                                </g>
                            </g>
                        </g>
                    </svg>
                </div>
                <div class="hh-grain" aria-hidden="true"></div>
            </div>

            <!-- Copy -->
            <div class="bp-container hh-body">
                <div class="hh-copy">
                    <p class="hh-eyebrow"><i class="hh-eyebrow__rule" aria-hidden="true"></i><span>{{ hero.eyebrow }}</span></p>
                    <h1 class="bp-display hh-title" v-html="accent(hero.title)" />
                    <p class="bp-lead hh-lead">{{ hero.lead }}</p>
                    <div class="hh-actions">
                        <BpButton :to="contactTarget" variant="gold">{{ c.cta.book }}</BpButton>
                        <nav class="hh-carousel" :aria-label="hero.markets">
                            <RouterLink :to="previous.to" class="hh-carousel__prev" :aria-label="hero.previousMarket.replace('{country}', previous.name)">
                                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="m10 3-5 5 5 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" /></svg>
                            </RouterLink>
                            <span class="hh-carousel__current" aria-live="polite">{{ market ? countryName(market) : c.servicesPage.allMarkets }}</span>
                            <RouterLink :to="next.to" class="hh-carousel__next" :aria-label="hero.nextMarket.replace('{country}', next.name)">
                                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="m6 3 5 5-5 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" /></svg>
                            </RouterLink>
                        </nav>
                        <RouterLink :to="{ path: route.path, query: route.query, hash: '#business-paths' }" class="hh-path">
                            {{ hero.explore }}
                            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none">
                                <path d="M8 3v9m-4-4 4 4 4-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                            </svg>
                        </RouterLink>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<style scoped>
/* ---------- Frame & scene ---------- */
.hh {
    --hh-crossfade: 1.2s;
    position: relative;
    background: var(--paper);
}

.hh-frame {
    position: relative;
    isolation: isolate;
    min-height: 100svh;
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: 1fr;
    overflow: hidden;
}

.hh-reveal {
    position: absolute;
    inset: 0;
    z-index: -1;
    overflow: hidden;
    background: var(--em-950);
}

.hh-media {
    position: absolute;
    inset: 0;
    isolation: isolate;
}

.hh-media__inner {
    position: absolute;
    inset: 0;
}

/* The outgoing photo stays visible underneath until the new photo has faded in. */
.hh-scene {
    position: absolute;
    inset: 0;
    z-index: 0;
    opacity: 0;
    transition: opacity 0s linear var(--hh-crossfade);
}

.hh-scene.is-active {
    z-index: 1;
    opacity: 1;
    transition: opacity var(--hh-crossfade) var(--ease-in-out);
}

/* Wide crops: each scene's position (set from config) puts its landmark in the open side of the
   hero, clear of the copy (copy on the left in English, on the right in Arabic). */
.hh-media img {
    display: block;
    width: 100%;
    height: 100%;
    max-width: none;
    object-fit: cover;
    object-position: var(--pos-ltr, 0% 40%);
}

html[dir='rtl'] .hh-media img {
    object-position: var(--pos-rtl, 49% 40%);
}

/* Tall crops for portrait screens: landmark centred, crown above the headline */
@media (max-aspect-ratio: 1/1) {
    .hh-media img,
    html[dir='rtl'] .hh-media img {
        object-position: 50% 15%;
    }
}

/* Legibility: dark on the copy side and at the base, with the lit skyline left open. */
.hh-shade {
    position: absolute;
    inset: 0;
    --side: 90deg;
    background:
        linear-gradient(180deg, rgba(2, 26, 20, 0.55) 0%, rgba(2, 26, 20, 0) 24%, rgba(2, 26, 20, 0.2) 55%, rgba(2, 26, 20, 0.95) 100%),
        linear-gradient(var(--side), rgba(2, 26, 20, 0.9) 0%, rgba(2, 26, 20, 0.62) 34%, rgba(2, 26, 20, 0.12) 66%, rgba(2, 26, 20, 0) 100%);
}

/* Vignette: the corners fall away a little, as in a graded film still */
.hh-shade::after {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(120% 90% at 60% 45%, transparent 55%, rgba(1, 14, 11, 0.45) 100%);
    pointer-events: none;
}

html[dir='rtl'] .hh-shade {
    --side: 270deg;
}

/* Country light sits beneath the contrast shade. Only the opacity of each wash changes. */
.hh-glow {
    position: absolute;
    top: -26%;
    inset-inline-end: -16%;
    width: min(70vw, 1100px);
    aspect-ratio: 1;
    pointer-events: none;
}

.hh-glow__wash {
    position: absolute;
    inset: 0;
    background: radial-gradient(
        circle,
        color-mix(in srgb, var(--glow-color) 52%, transparent),
        color-mix(in srgb, var(--glow-color) 22%, transparent) 34%,
        transparent 68%
    );
    opacity: 0;
}

.hh-glow__wash.is-active {
    opacity: 1;
}

@media (prefers-reduced-motion: no-preference) {
    .hh-glow__wash {
        transition: opacity var(--hh-crossfade) var(--ease-in-out);
    }
}

/* The mark, drawn large across the skyline and dissolving into the city at its base. All of it
   stays inside the hero: its tips end at the page gutter, and it is capped by the room between
   the site header and its base, so short screens shrink it rather than crop it. (Page heroes place
   theirs the same way; see BpHeroMark.vue.) */
.hh-mark-wrap {
    position: absolute;
    inset-inline-end: var(--gutter);
    bottom: 14%;
    width: min(54vw, 960px, calc((86svh - var(--header-h) - 32px) * 910 / 590));
}

.hh-mark {
    display: block;
    width: 100%;
    height: auto;
    overflow: visible;
}

.hh-mark .is-line {
    stroke-width: 1.3;
    vector-effect: non-scaling-stroke;
}

.hh-mark .is-line.is-em {
    stroke: #2fae86;
}

.hh-mark .is-line.is-gold {
    stroke: #e3c68c;
}

/* The rim light, comet halos and glint follow the accent of the scene. */
.hh-rim {
    stroke: var(--country, var(--gold));
    stroke-width: 4;
    stroke-linejoin: round;
    opacity: 0.24;
    vector-effect: non-scaling-stroke;
}

.hh-light-color {
    stop-color: var(--country, var(--gold));
}

.hh-light-core {
    stop-color: color-mix(in srgb, var(--country, var(--gold)) 48%, white);
}

@media (prefers-reduced-motion: no-preference) {
    .hh-rim {
        transition: stroke 0.6s var(--ease-out);
    }

    .hh-light-color,
    .hh-light-core {
        transition: stop-color 0.6s var(--ease-out);
    }
}

/* Reveal strokes cover a whole blade when drawn (offset 0, the still state); drawMark runs the
   dash from 1 (hidden) through 0 to -1 (gone through the tip). */
.hh-draw {
    fill: none;
    stroke: #fff;
    stroke-width: 300;
    stroke-dasharray: 1 1;
    stroke-dashoffset: 1;
}

.hh.is-still .hh-draw {
    stroke-dashoffset: 0;
}

.hh-rail {
    stroke: none;
}

.hh-comet,
.hh-glint {
    opacity: 0;
}

/* Film grain, moved on the compositor */
.hh-grain {
    position: absolute;
    inset: -60%;
    background-image: var(--grain);
    opacity: 0.05;
    mix-blend-mode: overlay;
    pointer-events: none;
}


/* ---------- Copy ---------- */
.hh-body {
    position: relative;
    z-index: 1;
    align-self: end;
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-items: end;
    padding-top: calc(var(--header-h) + 72px);
    padding-bottom: clamp(44px, 5.5vw, 80px);
}

.hh-copy {
    display: grid;
    justify-items: start;
}

.hh-eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 14px;
    margin-bottom: clamp(18px, 1.8vw, 24px);
    font-size: 0.75rem;
    font-weight: 600;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: var(--gold);
}

@media (max-width: 480px) {
    .hh-eyebrow {
        font-size: 0.68rem;
        letter-spacing: 0.14em;
        gap: 12px;
    }
    .hh-eyebrow__rule {
        width: 28px;
    }
}

html[lang='ar'] .hh-eyebrow {
    letter-spacing: 0;
    text-transform: none;
    font-size: 0.9375rem;
}

.hh-eyebrow__rule {
    flex: none;
    width: 40px;
    height: 1px;
    /* The colour of the jurisdiction on screen, following the photograph. */
    background: var(--country, currentColor);
    transform-origin: left center;
    transition: background-color 1.2s var(--ease-out);
}

html[dir='rtl'] .hh-eyebrow__rule {
    transform-origin: right center;
}

/* The headline, sized as a product page would set it: large but measured (80px at most), a
   touch of negative tracking for Inter at display size, and room between lines so the serif
   accent never crowds the line above. Balanced into two or three even lines. */
.hh-title {
    max-width: 15ch;
    font-size: clamp(2.5rem, 5.2vw, 5rem);
    font-weight: 600;
    line-height: 1.05;
    letter-spacing: -0.03em;
    color: var(--on-dark);
    text-shadow: 0 2px 28px rgba(1, 14, 11, 0.28);
    text-wrap: balance;
    font-kerning: normal;
    text-rendering: optimizeLegibility;
    -webkit-font-smoothing: antialiased;
}

.hh-title :deep(.bp-accent) {
    color: var(--gold-300);
    text-shadow: none;
    font-size: 1.07em;
    letter-spacing: -0.01em;
}

html[lang='ar'] .hh-title {
    max-inline-size: min(100%, 38rem);
    font-size: clamp(2rem, 4.6vw, 4.5rem);
    line-height: 1.3;
}

html[lang='ar'] .hh-title :deep(.bp-accent) {
    font-size: 1em;
    letter-spacing: 0;
}

.hh-lead {
    max-width: 33rem;
    margin-top: clamp(20px, 2vw, 28px);
    font-size: clamp(1.0625rem, 1.3vw, 1.3125rem);
    font-weight: 400;
    line-height: 1.45;
    letter-spacing: -0.012em;
    color: rgba(246, 243, 236, 0.78);
    text-shadow: 0 1px 18px rgba(1, 14, 11, 0.3);
}

html[lang='ar'] .hh-lead {
    max-width: 36rem;
    line-height: 1.8;
}

.hh-actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 12px 16px;
    margin-top: clamp(28px, 2.8vw, 40px);
}

.hh-actions :deep(.bp-btn--gold) {
    --btn-bg: var(--button-brand-bg);
    --btn-fill: var(--button-brand-bg-hover);
}

.hh-actions :deep(.bp-btn::before) {
    opacity: 0;
    transform: none;
    transition: opacity 0.18s var(--ease-out);
}

.hh-actions :deep(.bp-btn:hover::before) {
    opacity: 1;
}

.hh-carousel {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr) auto;
    align-items: center;
    gap: 4px;
    max-inline-size: 100%;
    padding: 3px;
    border: 1px solid var(--line-dark);
    border-radius: 999px;
    background: rgba(2, 26, 20, 0.5);
    color: var(--on-dark);
}

.hh-carousel a {
    display: grid;
    place-items: center;
    inline-size: 44px;
    block-size: 44px;
    border-radius: 50%;
    transition: background-color 0.2s var(--ease-out);
}

.hh-carousel a:hover {
    background: rgba(246, 243, 236, 0.12);
    color: var(--gold);
}

.hh-carousel svg {
    transform: scaleX(var(--dir));
}

.hh-carousel__current {
    padding-inline: 6px;
    font-size: 0.9rem;
    font-weight: 600;
    line-height: 1.3;
    text-align: center;
}

.hh-path {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    min-height: 44px;
    padding-inline: 10px;
    color: var(--on-dark);
    font-size: 0.9rem;
    font-weight: 600;
    text-align: center;
}

.hh-path svg {
    flex: none;
    color: var(--gold-300);
}

.hh-path:hover {
    color: var(--gold-300);
}

.hh-actions :deep(.bp-btn:focus-visible),
.hh-carousel a:focus-visible {
    outline: 2px solid var(--button-brand-focus);
    outline-offset: 3px;
}

@media (max-width: 579px) {
    .hh-body {
        padding-top: calc(var(--header-h) + 28px);
        padding-bottom: max(24px, env(safe-area-inset-bottom));
    }

    .hh-title {
        max-inline-size: 100%;
        font-size: clamp(2rem, 9.5vw, 2.75rem);
    }

    html[lang='ar'] .hh-title {
        font-size: clamp(1.875rem, 8vw, 2.5rem);
    }

    .hh-lead {
        margin-top: 16px;
    }

    .hh-actions {
        display: grid;
        grid-template-columns: minmax(0, 1fr);
        width: 100%;
        margin-top: 20px;
        gap: 10px;
    }

    .hh-actions :deep(.bp-btn) {
        height: auto;
        min-height: 48px;
        padding-block: 10px;
        white-space: normal;
        text-align: center;
    }

    .hh-carousel,
    .hh-path {
        justify-self: center;
    }
}

/* ---------- Mark placement per screen size ---------- */
@media (min-width: 1024px) and (max-width: 1279px) {
    .hh-mark-wrap {
        bottom: 26%;
        width: min(50vw, calc((74svh - var(--header-h) - 32px) * 910 / 590));
    }
}

@media (max-width: 1023px) {
    /* Copy spans the full width here, so the shade works top-to-bottom instead of sideways */
    .hh-shade {
        background: linear-gradient(180deg, rgba(2, 26, 20, 0.55) 0%, rgba(2, 26, 20, 0.2) 20%, rgba(2, 26, 20, 0.62) 42%, rgba(2, 26, 20, 0.88) 64%, rgba(2, 26, 20, 0.97) 100%);
    }
    .hh-mark-wrap {
        bottom: auto;
        top: calc(var(--header-h) + 16px);
        width: calc(100vw - 2 * var(--gutter));
        opacity: 0.55;
    }
    .hh-glow {
        top: -10%;
        inset-inline-end: -25%;
        width: 120vw;
    }
}

/* Short laptop screens: tighten vertical rhythm so the primary actions stay above the fold. */
@media (min-width: 1024px) and (max-height: 760px) {
    .hh-body {
        padding-top: calc(var(--header-h) + 40px);
        padding-bottom: 36px;
    }
    .hh-title {
        font-size: clamp(2.5rem, 4.6vw, 4.25rem);
    }
    html[lang='ar'] .hh-title {
        font-size: clamp(2.25rem, 4.1vw, 3.75rem);
    }
}

/* Reduced motion swaps backgrounds immediately. */
.hh.is-still .hh-scene {
    transition: none;
}

.hh.is-still .hh-comet {
    display: none;
}
</style>
