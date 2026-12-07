<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import { SITE_URL } from '../config';
import { articleFaqs } from '../articles';
import { useSite } from '../i18n';
import { isDesktop, motionReady, scrollToElement, ScrollTrigger, smoother } from '../motion';
import { formatDay, useNews } from '../news';
import { breadcrumbLd, countryLd, faqLd, pageUrl, useSeo } from '../seo';
import BpArrow from '../components/BpArrow.vue';
import BpNewsCover from '../components/BpNewsCover.vue';
import BpPageHero from '../components/BpPageHero.vue';
import BpPageFaq from '../components/BpPageFaq.vue';
import BpServiceCards from '../components/BpServiceCards.vue';
import NotFoundView from './NotFoundView.vue';

const SOURCES_ID = 'sources';
const OFFSET = 112; // clears the fixed header when jumping to a heading

const route = useRoute();
const { c, lp, locale } = useSite();
const { lib, stories } = useNews();
const p = computed(() => lib.value?.page);
const story = computed(() => stories.value.find((s) => s.slug === route.params.slug) || null);
const faqs = computed(() => articleFaqs(story.value, locale.value, 'news'));

const sectionId = (i) => `section-${i + 1}`;
const sourceId = (n) => `source-${n}`;
const sourceFor = (n) => story.value?.sources[n - 1];
/** Citations attach to the last block of a section: its note, else its list, else its last paragraph. */
const lastBlock = (s) => (s.note ? 'note' : s.list?.length ? 'list' : 'p');

const toc = computed(() =>
    story.value
        ? [...story.value.sections.map((s, i) => ({ id: sectionId(i), label: s.h })), ...(story.value.sources?.length ? [{ id: SOURCES_ID, label: p.value.sources }] : [])]
        : []
);

// Three more stories: same jurisdiction first, then the most recent of the rest.
const more = computed(() => {
    if (!story.value) return [];
    const others = stories.value.filter((s) => s.slug !== story.value.slug);
    return [...others.filter((s) => s.jurisdiction === story.value.jurisdiction), ...others.filter((s) => s.jurisdiction !== story.value.jurisdiction)].slice(0, 3);
});

/* ---------- Contents: active section, sliding marker, jumps ---------- */
const activeId = ref('');
const tocOpen = ref(isDesktop()); // collapsed on phones, where it sits above the opening paragraph
const linkEls = new Map();
const markerStyle = ref({ opacity: 0 });
const cited = ref(0);
let citedTimer;

watch(activeId, (id) => {
    const el = linkEls.get(id);
    markerStyle.value = el ? { opacity: 1, transform: `translateY(${el.offsetTop}px)`, height: `${el.offsetHeight}px` } : { opacity: 0 };
});

function goTo(id) {
    const el = document.getElementById(id);
    if (!el) return;
    scrollToElement(el, OFFSET);
    activeId.value = id;
    if (!isDesktop()) tocOpen.value = false;
}

function jumpToSource(n) {
    goTo(sourceId(n));
    activeId.value = SOURCES_ID;
    cited.value = n;
    clearTimeout(citedTimer);
    citedTimer = setTimeout(() => (cited.value = 0), 2400);
}

/* ---------- Scroll: active section and pinned contents ---------- */
const layout = ref(null);
const asideInner = ref(null);
const triggers = [];
let alive = true;

onMounted(() => {
    motionReady.then(() => {
        if (!alive) return;
        for (const { id } of toc.value) {
            const el = document.getElementById(id);
            if (!el) continue;
            triggers.push(
                ScrollTrigger.create({
                    trigger: el,
                    start: 'top 40%',
                    end: 'bottom 40%',
                    onToggle: (self) => self.isActive && (activeId.value = id)
                })
            );
        }
        // position: sticky has no effect inside ScrollSmoother's content, so pin the contents instead.
        if (smoother && isDesktop() && asideInner.value && layout.value) {
            // Drop the CSS sticky fallback before ScrollTrigger measures: it reads `top`, so the
            // sticky offset would otherwise be added to the pin's own.
            Object.assign(asideInner.value.style, { position: 'static', top: 'auto' });
            triggers.push(
                ScrollTrigger.create({
                    trigger: asideInner.value,
                    pin: true,
                    pinSpacing: false,
                    start: `top ${OFFSET}px`,
                    endTrigger: layout.value,
                    end: () => `bottom ${OFFSET + asideInner.value.offsetHeight}px`
                })
            );
        }
    });
});

onBeforeUnmount(() => {
    alive = false;
    clearTimeout(citedTimer);
    triggers.forEach((t) => t.kill());
});

/* ---------- SEO ---------- */
const path = computed(() => `/news/${route.params.slug}`);
const crumbs = computed(() => [
    { name: c.value.ui.home, path: '' },
    { name: p.value?.back, path: '/news' },
    { name: story.value?.title, path: path.value }
]);

const ogImage = computed(() => story.value ? `/media/og/news/${route.params.slug}.png` : null);

useSeo(() =>
    story.value
        ? {
              title: story.value.title,
              description: story.value.description,
              path: path.value,
              type: 'article',
              image: ogImage.value,
              jurisdictions: [story.value.jurisdiction],
              datePublished: story.value.date,
              dateModified: story.value.reviewed || story.value.date,
              jsonLd: [
                  breadcrumbLd(crumbs.value),
                  {
                      '@type': 'NewsArticle',
                      headline: story.value.title,
                      description: story.value.description,
                      datePublished: story.value.date,
                      dateModified: story.value.reviewed || story.value.date,
                      inLanguage: locale.value,
                      url: pageUrl(path.value),
                      mainEntityOfPage: pageUrl(path.value),
                      image: `${SITE_URL}${ogImage.value}`,
                      articleSection: story.value.topicLabel,
                      contentLocation: countryLd(story.value.jurisdiction),
                      citation: story.value.sources.map((s) => s.url),
                      author: { '@id': `${SITE_URL}/#organization` },
                      publisher: { '@id': `${SITE_URL}/#organization` }
                  },
                  faqLd(faqs.value)
              ]
          }
        : null
);
</script>

<template>
    <NotFoundView v-if="lib && !story" />
    <article v-else-if="story" class="na">
        <BpPageHero class="na-hero" :eyebrow="story.place" :title="story.title" :lead="story.description" :crumbs="crumbs" compact>
            <template #actions>
                <p class="na-meta">
                    <!-- The topic is a way into related coverage, so it links to the list filtered to it. -->
                    <RouterLink :to="{ path: lp('news'), query: { topic: story.topic } }" class="bp-chip">{{ story.topicLabel }}</RouterLink>
                    <time :datetime="story.date">{{ story.day }}</time>
                    <span>{{ story.minutes }} {{ p.minRead }}</span>
                    <span v-if="story.reviewed">{{ c.growth.reviewed }} <time :datetime="story.reviewed">{{ formatDay(story.reviewed, locale) }}</time></span>
                </p>
            </template>
        </BpPageHero>

        <section class="bp-section--tight">
            <div class="bp-container">
                <img v-if="ogImage" v-reveal :src="ogImage" :alt="story.title" class="na-cover na-banner" width="1200" height="630" loading="eager" />
                <BpNewsCover v-else v-reveal :story="story" size="wide" class="na-cover" />

                <div ref="layout" class="na-layout">
                    <aside class="na-aside">
                        <div ref="asideInner" class="na-aside__inner">
                            <details class="na-toc" :open="tocOpen" @toggle="tocOpen = $event.target.open">
                                <summary class="na-toc__summary">
                                    {{ p.contents }}
                                    <svg class="na-toc__chevron" width="12" height="8" viewBox="0 0 12 8" aria-hidden="true">
                                        <path d="M1 1.5 6 6.5 11 1.5" fill="none" stroke="currentColor" stroke-width="1.6" />
                                    </svg>
                                </summary>
                                <nav :aria-label="p.contents">
                                    <div class="na-toc__track">
                                        <span class="na-toc__marker" :style="markerStyle" aria-hidden="true" />
                                        <ol class="na-toc__list">
                                            <li v-for="item in toc" :key="item.id">
                                                <a
                                                    :ref="(el) => (el ? linkEls.set(item.id, el) : linkEls.delete(item.id))"
                                                    :href="`#${item.id}`"
                                                    class="na-toc__link"
                                                    :class="{ 'is-active': activeId === item.id }"
                                                    :aria-current="activeId === item.id ? 'true' : undefined"
                                                    @click.prevent="goTo(item.id)"
                                                    >{{ item.label }}</a
                                                >
                                            </li>
                                        </ol>
                                    </div>
                                </nav>
                            </details>
                        </div>
                    </aside>

                    <div class="na-body">
                        <section v-for="(s, i) in story.sections" :id="sectionId(i)" :key="s.h" class="na-section">
                            <p v-if="s.eyebrow" class="na-section__eyebrow">{{ s.eyebrow }}</p>
                            <h2 class="bp-h3">{{ s.h }}</h2>
                            <p v-for="(para, j) in s.p" :key="j" class="na-text" :class="{ 'is-lead': i === 0 && j === 0 }">
                                {{ para
                                }}<sup v-if="s.cite?.length && lastBlock(s) === 'p' && j === s.p.length - 1" class="na-cite"
                                    ><a
                                        v-for="n in s.cite"
                                        :key="n"
                                        :href="`#${sourceId(n)}`"
                                        :title="sourceFor(n)?.label"
                                        :aria-label="`${p.source} ${n}: ${sourceFor(n)?.label || ''}`"
                                        @click.prevent="jumpToSource(n)"
                                        >[{{ n }}]</a
                                    ></sup
                                >
                            </p>
                            <ul v-if="s.list?.length" class="na-list">
                                <li v-for="(item, k) in s.list" :key="item">
                                    <svg class="na-list__tick" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                                        <path d="m3.5 8.4 2.9 2.8 6.1-6.4" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" />
                                    </svg>
                                    <span
                                        >{{ item
                                        }}<sup v-if="s.cite?.length && lastBlock(s) === 'list' && k === s.list.length - 1" class="na-cite"
                                            ><a
                                                v-for="n in s.cite"
                                                :key="n"
                                                :href="`#${sourceId(n)}`"
                                                :title="sourceFor(n)?.label"
                                                :aria-label="`${p.source} ${n}: ${sourceFor(n)?.label || ''}`"
                                                @click.prevent="jumpToSource(n)"
                                                >[{{ n }}]</a
                                            ></sup
                                        ></span
                                    >
                                </li>
                            </ul>
                            <p v-if="s.note" class="na-note">
                                {{ s.note
                                }}<sup v-if="s.cite?.length" class="na-cite"
                                    ><a
                                        v-for="n in s.cite"
                                        :key="n"
                                        :href="`#${sourceId(n)}`"
                                        :title="sourceFor(n)?.label"
                                        :aria-label="`${p.source} ${n}: ${sourceFor(n)?.label || ''}`"
                                        @click.prevent="jumpToSource(n)"
                                        >[{{ n }}]</a
                                    ></sup
                                >
                            </p>
                        </section>

                        <section v-if="story.sources?.length" :id="SOURCES_ID" class="na-sources">
                            <p class="na-section__eyebrow">{{ p.sources }}</p>
                            <h2 class="bp-h3">{{ p.sourcesTitle }}</h2>
                            <ol>
                                <li v-for="(src, i) in story.sources" :id="sourceId(i + 1)" :key="src.url" :class="{ 'is-cited': cited === i + 1 }">
                                    <a :href="src.url" target="_blank" rel="noopener noreferrer">
                                        <span class="na-sources__num bp-num">{{ String(i + 1).padStart(2, '0') }}</span>
                                        <span class="na-sources__label">{{ src.label }}</span>
                                        <svg class="na-sources__out" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
                                            <path d="M3.5 2.5h6v6M9.5 2.5 2.5 9.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
                                        </svg>
                                    </a>
                                </li>
                            </ol>
                        </section>

                        <p class="na-disclaimer">
                            {{ c.ui.disclaimerShort }}
                            <RouterLink :to="lp('legal/disclaimer')" class="bp-link">{{ c.ui.readDisclaimer }}</RouterLink>
                        </p>
                    </div>
                </div>
            </div>
        </section>

        <BpPageFaq :items="faqs" :eyebrow="c.ui.commonQuestions" :title="c.home.faq.title" />

        <section v-if="story.services?.length" class="bp-section--tight bp-sand">
            <div class="bp-container">
                <p v-reveal class="bp-eyebrow">{{ p.related }}</p>
                <BpServiceCards :slugs="story.services" />
            </div>
        </section>

        <section v-if="more.length" class="bp-section--tight">
            <div class="bp-container">
                <div class="na-more__head">
                    <p v-reveal class="bp-eyebrow">{{ p.keepReading }}</p>
                    <RouterLink :to="lp('news')" class="bp-link">{{ p.allNews }} <BpArrow :size="16" /></RouterLink>
                </div>
                <ul v-reveal.children class="na-more">
                    <li v-for="o in more" :key="o.slug">
                        <RouterLink :to="lp(`news/${o.slug}`)" class="na-more__card">
                            <BpNewsCover :story="o" />
                            <span class="na-more__meta">
                                <span>{{ o.place }}</span>
                                <time :datetime="o.date">{{ o.day }}</time>
                            </span>
                            <span class="na-more__title">{{ o.title }}</span>
                        </RouterLink>
                    </li>
                </ul>
            </div>
        </section>
    </article>
</template>

<style scoped>
/* News headlines run longer than page titles, so the hero sets them a step smaller. */
.na-hero :deep(.bp-h1) {
    font-size: clamp(2.1rem, 4.4vw, 4rem);
    line-height: 1.06;
}

.na-meta {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 10px 16px;
    color: var(--on-dark-2);
    font-size: 0.92rem;
}

.na-meta > :not(:first-child) + :not(:first-child)::before {
    content: '·';
    margin-inline-end: 16px;
}

.na-cover {
    margin-bottom: clamp(48px, 7vw, 96px);
}

.na-banner {
    display: block;
    width: 100%;
    aspect-ratio: 1200 / 630;
    border-radius: 20px;
    object-fit: cover;
    box-shadow: 0 4px 40px rgba(0, 0, 0, 0.14);
}

.na-layout {
    display: grid;
    gap: 40px;
}

@media (min-width: 1024px) {
    .na-layout {
        grid-template-columns: 16rem minmax(0, 46rem);
        gap: clamp(64px, 8vw, 120px);
    }
    /* Without ScrollSmoother (touch, reduced motion) CSS sticky does the job; with it, ScrollTrigger pins. */
    .na-aside__inner {
        position: sticky;
        top: 112px;
    }
}

/* Contents */
.na-toc__summary {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding-bottom: 14px;
    border-bottom: 1px solid var(--line);
    color: var(--gold-700);
    font-size: 0.75rem;
    font-weight: 600;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    cursor: pointer;
    list-style: none;
}

.na-toc__summary::-webkit-details-marker {
    display: none;
}

html[lang='ar'] .na-toc__summary {
    letter-spacing: 0;
    text-transform: none;
    font-size: 0.9rem;
}

.na-toc__chevron {
    color: var(--ink-3);
    transition: transform 0.3s var(--ease-out);
}

.na-toc[open] .na-toc__chevron {
    transform: rotate(180deg);
}

.na-toc__track {
    position: relative;
    margin-top: 16px;
    padding-inline-start: 16px;
    border-inline-start: 1px solid var(--line);
}

.na-toc__marker {
    position: absolute;
    top: 0;
    inset-inline-start: -1px;
    width: 2px;
    border-radius: 2px;
    background: var(--em-600);
    transition:
        transform 0.45s var(--ease-out),
        height 0.45s var(--ease-out),
        opacity 0.3s;
}

.na-toc__list {
    display: grid;
    gap: 4px;
    font-size: 0.9rem;
}

.na-toc__link {
    display: block;
    padding-block: 5px;
    color: var(--ink-3);
    line-height: 1.4;
    transition: color 0.3s;
}

.na-toc__link:hover {
    color: var(--ink);
}

.na-toc__link.is-active {
    color: var(--em-600);
    font-weight: 600;
}

@media (min-width: 1024px) {
    .na-toc__summary {
        pointer-events: none;
    }
    .na-toc__chevron {
        display: none;
    }
}

/* Body */
.na-body {
    display: grid;
    gap: 56px;
    min-width: 0;
}

.na-section {
    display: grid;
    gap: 16px;
    scroll-margin-top: 112px;
}

.na-section__eyebrow {
    color: var(--gold-700);
    font-size: 0.75rem;
    font-weight: 600;
    letter-spacing: 0.16em;
    text-transform: uppercase;
}

html[lang='ar'] .na-section__eyebrow {
    letter-spacing: 0;
    text-transform: none;
    font-size: 0.9rem;
}

.na-text,
.na-list {
    color: var(--ink-2);
    line-height: 1.75;
}

html[lang='ar'] .na-text,
html[lang='ar'] .na-list {
    line-height: 1.95;
}

.na-text.is-lead {
    color: var(--ink);
    font-size: 1.15rem;
}

.na-list {
    display: grid;
    gap: 12px;
}

.na-list li {
    display: grid;
    grid-template-columns: 22px minmax(0, 1fr);
    gap: 10px;
}

.na-list__tick {
    margin-top: 0.42em;
    color: var(--em-600);
}

.na-note {
    padding: 18px 22px;
    border-inline-start: 3px solid var(--em-600);
    border-start-end-radius: 14px;
    border-end-end-radius: 14px;
    background: var(--paper-2);
    color: var(--ink-2);
    font-size: 0.96rem;
}

.na-cite {
    margin-inline-start: 3px;
    font-size: 0.68em;
    line-height: 0;
    white-space: nowrap;
}

.na-cite a {
    color: var(--em-600);
    font-weight: 600;
    font-variant-numeric: tabular-nums;
}

.na-cite a:hover {
    text-decoration: underline;
}

/* Sources */
.na-sources {
    display: grid;
    gap: 16px;
    padding-top: 40px;
    border-top: 1px solid var(--line);
    scroll-margin-top: 112px;
}

.na-sources ol {
    display: grid;
    margin-top: 8px;
}

.na-sources li {
    border-bottom: 1px solid var(--line);
    scroll-margin-top: 160px;
    transition: background-color 0.6s var(--ease-out);
}

.na-sources li.is-cited {
    background: color-mix(in srgb, var(--gold) 16%, transparent);
}

.na-sources a {
    display: grid;
    grid-template-columns: 2.2rem minmax(0, 1fr) auto;
    align-items: baseline;
    gap: 12px;
    padding: 14px 8px;
    color: var(--ink-2);
    font-size: 0.94rem;
    transition: color 0.3s;
}

.na-sources a:hover {
    color: var(--em-600);
}

.na-sources__num {
    color: var(--ink-3);
    font-size: 0.8rem;
}

.na-sources__out {
    align-self: center;
}

html[dir='rtl'] .na-sources__out {
    transform: scaleX(-1);
}

.na-disclaimer {
    padding-top: 28px;
    border-top: 1px solid var(--line);
    color: var(--ink-3);
    font-size: 0.9rem;
}

/* Keep reading */
.na-more__head {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
}

.na-more {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 40px 24px;
    margin-top: 28px;
}

@media (min-width: 768px) {
    .na-more {
        grid-template-columns: repeat(3, minmax(0, 1fr));
    }
}

.na-more__card {
    display: grid;
    align-content: start;
    gap: 12px;
}

.na-more__card > .nc {
    margin-bottom: 6px;
    transition: transform 0.6s var(--ease-out);
}

.na-more__card:hover > .nc {
    transform: translateY(-3px);
}

.na-more__meta {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    color: var(--ink-3);
    font-size: 0.8rem;
    font-weight: 500;
}

.na-more__meta > * + *::before {
    content: '·';
    margin-inline-end: 10px;
}

.na-more__title {
    font-size: 1.08rem;
    font-weight: 600;
    line-height: 1.35;
    transition: color 0.3s var(--ease-out);
}

.na-more__card:hover .na-more__title {
    color: var(--em-600);
}
</style>
