<script setup>
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { useSite } from '../i18n';
import { SITE_URL, jurisdictionBySlug } from '../config';
import { useLazyContent } from '../lazyContent';
import { SAUDI_ELIGIBILITY_SLUG, SAUDI_GUIDE_SLUGS, SAUDI_LICENCE_SLUGS } from '../slugs';
import { breadcrumbLd, faqLd, pageUrl, useSeo } from '../seo';
import BpArticleBody from '../components/BpArticleBody.vue';
import BpButton from '../components/BpButton.vue';
import BpFaq from '../components/BpFaq.vue';
import BpPageHero from '../components/BpPageHero.vue';
import BpSectionHead from '../components/BpSectionHead.vue';
import BpServiceCards from '../components/BpServiceCards.vue';
import SaudiGuides from '../sections/SaudiGuides.vue';
import NotFoundView from './NotFoundView.vue';

const route = useRoute();
const { c, lp, locale } = useSite();
const saudi = useLazyContent('saudi');
const slug = computed(() => route.params.guide);
const g = computed(() => (SAUDI_GUIDE_SLUGS.includes(slug.value) ? saudi.value?.guides[slug.value] : null));
const ui = computed(() => saudi.value?.ui);
const eyebrow = computed(() => (SAUDI_LICENCE_SLUGS.includes(slug.value) ? ui.value.licenceEyebrow : ui.value.eyebrow));
const heroImage = jurisdictionBySlug('saudi-arabia').image;
const path = computed(() => `/jurisdictions/saudi-arabia/${slug.value}`);

const crumbs = computed(() => [
    { name: c.value.ui.home, path: '' },
    { name: c.value.nav.jurisdictions, path: '/jurisdictions' },
    { name: c.value.jurisdictions['saudi-arabia'].name, path: '/jurisdictions/saudi-arabia' },
    { name: g.value?.title, path: path.value }
]);

useSeo(() =>
    g.value
        ? {
              title: g.value.meta.title,
              description: g.value.meta.description,
              path: path.value,
              type: 'article',
              jsonLd: [
                  breadcrumbLd(crumbs.value),
                  {
                      '@type': 'Article',
                      headline: g.value.meta.title,
                      description: g.value.meta.description,
                      inLanguage: locale.value,
                      url: pageUrl(path.value),
                      publisher: { '@id': `${SITE_URL}/#organization` }
                  },
                  faqLd(g.value.faqs)
              ]
          }
        : null
);
</script>

<template>
    <NotFoundView v-if="saudi && !g" />
    <div v-else-if="g">
        <BpPageHero :eyebrow="eyebrow" :title="g.hero.title" :lead="g.hero.lead" :crumbs="crumbs" :image="heroImage">
            <template #actions>
                <BpButton :to="{ path: lp('contact'), query: { jurisdiction: 'saudi-arabia', service: g.services[0] } }" variant="gold">{{ c.cta.book }}</BpButton>
                <BpButton :to="lp(`jurisdictions/saudi-arabia/${SAUDI_ELIGIBILITY_SLUG}`)" variant="outline-light">{{ c.nav.eligibility }}</BpButton>
            </template>
            <template #aside>
                <div class="sg-facts">
                    <p class="sg-facts__title">{{ ui.atAGlance }}</p>
                    <dl>
                        <div v-for="f in g.facts" :key="f.label">
                            <dt>{{ f.label }}</dt>
                            <dd>{{ f.value }}</dd>
                        </div>
                    </dl>
                </div>
            </template>
        </BpPageHero>

        <section class="bp-section">
            <div class="bp-container">
                <BpArticleBody :sections="g.sections" :contents-label="ui.contents">
                    <template #aside>
                        <RouterLink :to="lp('jurisdictions/saudi-arabia')" class="bp-link">{{ ui.overview }}</RouterLink>
                    </template>
                    <template #after>
                        <p class="sg-disclaimer">
                            {{ c.ui.disclaimerShort }}
                            <RouterLink :to="lp('legal/disclaimer')" class="bp-link">{{ c.ui.readDisclaimer }}</RouterLink>
                        </p>
                    </template>
                </BpArticleBody>
            </div>
        </section>

        <section class="bp-section bp-sand">
            <div class="bp-container sg-faq">
                <BpSectionHead :eyebrow="ui.commonQuestions" :title="c.home.faq.title" />
                <BpFaq v-reveal :items="g.faqs" />
            </div>
        </section>

        <section class="bp-section--tight">
            <div class="bp-container">
                <p v-reveal class="bp-eyebrow">{{ ui.services }}</p>
                <BpServiceCards :slugs="g.services" />
            </div>
        </section>

        <SaudiGuides :exclude="slug" class="bp-sand" />

    </div>
</template>

<style scoped>
.sg-facts {
    display: grid;
    gap: 16px;
    padding: 28px;
    border-radius: 24px;
    border: 1px solid var(--line-dark);
    background: rgba(2, 26, 20, 0.5);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
}

.sg-facts__title {
    font-size: 0.75rem;
    font-weight: 600;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: var(--gold);
}

html[lang='ar'] .sg-facts__title {
    letter-spacing: 0;
    text-transform: none;
    font-size: 0.9rem;
}

.sg-facts dl {
    display: grid;
    gap: 14px;
}

.sg-facts dl > div {
    padding-top: 14px;
    border-top: 1px solid var(--line-dark);
}

.sg-facts dt {
    font-size: 0.8rem;
    color: var(--on-dark-3);
    margin-bottom: 4px;
}

.sg-facts dd {
    font-weight: 500;
    color: var(--on-dark);
}

.sg-disclaimer {
    padding-top: 28px;
    border-top: 1px solid var(--line);
    font-size: 0.9rem;
    color: var(--ink-3);
}

.sg-faq {
    display: grid;
    gap: 40px;
}

@media (min-width: 1024px) {
    .sg-faq {
        grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
        gap: 80px;
    }
}
</style>
