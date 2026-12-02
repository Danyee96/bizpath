<script setup>
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { JURISDICTIONS, SERVICES, homeFaqs, marketHomeCopy } from '../config';
import { useSite } from '../i18n';
import { usePageMarket } from '../market';
import { faqLd, useSeo } from '../seo';
import { marketHomePath } from '../slugs';
import HomeAgencies from '../sections/home/HomeAgencies.vue';
import HomeFaq from '../sections/home/HomeFaq.vue';
import HomeAudiences from '../sections/home/HomeAudiences.vue';
import HomeGuides from '../sections/home/HomeGuides.vue';
import HomeHero from '../sections/home/HomeHero.vue';
import HomeJurisdictions from '../sections/home/HomeJurisdictions.vue';
import HomeNews from '../sections/home/HomeNews.vue';
import HomePrinciples from '../sections/home/HomePrinciples.vue';
import HomeProcess from '../sections/home/HomeProcess.vue';
import HomeServices from '../sections/home/HomeServices.vue';

const { c, locale } = useSite();

// Proof points under "Our approach", counted from the site's own data (services launching soon
// are listed but not counted).
const principleStats = computed(() => [
    { value: String(JURISDICTIONS.length), label: c.value.home.principles.stats.jurisdictions },
    { value: String(SERVICES.filter((s) => !s.soon).length), label: c.value.home.principles.stats.services },
    { value: '1', label: c.value.home.principles.stats.contact }
]);

// A country home (/en/sa/ ...) has its own title, description and URL; the global home is /en/ or /ar/.
const market = usePageMarket();
const route = useRoute();
useSeo(() => {
    const jsonLd = [faqLd(homeFaqs(c.value, market.value))];
    if (!market.value) return { title: c.value.home.meta.title, description: c.value.home.meta.description, path: '', jsonLd };
    const copy = marketHomeCopy(c.value, market.value);
    return {
        title: copy.title,
        description: copy.description,
        path: '',
        href: marketHomePath(route.params.market, locale.value),
        jurisdictions: [market.value],
        jsonLd
    };
});
</script>

<template>
    <div>
        <HomeHero />
        <HomeAgencies />
        <HomeServices />
        <HomeJurisdictions />
        <HomeProcess />
        <HomeAudiences />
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
            <HomeGuides />
            <HomeNews />
        </div>
        <HomeFaq />
    </div>
</template>
