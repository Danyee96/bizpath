<script setup>
import { computed, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useSite } from '../i18n';
import { useLazyContent } from '../lazyContent';
import { useNews } from '../news';
import { RESOURCE_SLUGS } from '../slugs';
import { formatArticleDate, readingMinutes } from '../articles';
import { breadcrumbLd, faqLd, pageUrl, useSeo } from '../seo';
import BpArrow from '../components/BpArrow.vue';
import BpPageFaq from '../components/BpPageFaq.vue';
import BpPageHero from '../components/BpPageHero.vue';

const route = useRoute();
const router = useRouter();
const { c, lp, locale } = useSite();
const lib = useLazyContent('resources');
const p = computed(() => lib.value?.page);
const { lib: newsLib, stories } = useNews();

const guides = computed(() =>
    lib.value
        ? RESOURCE_SLUGS.map((slug) => ({ slug, ...lib.value.articles[slug] })).map((a) => ({
              ...a,
              path: `resources/${a.slug}`,
              label: `${lib.value.categories[a.category]} · ${lib.value.types[a.type]}`,
              minutes: readingMinutes(a, locale.value),
              date: formatArticleDate(a.updated, locale.value)
          }))
        : []
);
const articles = computed(() => [
    ...guides.value,
    ...stories.value.map((story) => ({
        ...story,
        category: 'news',
        path: `news/${story.slug}`,
        label: `${c.value.nav.news} · ${story.topicLabel}`,
        date: story.day
    }))
]);
const topics = computed(() =>
    lib.value
        ? [...Object.entries(lib.value.categories).filter(([key]) => guides.value.some((a) => a.category === key)), ['news', c.value.nav.news]]
        : []
);
const topic = computed(() => (topics.value.some(([key]) => key === route.query.topic) ? route.query.topic : ''));
const pageSize = 12;
const visibleCount = ref(pageSize);
const showAll = ref(false);
const search = ref('');
const fold = (value) => value.toLocaleLowerCase(locale.value).normalize('NFKD').replace(/\p{M}/gu, '').replaceAll('ـ', '');
const needle = computed(() => fold(search.value.trim()));
const featured = computed(() => (topic.value || needle.value ? [] : articles.value.filter((a) => a.featured)));
const list = computed(() => articles.value.filter((article) => {
    if (topic.value && article.category !== topic.value) return false;
    if (needle.value) return fold(`${article.title} ${article.description} ${article.label}`).includes(needle.value);
    return topic.value || !article.featured;
}));
const visible = computed(() => showAll.value ? list.value : list.value.slice(0, visibleCount.value));
const resultCount = computed(() => new Intl.NumberFormat(locale.value).format(list.value.length + featured.value.length));
watch([topic, needle, locale], () => {
    visibleCount.value = pageSize;
    showAll.value = false;
});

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
                      itemListElement: articles.value.map((a, i) => ({ '@type': 'ListItem', position: i + 1, name: a.title, url: pageUrl(a.path) }))
                  },
                  faqLd(c.value.pageFaqs.resources)
              ]
          }
        : null
);
</script>

<template>
    <div v-if="p && newsLib">
        <BpPageHero :eyebrow="p.hero.eyebrow" :title="p.hero.title" :lead="p.hero.lead" :crumbs="crumbs" compact />

        <section class="bp-section--tight rl">
            <div class="bp-container">
                <div class="rl-filters" role="group" :aria-label="p.filterLabel">
                    <button type="button" class="bp-chip rl-chip" :aria-pressed="!topic" @click="setTopic('')">{{ p.all }}</button>
                    <button v-for="[key, label] in topics" :key="key" type="button" class="bp-chip rl-chip" :aria-pressed="topic === key" @click="setTopic(key)">
                        {{ label }}
                    </button>
                </div>
                <label class="rl-search">
                    <span class="sr-only">{{ p.search }}</span>
                    <InputText v-model="search" type="search" :placeholder="p.search" />
                </label>

                <div class="rl-results">
                    <p class="bp-body" aria-live="polite">{{ p.results.replace('{count}', resultCount) }}</p>
                    <button
                        v-if="list.length > pageSize"
                        type="button"
                        class="bp-chip rl-chip"
                        aria-controls="article-results"
                        :aria-pressed="showAll"
                        @click="showAll = !showAll"
                    >{{ showAll ? p.showFewer : p.showAll }}</button>
                </div>

                <div v-if="featured.length" class="rl-featured">
                    <RouterLink v-for="(a, i) in featured" :key="a.path" v-reveal="i * 0.08" :to="lp(a.path)" class="rl-feature" :class="{ 'is-lead': i === 0 }">
                        <span class="rl-meta">
                            <span class="rl-tag">{{ p.featured }}</span>
                            {{ a.label }}
                        </span>
                        <span class="rl-feature__title">{{ a.title }}</span>
                        <span class="rl-desc">{{ a.description }}</span>
                        <span class="rl-foot">
                            <span>{{ a.date }} · {{ a.minutes }} {{ p.minRead }}</span>
                            <BpArrow :size="18" />
                        </span>
                    </RouterLink>
                </div>

                <ul v-if="visible.length" id="article-results" class="rl-grid">
                    <li v-for="a in visible" :key="a.path">
                        <RouterLink :to="lp(a.path)" class="rl-card">
                            <span class="rl-meta">{{ a.label }}</span>
                            <span class="rl-card__title">{{ a.title }}</span>
                            <span class="rl-desc">{{ a.description }}</span>
                            <span class="rl-foot">
                                <span>{{ a.date }} · {{ a.minutes }} {{ p.minRead }}</span>
                                <BpArrow :size="16" />
                            </span>
                        </RouterLink>
                    </li>
                </ul>
                <p v-else class="bp-body" role="status">{{ p.empty }}</p>
                <div v-if="!showAll && visibleCount < list.length" class="rl-more">
                    <button type="button" class="bp-btn bp-btn--outline" @click="visibleCount += pageSize">{{ p.loadMore }}</button>
                </div>
            </div>
        </section>

        <BpPageFaq :items="c.pageFaqs.resources" :eyebrow="c.ui.commonQuestions" :title="c.home.faq.title" />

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
}

.rl-chip:hover {
    border-color: var(--button-brand-outline);
    color: var(--button-brand-outline);
}

.rl-chip[aria-pressed='true'] {
    background: var(--button-brand-bg);
    border-color: var(--button-brand-bg);
    color: var(--button-brand-text);
}

.rl-search {
    display: block;
    margin-block-end: 24px;
}

.rl-search input {
    width: min(100%, 28rem);
    padding: 12px 18px;
    background: var(--paper);
    border: 1px solid var(--line-strong);
    border-radius: 999px;
    color: var(--ink);
}

.rl-results {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 12px 20px;
    margin-block-end: 20px;
}

.rl-more {
    display: flex;
    justify-content: center;
    margin-block-start: 24px;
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
