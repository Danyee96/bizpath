<script setup>
// Principles (home "Our approach", about "What guides us"), in the manner of Apple's feature
// tiles: a two-tone headline, then one rounded tile per principle.
//
// layout="grid"  — four equal tiles (about page).
// layout="bento" — the first principle as a large lead tile with a line drawing of one point
//                  of contact linked to everything around it, the fourth as a wide tile, the
//                  other two beside them; `stats` adds a strip of proof points underneath. On
//                  phones the tiles become one swipeable row.
//
// `icons` names one icon per item, in order (see ICONS); an item without one shows its number.
import { onBeforeUnmount, onMounted, ref, useId } from 'vue';
import { gsap, reducedMotion } from '../../motion';
import BpStatementHead from '../../components/BpStatementHead.vue';

const props = defineProps({
    eyebrow: { type: String, required: true },
    title: { type: String, required: true },
    lead: { type: String, default: '' },
    items: { type: Array, required: true },
    icons: { type: Array, default: () => [] },
    layout: { type: String, default: 'grid' },
    tone: { type: String, default: 'dark' },
    /** [{ value, label }] */
    stats: { type: Array, default: () => [] }
});

const titleId = `${useId()}-title`;
const bento = props.layout === 'bento';
const isFeature = (i) => bento && i === 0;
const isWide = (i) => bento && i === 3 && props.items.length === 4;
const featureVisual = ref(null);
const still = reducedMotion();

let featureObserver;
let featureContext;
let featureTimeline;

function prepareFeatureVisual() {
    const visual = featureVisual.value;
    if (!visual || featureContext) return;

    featureContext = gsap.context(() => {
        const center = visual.querySelectorAll('.hv-center');
        const connectors = visual.querySelectorAll('.hv-connector');
        const satellites = visual.querySelectorAll('.hv-satellite');
        const satelliteStrokes = visual.querySelectorAll('.hv-satellite .bp-draw');

        gsap.set([...center, ...connectors, ...satelliteStrokes], { strokeDasharray: 1, strokeDashoffset: 1 });
        gsap.set(satellites, { opacity: 0, scale: 0.84, transformOrigin: '50% 50%' });

        featureTimeline = gsap
            .timeline({ paused: true })
            .to(center, { strokeDashoffset: 0, duration: 0.72, stagger: 0.07, ease: 'power2.inOut' })
            .to(connectors, { strokeDashoffset: 0, duration: 0.58, stagger: 0.055, ease: 'sine.inOut' }, 0.28)
            .to(satellites, { opacity: 1, scale: 1, duration: 0.55, stagger: 0.065, ease: 'back.out(1.35)' }, 0.46)
            .to(satelliteStrokes, { strokeDashoffset: 0, duration: 0.72, stagger: 0.035, ease: 'sine.inOut' }, 0.5)
            .to('.hv-center-ring', { scale: 1.035, transformOrigin: '50% 50%', duration: 0.32, ease: 'sine.out' }, 1.12)
            .to('.hv-center-ring', { scale: 1, duration: 0.55, ease: 'sine.inOut' });
    }, visual);
}

onMounted(() => {
    if (still || !featureVisual.value) return;
    prepareFeatureVisual();
    featureObserver = new IntersectionObserver(
        ([entry]) => {
            if (!entry?.isIntersecting) return;
            featureObserver?.disconnect();
            featureTimeline?.play(0);
        },
        { threshold: 0.35, rootMargin: '0px 0px -24px 0px' }
    );
    featureObserver.observe(featureVisual.value);
});

onBeforeUnmount(() => {
    featureObserver?.disconnect();
    featureContext?.revert();
});

// 32 × 32 line icons, drawn to sit with SF Symbols: 1.75 strokes, round caps and joins.
const ICONS = {
    team: '<circle cx="12" cy="11" r="4"/><path d="M4.5 25.5c.8-4.3 3.8-6.8 7.5-6.8s6.7 2.5 7.5 6.8"/><circle cx="21.8" cy="11.8" r="3.2"/><path d="M20.6 18.7c3.5-.3 6.2 1.9 6.9 5.8"/>',
    clarity: '<path d="M9 4.5h10l5 5v18H9z"/><path d="M19 4.5v5h5"/><path d="m12.6 19 3 3 5.4-5.8"/>',
    plan: '<circle cx="16" cy="16" r="11"/><circle cx="16" cy="16" r="6.4"/><circle cx="16" cy="16" r="1.6" fill="currentColor"/>',
    support: '<rect x="5" y="7" width="22" height="20" rx="3.5"/><path d="M5 12.8h22M11 4.5v5M21 4.5v5"/><path d="m12.2 19.8 2.8 2.8 5-5.2"/>',
    answers: '<path d="M9.5 5h13A3.5 3.5 0 0 1 26 8.5v9a3.5 3.5 0 0 1-3.5 3.5H15l-6 5v-5h.5A3.5 3.5 0 0 1 6 17.5v-9A3.5 3.5 0 0 1 9.5 5Z"/><path d="M11 11h10M11 15h6"/>',
    ownership: '<path d="M16 4.5 25.5 8v7.5c0 6-4 10.3-9.5 12-5.5-1.7-9.5-6-9.5-12V8z"/><path d="m11.8 16.2 3 3 5.6-6"/>',
    discretion: '<rect x="7" y="14" width="18" height="13" rx="3"/><path d="M11 14v-3.5a5 5 0 0 1 10 0V14M16 19.3v3"/>',
    longview: '<path d="M5 26h22"/><path d="m7 20.5 6-6 4.5 4.5L26 10"/><path d="M20.5 10H26v5.5"/>'
};
</script>

<template>
    <section class="bp-section hpr" :class="[`is-${layout}`, tone === 'light' ? 'is-light' : 'bp-dark']" :aria-labelledby="titleId">
        <div class="bp-container">
            <BpStatementHead :title-id="titleId" :eyebrow="eyebrow" :title="title" :lead="lead" />

            <div class="hpr-scroller">
                <ul v-reveal.children="{ y: 28, stagger: 0.08 }" class="hpr-grid" role="list">
                    <li v-for="(item, i) in items" :key="item.title" class="hpr-tile" :class="{ 'is-feature': isFeature(i), 'is-wide': isWide(i) }">
                        <!-- Lead tile: you, one team, linked to every filing and authority around it -->
                        <div v-if="isFeature(i)" ref="featureVisual" class="hpr-visual" aria-hidden="true">
                            <svg viewBox="0 0 400 240" fill="none">
                                <path pathLength="1" class="bp-draw hv-connector hv-gold" d="M153 89C120 70 100 50 74 45" />
                                <path pathLength="1" class="bp-draw hv-connector hv-gold" d="M151 129C118 140 90 162 56 166" />
                                <path pathLength="1" class="bp-draw hv-connector hv-gold" d="M247 89C280 70 300 50 326 45" />
                                <path pathLength="1" class="bp-draw hv-connector hv-gold" d="M249 129C282 140 310 162 344 166" />
                                <path pathLength="1" class="bp-draw hv-connector hv-gold" d="M200 164v32" />
                                <circle pathLength="1" class="bp-draw hv-center hv-center-ring hv-em" cx="200" cy="112" r="52" />
                                <circle pathLength="1" class="bp-draw hv-center hv-line" cx="200" cy="100" r="13" />
                                <path pathLength="1" class="bp-draw hv-center hv-line" d="M178 138c3.5-13 11.5-19.5 22-19.5s18.5 6.5 22 19.5" />
                                <g class="hv-satellite">
                                    <rect pathLength="1" class="bp-draw hv-line" x="40" y="28" width="34" height="34" rx="9" />
                                    <path pathLength="1" class="bp-draw hv-line" d="M49 40h16M49 47h10" />
                                </g>
                                <g class="hv-satellite">
                                    <rect pathLength="1" class="bp-draw hv-line" x="22" y="150" width="34" height="34" rx="9" />
                                    <circle pathLength="1" class="bp-draw hv-em" cx="39" cy="167" r="7" />
                                </g>
                                <g class="hv-satellite">
                                    <rect pathLength="1" class="bp-draw hv-line" x="326" y="28" width="34" height="34" rx="9" />
                                    <path pathLength="1" class="bp-draw hv-em" d="m335 45 5 5 9-10" />
                                </g>
                                <g class="hv-satellite">
                                    <rect pathLength="1" class="bp-draw hv-line" x="344" y="150" width="34" height="34" rx="9" />
                                    <path pathLength="1" class="bp-draw hv-line" d="M353 162h16M353 169h10" />
                                </g>
                                <g class="hv-satellite">
                                    <rect pathLength="1" class="bp-draw hv-line" x="183" y="196" width="34" height="34" rx="9" />
                                    <path pathLength="1" class="bp-draw hv-em" d="m192 213 5 5 9-10" />
                                </g>
                            </svg>
                        </div>
                        <span v-else class="hpr-chip" aria-hidden="true">
                            <svg v-if="ICONS[icons[i]]" class="hpr-icon" viewBox="0 0 32 32" v-html="ICONS[icons[i]]" />
                            <span v-else class="hpr-num bp-num">{{ String(i + 1).padStart(2, '0') }}</span>
                        </span>

                        <div class="hpr-copy">
                            <h3 class="hpr-title">{{ item.title }}</h3>
                            <p class="hpr-text">{{ item.text }}</p>
                        </div>
                    </li>
                </ul>
            </div>

            <dl v-if="stats.length" v-reveal="0.1" class="hpr-stats">
                <div v-for="s in stats" :key="s.label" class="hpr-stat">
                    <dt class="hpr-stat__label">{{ s.label }}</dt>
                    <dd class="hpr-stat__value bp-num">{{ s.value }}</dd>
                </div>
            </dl>
        </div>
    </section>
</template>

<style scoped>
.hpr {
    --hpr-gap: clamp(14px, 1.6vw, 20px);
    padding-block: clamp(80px, 9vw, 136px);
}

.hpr.is-light {
    --hpr-tile: var(--paper-2);
    --hpr-feature: radial-gradient(90% 70% at 50% 30%, rgba(47, 158, 121, 0.13), transparent 70%), var(--paper-2);
    --hpr-chip: color-mix(in srgb, var(--em-600) 8%, var(--paper));
    --hpr-accent: var(--em-700);
    --hpr-diagram-gold: var(--gold-700);
    --hpr-title: var(--ink);
    --hpr-text: var(--ink-2);
    --hpr-rule: var(--line);
}

.hpr.is-light :deep(.bs-lead) {
    color: var(--ink-3);
}

.hpr-scroller {
    margin-top: clamp(36px, 4.4vw, 56px);
}

.hpr-grid {
    display: grid;
    gap: var(--hpr-gap);
}

/* Four equal tiles (about page) */
@media (min-width: 640px) {
    .hpr.is-grid .hpr-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }
}

@media (min-width: 1200px) {
    .hpr.is-grid .hpr-grid {
        grid-template-columns: repeat(4, minmax(0, 1fr));
    }
}

/* Bento: lead tile 2 × 2, two tiles beside it, the last one wide beneath them */
@media (min-width: 640px) {
    .hpr.is-bento .hpr-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    .hpr.is-bento .is-feature,
    .hpr.is-bento .is-wide {
        grid-column: span 2;
    }
}

@media (min-width: 1200px) {
    .hpr.is-bento .hpr-grid {
        grid-template-columns: repeat(4, minmax(0, 1fr));
    }
    .hpr.is-bento .is-feature {
        grid-row: span 2;
    }
}

/* Phones: the bento becomes one swipeable row. The row scrolls sideways only; the deep bottom
   padding leaves room for tiles rising in (v-reveal, 28px) and the negative margin returns it. */
@media (max-width: 639px) {
    .hpr.is-bento .hpr-scroller {
        margin-inline: calc(var(--gutter) * -1);
        margin-bottom: -32px;
        overflow-x: auto;
        overflow-y: hidden;
        overscroll-behavior-x: contain;
        scroll-snap-type: x mandatory;
        scroll-padding-inline: var(--gutter);
        scrollbar-width: none;
    }
    .hpr.is-bento .hpr-scroller::-webkit-scrollbar {
        display: none;
    }
    .hpr.is-bento .hpr-grid {
        display: flex;
        width: max-content;
        padding-inline: var(--gutter);
        padding-bottom: 32px;
    }
    .hpr.is-bento .hpr-tile {
        width: min(82vw, 320px);
        min-height: 380px;
        scroll-snap-align: start;
    }
}

/* Tiles: a shade lighter than the ground, lit slightly from the top; content sits at the
   bottom so every tile's copy lines up */
.hpr-tile {
    display: flex;
    flex-direction: column;
    min-height: clamp(240px, 19vw, 280px);
    padding: clamp(26px, 2.4vw, 34px);
    border-radius: 28px;
    background: var(--hpr-tile, linear-gradient(180deg, rgba(246, 243, 236, 0.085), rgba(246, 243, 236, 0.04)));
    overflow: hidden;
}

.hpr-chip {
    display: grid;
    place-items: center;
    flex: none;
    width: 52px;
    height: 52px;
    border-radius: 15px;
    background: var(--hpr-chip, rgba(246, 243, 236, 0.08));
}

.hpr-icon {
    width: 28px;
    height: 28px;
    fill: none;
    stroke: var(--hpr-accent, var(--gold-300));
    stroke-width: 1.75;
    stroke-linecap: round;
    stroke-linejoin: round;
}

.hpr-num {
    font-size: 0.95rem;
    font-weight: 600;
    color: var(--hpr-accent, var(--gold-300));
}

.hpr-copy {
    margin-top: auto;
    padding-top: 28px;
}

.hpr-title {
    font-size: clamp(1.25rem, 1.6vw, 1.5rem);
    font-weight: 600;
    line-height: 1.2;
    letter-spacing: -0.02em;
    color: var(--hpr-title, var(--on-dark));
    text-wrap: balance;
}

.hpr-text {
    max-width: 34rem;
    margin-top: 12px;
    font-size: 1.0625rem;
    line-height: 1.5;
    color: var(--hpr-text, var(--on-dark-2));
    text-wrap: pretty;
}

html[lang='ar'] .hpr-title {
    letter-spacing: 0;
    line-height: 1.4;
    font-weight: 700;
}

html[lang='ar'] .hpr-text {
    line-height: 1.8;
}

/* Lead tile: an emerald glow behind the drawing, a larger title */
.hpr-tile.is-feature {
    background: var(
        --hpr-feature,
        radial-gradient(90% 70% at 50% 30%, rgba(47, 158, 121, 0.26), transparent 70%),
        linear-gradient(180deg, rgba(246, 243, 236, 0.09), rgba(246, 243, 236, 0.04))
    );
}

.is-feature .hpr-title {
    font-size: clamp(1.6rem, 2.4vw, 2.25rem);
    line-height: 1.12;
    letter-spacing: -0.026em;
}

.is-feature .hpr-text {
    font-size: clamp(1.0625rem, 1.25vw, 1.1875rem);
}

.hpr-visual {
    display: grid;
    place-items: center;
    flex: 1;
    min-height: 170px;
}

.hpr-visual svg {
    width: 100%;
    max-width: 420px;
    height: auto;
}

.hpr-visual :is(path, circle, rect) {
    stroke-width: 1.6;
    stroke-linecap: round;
    stroke-linejoin: round;
    vector-effect: non-scaling-stroke;
}

.hv-line {
    stroke: var(--hpr-text, rgba(246, 243, 236, 0.82));
}

.hv-em {
    stroke: var(--hpr-accent, #3fb58c);
}

.hv-gold {
    stroke: var(--hpr-diagram-gold, var(--gold-300));
}

/* Proof points ------------------------------------------------------------ */
.hpr-stats {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    margin-top: var(--hpr-gap);
    padding-block: clamp(22px, 2.6vw, 34px);
    border-radius: 28px;
    background: var(--hpr-tile, rgba(246, 243, 236, 0.05));
}

/* dt comes first in the markup (as a description list requires); column-reverse shows the
   value above it, and flex-end (the top, in a reversed column) keeps every value on one line
   when a label wraps */
.hpr-stat {
    display: flex;
    flex-direction: column-reverse;
    justify-content: flex-end;
    align-items: center;
    gap: 8px;
    padding-inline: 12px;
    text-align: center;
}

.hpr-stat + .hpr-stat {
    border-inline-start: 1px solid var(--hpr-rule, var(--line-dark));
}

.hpr-stat__value {
    margin: 0;
    font-size: clamp(2.1rem, 4vw, 3.4rem);
    font-weight: 600;
    line-height: 1;
    letter-spacing: -0.03em;
    background: linear-gradient(90deg, #6fd3ab, var(--gold-300));
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
}

.is-light .hpr-stat__value {
    background: none;
    color: var(--hpr-accent);
}

.hpr-stat__label {
    font-size: clamp(0.8125rem, 1vw, 0.95rem);
    font-weight: 500;
    color: var(--hpr-text, var(--on-dark-2));
}
</style>
