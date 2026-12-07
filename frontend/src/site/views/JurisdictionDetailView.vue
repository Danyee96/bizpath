<script setup>
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { accent, useSite } from '../i18n';
import { JURISDICTIONS, SITE_URL, jurisdictionBySlug, serviceNumber, servicesIn } from '../config';
import { breadcrumbLd, countryLd, faqLd, pageUrl, useSeo } from '../seo';
import BpArrow from '../components/BpArrow.vue';
import BpButton from '../components/BpButton.vue';
import BpClock from '../components/BpClock.vue';
import BpDeliveryModel from '../components/BpDeliveryModel.vue';
import BpFaq from '../components/BpFaq.vue';
import BpPageHero from '../components/BpPageHero.vue';
import BpSectionHead from '../components/BpSectionHead.vue';
import SaudiMarketEntry from '../sections/SaudiMarketEntry.vue';
import SaudiGuides from '../sections/SaudiGuides.vue';
import NotFoundView from './NotFoundView.vue';

const route = useRoute();
const { c, lp } = useSite();
const slug = computed(() => route.params.slug);
const meta = computed(() => jurisdictionBySlug(slug.value));
const j = computed(() => c.value.jurisdictions[slug.value]);
const others = computed(() => JURISDICTIONS.filter((x) => x.slug !== slug.value));
const services = computed(() => servicesIn(slug.value));
const compliance = computed(() => c.value.compliance.markets[slug.value]);

const coords = computed(() => {
    if (!meta.value) return '';
    const { lat, lon } = meta.value;
    return `${Math.abs(lat).toFixed(2)}° ${lat >= 0 ? 'N' : 'S'}  ${Math.abs(lon).toFixed(2)}° ${lon >= 0 ? 'E' : 'W'}`;
});

const crumbs = computed(() => [
    { name: c.value.ui.home, path: '' },
    { name: c.value.nav.jurisdictions, path: '/jurisdictions' },
    { name: j.value?.name, path: `/jurisdictions/${slug.value}` }
]);

useSeo(() =>
    j.value
        ? {
              title: j.value.meta.title,
              description: j.value.meta.description,
              path: `/jurisdictions/${slug.value}`,
              jsonLd: [
                  breadcrumbLd(crumbs.value),
                  {
                      // The country this page targets, as the market BizPath sets companies up in.
                      '@type': 'Service',
                      name: j.value.meta.title,
                      description: j.value.meta.description,
                      url: pageUrl(`/jurisdictions/${slug.value}`),
                      provider: { '@id': `${SITE_URL}/#organization` },
                      areaServed: countryLd(slug.value)
                  },
                  faqLd(j.value.faqs)
              ]
          }
        : null
);
</script>

<template>
    <NotFoundView v-if="!j" />
    <div v-else>
        <BpPageHero
            :country-accent="meta.accent"
            :eyebrow="c.nav.jurisdictions"
            :title="j.hero.title"
            :lead="j.hero.lead"
            :crumbs="crumbs"
            :image="meta.image"
        >
            <template #actions>
                <BpButton :to="{ path: lp('contact'), query: { jurisdiction: slug } }" variant="gold">{{ c.cta.book }}</BpButton>
            </template>
            <template #aside>
                <dl class="jd-facts">
                    <div>
                        <dt>{{ c.ui.localTime }} · {{ j.city }}</dt>
                        <dd class="jd-facts__time"><BpClock :time-zone="meta.timeZone" /></dd>
                    </div>
                    <div>
                        <dt>ISO</dt>
                        <dd class="bp-ltr">{{ meta.iso }} · <span class="jd-facts__coords">{{ coords }}</span></dd>
                    </div>
                </dl>
            </template>
        </BpPageHero>

        <BpDeliveryModel />

        <!-- Overview + reasons -->
        <section class="bp-section">
            <div class="bp-container jd-overview">
                <div>
                    <p v-reveal class="bp-eyebrow">{{ c.ui.why }} {{ j.name }}</p>
                    <p v-reveal class="jd-chosen" v-html="accent(j.chosenFor)" />
                </div>
                <div class="jd-overview__text">
                    <p v-for="(para, i) in j.overview" :key="i" v-reveal="i * 0.08" class="bp-body">{{ para }}</p>
                </div>
            </div>
            <div class="bp-container">
                <ul v-reveal.children="{ stagger: 0.08 }" class="jd-reasons">
                    <li v-for="(r, i) in j.reasons" :key="r.title">
                        <span class="jd-reasons__num">{{ String(i + 1).padStart(2, '0') }}</span>
                        <h3 class="bp-h4">{{ r.title }}</h3>
                        <p class="bp-body">{{ r.text }}</p>
                    </li>
                </ul>
            </div>
        </section>

        <SaudiMarketEntry v-if="j.marketEntry" :section="j.marketEntry" />

        <!-- Structures -->
        <section id="company-structures" class="bp-section bp-sand">
            <div class="bp-container jd-split">
                <BpSectionHead :eyebrow="c.ui.structures" :title="c.ui.structuresTitle" />
                <ul class="jd-structures">
                    <li v-for="s in j.structures" :key="s.name" v-reveal>
                        <h3 class="bp-h4">{{ s.name }}</h3>
                        <p class="bp-body">{{ s.text }}</p>
                    </li>
                </ul>
            </div>
        </section>

        <!-- What we handle -->
        <section class="bp-section">
            <div class="bp-container">
                <BpSectionHead :eyebrow="c.ui.whatWeHandle" :title="c.home.services.title" />
                <ul v-reveal.children="{ stagger: 0.06 }" class="jd-services">
                    <li v-for="s in services" :key="s.slug">
                        <RouterLink :to="lp(`services/${s.slug}`)" class="jd-services__item">
                            <span class="jd-services__num bp-num">{{ serviceNumber(s.slug) }}</span>
                            <span class="jd-services__title">{{ c.services[s.slug].title }}<span v-if="s.soon" class="bp-soon">{{ c.ui.soon }}</span></span>
                            <BpArrow :size="18" />
                        </RouterLink>
                    </li>
                </ul>
            </div>
        </section>

        <SaudiGuides v-if="slug === 'saudi-arabia'" class="bp-sand" />

        <section v-if="c.immigration.countries[slug]" class="bp-section--tight bp-sand">
            <div class="bp-container">
                <BpSectionHead :title="c.immigration.countries[slug].title" :lead="c.immigration.countries[slug].description" />
                <BpButton :to="lp(`immigration/${slug}`)">{{ c.immigration.label }}</BpButton>
            </div>
        </section>

        <section v-if="compliance" class="bp-section--tight">
            <div class="bp-container">
                <BpSectionHead :title="c.compliance.title" :lead="compliance.text" />
                <ul class="jd-compliance-links">
                    <li v-for="link in compliance.links" :key="link.href">
                        <a v-if="link.href.startsWith('https://')" :href="link.href" class="bp-link">{{ link.label }}</a>
                        <RouterLink v-else :to="lp(link.href)" class="bp-link">{{ link.label }}</RouterLink>
                    </li>
                </ul>
            </div>
        </section>

        <!-- Authorities + considerations -->
        <section class="bp-section bp-dark bp-grain">
            <div class="bp-container jd-know">
                <div>
                    <p v-reveal class="bp-eyebrow">{{ c.ui.authorities }}</p>
                    <dl class="jd-auth">
                        <div v-for="a in j.authorities" :key="a.name" v-reveal>
                            <dt>{{ a.name }}</dt>
                            <dd>{{ a.role }}</dd>
                        </div>
                    </dl>
                    <p v-reveal class="jd-auth__note">{{ c.ui.authoritiesNote }}</p>
                </div>
                <div>
                    <p v-reveal class="bp-eyebrow">{{ c.ui.considerations }}</p>
                    <ul class="jd-cons">
                        <li v-for="item in j.considerations" :key="item" v-reveal>{{ item }}</li>
                    </ul>
                    <p v-reveal class="jd-disclaimer">
                        {{ c.ui.disclaimerShort }}
                        <RouterLink :to="lp('legal/disclaimer')" class="bp-link">{{ c.ui.readDisclaimer }}</RouterLink>
                    </p>
                </div>
            </div>
        </section>

        <!-- FAQ -->
        <section class="bp-section">
            <div class="bp-container jd-faq">
                <BpSectionHead :eyebrow="c.ui.commonQuestions" :title="c.home.faq.title" />
                <BpFaq v-reveal :items="j.faqs" />
            </div>
        </section>

        <!-- Other jurisdictions -->
        <section class="bp-section--tight bp-sand">
            <div class="bp-container">
                <p v-reveal class="bp-eyebrow">{{ c.ui.otherJurisdictions }}</p>
                <ul v-reveal.children class="jd-others">
                    <li v-for="o in others" :key="o.slug">
                        <RouterLink :to="lp(`jurisdictions/${o.slug}`)" class="jd-others__card">
                            <span class="jd-others__code">{{ o.code }}</span>
                            <span class="jd-others__name">{{ c.jurisdictions[o.slug].name }}</span>
                            <span class="jd-others__time">{{ c.jurisdictions[o.slug].city }} · <BpClock :time-zone="o.timeZone" /></span>
                        </RouterLink>
                    </li>
                </ul>
            </div>
        </section>

    </div>
</template>

<style scoped>
.jd-compliance-links { display: flex; flex-wrap: wrap; gap: 12px 24px; }
.jd-facts {
    display: grid;
    gap: 20px;
    padding: 28px;
    border-radius: 24px;
    border: 1px solid var(--line-dark);
    background: rgba(2, 26, 20, 0.45);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
}

.jd-facts > div + div {
    padding-top: 20px;
    border-top: 1px solid var(--line-dark);
}

.jd-facts dt {
    font-size: 0.8rem;
    color: var(--on-dark-3);
    margin-bottom: 6px;
}

.jd-facts dd {
    color: var(--on-dark);
    font-weight: 500;
}

.jd-facts__time {
    font-size: 2.6rem;
    font-weight: 600 !important;
    letter-spacing: -0.03em;
    line-height: 1;
    font-family: 'Inter', sans-serif;
}

.jd-facts__coords {
    color: var(--on-dark-2);
    font-size: 0.9rem;
}

.jd-overview {
    display: grid;
    gap: 40px;
}

@media (min-width: 1024px) {
    .jd-overview {
        grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
        gap: clamp(64px, 8vw, 128px);
    }
}

.jd-chosen {
    margin-top: 24px;
    font-size: clamp(1.6rem, 2.8vw, 2.5rem);
    font-weight: 500;
    line-height: 1.2;
    letter-spacing: -0.025em;
}

html[lang='ar'] .jd-chosen {
    letter-spacing: 0;
    line-height: 1.6;
}

.jd-overview__text {
    display: grid;
    gap: 20px;
    align-content: start;
    padding-top: 8px;
}

.jd-reasons {
    display: grid;
    gap: 0 48px;
    margin-top: clamp(56px, 7vw, 96px);
}

@media (min-width: 768px) {
    .jd-reasons {
        grid-template-columns: repeat(3, minmax(0, 1fr));
    }
}

.jd-reasons li {
    display: grid;
    align-content: start;
    gap: 12px;
    padding-block: 28px 32px;
    border-top: 1px solid var(--line-strong);
}

.jd-reasons__num {
    font-family: 'Instrument Serif', serif;
    font-style: italic;
    font-size: 2.2rem;
    line-height: 1;
    color: var(--em-600);
    margin-bottom: 8px;
}

.jd-split {
    display: grid;
    gap: 48px;
}

@media (min-width: 1024px) {
    .jd-split {
        grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
        gap: clamp(64px, 8vw, 128px);
        align-items: start;
    }
}

.jd-structures {
    display: grid;
    gap: 14px;
}

.jd-structures li {
    display: grid;
    gap: 10px;
    padding: 28px 30px;
    border-radius: 22px;
    background: var(--paper);
    border: 1px solid var(--line);
}

.jd-services {
    display: grid;
    gap: 0 40px;
    margin-top: clamp(40px, 5vw, 64px);
    border-top: 1px solid var(--line);
}

@media (min-width: 768px) {
    .jd-services {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }
}

.jd-services__item {
    display: grid;
    grid-template-columns: 2.5rem minmax(0, 1fr) auto;
    align-items: center;
    gap: 16px;
    padding: 22px 0;
    border-bottom: 1px solid var(--line);
    font-weight: 600;
    transition: color 0.3s var(--ease-out);
}

.jd-services__item:hover {
    color: var(--em-600);
}

.jd-services__num {
    font-size: 0.8rem;
    color: var(--gold-700);
}

.jd-know {
    position: relative;
    z-index: 1;
    display: grid;
    gap: 64px;
}

@media (min-width: 1024px) {
    .jd-know {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: clamp(64px, 8vw, 128px);
    }
}

.jd-auth {
    display: grid;
    margin-top: 24px;
}

.jd-auth > div {
    display: grid;
    gap: 4px;
    padding-block: 18px;
    border-bottom: 1px solid var(--line-dark);
}

.jd-auth dt {
    font-weight: 600;
}

.jd-auth dd {
    color: var(--on-dark-2);
    font-size: 0.95rem;
}

.jd-auth__note {
    margin-top: 18px;
    font-size: 0.84rem;
    color: var(--on-dark-3);
}

.jd-cons {
    display: grid;
    gap: 18px;
    margin-top: 24px;
}

.jd-cons li {
    padding-inline-start: 22px;
    border-inline-start: 2px solid var(--gold);
    color: var(--on-dark-2);
}

.jd-disclaimer {
    margin-top: 32px;
    padding: 20px 22px;
    border-radius: 16px;
    background: rgba(246, 243, 236, 0.05);
    font-size: 0.88rem;
    color: var(--on-dark-2);
    display: grid;
    gap: 10px;
    justify-items: start;
}

.jd-faq {
    display: grid;
    gap: 48px;
}

@media (min-width: 1024px) {
    .jd-faq {
        grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
        gap: clamp(64px, 8vw, 128px);
        align-items: start;
    }
}

.jd-others {
    display: grid;
    gap: 14px;
    margin-top: 28px;
}

@media (min-width: 640px) {
    .jd-others {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }
}

@media (min-width: 1024px) {
    .jd-others {
        grid-template-columns: repeat(4, minmax(0, 1fr));
    }
}

.jd-others__card {
    display: grid;
    gap: 8px;
    padding: 24px;
    border-radius: 22px;
    background: var(--paper);
    border: 1px solid var(--line);
    transition:
        border-color 0.4s var(--ease-out),
        transform 0.6s var(--ease-out);
}

.jd-others__card:hover {
    border-color: var(--em-600);
    transform: translateY(-4px);
}

.jd-others__code {
    font-family: 'Inter', sans-serif;
    font-weight: 700;
    font-size: 1.8rem;
    letter-spacing: -0.04em;
    color: var(--em-600);
}

.jd-others__name {
    font-weight: 600;
}

.jd-others__time {
    font-size: 0.86rem;
    color: var(--ink-3);
}
</style>
