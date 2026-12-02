<script setup>
import { computed, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { JURISDICTIONS } from '../config';
import { useSite } from '../i18n';
import { useNews } from '../news';
import { breadcrumbLd, pageUrl, useSeo } from '../seo';
import { NEWS_SLUGS, RESOURCE_SLUGS } from '../slugs';
import BpArrow from '../components/BpArrow.vue';
import BpButton from '../components/BpButton.vue';
import BpNewsCover from '../components/BpNewsCover.vue';
import BpPageHero from '../components/BpPageHero.vue';

const PAGE_SIZE = 9;

const route = useRoute();
const router = useRouter();
const { c, lp, locale } = useSite();
const { lib, stories } = useNews();
const p = computed(() => lib.value?.page);
const articleCount = computed(() => new Intl.NumberFormat(locale.value).format(NEWS_SLUGS.length + RESOURCE_SLUGS.length));

// Jurisdiction and topic live in the URL, so a filtered list can be shared and an article's topic
// link lands on it. Search, sort and covers are per-visit preferences.
const places = computed(() => JURISDICTIONS.filter((j) => stories.value.some((s) => s.jurisdiction === j.slug)));
const place = computed(() => (places.value.some((j) => j.slug === route.query.in) ? route.query.in : ''));
const topic = computed(() => (lib.value?.topics[route.query.topic] ? route.query.topic : ''));

const query = ref('');
const sortOrder = ref('newest');
const showMedia = ref(true);
const visibleCount = ref(PAGE_SIZE);

function setQuery(next) {
    const q = { ...route.query, ...next };
    for (const k of Object.keys(q)) if (!q[k]) delete q[k];
    router.replace({ query: q });
}

const setPlace = (slug) => setQuery({ in: slug });
const clearTopic = () => setQuery({ topic: '' });

function clearFilters() {
    query.value = '';
    router.replace({ query: {} });
}

const filtered = computed(() => {
    const needle = query.value.trim().toLocaleLowerCase(locale.value);
    const list = stories.value.filter(
        (s) =>
            (!place.value || s.jurisdiction === place.value) &&
            (!topic.value || s.topic === topic.value) &&
            (!needle || `${s.title} ${s.description} ${s.place} ${s.topicLabel}`.toLocaleLowerCase(locale.value).includes(needle))
    );
    return sortOrder.value === 'oldest' ? [...list].reverse() : list;
});

const visible = computed(() => filtered.value.slice(0, visibleCount.value));
const hasMore = computed(() => visibleCount.value < filtered.value.length);
const isFiltered = computed(() => Boolean(query.value || place.value || topic.value));

watch([place, topic, query, sortOrder], () => {
    visibleCount.value = PAGE_SIZE;
});

const crumbs = computed(() => [
    { name: c.value.ui.home, path: '' },
    { name: p.value?.back, path: '/news' }
]);

useSeo(() =>
    p.value
        ? {
              title: p.value.meta.title,
              description: p.value.meta.description,
              path: '/news',
              jsonLd: [
                  breadcrumbLd(crumbs.value),
                  {
                      '@type': 'ItemList',
                      itemListElement: stories.value.map((s, i) => ({ '@type': 'ListItem', position: i + 1, name: s.title, url: pageUrl(`/news/${s.slug}`) }))
                  }
              ]
          }
        : null
);
</script>

<template>
    <div v-if="p">
        <BpPageHero :eyebrow="p.hero.eyebrow" :title="p.hero.title" :lead="p.hero.lead" :crumbs="crumbs" compact>
            <template #actions>
                <BpButton :to="lp('resources')" variant="gold">{{ c.nav.browseArticles.replace('{count}', articleCount) }}</BpButton>
            </template>
        </BpPageHero>

        <section class="bp-section--tight nv">
            <div class="bp-container">
                <div class="nv-filters" role="group" :aria-label="p.filterLabel">
                    <button type="button" class="bp-chip nv-chip" :aria-pressed="!place" @click="setPlace('')">{{ p.all }}</button>
                    <button v-for="j in places" :key="j.slug" type="button" class="bp-chip nv-chip" :aria-pressed="place === j.slug" @click="setPlace(j.slug)">
                        <span class="nv-chip__code">{{ j.code }}</span>{{ c.jurisdictions[j.slug].name }}
                    </button>
                </div>

                <!-- Set by an article's topic link. Dismissible, so a short list never looks like missing content. -->
                <p v-if="topic" class="nv-topic">
                    <span>{{ p.topic }}</span>
                    <button type="button" class="bp-chip nv-topic__chip" @click="clearTopic">
                        {{ lib.topics[topic] }}
                        <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M1 1l8 8M9 1 1 9" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" /></svg>
                        <span class="sr-only">{{ p.clearTopic }}</span>
                    </button>
                </p>

                <div class="nv-toolbar">
                    <label class="nv-search">
                        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                            <circle cx="8" cy="8" r="5.6" stroke="currentColor" stroke-width="1.6" />
                            <path d="m12.2 12.2 3.6 3.6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
                        </svg>
                        <span class="sr-only">{{ p.search }}</span>
                        <input v-model="query" type="search" :placeholder="p.search" />
                    </label>

                    <div class="nv-actions">
                        <label class="nv-sort">
                            <span>{{ p.sort }}</span>
                            <select v-model="sortOrder" :aria-label="p.sortLabel">
                                <option value="newest">{{ p.newest }}</option>
                                <option value="oldest">{{ p.oldest }}</option>
                            </select>
                        </label>

                        <button type="button" class="nv-media" :aria-pressed="showMedia" :aria-label="p.mediaLabel" @click="showMedia = !showMedia">
                            <span aria-hidden="true">{{ p.media }}</span>
                            <span class="nv-switch" aria-hidden="true"><span /></span>
                        </button>
                    </div>
                </div>

                <ul v-if="visible.length" v-reveal.children="{ stagger: 0.06 }" class="nv-grid" :class="{ 'is-text-only': !showMedia }">
                    <li v-for="s in visible" :key="s.slug">
                        <RouterLink :to="lp(`news/${s.slug}`)" class="nv-card">
                            <BpNewsCover v-if="showMedia" :story="s" />
                            <span class="nv-meta">
                                <span>{{ s.place }}</span>
                                <time :datetime="s.date">{{ s.day }}</time>
                            </span>
                            <h2 class="nv-title">{{ s.title }}</h2>
                            <span class="nv-summary">{{ s.description }}</span>
                            <span class="bp-link nv-read">{{ p.readMore }} <BpArrow :size="16" /></span>
                        </RouterLink>
                    </li>
                </ul>

                <div v-else class="nv-empty" aria-live="polite">
                    <h2 class="bp-h4">{{ p.empty.title }}</h2>
                    <p class="bp-body">{{ p.empty.text }}</p>
                    <button v-if="isFiltered" type="button" class="bp-btn bp-btn--outline" @click="clearFilters">{{ p.clear }}</button>
                </div>

                <div v-if="hasMore" class="nv-more">
                    <button type="button" class="bp-btn bp-btn--outline" @click="visibleCount += PAGE_SIZE">{{ p.loadMore }}</button>
                </div>
            </div>
        </section>
    </div>
</template>

<style scoped>
.nv-filters {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-bottom: 20px;
}

.nv-chip {
    cursor: pointer;
}

.nv-chip:hover {
    border-color: var(--em-600);
    color: var(--em-600);
}

.nv-chip[aria-pressed='true'] {
    background: var(--em-600);
    border-color: var(--em-600);
    color: #fff;
}

.nv-chip__code {
    font-size: 0.7rem;
    font-weight: 600;
    letter-spacing: 0.1em;
    opacity: 0.7;
}

.nv-topic {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 10px;
    margin-bottom: 20px;
    color: var(--ink-3);
    font-size: 0.86rem;
}

.nv-topic__chip {
    cursor: pointer;
    background: color-mix(in srgb, var(--gold) 14%, transparent);
    border-color: color-mix(in srgb, var(--gold) 50%, transparent);
    color: var(--gold-700);
    font-weight: 600;
}

.nv-topic__chip:hover {
    border-color: var(--gold-700);
}

.nv-toolbar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 14px 24px;
    padding-block: 18px;
    margin-bottom: clamp(32px, 4vw, 52px);
    border-block: 1px solid var(--line);
}

.nv-search {
    position: relative;
    display: flex;
    align-items: center;
    flex: 1 1 18rem;
    max-width: 26rem;
    color: var(--ink-3);
}

.nv-search svg {
    position: absolute;
    inset-inline-start: 16px;
    pointer-events: none;
}

.nv-search input {
    width: 100%;
    min-height: 46px;
    padding-block: 10px;
    padding-inline: 46px 16px;
    border: 1px solid var(--line-strong);
    border-radius: 999px;
    background: #fff;
    color: var(--ink);
    font: inherit;
    font-size: 0.95rem;
    transition:
        border-color 0.25s var(--ease-out),
        box-shadow 0.25s var(--ease-out);
}

.nv-search input::placeholder {
    color: #8b928d;
}

.nv-search input:focus {
    outline: none;
    border-color: var(--em-600);
    box-shadow: 0 0 0 4px rgba(0, 107, 79, 0.14);
}

.nv-actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 12px 22px;
}

.nv-sort {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    color: var(--ink-3);
    font-size: 0.88rem;
}

.nv-sort select {
    appearance: none;
    min-height: 40px;
    padding-block: 6px;
    padding-inline: 14px 34px;
    border: 1px solid var(--line-strong);
    border-radius: 999px;
    background: #fff url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'><path d='M1 1.5 6 6.5 11 1.5' fill='none' stroke='%235F6863' stroke-width='1.6'/></svg>") no-repeat right 14px center;
    color: var(--ink);
    font: inherit;
    font-size: 0.88rem;
    font-weight: 500;
    cursor: pointer;
}

html[dir='rtl'] .nv-sort select {
    padding-inline: 34px 14px;
    background-position: left 14px center;
}

.nv-sort select:focus-visible {
    outline: 2px solid var(--gold);
    outline-offset: 2px;
}

.nv-media {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    padding: 0;
    border: 0;
    background: none;
    color: var(--ink-3);
    font: inherit;
    font-size: 0.88rem;
    cursor: pointer;
}

.nv-switch {
    position: relative;
    width: 38px;
    height: 22px;
    border-radius: 999px;
    background: var(--paper-3);
    transition: background-color 0.3s var(--ease-out);
}

.nv-switch span {
    position: absolute;
    top: 3px;
    inset-inline-start: 3px;
    width: 16px;
    height: 16px;
    border-radius: 50%;
    background: #fff;
    box-shadow: 0 1px 3px rgba(15, 21, 18, 0.25);
    transition: transform 0.3s var(--ease-out);
}

.nv-media[aria-pressed='true'] .nv-switch {
    background: var(--em-600);
}

.nv-media[aria-pressed='true'] .nv-switch span {
    transform: translateX(calc(16px * var(--dir)));
}

/* An explicit column on phones too: an implicit one grows to the cover's no-wrap figure. */
.nv-grid {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 48px 24px;
}

@media (min-width: 720px) {
    .nv-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }
}

@media (min-width: 1100px) {
    .nv-grid {
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 56px clamp(24px, 2.4vw, 36px);
    }
}

.nv-card {
    display: grid;
    align-content: start;
    gap: 12px;
    height: 100%;
}

.nv-card > .nc {
    margin-bottom: 8px;
    transition: transform 0.6s var(--ease-out);
}

.nv-card:hover > .nc {
    transform: translateY(-3px);
}

/* Without covers, each story becomes a bordered card so the grid still has structure. */
.nv-grid.is-text-only .nv-card {
    padding: clamp(22px, 3vw, 30px);
    border: 1px solid var(--line);
    border-radius: 22px;
    background: var(--paper);
    transition: border-color 0.4s var(--ease-out);
}

.nv-grid.is-text-only .nv-card:hover {
    border-color: var(--em-600);
}

.nv-meta {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 10px;
    color: var(--gold-700);
    font-size: 0.8rem;
    font-weight: 600;
}

.nv-meta time {
    color: var(--ink-3);
    font-weight: 500;
}

.nv-meta > * + *::before {
    content: '·';
    margin-inline-end: 10px;
    color: var(--ink-3);
}

.nv-title {
    font-size: clamp(1.15rem, 1.5vw, 1.35rem);
    font-weight: 600;
    line-height: 1.3;
    letter-spacing: -0.018em;
    text-wrap: balance;
    transition: color 0.3s var(--ease-out);
}

html[lang='ar'] .nv-title {
    letter-spacing: 0;
    line-height: 1.55;
}

.nv-card:hover .nv-title {
    color: var(--em-600);
}

.nv-summary {
    color: var(--ink-2);
    font-size: 0.95rem;
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
}

.nv-read {
    justify-self: start;
    margin-top: 4px;
    font-size: 0.92rem;
}

.nv-card:hover .nv-read {
    background-size: 100% 1px;
    background-position: 0% 100%;
}

html[dir='rtl'] .nv-card:hover .nv-read {
    background-position: 100% 100%;
}

.nv-empty {
    display: grid;
    justify-items: center;
    gap: 12px;
    padding: clamp(48px, 8vw, 96px) 20px;
    border: 1px dashed var(--line-strong);
    border-radius: 24px;
    text-align: center;
}

.nv-empty .bp-btn {
    margin-top: 10px;
}

.nv-more {
    display: flex;
    justify-content: center;
    margin-top: clamp(48px, 6vw, 72px);
}
</style>
