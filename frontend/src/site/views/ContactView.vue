<script setup>
// Contact: the consultation form is the page's one task. Beside it, a quiet, sticky panel with the
// direct ways to reach the team (WhatsApp, phone, email, office) and three lines of reassurance.
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { useSite } from '../i18n';
import { CONTACT, whatsappUrl } from '../config';
import { formatHours } from '../contactDetails';
import { breadcrumbLd, faqLd, useSeo } from '../seo';
import BpInquiryForm from '../components/BpInquiryForm.vue';
import BpPageFaq from '../components/BpPageFaq.vue';
import BpPageHero from '../components/BpPageHero.vue';

const route = useRoute();
const { c, locale } = useSite();
const hours = computed(() => formatHours(locale.value));
const p = computed(() => c.value.contact);
const wa = computed(() => whatsappUrl(c.value.ui.whatsappMessage));
const crumbs = computed(() => [
    { name: c.value.ui.home, path: '' },
    { name: c.value.nav.contact, path: '/contact' }
]);

/** The direct ways to reach the team, each a full-width tappable row. */
const ways = computed(() =>
    [
        { key: 'whatsapp', href: wa.value, external: true, label: c.value.cta.whatsapp, value: CONTACT.phoneDisplay },
        { key: 'phone', href: CONTACT.phoneHref, label: c.value.cta.call, value: CONTACT.phoneDisplay },
        CONTACT.email && { key: 'email', href: `mailto:${CONTACT.email}`, label: p.value.side.email, value: CONTACT.email }
    ].filter(Boolean)
);

useSeo(() => ({
    title: p.value.meta.title,
    description: p.value.meta.description,
    path: '/contact',
    type: 'website',
    jsonLd: [breadcrumbLd(crumbs.value), { '@type': 'ContactPage', name: p.value.meta.title }, faqLd(c.value.pageFaqs.contact)]
}));
</script>

<template>
    <div>
        <BpPageHero :eyebrow="p.hero.eyebrow" :title="p.hero.title" :lead="p.hero.lead" :crumbs="crumbs" compact />

        <section class="cv">
            <div class="bp-container cv-grid">
                <div v-reveal="{ y: 32 }" class="cv-form">
                    <BpInquiryForm
                        :key="route.query.immigration || 'consultation'"
                        :service="String(route.query.service || '')"
                        :jurisdiction="String(route.query.jurisdiction || '')"
                        :immigration="String(route.query.immigration || '')"
                    />
                </div>

                <aside class="cv-side" :aria-label="p.side.title">
                    <div v-reveal="0.08" class="cv-panel">
                        <h2 class="cv-panel__title">{{ p.side.title }}</h2>
                        <p class="cv-panel__text">{{ p.side.text }}</p>

                        <ul class="cv-ways" role="list">
                            <li v-for="w in ways" :key="w.key">
                                <a :href="w.href" class="cv-way" :class="`is-${w.key}`" v-bind="w.external ? { target: '_blank', rel: 'noopener' } : {}">
                                    <span class="cv-way__icon" aria-hidden="true">
                                        <svg v-if="w.key === 'whatsapp'" viewBox="0 0 24 24" width="20" height="20" fill="none">
                                            <path d="M4.5 19.5 5.6 16A8 8 0 1 1 8.3 18.6L4.5 19.5Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" />
                                            <path d="M9.2 8.8c.3 2.6 2.4 4.9 5.2 5.6l1-1.2-1.6-.9-.8.6c-1-.5-1.9-1.4-2.4-2.4l.6-.8-.8-1.6-1.2 1Z" fill="currentColor" />
                                        </svg>
                                        <svg v-else-if="w.key === 'phone'" viewBox="0 0 24 24" width="20" height="20" fill="none">
                                            <path d="M6.6 3.8 9 3.5l1.4 3.8-1.8 1.3a10 10 0 0 0 6.8 6.8l1.3-1.8 3.8 1.4-.3 2.4c-.1 1-1 1.7-2 1.6C11 18.4 5.6 13 5 7c-.1-1 .6-1.9 1.6-2Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" />
                                        </svg>
                                        <svg v-else viewBox="0 0 24 24" width="20" height="20" fill="none">
                                            <rect x="3.5" y="5.5" width="17" height="13" rx="2.5" stroke="currentColor" stroke-width="1.6" />
                                            <path d="m4.5 7 7.5 6 7.5-6" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" />
                                        </svg>
                                    </span>
                                    <span class="cv-way__text">
                                        <span class="cv-way__label">{{ w.label }}</span>
                                        <span class="cv-way__value bp-ltr">{{ w.value }}</span>
                                    </span>
                                    <svg class="cv-way__chev" viewBox="0 0 12 12" width="12" height="12" fill="none" aria-hidden="true">
                                        <path d="M4.5 2.5 8 6l-3.5 3.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
                                    </svg>
                                </a>
                            </li>
                        </ul>

                        <div class="cv-office">
                            <p class="cv-office__label">{{ p.side.office }}</p>
                            <address class="cv-office__address bp-ltr">
                                {{ CONTACT.address.street }}<br />{{ CONTACT.address.locality }}, {{ CONTACT.address.region }} {{ CONTACT.address.postalCode }}, USA
                            </address>
                            <p v-if="hours" class="cv-office__hours">{{ p.side.hours }} · {{ hours }}</p>
                            <a :href="CONTACT.mapsUrl" target="_blank" rel="noopener" class="cv-office__map">{{ p.side.openMaps }} ↗</a>
                        </div>
                    </div>

                    <ul v-reveal="0.16" class="cv-reassure" role="list">
                        <li v-for="line in p.side.reassure" :key="line">
                            <svg viewBox="0 0 20 20" width="18" height="18" fill="none" aria-hidden="true">
                                <circle cx="10" cy="10" r="9" fill="currentColor" opacity="0.12" />
                                <path d="m6 10.2 2.6 2.6L14 7.4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
                            </svg>
                            {{ line }}
                        </li>
                    </ul>
                </aside>
            </div>
        </section>
        <BpPageFaq :items="c.pageFaqs.contact" :eyebrow="c.ui.commonQuestions" :title="c.home.faq.title" />
    </div>
</template>

<style scoped>
.cv {
    position: relative;
    z-index: 2;
    margin-top: -56px;
    padding-bottom: clamp(64px, 8vw, 120px);
}

.cv-grid {
    display: grid;
    gap: 28px;
}

@media (min-width: 1024px) {
    .cv-grid {
        grid-template-columns: minmax(0, 1fr) minmax(300px, 360px);
        gap: 40px;
        align-items: start;
    }

    /* The panel stays in view while the form changes height between steps. */
    .cv-side {
        position: sticky;
        top: calc(var(--header-h) + 24px);
    }
}

.cv-side {
    display: grid;
    gap: 20px;
}

/* ---------- Direct contact panel ---------- */
.cv-panel {
    padding: 28px;
    border-radius: 24px;
    background: #fff;
    border: 1px solid rgba(15, 21, 18, 0.06);
    box-shadow:
        0 1px 2px rgba(2, 26, 20, 0.04),
        0 24px 60px -36px rgba(2, 26, 20, 0.25);
}

.cv-panel__title {
    color: var(--ink);
    font-size: 1.2rem;
    font-weight: 600;
    letter-spacing: -0.01em;
}

.cv-panel__text {
    margin-top: 6px;
    color: var(--ink-3);
    font-size: 0.94rem;
}

.cv-ways {
    display: grid;
    margin: 20px 0 0;
    padding: 0;
    list-style: none;
    border-top: 1px solid var(--line);
}

.cv-ways li {
    border-bottom: 1px solid var(--line);
}

.cv-way {
    display: grid;
    grid-template-columns: 40px minmax(0, 1fr) 12px;
    align-items: center;
    gap: 14px;
    min-height: 64px;
    padding-block: 10px;
    color: var(--ink);
    transition: color 0.2s var(--ease-out);
}

.cv-way__icon {
    display: grid;
    place-items: center;
    width: 40px;
    height: 40px;
    border-radius: 12px;
    background: color-mix(in srgb, var(--em-600) 9%, #fff);
    color: var(--em-600);
    transition:
        background-color 0.2s var(--ease-out),
        color 0.2s var(--ease-out);
}

.cv-way__text {
    display: grid;
    gap: 2px;
    min-width: 0;
}

.cv-way__label {
    font-size: 0.95rem;
    font-weight: 600;
}

.cv-way__value {
    overflow: hidden;
    color: var(--ink-3);
    font-size: 0.88rem;
    text-overflow: ellipsis;
    white-space: nowrap;
    text-align: start;
}

.cv-way__chev {
    color: var(--ink-3);
    transition: transform 0.2s var(--ease-out);
}

html[dir='rtl'] .cv-way__chev {
    transform: scaleX(-1);
}

.cv-way:hover .cv-way__icon {
    background: var(--em-600);
    color: #fff;
}

.cv-way:hover .cv-way__chev {
    transform: translateX(3px);
}

html[dir='rtl'] .cv-way:hover .cv-way__chev {
    transform: scaleX(-1) translateX(3px);
}

.cv-way:focus-visible {
    outline: 2px solid var(--gold);
    outline-offset: 4px;
    border-radius: 12px;
}

.cv-office {
    display: grid;
    gap: 4px;
    margin-top: 20px;
}

.cv-office__label {
    color: var(--ink-3);
    font-size: 0.78rem;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
}

html[lang='ar'] .cv-office__label {
    letter-spacing: 0;
    text-transform: none;
}

.cv-office__address {
    color: var(--ink-2);
    font-size: 0.92rem;
    font-style: normal;
    line-height: 1.55;
    text-align: start;
}

.cv-office__hours {
    color: var(--ink-3);
    font-size: 0.88rem;
}

.cv-office__map {
    justify-self: start;
    margin-top: 6px;
    color: var(--em-600);
    font-size: 0.9rem;
    font-weight: 600;
}

/* ---------- Reassurance ---------- */
.cv-reassure {
    display: grid;
    gap: 12px;
    margin: 0;
    padding: 4px 8px;
    list-style: none;
}

.cv-reassure li {
    display: flex;
    align-items: center;
    gap: 10px;
    color: var(--ink-2);
    font-size: 0.92rem;
}

.cv-reassure svg {
    flex: none;
    color: var(--em-600);
}

@media (prefers-reduced-motion: reduce) {
    .cv-way,
    .cv-way__icon,
    .cv-way__chev {
        transition: none;
    }
}
</style>
