<script setup>
import { computed, defineAsyncComponent } from 'vue';
import { useSite } from '../i18n';
import { JURISDICTIONS } from '../config';
import { breadcrumbLd, faqLd, useSeo } from '../seo';
import BpArrow from '../components/BpArrow.vue';
import BpButton from '../components/BpButton.vue';
import BpClock from '../components/BpClock.vue';
import BpPageHero from '../components/BpPageHero.vue';
import BpPageFaq from '../components/BpPageFaq.vue';
import BpSectionHead from '../components/BpSectionHead.vue';

const BpGlobe = defineAsyncComponent(() => import('../components/BpGlobe.vue'));

const { c, lp } = useSite();
const p = computed(() => c.value.jurisdictionsPage);
const crumbs = computed(() => [
    { name: c.value.ui.home, path: '' },
    { name: c.value.nav.jurisdictions, path: '/jurisdictions' }
]);

useSeo(() => ({
    title: p.value.meta.title,
    description: p.value.meta.description,
    path: '/jurisdictions',
    jsonLd: [breadcrumbLd(crumbs.value), faqLd(c.value.pageFaqs.jurisdictions)]
}));
</script>

<template>
    <div>
        <BpPageHero :eyebrow="p.hero.eyebrow" :title="p.hero.title" :lead="p.hero.lead" :crumbs="crumbs" hide-path-lines>
            <template #actions>
                <BpButton :to="lp('contact')" variant="gold">{{ p.choose.cta }}</BpButton>
            </template>
            <template #aside>
                <BpGlobe class="jv-globe" />
            </template>
        </BpPageHero>

        <section class="bp-section">
            <div class="bp-container">
                <ul class="jv-list">
                    <li v-for="j in JURISDICTIONS" :key="j.slug" v-reveal="{ y: 30 }">
                        <RouterLink :to="lp(`jurisdictions/${j.slug}`)" class="jv-row">
                            <span class="jv-row__code">{{ j.code }}</span>
                            <span class="jv-row__main">
                                <span class="jv-row__name">{{ c.jurisdictions[j.slug].name }}</span>
                                <span class="jv-row__text">{{ c.jurisdictions[j.slug].chosenFor }}</span>
                            </span>
                            <span class="jv-row__time">
                                <span>{{ c.jurisdictions[j.slug].city }}</span>
                                <BpClock :time-zone="j.timeZone" />
                            </span>
                            <span class="jv-row__go" aria-hidden="true"><BpArrow :size="20" /></span>
                        </RouterLink>
                    </li>
                </ul>
            </div>
        </section>

        <section class="bp-section bp-sand">
            <div class="bp-container">
                <BpSectionHead :eyebrow="p.glance.eyebrow" :title="p.glance.title" />
                <div v-reveal class="jv-table-wrap" tabindex="0" role="region" :aria-label="p.glance.eyebrow">
                    <table class="jv-table">
                        <thead>
                            <tr>
                                <th v-for="col in p.glance.columns" :key="col" scope="col">{{ col }}</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="j in JURISDICTIONS" :key="j.slug">
                                <th scope="row">
                                    <RouterLink :to="lp(`jurisdictions/${j.slug}`)">
                                        <span class="jv-table__code">{{ j.code }}</span>{{ c.jurisdictions[j.slug].name }}
                                    </RouterLink>
                                </th>
                                <td v-for="(cell, i) in p.glance.rows[j.slug]" :key="i">{{ cell }}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <p v-reveal class="jv-note">{{ c.ui.disclaimerShort }}</p>
            </div>
        </section>

        <section class="bp-section">
            <div class="bp-container">
                <BpSectionHead :eyebrow="p.choose.eyebrow" :title="p.choose.title" />
                <ul v-reveal.children="{ stagger: 0.07 }" class="jv-factors">
                    <li v-for="(f, i) in p.choose.factors" :key="f.title">
                        <span class="jv-factors__num bp-num">{{ String(i + 1).padStart(2, '0') }}</span>
                        <h3 class="bp-h4">{{ f.title }}</h3>
                        <p class="bp-body">{{ f.text }}</p>
                    </li>
                </ul>
                <div v-reveal class="jv-cta">
                    <BpButton :to="lp('contact')" variant="primary">{{ p.choose.cta }}</BpButton>
                </div>
            </div>
        </section>

        <BpPageFaq :items="c.pageFaqs.jurisdictions" :eyebrow="c.ui.commonQuestions" :title="c.home.faq.title" />

    </div>
</template>

<style scoped>
.jv-globe {
    max-width: 460px;
    margin-inline: auto;
}

.jv-list {
    border-top: 1px solid var(--line);
}

.jv-row {
    position: relative;
    display: grid;
    grid-template-columns: 5.5rem minmax(0, 1fr) auto;
    align-items: center;
    gap: 20px;
    padding: clamp(26px, 3vw, 40px) 0;
    border-bottom: 1px solid var(--line);
    isolation: isolate;
}

.jv-row::before {
    content: '';
    position: absolute;
    inset: 0 calc(-1 * clamp(12px, 2vw, 28px));
    z-index: -1;
    border-radius: 24px;
    background: var(--paper-2);
    opacity: 0;
    transition: opacity 0.45s var(--ease-out);
}

.jv-row:hover::before {
    opacity: 1;
}

.jv-row__code {
    font-family: 'Inter', sans-serif;
    font-weight: 700;
    font-size: clamp(1.6rem, 3vw, 2.6rem);
    letter-spacing: -0.04em;
    color: var(--em-600);
}

.jv-row__main {
    display: grid;
    gap: 8px;
}

.jv-row__name {
    font-size: clamp(1.4rem, 2.6vw, 2.2rem);
    font-weight: 600;
    letter-spacing: -0.028em;
    line-height: 1.1;
}

html[lang='ar'] .jv-row__name {
    letter-spacing: 0;
    line-height: 1.4;
}

.jv-row__text {
    color: var(--ink-2);
    max-width: 40rem;
}

.jv-row__time {
    display: none;
    gap: 2px;
    text-align: end;
    font-size: 0.86rem;
    color: var(--ink-3);
}

.jv-row__time time {
    font-size: 1.2rem;
    font-weight: 600;
    color: var(--ink);
}

.jv-row__go {
    display: grid;
    place-items: center;
    width: 52px;
    height: 52px;
    border-radius: 50%;
    border: 1px solid var(--line-strong);
    transition:
        background-color 0.4s var(--ease-out),
        color 0.4s var(--ease-out),
        border-color 0.4s var(--ease-out);
}

.jv-row:hover .jv-row__go {
    background: var(--em-600);
    border-color: var(--em-600);
    color: #fff;
}

@media (min-width: 1024px) {
    .jv-row {
        grid-template-columns: 8rem minmax(0, 1fr) 10rem 52px;
        gap: 40px;
    }
    .jv-row__time {
        display: grid;
    }
}

.jv-table-wrap {
    margin-top: clamp(40px, 5vw, 64px);
    overflow-x: auto;
    border-radius: 24px;
    border: 1px solid var(--line);
    background: var(--paper);
}

.jv-table {
    width: 100%;
    min-width: 760px;
    border-collapse: collapse;
    font-size: 0.95rem;
}

.jv-table th,
.jv-table td {
    padding: 20px 24px;
    text-align: start;
    vertical-align: top;
    border-bottom: 1px solid var(--line);
}

.jv-table thead th {
    font-size: 0.74rem;
    font-weight: 600;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--ink-3);
}

html[lang='ar'] .jv-table thead th {
    letter-spacing: 0;
    text-transform: none;
    font-size: 0.86rem;
}

.jv-table tbody tr:last-child > * {
    border-bottom: 0;
}

.jv-table tbody th {
    font-weight: 600;
    white-space: nowrap;
}

.jv-table tbody th a:hover {
    color: var(--em-600);
}

.jv-table td {
    color: var(--ink-2);
}

.jv-table__code {
    display: inline-block;
    min-width: 3rem;
    font-family: 'Inter', sans-serif;
    font-size: 0.78rem;
    font-weight: 700;
    color: var(--gold-700);
}

.jv-note {
    margin-top: 20px;
    font-size: 0.86rem;
    color: var(--ink-3);
    max-width: 48rem;
}

.jv-factors {
    display: grid;
    gap: 0 48px;
    margin-top: clamp(48px, 6vw, 80px);
}

@media (min-width: 768px) {
    .jv-factors {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }
}

@media (min-width: 1280px) {
    .jv-factors {
        grid-template-columns: repeat(3, minmax(0, 1fr));
    }
}

.jv-factors li {
    display: grid;
    align-content: start;
    gap: 10px;
    padding-block: 28px 36px;
    border-top: 1px solid var(--line-strong);
}

.jv-factors__num {
    font-size: 0.82rem;
    font-weight: 600;
    color: var(--gold-700);
}

.jv-cta {
    margin-top: 40px;
}
</style>
