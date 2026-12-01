<script setup>
import { accent, useSite } from '../i18n';
import { useSeo } from '../seo';
import BpButton from '../components/BpButton.vue';
import BpPathLines from '../components/BpPathLines.vue';

const { c, lp } = useSite();

useSeo(() => ({
    title: c.value.notFound.meta.title,
    description: c.value.notFound.meta.description,
    path: '',
    noindex: true
}));
</script>

<template>
    <section class="nf bp-dark bp-grain" data-hero>
        <BpPathLines now />
        <span class="nf-code bp-outline-text" aria-hidden="true">404</span>
        <div class="bp-container nf-inner">
            <p v-reveal.now="0.1" class="bp-eyebrow">{{ c.ui.pageNotFound }}</p>
            <h1 v-lines.now="0.2" class="bp-h1 nf-title" v-html="accent(c.notFound.title)" />
            <p v-reveal.now="0.45" class="bp-lead">{{ c.notFound.text }}</p>
            <div v-reveal.now="0.6" class="nf-actions">
                <BpButton :to="lp('')" variant="gold">{{ c.notFound.home }}</BpButton>
                <BpButton :to="lp('services')" variant="outline-light">{{ c.notFound.services }}</BpButton>
                <BpButton :to="lp('contact')" variant="outline-light" :arrow="false">{{ c.notFound.contact }}</BpButton>
            </div>
        </div>
    </section>
</template>

<style scoped>
.nf {
    position: relative;
    min-height: 100svh;
    display: flex;
    align-items: center;
    overflow: hidden;
    padding-block: calc(var(--header-h) + 64px) 96px;
}

.nf-code {
    position: absolute;
    inset-inline-end: -0.05em;
    bottom: -0.12em;
    font-family: 'Inter', sans-serif;
    font-weight: 700;
    font-size: clamp(12rem, 38vw, 34rem);
    letter-spacing: -0.07em;
    line-height: 0.8;
    pointer-events: none;
}

.nf-inner {
    position: relative;
    z-index: 1;
    display: grid;
    gap: 26px;
    justify-items: start;
}

.nf-title {
    max-width: 16ch;
}

.nf-inner .bp-lead {
    max-width: 36rem;
}

.nf-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    padding-top: 8px;
}
</style>
