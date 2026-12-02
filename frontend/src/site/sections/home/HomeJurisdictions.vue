<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { useSite } from '../../i18n';
import { JURISDICTIONS } from '../../config';
import { usePageMarket } from '../../market';
import { gsap, motionReady, refreshTriggers } from '../../motion';
import BpArrow from '../../components/BpArrow.vue';
import BpButton from '../../components/BpButton.vue';
import BpClock from '../../components/BpClock.vue';
import BpSectionHead from '../../components/BpSectionHead.vue';

const { c, lp, isRtl } = useSite();
// A country home (/uk/en/ ...) lists its own jurisdiction first.
const market = usePageMarket();
const ordered = computed(() => (market.value ? [...JURISDICTIONS].sort((a, b) => (b.slug === market.value) - (a.slug === market.value)) : JURISDICTIONS));
const root = ref(null);
const viewport = ref(null);
const track = ref(null);
let mm;

onMounted(() => {
    motionReady.then(() => {
        if (!root.value) return;
        mm = gsap.matchMedia();
        mm.add('(min-width: 1024px) and (min-height: 700px) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
            const section = root.value;
            const gallery = viewport.value;
            const cards = track.value;
            // Apply the pinned layout before ScrollTrigger measures the gallery and its spacer.
            section.classList.add('is-pinned');
            const distance = () => Math.max(0, cards.scrollWidth - gallery.clientWidth);
            const dir = isRtl.value ? 1 : -1;
            gsap.to(cards, {
                x: () => dir * distance(),
                ease: 'none',
                scrollTrigger: {
                    trigger: section,
                    pin: true,
                    start: 'top top',
                    end: () => `+=${Math.max(1, distance() * 0.85)}`,
                    scrub: true,
                    refreshPriority: 1,
                    invalidateOnRefresh: true
                }
            });
            return () => {
                section.classList.remove('is-pinned');
            };
        });
        refreshTriggers();
    });
});
onBeforeUnmount(() => mm?.revert());
</script>

<template>
    <section ref="root" class="hj bp-dark bp-grain">
        <div class="bp-container hj-head">
            <BpSectionHead :eyebrow="c.home.jurisdictions.eyebrow" :title="c.home.jurisdictions.title" :lead="c.home.jurisdictions.lead" />
        </div>
        <div ref="viewport" v-reveal="{ y: 16 }" class="hj-viewport">
            <ul ref="track" class="hj-track">
                <li v-for="j in ordered" :key="j.slug" class="hj-card" :style="{ '--country': j.accent }">
                    <RouterLink :to="lp(`jurisdictions/${j.slug}`)" class="hj-card__link">
                        <img
                            class="hj-card__img"
                            :src="j.image.src"
                            :srcset="j.image.srcset"
                            sizes="auto, (min-width: 535px) 500px, 86vw"
                            :width="j.image.width"
                            :height="j.image.height"
                            :style="{ objectPosition: j.image.cardPosition }"
                            alt=""
                            loading="lazy"
                            decoding="async"
                        />
                        <div class="hj-card__top">
                            <span class="hj-card__tag">{{ j.code }}</span>
                            <span class="hj-card__time">{{ c.jurisdictions[j.slug].city }} · <BpClock :time-zone="j.timeZone" /></span>
                        </div>
                        <div class="hj-card__body">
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
                            <BpButton :to="lp('contact')" variant="gold">{{ c.home.jurisdictions.helpCta }}</BpButton>
                        </div>
                    </div>
                </li>
            </ul>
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
    flex: none;
    width: min(86vw, 460px);
    scroll-snap-align: start;
}

.hj-card__link {
    position: relative;
    isolation: isolate;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 40px;
    height: clamp(440px, 64svh, 560px);
    padding: clamp(24px, 2.6vw, 36px);
    border-radius: 28px;
    overflow: hidden;
    background: linear-gradient(160deg, var(--em-900), var(--em-950) 70%);
    border: 1px solid var(--line-dark);
    transition:
        border-color 0.5s var(--ease-out),
        transform 0.7s var(--ease-out);
}

a.hj-card__link:hover {
    border-color: rgba(200, 155, 72, 0.6);
    transform: translateY(-6px);
}

.hj-card__img {
    position: absolute;
    inset: 0;
    z-index: -2;
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 1.2s var(--ease-out);
}

a.hj-card__link:hover .hj-card__img {
    transform: scale(1.05);
}

a.hj-card__link::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: -1;
    background: linear-gradient(180deg, rgba(2, 26, 20, 0.72), rgba(2, 26, 20, 0.12) 28%, rgba(2, 26, 20, 0.88) 59%, var(--em-950) 100%);
}

.hj-card__top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 16px;
    font-size: 0.84rem;
}

.hj-card__tag {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 5px 12px;
    border-radius: 999px;
    border: 1px solid rgba(200, 155, 72, 0.5);
    color: var(--gold);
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
    background: var(--country, var(--gold));
}

.hj-card__time {
    color: var(--on-dark);
    text-align: end;
}

.hj-card__body {
    display: grid;
    gap: 14px;
    justify-items: start;
}

.hj-card__text {
    color: var(--on-dark-2);
    max-width: 26rem;
}

.hj-card__meta {
    font-size: 0.86rem;
    color: var(--on-dark-2);
    padding-top: 12px;
    border-top: 1px solid var(--line-dark);
    width: 100%;
    margin-bottom: 6px;
}

.is-help .hj-card__link {
    justify-content: flex-end;
    background: transparent;
    border-style: dashed;
    border-color: rgba(200, 155, 72, 0.45);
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
    margin-bottom: 40px;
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

.is-pinned .hj-card__link {
    height: clamp(360px, calc(100svh - 420px), 520px);
}
</style>
