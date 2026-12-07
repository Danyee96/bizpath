<script setup>
import { computed } from 'vue';
import { useSite } from '../i18n';
import { breadcrumbLd, faqLd, useSeo } from '../seo';
import BpPageHero from '../components/BpPageHero.vue';
import BpPageFaq from '../components/BpPageFaq.vue';
import AuthoritiesDirectory from '../sections/AuthoritiesDirectory.vue';

const path = '/authorities';
const { c } = useSite();
const page = computed(() => c.value.authoritiesPage);
const crumbs = computed(() => [
    { name: c.value.ui.home, path: '' },
    { name: page.value.eyebrow, path }
]);

const office = {
    src: '/media/authorities-office-1600.webp',
    srcset: '/media/authorities-office-800.webp 800w, /media/authorities-office-1600.webp 1600w',
    width: 1600,
    height: 534
};

useSeo(() => ({
    title: page.value.eyebrow,
    description: page.value.lead,
    path,
    jsonLd: [breadcrumbLd(crumbs.value), faqLd(c.value.pageFaqs.authorities)]
}));
</script>

<template>
    <div>
        <BpPageHero class="authorities-hero" :title="page.eyebrow" :crumbs="crumbs" :image="office" compact />
        <AuthoritiesDirectory />
        <BpPageFaq :items="c.pageFaqs.authorities" :eyebrow="c.ui.commonQuestions" :title="c.home.faq.title" />
    </div>
</template>

<style scoped>
.authorities-hero.bp-phero {
    min-height: 0;
    padding-block: calc(var(--header-h) + clamp(28px, 4vw, 56px)) clamp(36px, 5vw, 72px);
}

.authorities-hero :deep(.bp-phero__media)::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgb(2 26 20 / 55%), rgb(2 26 20 / 38%));
}

.authorities-hero :deep(.bp-phero__inner) {
    gap: clamp(18px, 3vw, 32px);
}

.authorities-hero :deep(.bp-h1) {
    font-size: clamp(2.125rem, 5vw, 4.5rem);
}
</style>
