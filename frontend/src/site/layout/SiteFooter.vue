<script setup>
import { computed } from 'vue';
import { useSite } from '../i18n';
import { CONTACT, JURISDICTIONS, SERVICE_GROUPS, whatsappUrl } from '../config';
import { formatHours } from '../contactDetails';
import { IMMIGRATION_SLUGS } from '../content/immigration';
import { scrollToY } from '../motion';
import BpAnalyticsConsent from '../components/BpAnalyticsConsent.vue';
import BpButton from '../components/BpButton.vue';
import BpLangSwitch from '../components/BpLangSwitch.vue';
import BpLogo from '../components/BpLogo.vue';
import BpSocial from '../components/BpSocial.vue';

const { c, lp, locale } = useSite();
const hours = computed(() => formatHours(locale.value));
const year = new Date().getFullYear();
const wa = computed(() => whatsappUrl(c.value.ui.whatsappMessage));
</script>

<template>
    <footer class="bp-footer bp-dark">
        <div class="bp-container">
            <div v-reveal.children="{ y: 16 }" class="bp-footer__top">
                <div class="bp-footer__brand">
                    <BpLogo tone="light" :height="34" />
                    <p class="bp-footer__statement">{{ c.footer.statement }}</p>
                </div>
                <div class="bp-footer__actions">
                    <BpButton :to="lp('contact')" variant="gold">{{ c.cta.book }}</BpButton>
                    <BpButton :href="wa" external variant="outline-light">{{ c.cta.whatsapp }}</BpButton>
                </div>
            </div>

            <nav v-reveal.children="{ y: 14 }" class="bp-footer__cols" :aria-label="c.ui.footerNav">
                <div>
                    <h2 class="bp-footer__title">{{ c.footer.servicesTitle }}</h2>
                    <ul>
                        <li v-for="g in SERVICE_GROUPS" :key="g">
                            <RouterLink :to="{ path: lp('services'), hash: `#${g}` }">{{ c.serviceGroups[g].title }}</RouterLink>
                        </li>
                        <li><RouterLink :to="lp('services')">{{ c.nav.allServices }}</RouterLink></li>
                    </ul>
                </div>
                <div>
                    <h2 class="bp-footer__title">{{ c.footer.jurisdictionsTitle }}</h2>
                    <ul>
                        <li v-for="j in JURISDICTIONS" :key="j.slug">
                            <RouterLink :to="lp(`jurisdictions/${j.slug}`)">{{ c.jurisdictions[j.slug].name }}</RouterLink>
                        </li>
                        <li><RouterLink :to="lp('authorities')">{{ c.authoritiesPage.eyebrow }}</RouterLink></li>
                    </ul>
                </div>
                <div>
                    <h2 class="bp-footer__title">{{ c.immigration.label }}</h2>
                    <ul>
                        <li v-for="slug in IMMIGRATION_SLUGS" :key="slug">
                            <RouterLink :to="lp(`immigration/${slug}`)">{{ c.immigration.countries[slug].name }}</RouterLink>
                        </li>
                        <li><RouterLink :to="lp('immigration')">{{ c.immigration.allGuides }}</RouterLink></li>
                    </ul>
                </div>
                <div>
                    <h2 class="bp-footer__title">{{ c.footer.companyTitle }}</h2>
                    <ul>
                        <li><RouterLink :to="lp('why-bizpath')">{{ c.nav['why-bizpath'] }}</RouterLink></li>
                        <li><RouterLink :to="lp('about')">{{ c.nav.about }}</RouterLink></li>
                        <li><RouterLink :to="lp('resources')">{{ c.nav.resources }}</RouterLink></li>
                        <li><RouterLink :to="lp('news')">{{ c.nav.news }}</RouterLink></li>
                        <li><RouterLink :to="lp('faq')">{{ c.nav.faq }}</RouterLink></li>
                        <li><RouterLink :to="lp('contact')">{{ c.nav.contact }}</RouterLink></li>
                        <li><a href="/auth/login">{{ c.nav.login }}</a></li>
                    </ul>
                </div>
                <div>
                    <h2 class="bp-footer__title">{{ c.footer.contactTitle }}</h2>
                    <ul class="bp-footer__contact">
                        <li><a :href="CONTACT.phoneHref" class="bp-ltr">{{ CONTACT.phoneDisplay }}</a></li>
                        <li><a :href="wa" target="_blank" rel="noopener">{{ c.cta.whatsapp }}</a></li>
                        <li v-if="CONTACT.email"><a :href="`mailto:${CONTACT.email}`" class="bp-ltr">{{ CONTACT.email }}</a></li>
                        <li v-if="hours" class="bp-footer__hours">{{ hours }}</li>
                        <li>
                            <a :href="CONTACT.mapsUrl" target="_blank" rel="noopener" class="bp-footer__address">
                                <address class="bp-ltr">
                                    {{ CONTACT.address.street }}<br />{{ CONTACT.address.locality }}, {{ CONTACT.address.region }} {{ CONTACT.address.postalCode }}<br />USA
                                </address>
                            </a>
                        </li>
                    </ul>
                    <BpSocial class="bp-footer__social" />
                </div>
            </nav>

            <p class="bp-footer__regulatory">{{ c.footer.regulatory }}</p>

            <div class="bp-footer__bottom">
                <p>© {{ year }} BizPath. {{ c.footer.rights }}</p>
                <ul class="bp-footer__legal">
                    <li><RouterLink :to="lp('legal/privacy')">{{ c.footer.privacy }}</RouterLink></li>
                    <li><RouterLink :to="lp('legal/terms')">{{ c.footer.terms }}</RouterLink></li>
                    <li><RouterLink :to="lp('legal/disclaimer')">{{ c.footer.disclaimer }}</RouterLink></li>
                </ul>
                <div class="bp-footer__tools">
                    <BpLangSwitch placement="up" />
                    <button type="button" class="bp-footer__top-btn" @click="scrollToY(0, true)">{{ c.footer.backToTop }} ↑</button>
                    <BpAnalyticsConsent />
                </div>
            </div>
        </div>
    </footer>
</template>

<style scoped>
.bp-footer__hours {
    color: var(--on-dark-2);
    font-size: 0.92rem;
}

.bp-footer__social {
    margin-top: 22px;
}

.bp-footer {
    overflow: hidden;
    padding-top: clamp(80px, 9vw, 128px);
    border-top: 1px solid var(--line-dark);
}

.bp-footer__top {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-end;
    justify-content: space-between;
    gap: 40px;
    padding-bottom: clamp(56px, 6vw, 88px);
    border-bottom: 1px solid var(--line-dark);
}

.bp-footer__brand {
    display: grid;
    gap: 22px;
}

.bp-footer__statement {
    font-size: clamp(1.6rem, 3vw, 2.5rem);
    font-weight: 600;
    letter-spacing: -0.03em;
    line-height: 1.1;
    max-width: 18ch;
}

html[lang='ar'] .bp-footer__statement {
    letter-spacing: 0;
    line-height: 1.4;
}

.bp-footer__actions {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
}

.bp-footer__cols {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 44px 32px;
    padding-block: clamp(56px, 6vw, 80px);
}

.bp-footer__title {
    margin-bottom: 18px;
    font-size: 0.75rem;
    font-weight: 600;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: var(--gold);
}

html[lang='ar'] .bp-footer__title {
    letter-spacing: 0;
    text-transform: none;
    font-size: 0.92rem;
}

.bp-footer__cols ul {
    display: grid;
    gap: 12px;
}

.bp-footer__cols a {
    color: var(--on-dark-2);
    font-size: 0.96rem;
    transition: color 0.3s var(--ease-out);
}

.bp-footer__cols a:hover {
    color: var(--on-dark);
}

.bp-footer__address address {
    font-style: normal;
    line-height: 1.6;
    text-align: start;
}

.bp-footer__bottom {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 18px 32px;
    padding-block: 28px;
    border-top: 1px solid var(--line-dark);
    font-size: 0.86rem;
    color: var(--on-dark-3);
}

.bp-footer__regulatory {
    max-width: 72rem;
    padding-block: 28px;
    border-top: 1px solid var(--line-dark);
    color: var(--on-dark-2);
    font-size: 0.9rem;
    line-height: 1.7;
}

.bp-footer__legal {
    display: flex;
    flex-wrap: wrap;
    gap: 22px;
}

.bp-footer__legal a:hover,
.bp-footer__top-btn:hover {
    color: var(--on-dark);
}

.bp-footer__tools {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
    color: var(--on-dark-2);
}

.bp-footer__top-btn {
    height: 44px;
    padding-inline: 12px;
    font-size: 0.86rem;
    transition: color 0.3s;
}

@media (max-width: 639px) {
    .bp-footer {
        padding-top: 48px;
    }

    .bp-footer__top {
        display: grid;
        grid-template-columns: minmax(0, 1fr);
        gap: 24px;
        padding-bottom: 32px;
    }

    .bp-footer__brand {
        gap: 16px;
    }

    .bp-footer__actions :deep(.bp-btn) {
        min-height: 48px;
        height: auto;
        padding-block: 8px;
        white-space: normal;
    }

    .bp-footer__cols {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 24px 14px;
        padding-block: 32px;
    }

    .bp-footer__cols > :last-child {
        grid-column: 1 / -1;
        padding-top: 24px;
        border-block-start: 1px solid var(--line-dark);
    }

    .bp-footer__title {
        margin-bottom: 10px;
        letter-spacing: 0.08em;
    }

    .bp-footer__cols ul {
        gap: 0;
    }

    .bp-footer__cols a,
    .bp-footer__legal a {
        display: inline-flex;
        align-items: center;
        min-height: 44px;
        padding-block: 5px;
        line-height: 1.4;
        overflow-wrap: anywhere;
    }

    .bp-footer__bottom {
        gap: 8px;
        padding-block-end: calc(64px + env(safe-area-inset-bottom));
    }

    .bp-footer__legal {
        gap: 0 16px;
    }
}
</style>
