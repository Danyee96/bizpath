<script setup>
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { useSite } from '../i18n';
import { CONTACT, whatsappUrl } from '../config';
import { formatHours } from '../contactDetails';
import { breadcrumbLd, useSeo } from '../seo';
import BpButton from '../components/BpButton.vue';
import BpInquiryForm from '../components/BpInquiryForm.vue';
import BpPageHero from '../components/BpPageHero.vue';
import BpSocial from '../components/BpSocial.vue';

const route = useRoute();
const { c, locale } = useSite();
const hours = computed(() => formatHours(locale.value));
const p = computed(() => c.value.contact);
const wa = computed(() => whatsappUrl(c.value.ui.whatsappMessage));
const crumbs = computed(() => [
    { name: c.value.ui.home, path: '' },
    { name: c.value.nav.contact, path: '/contact' }
]);

useSeo(() => ({
    title: p.value.meta.title,
    description: p.value.meta.description,
    path: '/contact',
    type: 'website',
    jsonLd: [breadcrumbLd(crumbs.value), { '@type': 'ContactPage', name: p.value.meta.title }]
}));
</script>

<template>
    <div>
        <BpPageHero :eyebrow="p.hero.eyebrow" :title="p.hero.title" :lead="p.hero.lead" :crumbs="crumbs" compact>
            <template #actions>
                <BpButton :href="wa" external variant="gold">{{ c.cta.whatsapp }}</BpButton>
                <BpButton :href="CONTACT.phoneHref" variant="outline-light">{{ c.cta.call }}</BpButton>
            </template>
        </BpPageHero>

        <section class="cv bp-section--tight">
            <div class="bp-container cv-grid">
                <div v-reveal="{ y: 40 }" class="cv-form">
                    <BpInquiryForm :service="String(route.query.service || '')" :jurisdiction="String(route.query.jurisdiction || '')" />
                </div>

                <aside class="cv-side">
                    <div v-reveal class="cv-card bp-dark">
                        <h2 class="bp-h4">{{ p.side.title }}</h2>
                        <p class="cv-card__text">{{ p.side.text }}</p>
                        <dl class="cv-dl">
                            <div>
                                <dt>{{ p.side.phone }}</dt>
                                <dd>
                                    <a :href="CONTACT.phoneHref" class="bp-ltr cv-phone">{{ CONTACT.phoneDisplay }}</a>
                                </dd>
                            </div>
                            <div v-if="CONTACT.email">
                                <dt>{{ p.side.email }}</dt>
                                <dd>
                                    <a :href="`mailto:${CONTACT.email}`" class="bp-ltr">{{ CONTACT.email }}</a>
                                </dd>
                            </div>
                            <div v-if="hours">
                                <dt>{{ p.side.hours }}</dt>
                                <dd>{{ hours }}</dd>
                            </div>
                            <div>
                                <dt>{{ p.side.address }}</dt>
                                <dd>
                                    <a :href="CONTACT.mapsUrl" target="_blank" rel="noopener">
                                        <address class="bp-ltr cv-address">
                                            {{ CONTACT.address.street }}<br />{{ CONTACT.address.locality }}, {{ CONTACT.address.region }} {{ CONTACT.address.postalCode }}<br />USA
                                        </address>
                                    </a>
                                </dd>
                            </div>
                        </dl>
                        <BpButton :href="wa" external variant="gold" size="sm">{{ c.cta.whatsapp }}</BpButton>
                        <BpSocial />
                        <p class="cv-card__company">{{ p.side.company }}</p>
                    </div>

                    <div v-reveal="0.1" class="cv-next">
                        <h2 class="bp-h4">{{ p.side.nextTitle }}</h2>
                        <ol>
                            <li v-for="(step, i) in p.side.next" :key="step">
                                <span class="bp-num">{{ String(i + 1).padStart(2, '0') }}</span>
                                {{ step }}
                            </li>
                        </ol>
                    </div>
                </aside>
            </div>
        </section>
    </div>
</template>

<style scoped>
.cv {
    margin-top: -64px;
    position: relative;
    z-index: 2;
}

.cv-grid {
    display: grid;
    gap: 32px;
}

@media (min-width: 1024px) {
    .cv-grid {
        grid-template-columns: minmax(0, 1.55fr) minmax(0, 0.85fr);
        gap: 40px;
        align-items: start;
    }
}

.cv-side {
    display: grid;
    gap: 20px;
}

.cv-card {
    display: grid;
    justify-items: start;
    gap: 18px;
    padding: 32px;
    border-radius: 28px;
}

.cv-card__text {
    color: var(--on-dark-2);
}

.cv-dl {
    display: grid;
    gap: 18px;
    width: 100%;
    padding-block: 18px;
    border-block: 1px solid var(--line-dark);
}

.cv-dl dt {
    font-size: 0.8rem;
    color: var(--on-dark-3);
    margin-bottom: 4px;
}

.cv-phone {
    font-size: 1.35rem;
    font-weight: 600;
    letter-spacing: -0.01em;
}

.cv-address {
    font-style: normal;
    color: var(--on-dark-2);
    line-height: 1.6;
    text-align: start;
}

.cv-card__company {
    font-size: 0.82rem;
    color: var(--on-dark-3);
}

.cv-next {
    padding: 32px;
    border-radius: 28px;
    background: var(--paper-2);
    border: 1px solid var(--line);
}

.cv-next ol {
    display: grid;
    gap: 14px;
    margin-top: 18px;
}

.cv-next li {
    display: flex;
    gap: 14px;
    color: var(--ink-2);
}

.cv-next .bp-num {
    flex: none;
    font-size: 0.8rem;
    font-weight: 600;
    color: var(--gold-700);
    padding-top: 0.2em;
}
</style>
