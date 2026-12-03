<script setup>
// How it works, in the manner of an Apple product-page gallery: a two-tone headline (see
// BpStatementHead), then the steps as large rounded tiles
// in one horizontal row that snaps card by card. The row lines up with the page container and
// runs off the far edge, so the next step always peeks in; round paddles below page through it.
// The last step, the outcome, gets a white tile. Swipe, trackpad and keyboard all scroll the row.
//
// Motion: a path runs through the steps — a node and a line on each tile, reaching into the next.
// When the section scrolls into view, the tiles in view rise in turn and the path draws from step
// to step, then each tile's text settles and its line art draws. Tiles further along play the
// same entrance as they are swiped or paged into view. A bar beside the paddles shows how far
// through the steps the row is. With reduced motion everything is static.
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { useSite } from '../../i18n';
import { ENTRANCE_PROPS, drawStrokes, gsap, hideStrokes, presetStyles, reducedMotion } from '../../motion';
import BpGlyph from '../../components/BpGlyph.vue';
import BpStatementHead from '../../components/BpStatementHead.vue';

const { c, isRtl } = useSite();
const copy = computed(() => c.value.home.process);
const steps = computed(() => copy.value.steps);

// One line-art illustration per step, in step order (see BpGlyph for the set).
const GLYPHS = ['partners', 'compass', 'stamp', 'government', 'banking', 'formation'];

const root = ref(null);
const track = ref(null);
const atStart = ref(true);
const atEnd = ref(false);
const scrollable = ref(false);
const progress = ref(1);
const still = reducedMotion();

function update() {
    const el = track.value;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const x = Math.max(0, isRtl.value ? -el.scrollLeft : el.scrollLeft);
    scrollable.value = max > 2;
    atStart.value = x <= 2;
    atEnd.value = x >= max - 2;
    progress.value = el.scrollWidth ? Math.min(1, (x + el.clientWidth) / el.scrollWidth) : 1;
}

// Entrance --------------------------------------------------------------------
let ctx;
let io;

const parts = (card) => ({
    node: card.querySelector('.hp-card__node'),
    label: card.querySelector('.hp-card__label'),
    line: card.querySelector('.hp-card__line'),
    copy: card.querySelectorAll('.hp-card__title, .hp-card__text'),
    art: card.querySelector('.hp-card__art'),
    strokes: card.querySelectorAll('.hp-card__art .bp-draw')
});

// Inline styles, not gsap.set, so hiding the cards on mount reads nothing (presetStyles in motion.js).
// Returns the undos.
function hide(card) {
    const p = parts(card);
    return [
        presetStyles([card], { opacity: '0', translate: '0px 20px' }),
        presetStyles([p.node], { scale: '0' }),
        presetStyles([p.label, ...p.copy], { opacity: '0', translate: '0px 8px' }),
        presetStyles([p.line], { scale: '0 1' }),
        presetStyles([p.art], { opacity: '0', translate: '0px 10px' }),
        hideStrokes(p.strokes)
    ];
}

function play(card, delay) {
    const p = parts(card);
    const tl = gsap.timeline({ delay });
    tl.to(card, { opacity: 1, y: 0, duration: 0.65, ease: 'power3.out', clearProps: ENTRANCE_PROPS })
        .to(p.node, { scale: 1, duration: 0.35, ease: 'power3.out' }, 0.1)
        .to(p.label, { opacity: 1, y: 0, duration: 0.45, ease: 'power3.out' }, 0.12);
    if (p.line) tl.to(p.line, { scaleX: 1, duration: 0.55, ease: 'power2.inOut' }, 0.16);
    tl.to(p.copy, { opacity: 1, y: 0, duration: 0.5, stagger: 0.05, ease: 'power3.out' }, 0.16);
    if (p.art) tl.to(p.art, { opacity: 1, y: 0, duration: 0.62, ease: 'power3.out', clearProps: ENTRANCE_PROPS }, 0.2);
    // Measured when it plays (the tile is laid out by then), so the strokes draw cleanly at any size.
    tl.add(() => ctx?.add(() => drawStrokes(p.strokes, { duration: 1.1, stagger: 0.06 })), 0.26);
}

function setupMotion() {
    if (still) return;
    const cards = Array.from(track.value.querySelectorAll('.hp-card'));
    ctx = gsap.context(() => {
        const undo = cards.flatMap(hide);
        return () => undo.forEach((show) => show());
    }, root.value);
    // The viewport observer accounts for both page scroll and clipping by the horizontal gallery.
    io = new IntersectionObserver(
        (entries) => {
            const visible = new Set(entries.filter((entry) => entry.isIntersecting && entry.intersectionRatio >= 0.12).map((entry) => entry.target));
            ctx.add(() => {
                cards.filter((card) => visible.has(card)).forEach((card, i) => {
                    io.unobserve(card);
                    play(card, Math.min(i * 0.07, 0.16));
                });
            });
        },
        { threshold: 0.12 }
    );
    cards.forEach((card) => io.observe(card));
}

// Page by however many whole tiles fit in view, as Apple's galleries do.
function page(dir) {
    const el = track.value;
    const card = el?.querySelector('.hp-card');
    if (!card) return;
    const style = getComputedStyle(el);
    const step = card.getBoundingClientRect().width + (parseFloat(style.columnGap) || 0);
    const inView = Math.max(1, Math.floor((el.clientWidth - (parseFloat(style.paddingInlineStart) || 0)) / step));
    el.scrollBy({ left: dir * (isRtl.value ? -1 : 1) * inView * step, behavior: still ? 'auto' : 'smooth' });
}

let ro;
onMounted(() => {
    track.value?.addEventListener('scroll', update, { passive: true });
    // A ResizeObserver reports once as soon as it observes, after layout, so it also takes the
    // first measurement without forcing a layout while the page mounts.
    ro = new ResizeObserver(update);
    if (track.value) ro.observe(track.value);
    setupMotion();
});
onBeforeUnmount(() => {
    track.value?.removeEventListener('scroll', update);
    ro?.disconnect();
    io?.disconnect();
    ctx?.revert();
});
</script>

<template>
    <section ref="root" class="bp-section hp" aria-labelledby="home-process-title">
        <div class="bp-container">
            <BpStatementHead title-id="home-process-title" :eyebrow="copy.eyebrow" :title="copy.title" :lead="copy.lead" />
        </div>

        <div ref="track" class="hp-track" tabindex="0" role="region" aria-labelledby="home-process-title">
            <ol class="hp-list" role="list">
                <li v-for="(s, i) in steps" :key="s.title" class="hp-card" :class="{ 'is-final': i === steps.length - 1 }">
                    <p class="hp-card__step">
                        <span class="hp-card__node" aria-hidden="true"></span>
                        <span class="hp-card__label">{{ copy.stepLabel }} {{ i + 1 }}</span>
                        <span v-if="i < steps.length - 1" class="hp-card__line" aria-hidden="true"></span>
                    </p>
                    <h3 class="hp-card__title">{{ s.title }}</h3>
                    <p class="hp-card__text">{{ s.text }}</p>
                    <span v-if="GLYPHS[i]" class="hp-card__art" aria-hidden="true"><BpGlyph :name="GLYPHS[i]" :animate="false" /></span>
                </li>
            </ol>
        </div>

        <div v-if="scrollable" class="bp-container hp-paddles">
            <button type="button" class="hp-paddle" :aria-label="copy.prev" :disabled="atStart" @click="page(-1)">
                <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M14.5 6.5 9 12l5.5 5.5" /></svg>
            </button>
            <button type="button" class="hp-paddle" :aria-label="copy.next" :disabled="atEnd" @click="page(1)">
                <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M9.5 6.5 15 12l-5.5 5.5" /></svg>
            </button>
            <span class="hp-progress" aria-hidden="true"><span class="hp-progress__fill" :style="{ transform: `scaleX(${progress})` }"></span></span>
        </div>
    </section>
</template>

<style scoped>
.hp {
    /* Start of the content column: tiles line up with the heading above them */
    --hp-edge: max(var(--gutter), calc((100% - 1320px) / 2));
    --hp-gap: clamp(14px, 1.6vw, 20px);
    --hp-tile: var(--paper-2);
    /* Paper, the page's light ground (no pure-white sections); the sand tiles still step up from it */
    background: var(--paper);
}

/* Gallery ------------------------------------------------------------------- */
/* Scrolls sideways only, including while tiles are rising into place. */
.hp-track {
    margin-top: clamp(40px, 5vw, 64px);
    margin-bottom: -16px;
    overflow-x: auto;
    overflow-y: hidden;
    overscroll-behavior-x: contain;
    scroll-snap-type: x mandatory;
    scroll-padding-inline: var(--hp-edge);
    scrollbar-width: none;
}

.hp-track::-webkit-scrollbar {
    display: none;
}

.hp-track:focus-visible {
    outline: 2px solid var(--em-600);
    outline-offset: -2px;
}

@media (prefers-reduced-motion: no-preference) {
    .hp-track {
        scroll-behavior: smooth;
    }
}

/* Padding on the row (not the scroller) so the end margin is kept when scrolled to the end;
   percentages resolve against the scroller, i.e. the full page width. The deep bottom padding
   leaves room for a tile rising in, so it is never clipped; the track's
   negative margin takes that room back out of the layout. */
.hp-list {
    display: flex;
    gap: var(--hp-gap);
    width: max-content;
    padding-inline: var(--hp-edge);
    padding-block: 4px 24px;
}

.hp-card {
    flex: none;
    display: flex;
    flex-direction: column;
    --hp-pad: clamp(28px, 2.6vw, 36px);
    /* Positioned so tiles always paint in order: each tile covers the path reaching in from the one before */
    position: relative;
    width: min(80vw, 372px);
    min-height: clamp(440px, 36vw, 500px);
    padding: var(--hp-pad);
    border-radius: 28px;
    background: var(--hp-tile);
    color: var(--ink);
    scroll-snap-align: start;
}

.hp-card__step {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 0.94rem;
    font-weight: 600;
    color: var(--em-600);
}

/* The path: a node on each tile and a line running on into the next one */
.hp-card__node {
    flex: none;
    width: 9px;
    height: 9px;
    border-radius: 50%;
    background: currentColor;
    box-shadow: 0 0 0 5px color-mix(in srgb, currentColor 14%, transparent);
}

.hp-card__label {
    flex: none;
}

.hp-card__line {
    flex: 1;
    height: 1.5px;
    margin-inline: 6px calc(-1 * (var(--hp-pad) + var(--hp-gap)));
    background: color-mix(in srgb, var(--em-600) 42%, transparent);
    transform-origin: 0 50%;
}

html[dir='rtl'] .hp-card__line {
    transform-origin: 100% 50%;
}

.hp-card__title {
    margin-top: 10px;
    font-size: clamp(1.5rem, 2vw, 1.75rem);
    font-weight: 600;
    line-height: 1.14;
    letter-spacing: -0.022em;
    text-wrap: balance;
}

.hp-card__text {
    margin-top: 14px;
    font-size: 1.0625rem;
    line-height: 1.5;
    color: var(--ink-2);
    text-wrap: pretty;
}

html[lang='ar'] .hp-card__title {
    letter-spacing: 0;
    line-height: 1.4;
    font-weight: 700;
}

html[lang='ar'] .hp-card__text {
    line-height: 1.8;
}

.hp-card__art {
    display: block;
    width: clamp(132px, 12vw, 172px);
    margin-top: auto;
    margin-inline-start: auto;
    padding-top: 24px;
    color: var(--ink);
    transform-origin: 78% 78%;
}

@media (prefers-reduced-motion: no-preference) {
    .hp-card__art {
        transition: transform 0.72s cubic-bezier(0.22, 1, 0.36, 1);
    }

    .hp-card:hover .hp-card__art {
        transform: translateY(-4px) scale(1.02);
    }
}

@media (max-width: 639px) {
    .hp-card {
        --hp-pad: 22px;
        min-height: 340px;
        border-radius: 22px;
    }

    .hp-card__art {
        width: 105px;
        padding-top: 18px;
    }
}

/* Set the outcome apart with a white surface and a subtle emerald rule. */
.hp-card.is-final {
    background: #fff;
    box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--em-600) 24%, transparent);
}

.hp-card.is-final .hp-card__art {
    color: var(--em-700);
}

/* Paddles: on the start edge, under the first tile and the heading (the WhatsApp button holds
   the far corner) ----------------------------------------------------------- */
.hp-paddles {
    display: flex;
    justify-content: flex-start;
    gap: 14px;
    margin-top: 22px;
}

.hp-paddle {
    display: grid;
    place-items: center;
    width: 44px;
    height: 44px;
    border: 0;
    border-radius: 50%;
    background: rgba(15, 21, 18, 0.07);
    color: rgba(15, 21, 18, 0.62);
    cursor: pointer;
    transition:
        background-color 0.3s var(--ease-out),
        color 0.3s var(--ease-out),
        opacity 0.3s var(--ease-out);
}

.hp-paddle svg {
    fill: none;
    stroke: currentColor;
    stroke-width: 2.2;
    stroke-linecap: round;
    stroke-linejoin: round;
    transform: scaleX(var(--dir));
}

.hp-paddle:hover:not(:disabled) {
    background: rgba(15, 21, 18, 0.12);
    color: var(--ink);
}

.hp-paddle:focus-visible {
    outline: 2px solid var(--em-600);
    outline-offset: 3px;
}

.hp-paddle:disabled {
    opacity: 0.36;
    cursor: default;
}

/* How far through the steps the row is */
.hp-progress {
    align-self: center;
    flex: 0 1 180px;
    height: 3px;
    margin-inline-start: 10px;
    border-radius: 3px;
    background: rgba(15, 21, 18, 0.1);
    overflow: hidden;
}

.hp-progress__fill {
    display: block;
    height: 100%;
    background: var(--em-600);
    transform-origin: 0 50%;
}

html[dir='rtl'] .hp-progress__fill {
    transform-origin: 100% 50%;
}

@media (prefers-reduced-motion: no-preference) {
    .hp-progress__fill {
        transition: transform 0.5s var(--ease-out);
    }
}
</style>
