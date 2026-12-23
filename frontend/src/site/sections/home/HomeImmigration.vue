<script setup>
// Immigration on the home page: a statement heading, then one tile per destination guide (code in
// the country's accent, name and the routes it covers), and links to the hub and an enquiry.
import { computed } from 'vue';
import { useSite } from '../../i18n';
import { IMMIGRATION_DESTINATIONS, IMMIGRATION_SLUGS } from '../../content/immigration';
import BpArrow from '../../components/BpArrow.vue';
import BpButton from '../../components/BpButton.vue';
import BpStatementHead from '../../components/BpStatementHead.vue';

const { c, lp } = useSite();
const copy = computed(() => c.value.immigration);
const destinations = computed(() => IMMIGRATION_SLUGS.map((slug) => ({ slug, ...IMMIGRATION_DESTINATIONS[slug], ...copy.value.countries[slug] })));
</script>

<template>
    <section class="bp-section bp-dark bp-grain him" aria-labelledby="home-immigration-title">
        <div class="bp-container him__inner">
            <BpStatementHead :eyebrow="copy.home.eyebrow" :title="copy.home.title" :lead="copy.home.lead" title-id="home-immigration-title" />

            <ul v-reveal.children="{ stagger: 0.07 }" class="him__grid">
                <li v-for="d in destinations" :key="d.slug">
                    <RouterLink :to="lp(`immigration/${d.slug}`)" class="him__tile" :style="{ '--tone': d.accent }">
                        <span class="him__code bp-ltr">{{ d.code }}</span>
                        <span class="him__name">{{ d.name }}</span>
                        <span class="him__text">{{ d.menu }}</span>
                        <span class="him__go" aria-hidden="true"><BpArrow :size="18" /></span>
                    </RouterLink>
                </li>
            </ul>

            <div v-reveal class="him__actions">
                <BpButton :to="lp('immigration')" variant="gold">{{ copy.home.cta }}</BpButton>
                <BpButton :to="{ path: lp('contact'), query: { immigration: 'general' } }" variant="outline-light">{{ copy.contact }}</BpButton>
            </div>
        </div>
    </section>
</template>

<style scoped>
.him__inner {
    position: relative;
    z-index: 1;
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: clamp(40px, 5vw, 64px);
}

.him__grid {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 12px;
}

.him__tile {
    position: relative;
    display: grid;
    grid-template-rows: auto auto 1fr;
    gap: 10px;
    height: 100%;
    min-height: 180px;
    padding: 26px 24px;
    border-radius: 22px;
    border: 1px solid var(--line-dark);
    background: rgba(246, 243, 236, 0.04);
    transition: background-color 0.35s var(--ease-out), border-color 0.35s var(--ease-out), transform 0.45s var(--ease-out);
}

.him__tile::before {
    content: '';
    position: absolute;
    inset-inline: 24px;
    top: 0;
    height: 2px;
    border-radius: 0 0 2px 2px;
    background: var(--tone);
    opacity: 0.85;
}

.him__tile:hover,
.him__tile:focus-visible {
    background: rgba(246, 243, 236, 0.08);
    border-color: color-mix(in srgb, var(--tone) 55%, transparent);
    transform: translateY(-4px);
}

.him__code {
    justify-self: start;
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 0.1em;
    color: var(--tone);
}

.him__name {
    font-size: clamp(1.15rem, 1.6vw, 1.35rem);
    font-weight: 600;
    letter-spacing: -0.015em;
    color: var(--on-dark);
}

html[lang='ar'] .him__name { letter-spacing: 0; }

.him__text {
    font-size: 0.9rem;
    line-height: 1.5;
    color: var(--on-dark-2);
    padding-inline-end: 28px;
}

.him__go {
    position: absolute;
    inset-inline-end: 22px;
    bottom: 22px;
    color: var(--on-dark-3);
    transition: color 0.3s var(--ease-out), transform 0.3s var(--ease-out);
}

.him__tile:hover .him__go { color: var(--tone); transform: translateX(3px); }
html[dir='rtl'] .him__tile:hover .him__go { transform: translateX(-3px); }

.him__actions {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
}

@media (min-width: 600px) {
    .him__grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}

@media (min-width: 1100px) {
    .him__grid { grid-template-columns: repeat(5, minmax(0, 1fr)); }
    .him__tile { min-height: 210px; }
}

@media (prefers-reduced-motion: reduce) {
    .him__tile, .him__go { transition: none; }
}
</style>
