<script setup>
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { useSite } from '../i18n';
import { SITE_URL } from '../config';
import { useLazyContent } from '../lazyContent';
import { RESOURCE_SLUGS } from '../slugs';
import { formatArticleDate, readingMinutes } from '../articles';
import { PLAYBOOK_SLUGS } from '../content/playbook-catalog';
import { relatedGuideSlug } from '../content/saudi-guide-sources';
import { breadcrumbLd, pageUrl, useSeo } from '../seo';
import BpArrow from '../components/BpArrow.vue';
import BpArticleBody from '../components/BpArticleBody.vue';
import BpPageHero from '../components/BpPageHero.vue';
import BpServiceCards from '../components/BpServiceCards.vue';
import NotFoundView from './NotFoundView.vue';

const route = useRoute();
const { c, lp, locale } = useSite();
const lib = useLazyContent('resources');
const p = computed(() => lib.value?.page);
const slug = computed(() => route.params.slug);
const a = computed(() => (RESOURCE_SLUGS.includes(slug.value) ? lib.value?.articles[slug.value] : null));
const minutes = computed(() => (a.value ? readingMinutes(a.value, locale.value) : 0));
const date = computed(() => (a.value ? formatArticleDate(a.value.reviewed || a.value.updated, locale.value) : ''));
const primaryService = computed(() => PLAYBOOK_SLUGS.includes(slug.value) ? a.value?.services[0] : null);

// Three more articles: same topic first, then the rest in library order.
const more = computed(() => {
    if (!a.value) return [];
    const related = relatedGuideSlug[slug.value];
    const others = RESOURCE_SLUGS.filter((s) => s !== slug.value && s !== related).map((s) => ({ slug: s, ...lib.value.articles[s] }));
    return [
        ...(related ? [{ slug: related, ...lib.value.articles[related] }] : []),
        ...others.filter((o) => o.category === a.value.category),
        ...others.filter((o) => o.category !== a.value.category)
    ].slice(0, 3);
});

const path = computed(() => `/resources/${slug.value}`);
const crumbs = computed(() => [
    { name: c.value.ui.home, path: '' },
    { name: c.value.nav.resources, path: '/resources' },
    { name: a.value?.title, path: path.value }
]);

const ogImage = computed(() => a.value ? `/media/og/articles/${slug.value}.png` : null);

useSeo(() =>
    a.value
        ? {
              title: a.value.title,
              description: a.value.description,
              path: path.value,
              type: 'article',
              image: ogImage.value,
              datePublished: a.value.updated,
              dateModified: a.value.reviewed || a.value.updated,
              jsonLd: [
                  breadcrumbLd(crumbs.value),
                  {
                      '@type': 'Article',
                      headline: a.value.title,
                      description: a.value.description,
                      datePublished: a.value.updated,
                      dateModified: a.value.reviewed || a.value.updated,
                      inLanguage: locale.value,
                      url: pageUrl(path.value),
                      image: `${SITE_URL}${ogImage.value}`,
                      citation: a.value.sources?.map((source) => source.url),
                      author: { '@id': `${SITE_URL}/#organization` },
                      publisher: { '@id': `${SITE_URL}/#organization` }
                  }
              ]
          }
        : null
);
</script>

<template>
    <NotFoundView v-if="lib && !a" />
    <div v-else-if="a">
        <BpPageHero :eyebrow="`${lib.categories[a.category]} · ${lib.types[a.type]}`" :title="a.title" :lead="a.description" :crumbs="crumbs" compact>
            <template #actions>
                <p class="rd-meta">
                    {{ a.reviewed ? c.growth.reviewed : p.updated }} <time :datetime="a.reviewed || a.updated">{{ date }}</time> · {{ minutes }} {{ p.minRead }}
                </p>
            </template>
        </BpPageHero>

        <section class="bp-section">
            <div class="bp-container">
                <img v-if="ogImage" :src="ogImage" :alt="a.title" class="rd-banner" width="1200" height="630" loading="eager" />
                <BpArticleBody :sections="a.sections" :contents-label="p.contents">
                    <template #aside>
                        <RouterLink :to="lp('resources')" class="bp-link">{{ p.back }}</RouterLink>
                    </template>
                    <template #before>
                        <div v-if="a.keyPoints?.length" class="rd-points">
                            <p class="rd-points__title">{{ p.keyPoints }}</p>
                            <ul>
                                <li v-for="k in a.keyPoints" :key="k">{{ k }}</li>
                            </ul>
                        </div>
                    </template>
                    <template #after>
                        <section v-if="a.sources?.length" id="sources" class="rd-sources">
                            <h2 class="bp-h3">{{ p.sources }}</h2>
                            <ul>
                                <li v-for="source in a.sources" :key="source.url">
                                    <a :href="source.url" target="_blank" rel="noopener noreferrer" class="bp-link">{{ source.label }}</a>
                                </li>
                            </ul>
                        </section>
                        <p class="rd-disclaimer">
                            {{ c.ui.disclaimerShort }}
                            <RouterLink :to="lp('legal/disclaimer')" class="bp-link">{{ c.ui.readDisclaimer }}</RouterLink>
                        </p>
                        <p v-if="primaryService" class="rd-service">
                            {{ p.related }} · <RouterLink :to="lp(`services/${primaryService}`)" class="bp-link">{{ c.services[primaryService].title }}</RouterLink>
                        </p>
                    </template>
                </BpArticleBody>
            </div>
        </section>

        <section v-if="!primaryService" class="bp-section--tight bp-sand">
            <div class="bp-container">
                <p v-reveal class="bp-eyebrow">{{ p.related }}</p>
                <BpServiceCards :slugs="a.services" />
            </div>
        </section>

        <section class="bp-section--tight">
            <div class="bp-container">
                <p v-reveal class="bp-eyebrow">{{ p.more }}</p>
                <ul v-reveal.children class="rd-more">
                    <li v-for="o in more" :key="o.slug">
                        <RouterLink :to="lp(`resources/${o.slug}`)" class="rd-more__card">
                            <span class="rd-more__meta">{{ lib.categories[o.category] }} · {{ lib.types[o.type] }}</span>
                            <span class="rd-more__title">{{ o.title }}</span>
                            <span class="bp-link">{{ p.read }} <BpArrow :size="16" /></span>
                        </RouterLink>
                    </li>
                </ul>
            </div>
        </section>

    </div>
</template>

<style scoped>
.rd-service { margin-block-start: 20px; }

.rd-banner {
    display: block;
    width: 100%;
    aspect-ratio: 1200 / 630;
    border-radius: 20px;
    object-fit: cover;
    margin-bottom: 3rem;
    box-shadow: 0 4px 40px rgba(0, 0, 0, 0.14);
}

.rd-sources {
    margin-block: 2rem;
}

.rd-sources ul {
    display: grid;
    gap: 0.6rem;
    margin-top: 1rem;
}

.rd-meta {
    font-size: 0.92rem;
    color: var(--on-dark-2);
}

.rd-points {
    padding: clamp(22px, 3vw, 32px);
    border-radius: 22px;
    background: var(--paper-2);
    border: 1px solid var(--line);
}

.rd-points__title {
    font-size: 0.75rem;
    font-weight: 600;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: var(--gold-700);
    margin-bottom: 14px;
}

html[lang='ar'] .rd-points__title {
    letter-spacing: 0;
    text-transform: none;
    font-size: 0.9rem;
}

.rd-points ul {
    display: grid;
    gap: 10px;
}

.rd-points li {
    position: relative;
    padding-inline-start: 26px;
    color: var(--ink);
    font-weight: 500;
}

.rd-points li::before {
    content: '';
    position: absolute;
    inset-inline-start: 0;
    top: 0.45em;
    width: 12px;
    height: 12px;
    border-radius: 50%;
    border: 2px solid var(--em-600);
}

.rd-disclaimer {
    padding-top: 28px;
    border-top: 1px solid var(--line);
    font-size: 0.9rem;
    color: var(--ink-3);
}

.rd-more {
    display: grid;
    gap: 16px;
    margin-top: 24px;
}

@media (min-width: 768px) {
    .rd-more {
        grid-template-columns: repeat(3, minmax(0, 1fr));
    }
}

.rd-more__card {
    display: grid;
    align-content: start;
    gap: 12px;
    height: 100%;
    padding: 26px;
    border-radius: 22px;
    border: 1px solid var(--line);
    transition: border-color 0.4s var(--ease-out);
}

.rd-more__card:hover {
    border-color: var(--em-600);
}

.rd-more__meta {
    font-size: 0.8rem;
    font-weight: 600;
    color: var(--gold-700);
}

.rd-more__title {
    font-weight: 600;
    font-size: 1.08rem;
    line-height: 1.35;
}
</style>
