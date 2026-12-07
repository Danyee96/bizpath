<script setup>
import { computed } from 'vue';
import { accent, useSite } from '../i18n';
import { CONTACT } from '../config';
import { breadcrumbLd, faqLd, useSeo } from '../seo';
import BpButton from '../components/BpButton.vue';
import BpMark from '../components/BpMark.vue';
import BpPageHero from '../components/BpPageHero.vue';
import BpPageFaq from '../components/BpPageFaq.vue';
import BpSectionHead from '../components/BpSectionHead.vue';
import HomePrinciples from '../sections/home/HomePrinciples.vue';

const { c, lp } = useSite();
const p = computed(() => c.value.about);
const crumbs = computed(() => [
    { name: c.value.ui.home, path: '' },
    { name: c.value.nav.about, path: '/about' }
]);

// Nodes of the "how we work" diagram, placed evenly on a circle around the team.
const nodes = computed(() =>
    p.value.model.nodes.map((label, i, all) => {
        const a = (i / all.length) * Math.PI * 2 - Math.PI / 2;
        return { label, x: 50 + Math.cos(a) * 38, y: 50 + Math.sin(a) * 38 };
    })
);

useSeo(() => ({
    title: p.value.meta.title,
    description: p.value.meta.description,
    path: '/about',
    jsonLd: [breadcrumbLd(crumbs.value), { '@type': 'AboutPage', name: p.value.meta.title }, faqLd(c.value.pageFaqs.about)]
}));
</script>

<template>
    <div>
        <BpPageHero :eyebrow="p.hero.eyebrow" :title="p.hero.title" :lead="p.hero.lead" :crumbs="crumbs">
            <template #actions>
                <BpButton :to="lp('contact')" variant="gold">{{ c.cta.book }}</BpButton>
            </template>
        </BpPageHero>

        <section class="bp-section">
            <div class="bp-container ab-story">
                <BpSectionHead :eyebrow="p.story.eyebrow" :title="p.story.title" />
                <div class="ab-story__text">
                    <p v-for="(para, i) in p.story.paragraphs" :key="i" v-reveal="i * 0.1" :class="i === 0 ? 'ab-lead' : 'bp-body'">{{ para }}</p>
                </div>
            </div>
        </section>

        <section class="bp-section bp-sand">
            <div class="bp-container ab-model">
                <BpSectionHead :eyebrow="p.model.eyebrow" :title="p.model.title" :lead="p.model.lead" />
                <figure v-reveal="{ y: 40 }" class="ab-diagram" role="img" :aria-label="`${p.model.team}: ${p.model.nodes.join(', ')}`">
                    <svg v-draw="{ duration: 1.6, stagger: 0.05 }" viewBox="0 0 100 100" class="ab-diagram__lines" aria-hidden="true">
                        <circle pathLength="1" class="bp-draw ab-orbit" cx="50" cy="50" r="38" />
                        <line v-for="n in nodes" :key="n.label" pathLength="1" class="bp-draw ab-spoke" x1="50" y1="50" :x2="n.x" :y2="n.y" />
                    </svg>
                    <div class="ab-hub">
                        <BpMark class="ab-hub__mark" />
                        <span>{{ p.model.team }}</span>
                    </div>
                    <span class="ab-you">{{ p.model.you }}</span>
                    <span v-for="n in nodes" :key="n.label" class="ab-node" :style="{ left: `${n.x}%`, top: `${n.y}%` }">{{ n.label }}</span>
                </figure>
            </div>
        </section>

        <HomePrinciples :eyebrow="p.values.eyebrow" :title="p.values.title" :items="p.values.items" :icons="['answers', 'ownership', 'discretion', 'longview']" />

        <section class="bp-section">
            <div class="bp-container ab-company">
                <div>
                    <p v-reveal class="bp-eyebrow">{{ p.company.eyebrow }}</p>
                    <h2 v-lines class="bp-h2 ab-company__title" v-html="accent(p.company.title)" />
                </div>
                <div class="ab-company__body">
                    <p v-reveal class="bp-lead">{{ p.company.text }}</p>
                    <div v-reveal="0.1" class="ab-company__addr">
                        <span>{{ p.company.addressLabel }}</span>
                        <address class="bp-ltr">
                            RGV Technologies LLC<br />{{ CONTACT.address.street }}<br />{{ CONTACT.address.locality }}, {{ CONTACT.address.region }} {{ CONTACT.address.postalCode }}, USA
                        </address>
                    </div>
                </div>
            </div>
        </section>

        <BpPageFaq :items="c.pageFaqs.about" :eyebrow="c.ui.commonQuestions" :title="c.home.faq.title" />

    </div>
</template>

<style scoped>
.ab-story {
    display: grid;
    gap: 48px;
}

@media (min-width: 1024px) {
    .ab-story {
        grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
        gap: clamp(64px, 8vw, 128px);
    }
}

.ab-story__text {
    display: grid;
    gap: 24px;
    align-content: start;
}

.ab-lead {
    font-size: clamp(1.35rem, 2.2vw, 1.9rem);
    line-height: 1.35;
    letter-spacing: -0.02em;
    font-weight: 500;
}

html[lang='ar'] .ab-lead {
    letter-spacing: 0;
    line-height: 1.7;
}

.ab-model {
    display: grid;
    gap: 56px;
}

@media (min-width: 1024px) {
    .ab-model {
        grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
        gap: clamp(48px, 6vw, 96px);
        align-items: center;
    }
}

.ab-diagram {
    position: relative;
    width: 100%;
    max-width: 620px;
    aspect-ratio: 1;
    margin-inline: auto;
}

.ab-diagram__lines {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    overflow: visible;
}

.ab-orbit {
    fill: none;
    stroke: var(--gold);
    stroke-width: 0.25;
    stroke-dasharray: 0.006 0.012;
}

.ab-spoke {
    stroke: var(--em-600);
    stroke-width: 0.2;
    opacity: 0.55;
}

.ab-hub {
    position: absolute;
    inset: 33%;
    display: grid;
    place-items: center;
    align-content: center;
    gap: clamp(4px, 1vw, 8px);
    border-radius: 50%;
    background: var(--em-950);
    color: var(--on-dark);
    text-align: center;
    text-wrap: balance;
    font-weight: 600;
    font-size: clamp(0.78rem, 1.4vw, 1rem);
    line-height: 1.25;
    padding: 4%;
    box-shadow: 0 0 0 12px rgba(0, 107, 79, 0.08);
}

.ab-hub__mark {
    width: 26%;
    max-width: 32px;
}

.ab-you {
    position: absolute;
    left: 50%;
    top: 50%;
    translate: -50% calc(-50% - 22vmin);
    display: none;
}

.ab-node {
    position: absolute;
    translate: -50% -50%;
    max-width: 30%;
    padding: 8px 14px;
    border-radius: 999px;
    background: var(--paper);
    border: 1px solid var(--line-strong);
    font-size: clamp(0.7rem, 1.2vw, 0.86rem);
    font-weight: 500;
    text-align: center;
    line-height: 1.3;
    box-shadow: 0 10px 30px -18px rgba(2, 26, 20, 0.3);
}

.ab-company {
    display: grid;
    gap: 40px;
}

@media (min-width: 1024px) {
    .ab-company {
        grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
        gap: clamp(64px, 8vw, 128px);
        align-items: end;
    }
}

.ab-company__title {
    margin-top: 22px;
}

.ab-company__body {
    display: grid;
    gap: 32px;
}

.ab-company__addr {
    display: grid;
    gap: 8px;
    padding-top: 24px;
    border-top: 1px solid var(--line);
    color: var(--ink-2);
}

.ab-company__addr span {
    font-size: 0.8rem;
    color: var(--ink-3);
}

.ab-company__addr address {
    font-style: normal;
    line-height: 1.6;
    text-align: start;
}
</style>
