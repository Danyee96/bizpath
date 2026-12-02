<script setup>
// The first home load starts with the branded cover from index.html. Once the photograph and
// fonts are ready, the cover lifts and the hero plays as one sequence:
//   1. the skyline settles into its responsive crop
//   2. headline lines rise into place; a gold brushstroke then underlines the accent word
//   3. the BizPath mark grows across the skyline behind two points of light, as in the page
//      loader, and dissolves into the city at its base
//   4. lead, actions and the jurisdiction bar follow
// The backgrounds then crossfade through the jurisdictions while the hero is visible, and
// every change of jurisdiction replays the mark over the new city (see drawMark).
// Reduced motion keeps the selected photograph still and allows manual selection.
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accent, useSite } from '../../i18n';
import { HERO_SCENES, JURISDICTIONS, marketHomeCopy } from '../../config';
import { heroJurisdiction } from '../../heroScene';
import { jurisdictionFromPath } from '../../siteUrl';
import { usePageMarket } from '../../market';
import { fontsReady, gsap, reducedMotion, SplitText } from '../../motion';
import BpButton from '../../components/BpButton.vue';

const { c, lp, isRtl } = useSite();
const market = usePageMarket();
// The copy follows the jurisdiction on screen. The page opens on the shared headline (or, on a
// country home such as /ksa/en/, that country's), which is what search engines index; once the
// jurisdiction changes — by the carousel or a tab — eyebrow, headline and lead switch to that
// country's copy (see swapCopy).
const shownSlug = ref(null);
const hero = computed(() => {
    const base = c.value.home.hero;
    const slug = shownSlug.value ?? market.value;
    if (!slug) return base;
    const copy = marketHomeCopy(c.value, slug);
    const lead = shownSlug.value ? (c.value.jurisdictions[slug]?.chosenFor ?? base.lead).replaceAll('*', '') : base.lead;
    return { ...base, eyebrow: copy.eyebrow, title: copy.heading, lead };
});
// The consultation button carries the jurisdiction on screen once the visitor has moved to one.
const contactTarget = computed(() => {
    const slug = shownSlug.value ?? market.value;
    return slug ? { path: lp('contact'), query: { jurisdiction: slug } } : lp('contact');
});

const root = ref(null);
const title = ref(null);
const still = reducedMotion();
const openingCover = document.querySelector('html[data-home-opening] #bp-home-opening');
const playsOpening = !still && Boolean(openingCover);
const drawn = ref(!playsOpening);
const openingComplete = ref(!playsOpening);

const scenes = JURISDICTIONS.map((j) => ({ slug: j.slug, ...HERO_SCENES[j.slug] }));
// Long enough to read a headline and its line of copy before the next country.
const SCENE_INTERVAL = 7500;

// Open on the visitor's jurisdiction (entry market, then time zone and browser language). The
// headline and copy are the same for everyone, so search engines see one page; index.html
// preloads this same photograph (keep its pick in step with siteUrl.js).
function initialSceneIndex() {
    const idx = scenes.findIndex((s) => s.slug === jurisdictionFromPath());
    return idx >= 0 ? idx : 0;
}

const firstScene = initialSceneIndex();
const scene = ref(firstScene);
const pendingScene = ref(null);
// Share the jurisdiction on screen with the sections that follow it (the agencies strip).
watch(scene, (i) => (heroJurisdiction.value = scenes[i].slug), { immediate: true });
const inView = ref(true);
const pageVisible = ref(!document.hidden);
const paused = ref(false);
const live = computed(() => inView.value && pageVisible.value);
// The carousel runs on the shared home only; a country home keeps its own photograph.
const autoplay = computed(() => !market.value && !still);
const rotating = computed(() => autoplay.value && openingComplete.value && live.value && !paused.value && pendingScene.value === null);
// Bumped whenever the timer (re)starts, so the progress line on the active tab restarts with it.
const cycle = ref(0);
// Starts the slow push-in on the first photograph (later ones start as they become active).
const zoom = ref(false);
const startZoom = () => requestAnimationFrame(() => requestAnimationFrame(() => (zoom.value = true)));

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
// Seconds within one pass of the mark. A scene change crossfades the photographs over 1.2s
// (.hh-scene) and comes every SCENE_INTERVAL, so the old mark leaves during the crossfade and
// the new one has grown and been glinted well before the next change.
const MARK_TIMING = { exit: 0.6, exitStagger: 0.1, regrowAt: 0.75, grow: 2.4, stagger: 0.4, glint: 1.5 };

let ctx;
let split;
let unbindPointer;
let observer;
let rotationTimer;
let blades = [];
let glint = null;
let markTl = null;

function updateVisibility() {
    pageVisible.value = !document.hidden;
}

function advanceScene() {
    const images = root.value.querySelectorAll('.hh-scene img');
    for (let offset = 1; offset < scenes.length; offset++) {
        const next = (scene.value + offset) % scenes.length;
        const img = images[next];
        if (img?.complete && img.naturalWidth) {
            scene.value = next;
            return;
        }
    }
}

async function selectScene(index) {
    pendingScene.value = index;
    await nextTick();
    const img = root.value?.querySelector(`[data-scene="${index}"] img`);
    if (img && !(img.complete && img.naturalWidth)) await img.decode().catch(() => {});
    if (!root.value || pendingScene.value !== index) return;
    if (img?.naturalWidth) scene.value = index;
    pendingScene.value = null;
}

function updateRotation() {
    clearInterval(rotationTimer);
    if (!rotating.value) return;
    cycle.value++;
    rotationTimer = setInterval(() => {
        advanceScene();
        cycle.value++;
    }, SCENE_INTERVAL);
}

watch(rotating, updateRotation);
watch(live, (on) => markTl && (on ? markTl.resume() : markTl.pause()));
// Every change of jurisdiction, automatic or clicked, replays the mark over the new city and
// brings in that country's copy.
watch(scene, (i) => {
    drawMark();
    swapCopy(scenes[i].slug);
});

// Copy change: the current lines lift away together, the new country's copy is put in, and it
// rises in line by line; the gold brushstroke then underlines the new accent word. A newer change
// cancels an older one at any point, so fast clicking never leaves half-faded copy.
let copyTween = null;
let copyRun = 0;
const copyTargets = () => (root.value ? root.value.querySelectorAll('.hh-eyebrow span, .hh-title, .hh-lead') : []);

function swapCopy(slug) {
    const run = ++copyRun;
    copyTween?.kill();
    if (still || !root.value) {
        shownSlug.value = slug;
        return;
    }
    copyTween = gsap.to(copyTargets(), {
        opacity: 0,
        y: -12,
        duration: 0.38,
        ease: 'power2.in',
        stagger: 0.04,
        onComplete: async () => {
            if (run !== copyRun) return;
            drawn.value = false;
            shownSlug.value = slug;
            await nextTick();
            if (run !== copyRun || !root.value) return;
            copyTween = gsap.fromTo(
                copyTargets(),
                { opacity: 0, y: 18 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.9,
                    ease: 'expo.out',
                    stagger: 0.08,
                    clearProps: 'transform',
                    onComplete: () => {
                        if (run === copyRun) drawn.value = true;
                    }
                }
            );
        }
    });
}

// The mark, one pass per jurisdiction, in the page loader's motion (.bp-loader in index.html) at
// hero pace. If a mark is showing it first leaves through its tips while the photographs
// crossfade; then each blade grows from the city, base to tip, behind a soft point of light
// (gold a beat after emerald), a glint travels up the finished mark, and it rests until the
// carousel moves on (so a paused carousel keeps a finished mark). One progress value per blade
// (0 hidden, 1 drawn, 2 gone through the tip) drives both its reveal mask and its light, so the
// light always sits on the growing edge.
function setupMark(q) {
    blades = ['em', 'gold'].map((k) => {
        const reveal = q(`.hh-draw.is-${k}`)[0];
        const rail = q(`.hh-rail.is-${k}`)[0];
        const light = q(`.hh-comet.is-${k}`)[0];
        const len = rail.getTotalLength();
        const s = { p: 0 };
        const render = () => {
            reveal.style.strokeDashoffset = (1 - s.p).toFixed(4);
            const pt = rail.getPointAtLength(Math.min(s.p, 1) * len);
            light.setAttribute('transform', `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)})`);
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

function startMark(q) {
    if (markTl || !root.value) return;
    ctx.add(() => setupMark(q));
    drawMark();
}

function bindPointer(q) {
    if (!window.matchMedia('(pointer: fine)').matches) return undefined;
    const mark = q('.hh-mark')[0];
    const x = gsap.quickTo(mark, 'x', { duration: 1.6, ease: 'power3' });
    const y = gsap.quickTo(mark, 'y', { duration: 1.6, ease: 'power3' });
    const onMove = (e) => {
        if (!live.value) return;
        const nx = e.clientX / window.innerWidth - 0.5;
        const ny = e.clientY / window.innerHeight - 0.5;
        x(nx * -30);
        y(ny * -30);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
}

function dismissCover() {
    if (openingCover) document.documentElement.removeAttribute('data-home-opening');
}

function play(q) {
    let titleTargets = title.value;
    if (isRtl.value) {
        // Keep the browser's Arabic line breaks and punctuation placement throughout the reveal.
        gsap.set(titleTargets, { yPercent: 10 });
    } else {
        // Measure without the accent's paint padding, then reveal each masked line.
        title.value.classList.add('is-measuring');
        split = SplitText.create(title.value, { type: 'lines', mask: 'lines', linesClass: 'hhline' });
        title.value.classList.replace('is-measuring', 'is-split');
        titleTargets = split.lines;
        gsap.set(titleTargets, { yPercent: 120 });
        gsap.set(title.value, { opacity: 1 });
    }

    gsap.timeline({
        onComplete: () => {
            startMark(q);
            unbindPointer = bindPointer(q);
            openingComplete.value = true;
        }
    })
        .add(startZoom, 0.2)
        .to(openingCover, { clipPath: 'inset(0% 0% 100% 0%)', duration: 1.2, ease: 'expo.inOut', onComplete: dismissCover }, 0.2)
        .to(q('.hh-media__inner'), { scale: 1, duration: 2.55, ease: 'power3.out', clearProps: 'transform' }, 0.25)
        .to(q('.hh-eyebrow__rule'), { scaleX: 1, duration: 0.8, ease: 'expo.out' }, 0.65)
        .to(q('.hh-eyebrow span'), { opacity: 1, x: 0, duration: 0.8, ease: 'expo.out' }, 0.76)
        .to(
            titleTargets,
            {
                opacity: 1,
                yPercent: 0,
                duration: 1.3,
                ease: 'expo.out',
                stagger: 0.12,
                clearProps: 'transform',
                onComplete: () => {
                    title.value?.classList.remove('is-split');
                    split?.revert();
                    split = null;
                    drawn.value = true;
                }
            },
            0.82
        )
        // The mark's first pass starts as the cover lifts, continuing the loader's motion.
        .add(() => startMark(q), 0.5)
        .to(q('[data-in]'), { opacity: 1, y: 0, duration: 1.05, ease: 'expo.out', stagger: 0.14 }, 1.32)
        .to(q('.hh-where [data-place]'), { opacity: 1, y: 0, duration: 0.95, ease: 'power3.out', stagger: 0.07 }, 1.78);
}

onMounted(() => {
    if (still) {
        dismissCover();
        return;
    }
    const q = gsap.utils.selector(root.value);
    const rtl = isRtl.value;

    // Start states, applied before the first paint.
    ctx = gsap.context(() => {
        if (!playsOpening) return;
        gsap.set(title.value, { opacity: 0 });
        gsap.set(openingCover, { clipPath: 'inset(0% 0% 0% 0%)' });
        gsap.set(q('.hh-media__inner'), { scale: 1.11 });
        gsap.set(q('[data-in]'), { opacity: 0, y: 26 });
        gsap.set(q('.hh-eyebrow span'), { opacity: 0, x: rtl ? 12 : -12 });
        gsap.set(q('.hh-eyebrow__rule'), { scaleX: 0 });
        gsap.set(q('.hh-where [data-place]'), { opacity: 0, y: 12 });
        gsap.set(q('.hh-mark .hh-draw'), { strokeDashoffset: 1 });
    }, root.value);

    if (playsOpening) {
        // Bound the wait for the photo and fonts before revealing the hero.
        const img = q('.hh-media img')[0];
        const imageReady = img.decode().catch(() => {});
        const imageTimeout = new Promise((resolve) => setTimeout(resolve, 1400));
        Promise.all([Promise.race([imageReady, imageTimeout]), fontsReady()]).then(() => {
            if (root.value) ctx.add(() => play(q));
        });
    } else {
        startZoom();
        startMark(q);
        ctx.add(() => (unbindPointer = bindPointer(q)));
    }

    observer = new IntersectionObserver(([entry]) => (inView.value = entry.isIntersecting));
    observer.observe(root.value);
    document.addEventListener('visibilitychange', updateVisibility);
    updateRotation();
});

onBeforeUnmount(() => {
    dismissCover();
    copyRun++;
    copyTween?.kill();
    clearInterval(rotationTimer);
    observer?.disconnect();
    document.removeEventListener('visibilitychange', updateVisibility);
    unbindPointer?.();
    title.value?.classList.remove('is-split');
    split?.revert();
    ctx?.revert();
});
</script>

<template>
    <section
        ref="root"
        class="hh"
        :class="{ 'is-drawn': drawn, 'is-paused': !live, 'is-still': still, 'is-auto': autoplay, 'is-rotating': rotating, 'is-zoom': zoom }"
        :style="{ '--country': JURISDICTIONS[scene].accent, '--interval': `${SCENE_INTERVAL}ms` }"
        data-hero
    >
        <div class="hh-frame bp-dark">
            <!-- Scene -->
            <div class="hh-reveal">
                <div v-parallax="5" class="hh-media">
                    <div class="hh-media__inner">
                        <!-- One photograph per jurisdiction; the visitor's loads with the page, the rest
                             once the opening has played. -->
                        <picture
                            v-for="(s, i) in scenes"
                            :key="s.slug"
                            class="hh-scene"
                            :class="{ 'is-active': i === scene }"
                            :data-scene="i"
                            :style="sceneStyle(s)"
                        >
                            <template v-if="i === scene || i === pendingScene || (!still && openingComplete)">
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
                                    :alt="i === scene ? sceneAlt(s.slug) : ''"
                                    :fetchpriority="i === firstScene ? 'high' : 'low'"
                                    decoding="async"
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
                    <!-- Changes with the jurisdiction; not announced, as it rotates on its own (the bar below says which is shown). -->
                    <p class="hh-eyebrow"><i class="hh-eyebrow__rule" aria-hidden="true"></i><span>{{ hero.eyebrow }}</span></p>
                    <h1 ref="title" class="bp-display hh-title" v-html="accent(hero.title)" />
                    <p data-in class="bp-lead hh-lead">{{ hero.lead }}</p>
                    <div data-in class="hh-actions">
                        <BpButton :to="contactTarget" variant="gold">{{ c.cta.book }}</BpButton>
                        <BpButton :to="lp('services')" variant="outline-light">{{ c.cta.exploreServices }}</BpButton>
                    </div>
                </div>
                <button
                    v-if="!still && !market"
                    data-in
                    class="hh-carousel-toggle"
                    type="button"
                    :aria-label="paused ? hero.resumeBackgrounds : hero.pauseBackgrounds"
                    @click="paused = !paused"
                >
                    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                        <path v-if="paused" d="M5 2.5 13 8l-8 5.5z" />
                        <path v-else d="M4 3h2.5v10H4zm5.5 0H12v10H9.5z" />
                    </svg>
                </button>
            </div>

            <!-- Where we set up companies, and the entities commonly formed in each -->
            <div class="hh-where" role="group" :aria-label="hero.where">
                <div class="bp-container">
                    <ul class="hh-where__list">
                        <li v-for="(j, i) in JURISDICTIONS" :key="j.slug" data-place :style="{ '--place': j.accent }">
                            <button
                                type="button"
                                class="hh-place"
                                :class="{ 'is-active': i === scene }"
                                :aria-pressed="i === scene"
                                :disabled="!openingComplete"
                                @click="selectScene(i)"
                            >
                                <span class="hh-place__head">
                                    <span class="hh-place__code">{{ j.code }}</span>
                                    <span class="hh-place__name">{{ c.jurisdictions[j.slug].name }}</span>
                                </span>
                                <span class="hh-place__entities">{{ c.jurisdictionsPage.glance.rows[j.slug][0] }}</span>
                                <!-- Time until the carousel moves on; restarts with each country and each resume -->
                                <span v-if="autoplay && i === scene" :key="cycle" class="hh-place__progress" aria-hidden="true"></span>
                            </button>
                        </li>
                    </ul>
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
    grid-template-rows: 1fr auto;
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

/* A slow push-in while each city is on screen. The outgoing photo holds its framing while it
   fades (the reset waits out the 1.2s crossfade), so nothing jumps. */
.hh-scene img {
    transform: scale(1.07);
    transition: transform 0s linear 1.3s;
}

.hh.is-zoom .hh-scene.is-active img {
    transform: scale(1);
    transition: transform calc(var(--interval, 7500ms) + 2.5s) cubic-bezier(0.25, 0.1, 0.25, 1);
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
    animation: hh-drift 18s var(--ease-in-out) infinite alternate;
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

@keyframes hh-drift {
    to {
        transform: translate3d(calc(-6% * var(--dir)), 10%, 0) scale(1.12);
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

/* The rim light, comet halos and glint follow the same accent as the active tab. */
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
    gap: 48px;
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

/* Instrument Serif's italic sits small beside Inter: lift it to the same optical size. No shadow:
   the gold is painted through the glyphs, and a shadow behind them would muddy it. */
.hh-title :deep(.bp-accent) {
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
    color: var(--gold);
    text-decoration: underline transparent;
    text-decoration-thickness: 0.025em;
    text-underline-offset: 0.16em;
}

html[lang='ar'] .hh.is-drawn .hh-title :deep(.bp-accent) {
    text-decoration-color: var(--gold);
}

/* While SplitText runs, its line masks get room for ascenders and descenders (layout unchanged).
   As a flex column the masks' negative margins don't collapse with each other, which would open
   each line gap by the padding and make the headline jump when the split reverts. Set by play()
   once the split exists: during SplitText's own measuring it would break lines. */
.hh-title.is-split {
    display: flex;
    flex-direction: column;
}

/* Masks only: a bare `> div` also matched SplitText's temporary word boxes while it measured,
   moving their tops and so the line breaks. */
.hh-title > :deep(.hhline-mask) {
    padding-block: 0.16em;
    margin-block: -0.16em;
}

/* While SplitText measures (.is-measuring, see play()), the accent has no paint padding, so its
   box top lines up with the words around it and the line test holds. */
.hh-title.is-measuring :deep(.bp-accent) {
    display: inline-block;
    vertical-align: top;
}

/* Accent word: gold with a passing sheen, underlined by a brushstroke once the line lands.
   The gold is painted with background-clip: text, so any part of a glyph outside this box
   is invisible: the italic g's descender drops below the tight line box and its tail swings
   left of it. Padding gives the glyphs room; matching negative margins keep the layout.
   Off while SplitText measures lines (.is-measuring). */
html:not([dir='rtl']) .hh-title:not(.is-measuring) :deep(.bp-accent) {
    --pad-t: 0.06em;
    --pad-b: 0.3em;
    --pad-s: 0.14em;
    --pad-e: 0.08em;
    position: relative;
    display: inline-block;
    padding: var(--pad-t) 0 var(--pad-b);
    padding-inline: var(--pad-s) var(--pad-e);
    margin-block: calc(-1 * var(--pad-t)) calc(-1 * var(--pad-b));
    /* end margin nets out to the 0.04em the base .bp-accent style adds */
    margin-inline: calc(-1 * var(--pad-s)) calc(0.04em - var(--pad-e));
    color: transparent;
    background: linear-gradient(105deg, #c89b48 0%, #c89b48 40%, #f6e4b8 50%, #c89b48 60%, #c89b48 100%) 100% 0 / 300% 100%;
    -webkit-background-clip: text;
    background-clip: text;
    animation: hh-sheen 8s var(--ease-in-out) 3.4s infinite;
}

@keyframes hh-sheen {
    0% {
        background-position: 100% 0;
    }
    30%,
    100% {
        background-position: 0% 0;
    }
}

/* Brushstroke sits below the descenders (offsets undo the accent's paint padding) */
html:not([dir='rtl']) .hh-title :deep(.bp-accent)::after {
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

.hh.is-drawn .hh-title :deep(.bp-accent)::after {
    clip-path: inset(0 0 0 0);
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
    gap: 12px;
    margin-top: clamp(28px, 2.8vw, 40px);
}

/* Buttons, hero only: a metallic gold with a lit top edge and a warm glow, and a frosted-glass
   partner. Hover lifts with `translate`, so the shared press-in (transform) still works. */
.hh-actions :deep(.bp-btn) {
    transition:
        color 0.45s var(--ease-out),
        border-color 0.45s var(--ease-out),
        box-shadow 0.5s var(--ease-out),
        translate 0.5s var(--ease-out),
        transform 0.45s var(--ease-out);
}

.hh-actions :deep(.bp-btn--gold) {
    --btn-bg: linear-gradient(180deg, #e6c88a 0%, #c89b48 58%, #b68737 100%);
    --btn-fill: linear-gradient(180deg, #f1dcab 0%, #dcb66c 100%);
    box-shadow:
        inset 0 1px 0 rgba(255, 248, 230, 0.55),
        inset 0 -1px 0 rgba(90, 60, 10, 0.18),
        0 12px 32px -12px rgba(200, 155, 72, 0.6);
}

/* A band of light crosses the gold on hover */
.hh-actions :deep(.bp-btn--gold)::after {
    content: '';
    position: absolute;
    inset: 0;
    z-index: -1;
    background: linear-gradient(105deg, transparent 30%, rgba(255, 250, 235, 0.55) 50%, transparent 70%);
    transform: translateX(-120%);
    pointer-events: none;
}

.hh-actions :deep(.bp-btn--outline-light) {
    --btn-bg: rgba(246, 243, 236, 0.06);
    --btn-border: rgba(246, 243, 236, 0.26);
    -webkit-backdrop-filter: blur(14px) saturate(140%);
    backdrop-filter: blur(14px) saturate(140%);
    box-shadow: inset 0 1px 0 rgba(246, 243, 236, 0.08);
}

@media (hover: hover) and (prefers-reduced-motion: no-preference) {
    .hh-actions :deep(.bp-btn:hover) {
        translate: 0 -2px;
    }

    .hh-actions :deep(.bp-btn--gold:hover) {
        box-shadow:
            inset 0 1px 0 rgba(255, 248, 230, 0.6),
            inset 0 -1px 0 rgba(90, 60, 10, 0.18),
            0 18px 40px -12px rgba(200, 155, 72, 0.8);
    }

    .hh-actions :deep(.bp-btn--gold:hover)::after {
        transform: translateX(120%);
        transition: transform 0.9s var(--ease-out);
    }

    .hh-actions :deep(.bp-btn--outline-light:hover) {
        box-shadow: 0 14px 34px -14px rgba(0, 0, 0, 0.5);
    }
}

html[dir='rtl'] .hh-actions :deep(.bp-btn--gold)::after {
    background: linear-gradient(-105deg, transparent 30%, rgba(255, 250, 235, 0.55) 50%, transparent 70%);
    transform: translateX(120%);
}

@media (hover: hover) and (prefers-reduced-motion: no-preference) {
    html[dir='rtl'] .hh-actions :deep(.bp-btn--gold:hover)::after {
        transform: translateX(-120%);
    }
}

.hh-carousel-toggle {
    position: absolute;
    inset-inline-end: var(--gutter);
    inset-block-end: 4px;
    display: grid;
    place-items: center;
    width: 44px;
    height: 44px;
    border: 1px solid var(--line-dark);
    border-radius: 50%;
    background: var(--em-950);
    color: var(--on-dark);
    cursor: pointer;
}

.hh-carousel-toggle:hover {
    border-color: var(--gold);
    color: var(--gold);
}

/* ---------- Jurisdiction bar ---------- */
.hh-where {
    position: relative;
    z-index: 1;
    border-top: 1px solid rgba(246, 243, 236, 0.12);
    background: linear-gradient(180deg, rgba(2, 26, 20, 0.28), rgba(2, 26, 20, 0.62));
    box-shadow: inset 0 1px 0 rgba(246, 243, 236, 0.05);
}

@supports ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
    .hh-where {
        background: linear-gradient(180deg, rgba(2, 26, 20, 0.18), rgba(2, 26, 20, 0.5));
        -webkit-backdrop-filter: blur(22px) saturate(150%);
        backdrop-filter: blur(22px) saturate(150%);
    }
}

.hh-where__list {
    display: grid;
    grid-auto-flow: column;
    grid-auto-columns: minmax(208px, 1fr);
    overflow-x: auto;
    scrollbar-width: none;
    margin-inline: calc(-1 * var(--gutter));
    padding-inline: var(--gutter);
}

.hh-where__list::-webkit-scrollbar {
    display: none;
}

@media (min-width: 1024px) {
    .hh-where__list {
        grid-auto-columns: minmax(0, 1fr);
        overflow: visible;
        margin-inline: 0;
        padding-inline: 0;
    }
}

.hh-where__list > li + li {
    border-inline-start: 1px solid var(--line-dark);
}

.hh-place {
    position: relative;
    display: grid;
    align-content: start;
    gap: 6px;
    width: 100%;
    height: 100%;
    padding: 20px 24px 22px;
    border: 0;
    background: transparent;
    color: var(--on-dark-2);
    font: inherit;
    text-align: start;
    cursor: pointer;
}

.hh-place:disabled {
    cursor: default;
}

.hh-where__list > li:first-child .hh-place {
    padding-inline-start: 0;
}

/* A rule in the jurisdiction's own colour draws across the top of the cell on hover and while it is on screen */
.hh-place::before {
    content: '';
    position: absolute;
    inset-inline: 0;
    top: -1px;
    height: 2px;
    background: var(--place, var(--gold));
    transform: scaleX(0);
    transform-origin: left center;
    transition: transform 0.6s var(--ease-out);
}

html[dir='rtl'] .hh-place::before {
    transform-origin: right center;
}

.hh-place:hover::before,
.hh-place:focus-visible::before {
    transform: scaleX(1);
}

/* Highlight the jurisdiction shown in the carousel without moving the navigation bar. */
.hh-place__name,
.hh-place__code {
    transition:
        color 0.5s var(--ease-out),
        opacity 0.5s var(--ease-out);
}

.hh-place:not(.is-active):not(:hover):not(:focus-visible) .hh-place__name {
    color: var(--on-dark-2);
}

.hh-place:not(.is-active):not(:hover):not(:focus-visible) .hh-place__code {
    opacity: 0.55;
}

.hh-place.is-active::before {
    transform: scaleX(1);
}

/* While the carousel runs, the active tab's rule is a timer instead: it fills over the interval
   and stops where it is when the carousel is paused or scrolled away. */
.hh.is-auto .hh-place.is-active::before {
    opacity: 0.22;
}

.hh-place__progress {
    position: absolute;
    inset-inline: 0;
    top: -1px;
    height: 2px;
    background: var(--place, var(--gold));
    box-shadow: 0 0 12px color-mix(in srgb, var(--place, var(--gold)) 60%, transparent);
    transform: scaleX(0);
    transform-origin: left center;
    animation: hh-progress var(--interval, 7500ms) linear forwards;
    animation-play-state: paused;
    pointer-events: none;
}

html[dir='rtl'] .hh-place__progress {
    transform-origin: right center;
}

.hh.is-rotating .hh-place__progress {
    animation-play-state: running;
}

@keyframes hh-progress {
    to {
        transform: scaleX(1);
    }
}

.hh-place.is-active .hh-place__code {
    color: var(--place, var(--gold));
}

.hh-place.is-active .hh-place__entities {
    color: var(--on-dark-2);
}

.hh-place__head {
    display: flex;
    align-items: baseline;
    gap: 10px;
    min-width: 0;
}

.hh-place__code {
    flex: none;
    font-family: 'Inter', sans-serif;
    font-size: 0.68rem;
    font-weight: 700;
    letter-spacing: 0.1em;
    color: var(--gold);
}

.hh-place__name {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-size: 0.95rem;
    font-weight: 600;
    color: var(--on-dark);
}

.hh-place__entities {
    font-size: 0.82rem;
    line-height: 1.45;
    color: var(--on-dark-3);
    transition: color 0.4s var(--ease-out);
}

.hh-place:hover .hh-place__entities {
    color: var(--on-dark-2);
}

html[lang='ar'] .hh-place__entities {
    font-size: 0.88rem;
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

/* Short laptop screens: tighten vertical rhythm so the jurisdiction bar stays above the fold */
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

/* ---------- Paused (off screen) and still (reduced motion) ---------- */
.hh.is-paused .hh-glow,
.hh.is-paused .hh-grain,
.hh.is-paused .hh-title :deep(.bp-accent) {
    animation-play-state: paused;
}

.hh.is-still .hh-glow,
.hh.is-still .hh-grain,
.hh.is-still .hh-title :deep(.bp-accent) {
    animation: none;
}

.hh.is-still .hh-scene,
.hh.is-still .hh-scene img {
    transition: none;
    transform: none;
}

.hh.is-still .hh-comet {
    display: none;
}
</style>
