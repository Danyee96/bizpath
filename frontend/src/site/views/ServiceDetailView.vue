<script setup>
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { useSite } from '../i18n';
import { JURISDICTIONS, SERVICES, SITE_URL, serviceIndex } from '../config';
import { breadcrumbLd, countryLd, faqLd, pageUrl, useSeo } from '../seo';
import BpArrow from '../components/BpArrow.vue';
import BpButton from '../components/BpButton.vue';
import BpFaq from '../components/BpFaq.vue';
import BpGlyph from '../components/BpGlyph.vue';
import BpPageHero from '../components/BpPageHero.vue';
import BpSectionHead from '../components/BpSectionHead.vue';
import NotFoundView from './NotFoundView.vue';

const route = useRoute();
const { c, lp } = useSite();
const slug = computed(() => route.params.slug);
const index = computed(() => serviceIndex(slug.value));
const s = computed(() => c.value.services[slug.value]);
const delivery = computed(() => c.value.delivery.services[slug.value]);
const meta = computed(() => SERVICES[index.value]);
const regions = computed(() => JURISDICTIONS.filter((j) => meta.value?.regions.includes(j.slug)));
const contactTarget = computed(() => ({
    path: lp('contact'),
    query: {
        service: slug.value,
        jurisdiction: regions.value.find(({ slug: region }) => region === route.query.jurisdiction)?.slug
    }
}));
const num = (i) => String(i + 1).padStart(2, '0');

const crumbs = computed(() => [
    { name: c.value.ui.home, path: '' },
    { name: c.value.nav.services, path: '/services' },
    { name: s.value?.title, path: `/services/${slug.value}` }
]);

useSeo(() =>
    s.value
        ? {
              title: s.value.meta.title,
              description: s.value.meta.description,
              path: `/services/${slug.value}`,
              jsonLd: [
                  breadcrumbLd(crumbs.value),
                  {
                      '@type': 'Service',
                      name: s.value.title,
                      description: s.value.meta.description,
                      url: pageUrl(`/services/${slug.value}`),
                      provider: { '@id': `${SITE_URL}/#organization` },
                      areaServed: regions.value.map((j) => countryLd(j.slug))
                  },
                  faqLd(s.value.faqs)
              ]
          }
        : null
);
</script>

<template>
    <NotFoundView v-if="!s" />
    <div v-else>
        <BpPageHero
            :eyebrow="meta.soon ? `${c.serviceGroups[meta.group].title} · ${c.ui.comingSoon}` : `${c.serviceGroups[meta.group].title} · ${c.ui.serviceLabel} ${num(index)} ${c.ui.of} ${num(SERVICES.length - 1)}`"
            :title="s.hero.title"
            :lead="s.hero.lead"
            :crumbs="crumbs"
        >
            <template #actions>
                <BpButton :to="contactTarget" variant="gold">{{ c.cta.book }}</BpButton>
            </template>
        </BpPageHero>

        <!-- Overview -->
        <section class="bp-section">
            <div class="bp-container sd-overview">
                <div>
                    <p v-reveal class="bp-eyebrow">{{ c.ui.overview }}</p>
                    <div class="sd-overview__text">
                        <p v-for="(para, i) in s.overview" :key="i" v-reveal="i * 0.1" :class="i === 0 ? 'sd-lead-para' : 'bp-body'">{{ para }}</p>
                    </div>
                    <div v-if="delivery" v-reveal class="sd-delivery">
                        <p class="sd-delivery__label">{{ c.delivery.label }}</p>
                        <p>{{ delivery }}</p>
                    </div>
                </div>
                <aside v-reveal="0.15" class="sd-ideal">
                    <h2 class="sd-ideal__title">{{ c.ui.idealFor }}</h2>
                    <ul>
                        <li v-for="item in s.idealFor" :key="item">{{ item }}</li>
                    </ul>
                </aside>
            </div>
        </section>

        <!-- What's included -->
        <section class="bp-section bp-sand">
            <div class="bp-container">
                <BpSectionHead :eyebrow="c.ui.included" :title="s.short" size="h2" />
                <ul v-reveal.children="{ stagger: 0.07 }" class="sd-includes">
                    <li v-for="(item, i) in s.includes" :key="item.title">
                        <span class="sd-includes__num bp-num">{{ num(i) }}</span>
                        <h3 class="bp-h4">{{ item.title }}</h3>
                        <p class="bp-body">{{ item.text }}</p>
                    </li>
                </ul>
            </div>
        </section>

        <!-- How it works -->
        <section class="bp-section">
            <div class="bp-container">
                <BpSectionHead :eyebrow="c.ui.howItWorks" :title="c.home.process.title" />
                <ol v-reveal.children="{ stagger: 0.09 }" class="sd-steps">
                    <li v-for="(step, i) in s.steps" :key="step.title">
                        <span class="sd-steps__dot" aria-hidden="true">{{ i + 1 }}</span>
                        <h3 class="bp-h4">{{ step.title }}</h3>
                        <p class="bp-body">{{ step.text }}</p>
                    </li>
                </ol>
            </div>
        </section>

        <!-- Good to know + available in -->
        <section class="bp-section--tight bp-dark bp-grain">
            <div class="bp-container sd-know">
                <div>
                    <p v-reveal class="bp-eyebrow">{{ c.ui.goodToKnow }}</p>
                    <ul class="sd-know__list">
                        <li v-for="note in s.notes" :key="note" v-reveal>{{ note }}</li>
                    </ul>
                </div>
                <div v-reveal="0.1">
                    <p class="bp-eyebrow">{{ c.ui.availableIn }}</p>
                    <ul class="sd-know__chips">
                        <li v-for="j in regions" :key="j.slug">
                            <RouterLink :to="lp(`jurisdictions/${j.slug}`)" class="bp-chip">
                                <strong class="bp-ltr">{{ j.code }}</strong> {{ c.jurisdictions[j.slug].name }}
                            </RouterLink>
                        </li>
                    </ul>
                </div>
            </div>
        </section>

        <!-- FAQ -->
        <section class="bp-section">
            <div class="bp-container sd-faq">
                <BpSectionHead :eyebrow="c.ui.commonQuestions" :title="c.home.faq.title" />
                <BpFaq v-reveal :items="s.faqs" />
            </div>
        </section>

        <!-- Related -->
        <section class="bp-section--tight bp-sand">
            <div class="bp-container">
                <p v-reveal class="bp-eyebrow">{{ c.ui.relatedServices }}</p>
                <ul v-reveal.children class="sd-related">
                    <li v-for="r in s.related" :key="r">
                        <RouterLink :to="lp(`services/${r}`)" class="sd-related__card">
                            <span class="sd-related__glyph"><BpGlyph :name="SERVICES[serviceIndex(r)].glyph" :animate="false" /></span>
                            <span class="sd-related__num bp-num">{{ num(serviceIndex(r)) }}</span>
                            <span class="bp-h4">{{ c.services[r].title }}</span>
                            <span class="sd-related__short">{{ c.services[r].short }}</span>
                            <span class="bp-link">{{ c.ui.explore }} <BpArrow :size="16" /></span>
                        </RouterLink>
                    </li>
                </ul>
            </div>
        </section>

    </div>
</template>

<style scoped>
.sd-overview {
    display: grid;
    gap: 56px;
}

@media (min-width: 1024px) {
    .sd-overview {
        grid-template-columns: minmax(0, 1fr) 22rem;
        gap: clamp(64px, 8vw, 128px);
    }
}

.sd-overview__text {
    display: grid;
    gap: 24px;
    margin-top: 28px;
    max-width: 46rem;
}

.sd-delivery {
    display: grid;
    gap: 8px;
    max-width: 46rem;
    margin-top: 28px;
    padding: 22px 24px;
    border-inline-start: 3px solid var(--gold);
    background: var(--paper-2);
    color: var(--ink-2);
    line-height: 1.65;
}

.sd-delivery__label {
    color: var(--em-700);
    font-size: 0.76rem;
    font-weight: 700;
    letter-spacing: 0.14em;
    text-transform: uppercase;
}

html[lang='ar'] .sd-delivery__label {
    letter-spacing: 0;
    text-transform: none;
}

.sd-lead-para {
    font-size: clamp(1.35rem, 2.2vw, 1.9rem);
    line-height: 1.35;
    letter-spacing: -0.02em;
    font-weight: 500;
}

html[lang='ar'] .sd-lead-para {
    letter-spacing: 0;
    line-height: 1.7;
}

.sd-ideal {
    align-self: start;
    padding: 32px;
    border-radius: 24px;
    background: var(--paper-2);
    border: 1px solid var(--line);
}

.sd-ideal__title {
    font-weight: 600;
    margin-bottom: 18px;
}

.sd-ideal li {
    display: flex;
    gap: 12px;
    padding-block: 12px;
    border-top: 1px solid var(--line);
    color: var(--ink-2);
}

.sd-ideal li::before {
    content: '';
    flex: none;
    width: 7px;
    height: 7px;
    margin-top: 0.62em;
    border-radius: 50%;
    background: var(--em-600);
}

.sd-includes {
    display: grid;
    gap: 0 48px;
    margin-top: clamp(48px, 6vw, 80px);
}

@media (min-width: 768px) {
    .sd-includes {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }
}

@media (min-width: 1280px) {
    .sd-includes {
        grid-template-columns: repeat(3, minmax(0, 1fr));
    }
}

.sd-includes li {
    display: grid;
    align-content: start;
    gap: 12px;
    padding-block: 28px 36px;
    border-top: 1px solid var(--line-strong);
}

.sd-includes__num {
    font-size: 0.82rem;
    font-weight: 600;
    color: var(--gold-700);
}

.sd-steps {
    position: relative;
    display: grid;
    gap: 36px;
    margin-top: clamp(48px, 6vw, 80px);
}

@media (min-width: 1024px) {
    .sd-steps {
        grid-template-columns: repeat(5, minmax(0, 1fr));
        gap: 28px;
    }
    .sd-steps::before {
        content: '';
        position: absolute;
        inset-inline: 22px;
        top: 22px;
        height: 1px;
        background: linear-gradient(90deg, var(--gold), var(--line-strong));
    }
    html[dir='rtl'] .sd-steps::before {
        background: linear-gradient(270deg, var(--gold), var(--line-strong));
    }
}

.sd-steps li {
    position: relative;
    display: grid;
    align-content: start;
    gap: 10px;
}

.sd-steps__dot {
    display: grid;
    place-items: center;
    width: 44px;
    height: 44px;
    margin-bottom: 12px;
    border-radius: 50%;
    background: var(--paper);
    border: 1px solid var(--gold);
    color: var(--gold-700);
    font-weight: 600;
    font-size: 0.9rem;
    font-family: 'Inter', sans-serif;
}

.sd-know {
    position: relative;
    z-index: 1;
    display: grid;
    gap: 48px;
}

@media (min-width: 1024px) {
    .sd-know {
        grid-template-columns: minmax(0, 1.2fr) minmax(0, 0.8fr);
        gap: 96px;
    }
}

.sd-know__list {
    display: grid;
    gap: 18px;
    margin-top: 24px;
}

.sd-know__list li {
    padding-inline-start: 22px;
    border-inline-start: 2px solid var(--gold);
    color: var(--on-dark-2);
    font-size: 1.05rem;
}

.sd-know__chips {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-top: 24px;
}

.sd-know__chips strong {
    color: var(--gold);
    font-size: 0.74rem;
    letter-spacing: 0.06em;
}

.sd-faq {
    display: grid;
    gap: 48px;
}

@media (min-width: 1024px) {
    .sd-faq {
        grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
        gap: clamp(64px, 8vw, 128px);
        align-items: start;
    }
}

.sd-related {
    display: grid;
    gap: 16px;
    margin-top: 32px;
}

@media (min-width: 768px) {
    .sd-related {
        grid-template-columns: repeat(3, minmax(0, 1fr));
    }
}

.sd-related__card {
    display: grid;
    align-content: start;
    gap: 12px;
    height: 100%;
    padding: 28px;
    border-radius: 24px;
    background: var(--paper);
    border: 1px solid var(--line);
    transition:
        border-color 0.4s var(--ease-out),
        transform 0.6s var(--ease-out);
}

.sd-related__card:hover {
    border-color: var(--em-600);
    transform: translateY(-4px);
}

.sd-related__glyph {
    width: 84px;
    color: var(--ink);
    margin-bottom: 12px;
}

.sd-related__num {
    font-size: 0.8rem;
    font-weight: 600;
    color: var(--gold-700);
}

.sd-related__short {
    color: var(--ink-2);
    font-size: 0.95rem;
    margin-bottom: 8px;
}
</style>
