<script setup>
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useSite } from '../i18n';
import { useLazyContent } from '../lazyContent';
import { RESOURCE_SLUGS } from '../slugs';
import { formatMonth, readingMinutes } from '../articles';
import { breadcrumbLd, pageUrl, useSeo } from '../seo';
import BpArrow from '../components/BpArrow.vue';
import BpPageHero from '../components/BpPageHero.vue';

const route = useRoute();
const router = useRouter();
const { c, lp, locale } = useSite();
const lib = useLazyContent('resources');
const p = computed(() => lib.value?.page);

const articles = computed(() =>
    lib.value
        ? RESOURCE_SLUGS.map((slug) => ({ slug, ...lib.value.articles[slug] })).map((a) => ({
              ...a,
              minutes: readingMinutes(a, locale.value),
              date: formatMonth(a.updated, locale.value)
          }))
        : []
);
const topics = computed(() => (lib.value ? Object.keys(lib.value.categories).filter((k) => articles.value.some((a) => a.category === k)) : []));
const topic = computed(() => (topics.value.includes(route.query.topic) ? route.query.topic : ''));
const featured = computed(() => (topic.value ? [] : articles.value.filter((a) => a.featured)));
const list = computed(() => articles.value.filter((a) => (topic.value ? a.category === topic.value : !a.featured)));

const setTopic = (t) => router.replace({ query: t ? { topic: t } : {} });

const crumbs = computed(() => [
    { name: c.value.ui.home, path: '' },
    { name: c.value.nav.resources, path: '/resources' }
]);

useSeo(() =>
    p.value
        ? {
              title: p.value.meta.title,
              description: p.value.meta.description,
              path: '/resources',
              jsonLd: [
                  breadcrumbLd(crumbs.value),
                  {
                      '@type': 'ItemList',
                      itemListElement: articles.value.map((a, i) => ({ '@type': 'ListItem', position: i + 1, name: a.title, url: pageUrl(`/resources/${a.slug}`) }))
                  }
              ]
          }
        : null
);
</script>

<template>
    <div v-if="p">
        <BpPageHero :eyebrow="p.hero.eyebrow" :title="p.hero.title" :lead="p.hero.lead" :crumbs="crumbs" compact />

        <section class="bp-section--tight rl">
            <div class="bp-container">
                <div class="rl-filters" role="group" :aria-label="p.filterLabel">
                    <button type="button" class="bp-chip rl-chip" :aria-pressed="!topic" @click="setTopic('')">{{ p.all }}</button>
                    <button v-for="t in topics" :key="t" type="button" class="bp-chip rl-chip" :aria-pressed="topic === t" @click="setTopic(t)">
                        {{ lib.categories[t] }}
                    </button>
                </div>

                <div v-if="featured.length" class="rl-featured">
                    <RouterLink v-for="(a, i) in featured" :key="a.slug" v-reveal="i * 0.08" :to="lp(`resources/${a.slug}`)" class="rl-feature" :class="{ 'is-lead': i === 0 }">
                        <span class="rl-meta">
                            <span class="rl-tag">{{ p.featured }}</span>
                            {{ lib.categories[a.category] }} · {{ lib.types[a.type] }}
                        </span>
                        <span class="rl-feature__title">{{ a.title }}</span>
                        <span class="rl-desc">{{ a.description }}</span>
                        <span class="rl-foot">
                            <span>{{ a.date }} · {{ a.minutes }} {{ p.minRead }}</span>
                            <BpArrow :size="18" />
                        </span>
                    </RouterLink>
                </div>

                <ul v-reveal.children="{ stagger: 0.05 }" class="rl-grid">
                    <li v-for="a in list" :key="a.slug">
                        <RouterLink :to="lp(`resources/${a.slug}`)" class="rl-card">
                            <span class="rl-meta">{{ lib.categories[a.category] }} · {{ lib.types[a.type] }}</span>
                            <span class="rl-card__title">{{ a.title }}</span>
                            <span class="rl-desc">{{ a.description }}</span>
                            <span class="rl-foot">
                                <span>{{ a.date }} · {{ a.minutes }} {{ p.minRead }}</span>
                                <BpArrow :size="16" />
                            </span>
                        </RouterLink>
                    </li>
                </ul>
            </div>
        </section>

    </div>
</template>

<style scoped>
.rl-filters {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-bottom: clamp(32px, 4vw, 48px);
}

.rl-chip {
    cursor: pointer;
    background: transparent;
}

.rl-chip:hover {
    border-color: var(--em-600);
    color: var(--em-600);
}

.rl-chip[aria-pressed='true'] {
    background: var(--em-600);
    border-color: var(--em-600);
    color: #fff;
}

.rl-featured {
    display: grid;
    gap: 16px;
    margin-bottom: 16px;
}

@media (min-width: 1024px) {
    .rl-featured {
        grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr);
        grid-template-rows: auto auto;
    }
    .rl-feature.is-lead {
        grid-row: 1 / span 2;
    }
}

.rl-feature,
.rl-card {
    display: grid;
    align-content: start;
    gap: 12px;
    height: 100%;
    padding: clamp(24px, 3vw, 36px);
    border-radius: 24px;
    border: 1px solid var(--line);
    background: var(--paper);
    transition:
        border-color 0.4s var(--ease-out),
        transform 0.5s var(--ease-out);
}

.rl-feature:hover,
.rl-card:hover {
    border-color: var(--em-600);
    transform: translateY(-3px);
}

.rl-feature.is-lead {
    background: var(--em-950);
    border-color: var(--em-950);
    color: var(--on-dark);
    align-content: end;
    min-height: 22rem;
}

.rl-feature.is-lead .rl-desc,
.rl-feature.is-lead .rl-foot {
    color: var(--on-dark-2);
}

.rl-feature.is-lead .rl-meta {
    color: var(--gold);
}

.rl-meta {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 10px;
    font-size: 0.8rem;
    font-weight: 600;
    color: var(--gold-700);
}

.rl-tag {
    padding: 3px 10px;
    border-radius: 999px;
    border: 1px solid currentColor;
    font-size: 0.72rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
}

html[lang='ar'] .rl-tag {
    letter-spacing: 0;
    text-transform: none;
}

.rl-feature__title {
    font-size: clamp(1.3rem, 2.2vw, 1.9rem);
    font-weight: 600;
    letter-spacing: -0.02em;
    line-height: 1.2;
}

.rl-feature.is-lead .rl-feature__title {
    font-size: clamp(1.6rem, 3vw, 2.5rem);
}

.rl-card__title {
    font-size: 1.15rem;
    font-weight: 600;
    letter-spacing: -0.015em;
    line-height: 1.3;
}

html[lang='ar'] .rl-feature__title,
html[lang='ar'] .rl-card__title {
    letter-spacing: 0;
    line-height: 1.5;
}

.rl-desc {
    color: var(--ink-2);
    font-size: 0.96rem;
}

.rl-foot {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    margin-top: 8px;
    font-size: 0.85rem;
    color: var(--ink-3);
}

.rl-grid {
    display: grid;
    gap: 16px;
}

@media (min-width: 768px) {
    .rl-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }
}

@media (min-width: 1100px) {
    .rl-grid {
        grid-template-columns: repeat(3, minmax(0, 1fr));
    }
}
</style>
