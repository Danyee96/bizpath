<script setup>
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { useSite } from '../i18n';
import { immigrationDestinationFaqs } from '../content/page-faqs';
import { breadcrumbLd, faqLd, useSeo } from '../seo';
import BpArrow from '../components/BpArrow.vue';
import BpButton from '../components/BpButton.vue';
import BpPageHero from '../components/BpPageHero.vue';
import BpPageFaq from '../components/BpPageFaq.vue';

const route = useRoute();
const { c, lp, locale } = useSite();
const copy = computed(() => c.value.immigration);
const destination = computed(() => copy.value.countries[route.params.destination]);
const title = computed(() => destination.value?.title ?? copy.value.title);
const lead = computed(() => destination.value?.description ?? copy.value.lead);
const path = computed(() => destination.value ? `immigration/${route.params.destination}` : 'immigration');
const contact = computed(() => ({ path: lp('contact'), query: { immigration: route.params.destination || 'general' } }));
const faqs = computed(() => destination.value ? immigrationDestinationFaqs(locale.value, destination.value) : c.value.pageFaqs.immigration);
const crumbs = computed(() => [
    { name: c.value.ui.home, path: '' },
    { name: copy.value.title, path: 'immigration' },
    ...(destination.value ? [{ name: destination.value.name, path: path.value }] : [])
]);

useSeo(() => ({ title: title.value, description: lead.value, path: path.value, jsonLd: [breadcrumbLd(crumbs.value), faqLd(faqs.value)] }));
</script>

<template>
    <div>
        <BpPageHero :title="title" :lead="lead" :crumbs="crumbs" compact>
            <template #actions>
                <BpButton :to="contact" variant="gold">{{ copy.contact }}</BpButton>
            </template>
        </BpPageHero>

        <section v-if="destination" class="bp-section">
            <div class="bp-container im-detail">
                <div>
                    <h2 class="bp-h3">{{ copy.guidance }}</h2>
                    <p class="bp-body">{{ destination.details }}</p>
                </div>
                <div>
                    <h2 class="bp-h3">{{ copy.official }}</h2>
                    <ul>
                        <li v-for="source in destination.sources" :key="source.url">
                            <a :href="source.url">{{ source.label }} <span aria-hidden="true">↗</span></a>
                        </li>
                    </ul>
                </div>
            </div>
        </section>

        <section class="bp-section" :class="{ 'bp-sand': destination }">
            <div class="bp-container">
                <h2 class="bp-h3">{{ copy.destinations }}</h2>
                <ul class="im-destinations" role="list">
                    <li v-for="(country, slug) in copy.countries" :key="slug">
                        <RouterLink :to="lp(`immigration/${slug}`)">
                            <span class="bp-h4">{{ country.name }}</span>
                            <span class="bp-body">{{ country.description }}</span>
                            <BpArrow :size="18" />
                        </RouterLink>
                    </li>
                </ul>
            </div>
        </section>

        <section class="bp-section" :class="{ 'bp-sand': !destination }">
            <div class="bp-container im-role">
                <h2 class="bp-h3">{{ copy.roleTitle }}</h2>
                <p class="bp-body">{{ copy.role }}</p>
                <BpButton :to="contact">{{ copy.contact }}</BpButton>
            </div>
        </section>
        <BpPageFaq :items="faqs" :eyebrow="c.ui.commonQuestions" :title="c.home.faq.title" :tone="destination ? 'sand' : 'light'" />
    </div>
</template>

<style scoped>
.im-detail, .im-destinations {
    display: grid;
    gap: 24px;
}

.im-detail p, .im-detail ul, .im-destinations, .im-role p {
    margin-block-start: 16px;
}

.im-detail a {
    color: var(--em-700);
    text-decoration: underline;
}

.im-detail li + li { margin-block-start: 10px; }

.im-destinations a {
    display: grid;
    align-content: start;
    height: 100%;
    gap: 12px;
    padding: clamp(20px, 3vw, 32px);
    border: 1px solid var(--line);
    border-radius: var(--radius);
}

.im-destinations a:hover, .im-destinations a[aria-current='page'] { border-color: var(--em-600); }
.im-role p { max-width: 60ch; margin-block-end: 24px; }

@media (min-width: 680px) {
    .im-detail { grid-template-columns: 2fr 1fr; }
    .im-destinations { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}

@media (min-width: 1000px) {
    .im-destinations { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}
</style>
