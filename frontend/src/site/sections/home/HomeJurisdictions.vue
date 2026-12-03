<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { useSite } from '../../i18n';
import { JURISDICTIONS } from '../../config';
import { gsap, motionReady, reducedMotion, refreshTriggers, scrollToY } from '../../motion';
import BpArrow from '../../components/BpArrow.vue';
import BpButton from '../../components/BpButton.vue';
import BpClock from '../../components/BpClock.vue';
import BpSectionHead from '../../components/BpSectionHead.vue';

const props = defineProps({
    market: { type: String, default: null },
    contactTarget: { type: Object, required: true }
});
const { c, lp, isRtl } = useSite();
const ordered = computed(() => (props.market ? [...JURISDICTIONS].sort((a, b) => (b.slug === props.market) - (a.slug === props.market)) : JURISDICTIONS));
const root = ref(null);
const viewport = ref(null);
const track = ref(null);
const atStart = ref(true);
const atEnd = ref(false);
const scrollable = ref(false);
const progress = ref(1);
let resizeObserver;
let mm;
// The pinned gallery's ScrollTrigger, while the desktop layout moves the row with the page.
let pin = null;

// How far the pinned row travels from its first card to its last.
const distance = () => Math.max(0, track.value.scrollWidth - viewport.value.clientWidth);

// Paddle state and the progress bar, the same as How it works.
function setState(offset, max, view) {
    scrollable.value = max > 2;
    atStart.value = offset <= 2;
    atEnd.value = offset >= max - 2;
    progress.value = max > 0 ? Math.min(1, (offset + view) / (max + view)) : 1;
}

function measureGallery() {
    const el = viewport.value;
    if (!el || pin) return;
    setState(Math.abs(el.scrollLeft), el.scrollWidth - el.clientWidth, el.clientWidth);
}

function measurePin(st) {
    const max = distance();
    setState(st.progress * max, max, viewport.value.clientWidth);
}

// Page by however many whole cards fit in view, as How it works does.
function stepGallery(direction) {
    const el = viewport.value;
    const card = track.value?.firstElementChild;
    if (!el || !card) return;
    const step = card.getBoundingClientRect().width + (parseFloat(getComputedStyle(track.value).columnGap) || 0);
    const inView = Math.max(1, Math.floor((el.clientWidth - (parseFloat(getComputedStyle(el).paddingInlineStart) || 0)) / step));
    if (pin) {
        // The pinned row is moved by the page scroll, so scroll the page to where the row has
        // moved on by those cards.
        const max = distance();
        const at = Math.round((pin.progress * max) / step);
        const offset = Math.min(max, Math.max(0, (at + direction * inView) * step));
        scrollToY(pin.start + (max ? offset / max : 0) * (pin.end - pin.start), true);
        return;
    }
    el.scrollBy({
        left: direction * (isRtl.value ? -1 : 1) * inView * step,
        behavior: reducedMotion() ? 'instant' : 'smooth'
    });
}

onMounted(() => {
    // A ResizeObserver reports once as soon as it observes, after layout, so it also takes the
    // first measurement without forcing a layout while the page mounts.
    resizeObserver = new ResizeObserver(measureGallery);
    resizeObserver.observe(viewport.value);
    motionReady.then(() => {
        if (!root.value) return;
        mm = gsap.matchMedia();
        mm.add('(min-width: 1024px) and (min-height: 900px) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
            const section = root.value;
            // Apply the pinned layout before ScrollTrigger measures the gallery and its spacer.
            section.classList.add('is-pinned');
            const dir = isRtl.value ? 1 : -1;
            const tween = gsap.to(track.value, {
                x: () => dir * distance(),
                ease: 'none',
                scrollTrigger: {
                    trigger: section,
                    pin: true,
                    start: 'top top',
                    end: () => `+=${Math.max(1, distance() * 0.85)}`,
                    scrub: true,
                    refreshPriority: 1,
                    invalidateOnRefresh: true,
                    onUpdate: measurePin,
                    onRefresh: measurePin
                }
            });
            pin = tween.scrollTrigger;
            return () => {
                pin = null;
                section.classList.remove('is-pinned');
                requestAnimationFrame(measureGallery);
            };
        });
        refreshTriggers();
    });
});
onBeforeUnmount(() => {
    resizeObserver?.disconnect();
    mm?.revert();
});
</script>

<template>
    <section ref="root" class="hj bp-sand" aria-labelledby="home-jurisdictions-title">
        <div class="bp-container hj-head">
            <BpSectionHead title-id="home-jurisdictions-title" :eyebrow="c.home.jurisdictions.eyebrow" :title="c.home.jurisdictions.title" :lead="c.home.jurisdictions.lead" />
        </div>
        <div id="home-markets-gallery" ref="viewport" v-reveal="{ y: 16 }" class="hj-viewport" @scroll.passive="measureGallery">
            <ul ref="track" class="hj-track">
                <li v-for="j in ordered" :key="j.slug" class="hj-card" :style="{ '--country': j.accent }">
                    <RouterLink :to="lp(`jurisdictions/${j.slug}`)" class="hj-card__link">
                        <div class="hj-card__media">
                            <img
                                class="hj-card__img"
                                :src="j.image.src"
                                :srcset="j.image.tileSrcset"
                                sizes="auto, (min-width: 535px) 500px, 86vw"
                                :width="j.image.width"
                                :height="j.image.height"
                                :style="{ objectPosition: j.image.cardPosition }"
                                alt=""
                                loading="lazy"
                                decoding="async"
                            />
                        </div>
                        <div class="hj-card__body">
                            <div class="hj-card__top">
                                <span class="hj-card__tag">{{ j.code }}</span>
                                <span class="hj-card__time">{{ c.jurisdictions[j.slug].city }} · <BpClock :time-zone="j.timeZone" /></span>
                            </div>
                            <h3 class="bp-h3">{{ c.jurisdictions[j.slug].name }}</h3>
                            <p class="hj-card__text">{{ c.jurisdictions[j.slug].chosenFor }}</p>
                            <p class="hj-card__meta">{{ c.jurisdictionsPage.glance.rows[j.slug][0] }}</p>
                            <span class="bp-link">{{ c.home.jurisdictions.cardCta }} <BpArrow :size="16" /></span>
                        </div>
                    </RouterLink>
                </li>
                <li class="hj-card is-help">
                    <div class="hj-card__link">
                        <div class="hj-card__body">
                            <h3 class="bp-h3">{{ c.home.jurisdictions.helpTitle }}</h3>
                            <p class="hj-card__text">{{ c.home.jurisdictions.helpText }}</p>
                            <BpButton :to="contactTarget" variant="outline">{{ c.home.jurisdictions.helpCta }}</BpButton>
                        </div>
                    </div>
                </li>
            </ul>
        </div>
        <div v-if="scrollable" class="bp-container hj-controls">
            <button type="button" class="hj-paddle" :aria-label="c.home.jurisdictions.previous" aria-controls="home-markets-gallery" :disabled="atStart" @click="stepGallery(-1)">
                <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M14.5 6.5 9 12l5.5 5.5" /></svg>
            </button>
            <button type="button" class="hj-paddle" :aria-label="c.home.jurisdictions.next" aria-controls="home-markets-gallery" :disabled="atEnd" @click="stepGallery(1)">
                <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M9.5 6.5 15 12l-5.5 5.5" /></svg>
            </button>
            <span class="hj-progress" aria-hidden="true"><span class="hj-progress__fill" :style="{ transform: `scaleX(${progress})` }"></span></span>
        </div>
    </section>
</template>

<style scoped>
.hj {
    overflow: hidden;
    padding-block: clamp(96px, 12vw, 160px);
}

.hj-head {
    position: relative;
    z-index: 1;
    margin-bottom: clamp(40px, 5vw, 64px);
}

.hj-viewport {
    position: relative;
    z-index: 1;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    scrollbar-width: none;
    padding-inline: var(--gutter);
    padding-block: 4px 10px;
    scroll-padding-inline: var(--gutter);
    overscroll-behavior-x: contain;
}

.hj-viewport::-webkit-scrollbar {
    display: none;
}

.hj-track {
    display: flex;
    gap: clamp(16px, 2vw, 28px);
    width: max-content;
    padding-inline-end: var(--gutter);
}

.hj-card {
    display: flex;
    flex: none;
    width: min(86vw, 460px);
    scroll-snap-align: start;
}

.hj-card__link {
    display: flex;
    flex-direction: column;
    width: 100%;
    border-radius: 28px;
    overflow: hidden;
    background: #fff;
    border: 1px solid var(--line);
    transition: border-color 0.3s var(--ease-out);
}

a.hj-card__link:hover,
a.hj-card__link:focus-visible {
    border-color: var(--em-600);
}

.hj-card__media {
    height: clamp(145px, 17vw, 214px);
    overflow: hidden;
    background: var(--paper-2);
}

.hj-card__img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

@media (prefers-reduced-motion: no-preference) {
    .hj-card__img {
        transition: transform 0.8s var(--ease-out);
    }

    a.hj-card__link:hover .hj-card__img {
        transform: scale(1.04);
    }
}

.hj-card__top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8px 12px;
    flex-wrap: wrap;
    width: 100%;
    font-size: 0.84rem;
}

.hj-card__tag {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 5px 12px;
    border-radius: 999px;
    background: var(--paper-2);
    color: var(--ink-2);
    font-family: 'Inter', sans-serif;
    font-weight: 700;
    font-size: 0.74rem;
    letter-spacing: 0.08em;
}

/* The jurisdiction's own colour, as a dot before its code. */
.hj-card__tag::before {
    content: '';
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--country, var(--em-600));
}

.hj-card__time {
    color: var(--ink-2);
    text-align: end;
}

.hj-card__body {
    display: grid;
    align-content: start;
    flex: 1;
    gap: 12px;
    justify-items: start;
    padding: clamp(20px, 2.4vw, 30px);
}

.hj-card__text {
    color: var(--ink-2);
    max-width: 26rem;
}

.hj-card__meta {
    font-size: 0.86rem;
    color: var(--ink-3);
    padding-top: 12px;
    border-top: 1px solid var(--line);
    width: 100%;
}

.is-help .hj-card__link {
    justify-content: center;
    background: var(--paper);
}

.is-help .hj-card__body {
    flex: none;
    gap: 18px;
}

.is-help .bp-btn {
    height: auto;
    min-height: 48px;
    padding-block: 8px;
    white-space: normal;
}

/* Paddles and progress, as in How it works: on the start edge, under the heading (the WhatsApp
   button holds the far corner) */
.hj-controls {
    position: relative;
    z-index: 1;
    display: flex;
    justify-content: flex-start;
    gap: 14px;
    margin-top: 22px;
}

.hj-paddle {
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

.hj-paddle svg {
    fill: none;
    stroke: currentColor;
    stroke-width: 2.2;
    stroke-linecap: round;
    stroke-linejoin: round;
    transform: scaleX(var(--dir));
}

.hj-paddle:hover:not(:disabled) {
    background: rgba(15, 21, 18, 0.12);
    color: var(--ink);
}

.hj-paddle:focus-visible {
    outline: 2px solid var(--em-600);
    outline-offset: 3px;
}

.hj-paddle:disabled {
    opacity: 0.36;
    cursor: default;
}

/* How far through the countries the row is */
.hj-progress {
    align-self: center;
    flex: 0 1 180px;
    height: 3px;
    margin-inline-start: 10px;
    border-radius: 3px;
    background: rgba(15, 21, 18, 0.1);
    overflow: hidden;
}

.hj-progress__fill {
    display: block;
    height: 100%;
    background: var(--em-600);
    transform-origin: 0 50%;
}

html[dir='rtl'] .hj-progress__fill {
    transform-origin: 100% 50%;
}

@media (prefers-reduced-motion: no-preference) {
    .hj-progress__fill {
        transition: transform 0.5s var(--ease-out);
    }
}

@media (max-width: 639px) {
    .hj {
        padding-block: 56px;
    }

    .hj-head {
        margin-bottom: 28px;
    }

    .hj-controls {
        margin-top: 12px;
    }
}

/* Pinned horizontal gallery (desktop) */
.is-pinned.hj {
    height: 100svh;
    padding-block: calc(var(--header-h) + 24px) 40px;
    display: flex;
    flex-direction: column;
    justify-content: center;
}

.is-pinned .hj-head {
    margin-bottom: 32px;
}

.is-pinned .hj-head :deep(.bp-head) {
    max-width: none;
    grid-template-columns: minmax(0, 1fr) minmax(0, 26rem);
    align-items: end;
    column-gap: 64px;
}

.is-pinned .hj-head :deep(.bp-eyebrow) {
    grid-column: 1 / -1;
}

.is-pinned .hj-head :deep(.bp-head__lead) {
    font-size: 1.05rem;
}

.is-pinned .hj-viewport {
    overflow: visible;
    scroll-snap-type: none;
}

.is-pinned .hj-card {
    width: clamp(380px, 34vw, 500px);
}

/* Leaves room under the row for the paddles */
.is-pinned .hj-card__media {
    height: clamp(145px, calc(100svh - 740px), 214px);
}

.is-pinned .hj-controls {
    margin-top: 16px;
}
</style>
