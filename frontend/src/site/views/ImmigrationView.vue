<script setup>
// The immigration hub (/immigration) and its destination guides (/immigration/<country>). Short copy
// (names, sources, SEO) comes from c.immigration; the long guides from the lazy `immigration` chunk,
// which the router loads before this view renders.
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { accent, useSite } from '../i18n';
import { useLazyContent } from '../lazyContent';
import { IMMIGRATION_DESTINATIONS, IMMIGRATION_SLUGS } from '../content/immigration';
import { immigrationDestinationFaqs } from '../content/page-faqs';
import { breadcrumbLd, faqLd, useSeo } from '../seo';
import BpArrow from '../components/BpArrow.vue';
import BpButton from '../components/BpButton.vue';
import BpPageFaq from '../components/BpPageFaq.vue';
import BpPageHero from '../components/BpPageHero.vue';
import BpSectionHead from '../components/BpSectionHead.vue';

const route = useRoute();
const { c, lp, locale } = useSite();
const copy = computed(() => c.value.immigration);
const guides = useLazyContent('immigration');
const labels = computed(() => guides.value?.labels);
const hub = computed(() => guides.value?.hub);

const slug = computed(() => route.params.destination);
const destination = computed(() => (slug.value ? copy.value.countries[slug.value] : null));
const guide = computed(() => (slug.value ? guides.value?.countries[slug.value] : null));
const countryAccent = computed(() => (slug.value ? IMMIGRATION_DESTINATIONS[slug.value].accent : ''));

const title = computed(() => destination.value?.title ?? copy.value.title);
const lead = computed(() => destination.value?.description ?? copy.value.lead);
const path = computed(() => (destination.value ? `immigration/${slug.value}` : 'immigration'));
const contact = computed(() => ({ path: lp('contact'), query: { immigration: slug.value || 'general' } }));
const faqs = computed(() => (destination.value ? immigrationDestinationFaqs(locale.value, destination.value) : c.value.pageFaqs.immigration));
const crumbs = computed(() => [
    { name: c.value.ui.home, path: '' },
    { name: copy.value.title, path: 'immigration' },
    ...(destination.value ? [{ name: destination.value.name, path: path.value }] : [])
]);

/** Each destination with its code, accent and the route types its guide covers. */
const destinations = computed(() => IMMIGRATION_SLUGS.map((key) => ({
    ...copy.value.countries[key],
    code: IMMIGRATION_DESTINATIONS[key].code,
    accent: IMMIGRATION_DESTINATIONS[key].accent,
    types: [...new Set(guides.value?.countries[key].routes.map((r) => r.type))]
})));
const others = computed(() => destinations.value.filter((d) => d.slug !== slug.value));

/** A related BizPath page: a service or a jurisdiction, titled from the site copy. */
function related(target) {
    const [group, key] = target.split('/');
    const page = group === 'services' ? c.value.services[key] : c.value.jurisdictions[key];
    return { path: target, title: group === 'services' ? page.title : page.meta?.title || page.name };
}

const pad = (n) => String(n).padStart(2, '0');
const host = (url) => new URL(url).hostname.replace(/^www\./, '');

useSeo(() => ({
    title: (destination.value ?? copy.value).meta.title,
    description: lead.value,
    path: path.value,
    jsonLd: [breadcrumbLd(crumbs.value), faqLd(faqs.value)]
}));
</script>

<template>
    <div>
        <BpPageHero :eyebrow="copy.label" :title="title" :lead="lead" :crumbs="crumbs" :country-accent="countryAccent">
            <template #actions>
                <BpButton :to="contact" variant="gold">{{ copy.contact }}</BpButton>
                <BpButton :to="{ hash: destination ? '#sources' : '#destinations' }" variant="outline-light">
                    {{ destination ? copy.official : copy.destinations }}
                </BpButton>
            </template>
            <template #aside>
                <dl v-if="guide" class="im-facts">
                    <p class="im-facts__label">{{ labels.facts }}</p>
                    <div v-for="fact in guide.facts" :key="fact.label">
                        <dt>{{ fact.label }}</dt>
                        <dd>{{ fact.value }}</dd>
                    </div>
                </dl>
                <nav v-else class="im-facts" :aria-label="copy.destinations">
                    <p class="im-facts__label">{{ copy.destinations }}</p>
                    <ul class="im-jump">
                        <li v-for="d in destinations" :key="d.slug">
                            <RouterLink :to="lp(`immigration/${d.slug}`)">
                                <span class="im-code bp-ltr" :style="{ '--tone': d.accent }">{{ d.code }}</span>
                                <span>{{ d.name }}</span>
                                <BpArrow :size="16" />
                            </RouterLink>
                        </li>
                    </ul>
                </nav>
            </template>
        </BpPageHero>

        <!-- Destination guide -->
        <template v-if="guide">
            <section class="bp-section">
                <div class="bp-container im-overview">
                    <div class="im-overview__text">
                        <h2 v-reveal class="bp-eyebrow">{{ labels.overview }}</h2>
                        <p v-for="(para, i) in guide.overview" :key="i" v-reveal="i * 0.08" class="im-overview__para" :class="{ 'is-first': i === 0 }">{{ para }}</p>
                    </div>
                    <aside v-reveal class="im-brief">
                        <h3 class="bp-h4">{{ copy.guidance }}</h3>
                        <p class="bp-body">{{ destination.details }}</p>
                        <BpButton :to="contact" size="sm">{{ copy.contact }}</BpButton>
                    </aside>
                </div>
            </section>

            <section id="routes" class="bp-section bp-sand">
                <div class="bp-container">
                    <BpSectionHead :eyebrow="labels.routesEyebrow" :title="labels.routesTitle" :lead="labels.routesLead" />
                    <ul v-reveal.children="{ stagger: 0.06 }" class="im-routes">
                        <li v-for="r in guide.routes" :key="r.name" class="im-route">
                            <span class="im-tag">{{ labels.types[r.type] }}</span>
                            <h3 class="bp-h4">{{ r.name }}</h3>
                            <p class="bp-body">{{ r.text }}</p>
                            <ul v-if="r.points?.length" class="im-points">
                                <li v-for="point in r.points" :key="point">{{ point }}</li>
                            </ul>
                        </li>
                    </ul>
                </div>
            </section>

            <section id="process" class="bp-section">
                <div class="bp-container">
                    <BpSectionHead :eyebrow="labels.stepsEyebrow" :title="labels.stepsTitle" />
                    <ol v-reveal.children="{ stagger: 0.08 }" class="im-steps">
                        <li v-for="(step, i) in guide.steps" :key="step.title">
                            <span class="im-steps__num bp-ltr" aria-hidden="true">{{ pad(i + 1) }}</span>
                            <h3 class="bp-h4">{{ step.title }}</h3>
                            <p class="bp-body">{{ step.text }}</p>
                        </li>
                    </ol>
                </div>
            </section>

            <section class="bp-section bp-dark bp-grain">
                <div class="bp-container im-know">
                    <div>
                        <h2 v-reveal class="bp-h3">{{ labels.documents }}</h2>
                        <ul class="im-docs">
                            <li v-for="doc in guide.documents" :key="doc" v-reveal>{{ doc }}</li>
                        </ul>
                        <p v-reveal class="im-know__note">{{ labels.documentsNote }}</p>
                    </div>
                    <div>
                        <h2 v-reveal class="bp-h3">{{ labels.considerations }}</h2>
                        <ul class="im-cons">
                            <li v-for="item in guide.considerations" :key="item" v-reveal>{{ item }}</li>
                        </ul>
                        <p v-reveal class="im-disclaimer">
                            {{ c.ui.disclaimerShort }}
                            <RouterLink :to="lp('legal/disclaimer')" class="bp-link">{{ c.ui.readDisclaimer }}</RouterLink>
                        </p>
                    </div>
                </div>
            </section>

            <section class="bp-section">
                <div class="bp-container im-split">
                    <BpSectionHead :eyebrow="labels.businessEyebrow" :title="guide.business.title" :lead="guide.business.text" />
                    <div>
                        <p v-reveal class="im-caption">{{ labels.relatedLinks }}</p>
                        <ul v-reveal.children="{ stagger: 0.06 }" class="im-links">
                            <li v-for="link in guide.business.links.map(related)" :key="link.path">
                                <RouterLink :to="lp(link.path)">
                                    <span>{{ link.title }}</span>
                                    <BpArrow :size="16" />
                                </RouterLink>
                            </li>
                        </ul>
                    </div>
                </div>
            </section>

            <section id="sources" class="bp-section--tight bp-sand">
                <div class="bp-container">
                    <BpSectionHead :title="copy.official" :lead="labels.sourcesNote" size="h3" />
                    <ol v-reveal.children="{ stagger: 0.05 }" class="im-sources">
                        <li v-for="source in destination.sources" :key="source.url">
                            <a :href="source.url" target="_blank" rel="noopener">
                                <span>{{ source.label }}</span>
                                <span class="im-sources__host bp-ltr">{{ host(source.url) }} <span aria-hidden="true">↗</span></span>
                            </a>
                        </li>
                    </ol>
                </div>
            </section>
        </template>

        <!-- Hub -->
        <template v-else-if="hub">
            <section id="destinations" class="bp-section">
                <div class="bp-container">
                    <BpSectionHead :eyebrow="copy.label" :title="copy.destinations" :lead="copy.menuIntro" />
                    <ul v-reveal.children="{ stagger: 0.07 }" class="im-cards">
                        <li v-for="d in destinations" :key="d.slug">
                            <RouterLink :to="lp(`immigration/${d.slug}`)" class="im-card" :style="{ '--tone': d.accent }">
                                <span class="im-code bp-ltr">{{ d.code }}</span>
                                <span class="bp-h4">{{ d.name }}</span>
                                <span class="bp-body">{{ d.description }}</span>
                                <span class="im-card__tags">
                                    <span v-for="type in d.types" :key="type" class="im-tag">{{ labels.types[type] }}</span>
                                </span>
                                <span class="im-card__cta">{{ copy.explore }} <BpArrow :size="16" /></span>
                            </RouterLink>
                        </li>
                    </ul>
                </div>
            </section>

            <section id="audiences" class="bp-section bp-sand">
                <div class="bp-container">
                    <BpSectionHead :eyebrow="hub.audiencesEyebrow" :title="hub.audiencesTitle" />
                    <ul v-reveal.children="{ stagger: 0.08 }" class="im-audiences">
                        <li v-for="(a, i) in hub.audiences" :key="a.title">
                            <span class="im-steps__num bp-ltr" aria-hidden="true">{{ pad(i + 1) }}</span>
                            <h3 class="bp-h4">{{ a.title }}</h3>
                            <p class="bp-body">{{ a.text }}</p>
                        </li>
                    </ul>
                </div>
            </section>

            <section id="route-types" class="bp-section">
                <div class="bp-container">
                    <BpSectionHead :eyebrow="hub.routesEyebrow" :title="hub.routesTitle" :lead="hub.routesLead" />
                    <ul v-reveal.children="{ stagger: 0.06 }" class="im-types">
                        <li v-for="r in hub.routes" :key="r.type">
                            <h3 class="bp-h4">{{ labels.types[r.type] }}</h3>
                            <p class="bp-body">{{ r.text }}</p>
                        </li>
                    </ul>
                </div>
            </section>

            <section id="process" class="bp-section bp-dark bp-grain">
                <div class="bp-container im-process">
                    <BpSectionHead :eyebrow="hub.stepsEyebrow" :title="hub.stepsTitle" />
                    <ol v-reveal.children="{ stagger: 0.08 }" class="im-steps is-dark">
                        <li v-for="(step, i) in hub.steps" :key="step.title">
                            <span class="im-steps__num bp-ltr" aria-hidden="true">{{ pad(i + 1) }}</span>
                            <h3 class="bp-h4">{{ step.title }}</h3>
                            <p class="bp-body">{{ step.text }}</p>
                        </li>
                    </ol>
                </div>
            </section>
        </template>

        <!-- How BizPath helps -->
        <section id="advice" class="bp-section" :class="{ 'bp-sand': !destination }">
            <div class="bp-container im-split">
                <div v-reveal class="im-role">
                    <h2 class="bp-h3" v-html="accent(copy.roleTitle)" />
                    <p class="bp-body">{{ copy.role }}</p>
                    <BpButton :to="contact" variant="gold">{{ copy.contact }}</BpButton>
                </div>
                <aside v-if="hub" v-reveal class="im-note">
                    <h3 class="bp-h4">{{ hub.noteTitle }}</h3>
                    <p class="bp-body">{{ hub.note }}</p>
                </aside>
            </div>
        </section>

        <BpPageFaq :items="faqs" :eyebrow="c.ui.commonQuestions" :title="c.home.faq.title" :tone="destination ? 'sand' : 'light'" />

        <section v-if="destination" class="bp-section--tight">
            <div class="bp-container">
                <p v-reveal class="bp-eyebrow">{{ labels?.others }}</p>
                <ul v-reveal.children class="im-others">
                    <li v-for="d in others" :key="d.slug">
                        <RouterLink :to="lp(`immigration/${d.slug}`)" class="im-others__card" :style="{ '--tone': d.accent }">
                            <span class="im-code bp-ltr">{{ d.code }}</span>
                            <span class="im-others__name">{{ d.name }}</span>
                            <span class="im-others__text">{{ d.menu }}</span>
                        </RouterLink>
                    </li>
                </ul>
            </div>
        </section>
    </div>
</template>

<style scoped>
/* Hero aside: key facts (guides) or quick links to each destination (hub). */
.im-facts {
    display: grid;
    gap: 18px;
    padding: 28px;
    border-radius: 24px;
    border: 1px solid var(--line-dark);
    background: rgba(2, 26, 20, 0.45);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
}
.im-facts__label {
    font-size: 0.78rem;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--gold);
}
html[lang='ar'] .im-facts__label { letter-spacing: 0; }
.im-facts > div {
    padding-top: 16px;
    border-top: 1px solid var(--line-dark);
}
.im-facts dt {
    font-size: 0.8rem;
    color: var(--on-dark-3);
    margin-bottom: 4px;
}
.im-facts dd {
    color: var(--on-dark);
    font-weight: 500;
    line-height: 1.45;
}
.im-jump { display: grid; }
.im-jump a {
    display: grid;
    grid-template-columns: 3.4rem minmax(0, 1fr) auto;
    align-items: center;
    gap: 12px;
    padding-block: 12px;
    border-top: 1px solid var(--line-dark);
    color: var(--on-dark);
    font-weight: 500;
    transition: color 0.3s var(--ease-out);
}
.im-jump a:hover { color: var(--gold); }

.im-code {
    justify-self: start;
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    color: color-mix(in srgb, var(--tone, var(--em-600)) 50%, var(--ink));
}
.im-jump .im-code { color: var(--tone); }

/* Overview */
.im-overview {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 48px;
}
.im-overview__text {
    display: grid;
    gap: 20px;
    align-content: start;
}
.im-overview__para {
    max-width: 62ch;
    color: var(--ink-2);
    line-height: 1.7;
}
.im-overview__para.is-first {
    font-size: clamp(1.15rem, 1.6vw, 1.35rem);
    line-height: 1.55;
    color: inherit;
}
.im-brief, .im-note {
    display: grid;
    gap: 16px;
    align-content: start;
    justify-items: start;
    padding: clamp(24px, 3vw, 36px);
    border-radius: 22px;
    background: var(--paper);
    border: 1px solid var(--line);
}
.im-brief { border-top: 3px solid var(--gold); }

@media (min-width: 1024px) {
    .im-overview {
        grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
        gap: clamp(64px, 8vw, 120px);
    }
}

/* Routes */
.im-routes {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 16px;
    margin-top: clamp(40px, 5vw, 64px);
}
.im-route {
    display: grid;
    gap: 12px;
    align-content: start;
    padding: clamp(24px, 3vw, 32px);
    border-radius: 22px;
    background: var(--paper);
    border: 1px solid var(--line);
}
.im-tag {
    justify-self: start;
    padding: 4px 10px;
    border-radius: 999px;
    font-size: 0.74rem;
    font-weight: 600;
    color: var(--em-700);
    background: color-mix(in srgb, var(--em-600) 10%, transparent);
}
.im-points {
    display: grid;
    gap: 8px;
    margin-top: 6px;
    padding-top: 16px;
    border-top: 1px solid var(--line);
    font-size: 0.92rem;
}
.im-points li {
    position: relative;
    padding-inline-start: 22px;
}
.im-points li::before {
    content: '';
    position: absolute;
    inset-inline-start: 2px;
    top: 0.42em;
    width: 10px;
    height: 6px;
    border-inline-start: 2px solid var(--em-600);
    border-bottom: 2px solid var(--em-600);
    transform: rotate(-45deg);
}
html[dir='rtl'] .im-points li::before { transform: rotate(45deg); }

@media (min-width: 768px) {
    .im-routes { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}

/* Numbered steps (guides, hub process and audiences) */
.im-steps, .im-audiences {
    display: grid;
    gap: 0 32px;
    margin-top: clamp(40px, 5vw, 64px);
}
.im-steps li, .im-audiences li {
    display: grid;
    gap: 10px;
    align-content: start;
    padding-block: 26px 30px;
    border-top: 1px solid var(--line-strong);
}
.im-steps.is-dark li { border-color: var(--line-dark); }
.im-steps.is-dark .bp-body { color: var(--on-dark-2); }
.im-steps__num {
    font-family: 'Instrument Serif', serif;
    font-style: italic;
    font-size: 2.1rem;
    line-height: 1;
    color: var(--em-600);
    margin-bottom: 6px;
}
.is-dark .im-steps__num { color: var(--gold); }

@media (min-width: 768px) {
    .im-steps, .im-audiences { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (min-width: 1100px) {
    .im-steps { grid-template-columns: none; grid-auto-columns: minmax(0, 1fr); grid-auto-flow: column; }
    .im-audiences { grid-template-columns: repeat(4, minmax(0, 1fr)); }
}

/* Documents and considerations */
.im-know {
    position: relative;
    z-index: 1;
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 64px;
}
@media (min-width: 1024px) {
    .im-know {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: clamp(64px, 8vw, 128px);
    }
}
.im-docs {
    display: grid;
    margin-top: 24px;
}
.im-docs li {
    position: relative;
    padding-block: 14px;
    padding-inline-start: 28px;
    border-bottom: 1px solid var(--line-dark);
    color: var(--on-dark-2);
}
.im-docs li::before {
    content: '';
    position: absolute;
    inset-inline-start: 0;
    top: 1.35em;
    width: 12px;
    height: 1px;
    background: var(--gold);
}
.im-know__note {
    margin-top: 18px;
    font-size: 0.86rem;
    color: var(--on-dark-3);
}
.im-cons {
    display: grid;
    gap: 18px;
    margin-top: 24px;
}
.im-cons li {
    padding-inline-start: 22px;
    border-inline-start: 2px solid var(--gold);
    color: var(--on-dark-2);
}
.im-disclaimer {
    display: grid;
    gap: 10px;
    justify-items: start;
    margin-top: 32px;
    padding: 20px 22px;
    border-radius: 16px;
    background: rgba(246, 243, 236, 0.05);
    font-size: 0.88rem;
    color: var(--on-dark-2);
}

/* Business + related links, and the closing help block */
.im-split {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 48px;
}
@media (min-width: 1024px) {
    .im-split {
        grid-template-columns: minmax(0, 6fr) minmax(0, 5fr);
        gap: clamp(64px, 8vw, 128px);
        align-items: start;
    }
}
.im-caption {
    font-size: 0.8rem;
    font-weight: 600;
    color: var(--gold-700);
    margin-bottom: 8px;
}
.im-links { border-top: 1px solid var(--line); }
.im-links a {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    padding: 20px 0;
    border-bottom: 1px solid var(--line);
    font-weight: 600;
    transition: color 0.3s var(--ease-out);
}
.im-links a:hover { color: var(--em-600); }
.im-role {
    display: grid;
    gap: 20px;
    justify-items: start;
}
.im-role p { max-width: 60ch; }
/* Long labels ("Discuss your immigration plans") wrap rather than overflow narrow screens. */
.im-role :deep(.bp-btn), .im-brief :deep(.bp-btn) {
    max-width: 100%;
    height: auto;
    min-height: 44px;
    padding-block: 8px;
    white-space: normal;
    text-align: center;
}

/* Official sources */
.im-sources {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 12px;
    margin-top: 32px;
}
.im-sources a {
    display: grid;
    gap: 6px;
    height: 100%;
    padding: 18px 20px;
    border-radius: 16px;
    background: var(--paper);
    border: 1px solid var(--line);
    font-weight: 600;
    transition: border-color 0.3s var(--ease-out);
}
.im-sources a:hover { border-color: var(--em-600); }
.im-sources__host {
    font-size: 0.8rem;
    font-weight: 500;
    color: var(--em-700);
}
@media (min-width: 680px) {
    .im-sources { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (min-width: 1024px) {
    .im-sources { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}

/* Hub: destination cards and route types */
.im-cards {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 16px;
    margin-top: clamp(40px, 5vw, 64px);
}
.im-card {
    display: grid;
    grid-template-rows: auto auto 1fr auto auto;
    gap: 12px;
    height: 100%;
    padding: clamp(24px, 3vw, 32px);
    border-radius: 22px;
    border: 1px solid var(--line);
    border-top: 3px solid var(--tone);
    background: var(--paper);
    transition: border-color 0.3s var(--ease-out), transform 0.4s var(--ease-out);
}
.im-card:hover {
    border-color: var(--em-600);
    border-top-color: var(--tone);
    transform: translateY(-3px);
}
.im-card__tags {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
}
.im-card__cta {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    margin-top: 4px;
    font-weight: 600;
    color: var(--em-700);
}
@media (min-width: 680px) {
    .im-cards { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (min-width: 1100px) {
    .im-cards { grid-template-columns: repeat(6, minmax(0, 1fr)); }
    .im-cards > li { grid-column: span 2; }
    .im-cards > li:nth-child(4) { grid-column: 2 / span 2; }
}
.im-types {
    display: grid;
    gap: 0 48px;
    margin-top: clamp(40px, 5vw, 64px);
}
.im-types li {
    display: grid;
    gap: 10px;
    align-content: start;
    padding-block: 26px 30px;
    border-top: 1px solid var(--line-strong);
}
@media (min-width: 768px) {
    .im-types { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}
.im-process {
    position: relative;
    z-index: 1;
}

/* Other destinations */
.im-others {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 14px;
    margin-top: 24px;
}
.im-others__card {
    display: grid;
    gap: 6px;
    height: 100%;
    padding: 22px 24px;
    border-radius: 18px;
    border: 1px solid var(--line);
    transition: border-color 0.3s var(--ease-out);
}
.im-others__card:hover { border-color: var(--em-600); }
.im-others__name { font-weight: 600; }
.im-others__text {
    font-size: 0.88rem;
    color: var(--ink-3);
}
@media (min-width: 680px) {
    .im-others { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (min-width: 1024px) {
    .im-others { grid-template-columns: repeat(4, minmax(0, 1fr)); }
}
</style>
