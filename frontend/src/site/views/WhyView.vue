<script setup>
import { computed } from 'vue';
import { useSite } from '../i18n';
import { breadcrumbLd, faqLd, useSeo } from '../seo';
import BpButton from '../components/BpButton.vue';
import BpPageHero from '../components/BpPageHero.vue';
import BpPageFaq from '../components/BpPageFaq.vue';

const { c, lp } = useSite();
const p = computed(() => c.value.why);
const crumbs = computed(() => [
    { name: c.value.ui.home, path: '' },
    { name: c.value.nav['why-bizpath'], path: '/why-bizpath' }
]);

useSeo(() => ({
    title: p.value.meta.title,
    description: p.value.meta.description,
    path: '/why-bizpath',
    jsonLd: [breadcrumbLd(crumbs.value), faqLd(c.value.pageFaqs.why)]
}));
</script>

<template>
    <div>
        <BpPageHero :eyebrow="p.hero.eyebrow" :title="p.hero.title" :lead="p.hero.lead" :crumbs="crumbs" compact>
            <template #actions>
                <BpButton :to="lp('contact')" variant="gold">{{ c.cta.book }}</BpButton>
            </template>
        </BpPageHero>

        <section class="bp-section hs">
            <div class="bp-container">
                <p v-reveal class="bp-eyebrow">{{ p.statement.eyebrow }}</p>
                <p v-scrub-words class="hs-text">{{ p.statement.text }}</p>
                <h2 class="bp-h3 hs-reasons">{{ c.growth.reasonsTitle }}</h2>
                <ul class="hs-reason-list" role="list">
                    <li v-for="reason in c.growth.reasons" :key="reason.title">
                        <h3 class="bp-h4">{{ reason.title }}</h3>
                        <p class="bp-body">{{ reason.text }}</p>
                    </li>
                </ul>
                <ul v-reveal.children="{ stagger: 0.12 }" class="hs-facts">
                    <li v-for="f in p.statement.facts" :key="f.label">
                        <span class="hs-num">{{ f.value }}</span>
                        <span class="hs-label">{{ f.label }}</span>
                    </li>
                </ul>
            </div>
        </section>

        <BpPageFaq :items="c.pageFaqs.why" :eyebrow="c.ui.commonQuestions" :title="c.home.faq.title" />

    </div>
</template>

<style scoped>
.hs-reasons { margin-block: 48px 24px; }
.hs-reason-list { display: grid; gap: 24px; }
.hs-reason-list p { margin-block-start: 8px; }
@media (min-width: 680px) {
    .hs-reason-list { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}

.hs-text {
    margin-top: 36px;
    max-width: 24em;
    font-size: clamp(1.75rem, 3.7vw, 3.35rem);
    font-weight: 500;
    line-height: 1.16;
    letter-spacing: -0.028em;
    text-wrap: pretty;
}

html[lang='ar'] .hs-text {
    letter-spacing: 0;
    line-height: 1.55;
    font-weight: 500;
    max-width: 22em;
}

.hs-facts {
    display: grid;
    gap: 28px;
    margin-top: clamp(64px, 8vw, 112px);
    padding-top: 36px;
    border-top: 1px solid var(--line);
}

@media (min-width: 768px) {
    .hs-facts {
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 40px;
    }
}

.hs-facts li {
    display: flex;
    align-items: baseline;
    gap: 18px;
}

.hs-num {
    font-family: 'Instrument Serif', serif;
    font-style: italic;
    font-size: clamp(3.5rem, 6vw, 5.5rem);
    line-height: 0.9;
    color: var(--em-600);
}

.hs-label {
    max-width: 14rem;
    color: var(--ink-2);
    font-size: 1rem;
    line-height: 1.45;
}
</style>
