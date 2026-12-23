<script setup>
import { computed, ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import { JURISDICTIONS, SERVICES, homeFaqs, marketHomeCopy } from '../config';
import { useSite } from '../i18n';
import { usePageMarket } from '../market';
import { refreshTriggers } from '../motion';
import { faqLd, useSeo } from '../seo';
import { preferredMarket } from '../siteUrl';
import { marketByCode, marketHomePath } from '../slugs';
import HomeAgencies from '../sections/home/HomeAgencies.vue';
import HomeFaq from '../sections/home/HomeFaq.vue';
import HomeAudiences from '../sections/home/HomeAudiences.vue';
import HomeGuides from '../sections/home/HomeGuides.vue';
import HomeHero from '../sections/home/HomeHero.vue';
import HomeImmigration from '../sections/home/HomeImmigration.vue';
import HomeJurisdictions from '../sections/home/HomeJurisdictions.vue';
import HomeNews from '../sections/home/HomeNews.vue';
import HomePrinciples from '../sections/home/HomePrinciples.vue';
import HomeProcess from '../sections/home/HomeProcess.vue';
import HomeServices from '../sections/home/HomeServices.vue';

const { c, locale, lp } = useSite();

// Proof points under "Our approach", counted from the site's own data (services launching soon
// are listed but not counted).
const principleStats = computed(() => [
    { value: String(JURISDICTIONS.length), label: c.value.home.principles.stats.jurisdictions },
    { value: String(SERVICES.filter((s) => !s.soon).length), label: c.value.home.principles.stats.services },
    { value: '1', label: c.value.home.principles.stats.contact }
]);

// An explicit country URL takes priority. A language-only home starts with the visitor's market.
const routeMarket = usePageMarket();
const entryMarket = marketByCode(preferredMarket())?.jurisdiction ?? null;
const market = computed(() => routeMarket.value ?? entryMarket);
const contactTarget = computed(() => ({ path: lp('contact'), query: { jurisdiction: market.value ?? undefined } }));
// The services filter can be changed independently until the visitor moves to another slide.
const chosenMarket = ref(undefined);
const serviceMarket = computed(() => (chosenMarket.value === undefined ? market.value : chosenMarket.value));
watch(market, () => { chosenMarket.value = undefined; }, { flush: 'sync' });
watch(market, () => refreshTriggers(), { flush: 'post' });
const route = useRoute();
useSeo(() => {
    const jsonLd = [faqLd(homeFaqs(c.value, market.value))];
    if (!routeMarket.value) return { title: c.value.home.meta.title, description: c.value.home.meta.description, path: '', jsonLd };
    const copy = marketHomeCopy(c.value, routeMarket.value);
    return {
        title: copy.title,
        description: copy.description,
        path: '',
        href: marketHomePath(route.params.market, locale.value),
        jurisdictions: [routeMarket.value],
        jsonLd
    };
});
</script>

<template>
    <div class="bp-home">
        <HomeHero :market="market" :contact-target="contactTarget" />
        <HomeAudiences :market="market" :contact-target="contactTarget" />
        <HomeAgencies :market="market" />
        <HomeServices :market="serviceMarket" @select-market="chosenMarket = $event || null" />
        <HomeProcess />
        <HomeJurisdictions :market="market" :contact-target="contactTarget" />
        <HomeImmigration />
        <HomePrinciples
            layout="bento"
            tone="light"
            :eyebrow="c.home.principles.eyebrow"
            :title="c.home.principles.title"
            :lead="c.home.principles.lead"
            :items="c.home.principles.items"
            :icons="['team', 'clarity', 'plan', 'support']"
            :stats="principleStats"
        />
        <div class="bp-sand">
            <HomeGuides :market="market" />
            <HomeNews :market="market" />
        </div>
        <HomeFaq :market="market" />
    </div>
</template>

<style scoped>
.bp-home {
    --paper: #fbfaf7;
    --paper-2: #f3f1ed;
    background: var(--paper);
}

@media (max-width: 639px) {
    .bp-home :deep(.bp-section),
    .bp-home :deep(.bp-section--tight) {
        padding-block: 56px;
    }

    .bp-home :deep(.bp-head) {
        gap: 16px;
    }
}
</style>
