<script setup>
import { computed } from 'vue';
import { useSite } from '../i18n';
import { breadcrumbLd, faqLd, useSeo } from '../seo';
import BpButton from '../components/BpButton.vue';
import BpFaq from '../components/BpFaq.vue';
import BpPageHero from '../components/BpPageHero.vue';

const { c, lp } = useSite();
const p = computed(() => c.value.faqPage);
const crumbs = computed(() => [
    { name: c.value.ui.home, path: '' },
    { name: c.value.nav.faq, path: '/faq' }
]);

useSeo(() => ({
    title: p.value.meta.title,
    description: p.value.meta.description,
    path: '/faq',
    jsonLd: [breadcrumbLd(crumbs.value), faqLd(p.value.groups.flatMap((g) => g.items))]
}));
</script>

<template>
    <div>
        <BpPageHero :eyebrow="p.hero.eyebrow" :title="p.hero.title" :lead="p.hero.lead" :crumbs="crumbs" compact>
            <template #actions>
                <BpButton :to="lp('contact')" variant="gold">{{ c.cta.book }}</BpButton>
            </template>
        </BpPageHero>

        <section class="bp-section">
            <div class="bp-container fq">
                <section v-for="(g, i) in p.groups" :key="g.title" class="fq-group" :aria-labelledby="`fq-${i}`">
                    <div class="fq-group__head">
                        <span class="fq-group__num bp-num">{{ String(i + 1).padStart(2, '0') }}</span>
                        <h2 :id="`fq-${i}`" v-lines class="bp-h3">{{ g.title }}</h2>
                    </div>
                    <BpFaq v-reveal :items="g.items" />
                </section>
            </div>
        </section>

    </div>
</template>

<style scoped>
.fq {
    display: grid;
    gap: clamp(64px, 8vw, 112px);
}

.fq-group {
    display: grid;
    gap: 32px;
}

@media (min-width: 1024px) {
    .fq-group {
        grid-template-columns: minmax(0, 4fr) minmax(0, 8fr);
        gap: clamp(48px, 6vw, 96px);
        align-items: start;
    }
}

.fq-group__head {
    display: grid;
    gap: 14px;
}

.fq-group__num {
    font-size: 0.82rem;
    font-weight: 600;
    color: var(--gold-700);
}
</style>
