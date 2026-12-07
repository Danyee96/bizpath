<script setup>
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useSite } from '../i18n';
import { JURISDICTIONS, SERVICE_GROUPS, SERVICES, serviceNumber, servicesInGroup } from '../config';
import { breadcrumbLd, faqLd, pageUrl, useSeo } from '../seo';
import BpArrow from '../components/BpArrow.vue';
import BpButton from '../components/BpButton.vue';
import BpDeliveryModel from '../components/BpDeliveryModel.vue';
import BpGlyph from '../components/BpGlyph.vue';
import BpGrowthStages from '../components/BpGrowthStages.vue';
import BpMarketSelect from '../components/BpMarketSelect.vue';
import BpPageHero from '../components/BpPageHero.vue';
import BpPageFaq from '../components/BpPageFaq.vue';
import BpSectionHead from '../components/BpSectionHead.vue';

const { c, lp } = useSite();
const p = computed(() => c.value.servicesPage);
const route = useRoute();
const router = useRouter();
const market = computed({
    get: () => JURISDICTIONS.find(({ slug }) => slug === route.query.in)?.slug ?? '',
    set: (slug) => router.replace({ query: { ...route.query, in: slug || undefined } })
});
const groups = computed(() =>
    SERVICE_GROUPS.map((key, index) => ({
        key,
        number: String(index + 1).padStart(2, '0'),
        services: servicesInGroup(key).filter((service) => !market.value || service.regions.includes(market.value))
    })).filter((group) => group.services.length)
);
const contactTarget = computed(() =>
    market.value ? { path: lp('contact'), query: { jurisdiction: market.value } } : lp('contact')
);
const crumbs = computed(() => [
    { name: c.value.ui.home, path: '' },
    { name: c.value.nav.services, path: '/services' }
]);

useSeo(() => ({
    title: p.value.meta.title,
    description: p.value.meta.description,
    path: '/services',
    jsonLd: [
        breadcrumbLd(crumbs.value),
        {
            '@type': 'ItemList',
            itemListElement: SERVICES.map((s, i) => ({ '@type': 'ListItem', position: i + 1, name: c.value.services[s.slug].title, url: pageUrl(`/services/${s.slug}`) }))
        },
        faqLd(c.value.pageFaqs.services)
    ]
}));
</script>

<template>
    <div>
        <BpPageHero :eyebrow="p.hero.eyebrow" :title="p.hero.title" :lead="p.hero.lead" :crumbs="crumbs">
            <template #actions>
                <BpButton :to="contactTarget" variant="gold">{{ c.cta.book }}</BpButton>
            </template>
        </BpPageHero>

        <BpDeliveryModel />

        <section class="bp-section sv">
            <div class="bp-container">
                <BpGrowthStages />
                <BpMarketSelect v-model="market" class="sv-market" />
                <nav class="sv-jump" :aria-label="p.hero.eyebrow">
                    <RouterLink v-for="g in groups" :key="g.key" :to="{ hash: `#${g.key}` }" class="bp-chip">
                        <span class="bp-num">{{ g.number }}</span> {{ c.serviceGroups[g.key].title }}
                    </RouterLink>
                </nav>

                <section v-for="g in groups" :id="g.key" :key="g.key" class="sv-group" :aria-labelledby="`sv-group-${g.key}`">
                    <header v-reveal class="sv-group__head">
                        <span class="sv-group__num">{{ g.number }}</span>
                        <h2 :id="`sv-group-${g.key}`" class="bp-h3">{{ c.serviceGroups[g.key].title }}</h2>
                        <p class="sv-group__lead">{{ c.serviceGroups[g.key].lead }}</p>
                    </header>
                    <ol class="sv-list">
                        <li v-for="s in g.services" :key="s.slug" v-reveal="{ y: 30 }">
                            <RouterLink :to="{ path: lp(`services/${s.slug}`), query: { jurisdiction: market || undefined } }" class="sv-row">
                                <span class="sv-row__num bp-num">{{ serviceNumber(s.slug) }}</span>
                                <span class="sv-row__main">
                                    <span class="sv-row__title">{{ c.services[s.slug].title }}<span v-if="s.soon" class="bp-soon">{{ c.ui.soon }}</span></span>
                                    <span class="sv-row__short">{{ c.services[s.slug].short }}</span>
                                </span>
                                <span class="sv-row__glyph" aria-hidden="true"><BpGlyph :name="s.glyph" :animate="false" /></span>
                                <span class="sv-row__go" aria-hidden="true"><BpArrow :size="20" /></span>
                            </RouterLink>
                        </li>
                    </ol>
                </section>
            </div>
        </section>

        <section class="bp-section bp-sand">
            <div class="bp-container">
                <BpSectionHead :eyebrow="p.engage.eyebrow" :title="p.engage.title" />
                <ol v-reveal.children class="sv-steps">
                    <li v-for="(s, i) in p.engage.steps" :key="s.title">
                        <span class="sv-steps__num">{{ String(i + 1).padStart(2, '0') }}</span>
                        <h3 class="bp-h3">{{ s.title }}</h3>
                        <p class="bp-body">{{ s.text }}</p>
                    </li>
                </ol>
            </div>
        </section>

        <BpPageFaq :items="c.pageFaqs.services" :eyebrow="c.ui.commonQuestions" :title="c.home.faq.title" />

    </div>
</template>

<style scoped>
.sv-market {
    margin-block-end: 24px;
}

.sv-jump {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-bottom: clamp(40px, 5vw, 64px);
}

.sv-jump .bp-num {
    color: var(--gold-700);
    font-weight: 600;
}

.sv-group {
    scroll-margin-top: 110px;
}

.sv-group + .sv-group {
    margin-top: clamp(64px, 8vw, 112px);
}

.sv-group__head {
    display: grid;
    gap: 10px;
    margin-bottom: clamp(20px, 3vw, 32px);
}

@media (min-width: 1024px) {
    .sv-group__head {
        grid-template-columns: 4rem minmax(0, 1fr) minmax(0, 1.2fr);
        align-items: baseline;
        gap: 40px;
    }
}

.sv-group__num {
    font-family: 'Instrument Serif', serif;
    font-style: italic;
    font-size: 2.2rem;
    line-height: 1;
    color: var(--em-600);
}

.sv-group__lead {
    color: var(--ink-2);
    max-width: 34rem;
}

.sv-list {
    border-top: 1px solid var(--line);
}

.sv-row {
    position: relative;
    display: grid;
    grid-template-columns: 3rem minmax(0, 1fr) auto;
    align-items: center;
    gap: 20px;
    padding: clamp(20px, 2.4vw, 30px) 0;
    border-bottom: 1px solid var(--line);
    isolation: isolate;
}

.sv-row::before {
    content: '';
    position: absolute;
    inset: 0 calc(-1 * clamp(12px, 2vw, 28px));
    z-index: -1;
    border-radius: 24px;
    background: var(--paper-2);
    opacity: 0;
    transform: scaleY(0.85);
    transition:
        opacity 0.45s var(--ease-out),
        transform 0.6s var(--ease-out);
}

.sv-row:hover::before {
    opacity: 1;
    transform: none;
}

.sv-row__num {
    align-self: start;
    padding-top: 0.6em;
    font-size: 0.86rem;
    font-weight: 600;
    color: var(--gold-700);
}

.sv-row__main {
    display: grid;
    gap: 10px;
}

.sv-row__title {
    font-size: clamp(1.4rem, 2.6vw, 2.2rem);
    font-weight: 600;
    letter-spacing: -0.03em;
    line-height: 1.08;
    transition: color 0.4s var(--ease-out);
}

html[lang='ar'] .sv-row__title {
    letter-spacing: 0;
    line-height: 1.4;
}

.sv-row:hover .sv-row__title {
    color: var(--em-600);
}

.sv-row__short {
    max-width: 38rem;
    color: var(--ink-2);
}

.sv-row__glyph {
    display: none;
    width: 120px;
    color: var(--ink);
    opacity: 0;
    transform: scale(0.9) rotate(-4deg);
    transition:
        opacity 0.5s var(--ease-out),
        transform 0.7s var(--ease-out);
}

.sv-row:hover .sv-row__glyph {
    opacity: 1;
    transform: none;
}

.sv-row__go {
    display: grid;
    place-items: center;
    width: 52px;
    height: 52px;
    border-radius: 50%;
    border: 1px solid var(--line-strong);
    transition:
        background-color 0.4s var(--ease-out),
        border-color 0.4s var(--ease-out),
        color 0.4s var(--ease-out);
}

.sv-row:hover .sv-row__go {
    background: var(--em-600);
    border-color: var(--em-600);
    color: #fff;
}

@media (min-width: 1024px) {
    .sv-row {
        grid-template-columns: 4rem minmax(0, 1fr) 120px 52px;
        gap: 40px;
    }
    .sv-row__glyph {
        display: block;
    }
}

.sv-steps {
    display: grid;
    gap: 40px;
    margin-top: clamp(48px, 6vw, 80px);
}

@media (min-width: 768px) {
    .sv-steps {
        grid-template-columns: repeat(3, minmax(0, 1fr));
    }
}

.sv-steps li {
    display: grid;
    gap: 14px;
    align-content: start;
    padding-top: 28px;
    border-top: 1px solid var(--line-strong);
}

.sv-steps__num {
    font-family: 'Instrument Serif', serif;
    font-style: italic;
    font-size: 2.6rem;
    line-height: 1;
    color: var(--em-600);
    margin-bottom: 10px;
}
</style>
