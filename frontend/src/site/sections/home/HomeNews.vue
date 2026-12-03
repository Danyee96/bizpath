<script setup>
// Up to four stories, with the selected market's latest stories first.
import { computed } from 'vue';
import { useSite } from '../../i18n';
import { useNews } from '../../news';
import BpArrow from '../../components/BpArrow.vue';
import BpNewsCover from '../../components/BpNewsCover.vue';
import BpSectionHead from '../../components/BpSectionHead.vue';

const props = defineProps({ market: { type: String, default: null } });
const { lp } = useSite();
const { lib, stories } = useNews();
const p = computed(() => lib.value?.page.home);
const latest = computed(() => {
    if (!props.market) return stories.value.slice(0, 4);
    const local = stories.value.filter((story) => story.jurisdiction === props.market);
    const other = stories.value.filter((story) => story.jurisdiction !== props.market);
    return [...local, ...other].slice(0, 4);
});
</script>

<template>
    <section v-if="p && latest.length" class="bp-section--tight hn" aria-labelledby="home-news-title">
        <div class="bp-container">
            <div class="hn-head">
                <BpSectionHead title-id="home-news-title" :eyebrow="p.eyebrow" :title="p.title" />
                <RouterLink v-reveal="0.2" :to="lp('news')" class="bp-link hn-all">{{ p.all }} <BpArrow :size="16" /></RouterLink>
            </div>

            <ul v-reveal.children="{ stagger: 0.07 }" class="hn-grid">
                <li v-for="s in latest" :key="s.slug">
                    <RouterLink :to="lp(`news/${s.slug}`)" class="hn-card">
                        <BpNewsCover :story="s" />
                        <span class="hn-meta">
                            <span>{{ s.place }}</span>
                            <time :datetime="s.date">{{ s.day }}</time>
                        </span>
                        <h3 class="hn-title">{{ s.title }}</h3>
                        <span class="hn-read" aria-hidden="true"><BpArrow :size="16" /></span>
                    </RouterLink>
                </li>
            </ul>
        </div>
    </section>
</template>

<style scoped>
.hn {
    padding-block-start: 0;
}

.hn-head {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-end;
    justify-content: space-between;
    gap: 20px 32px;
    padding-block-start: clamp(48px, 6vw, 88px);
    border-block-start: 1px solid var(--line);
    margin-bottom: clamp(36px, 5vw, 64px);
}

.hn-all {
    margin-bottom: 0.6em;
}

.hn-grid {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 40px 24px;
}

@media (min-width: 640px) {
    .hn-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }
}

@media (min-width: 1100px) {
    .hn-grid {
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: clamp(20px, 2vw, 30px);
    }
}

.hn-card {
    position: relative;
    display: grid;
    align-content: start;
    gap: 14px;
    height: 100%;
}

.hn-card > .nc {
    margin-bottom: 6px;
    transition: transform 0.6s var(--ease-out);
}

.hn-card:hover > .nc {
    transform: translateY(-3px);
}

.hn-meta {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 10px;
    color: var(--ink-3);
    font-size: 0.8rem;
    font-weight: 500;
}

.hn-meta > * + *::before {
    content: '·';
    margin-inline-end: 10px;
}

.hn-title {
    max-width: 30ch;
    padding-inline-end: 26px;
    font-size: clamp(1.05rem, 1.3vw, 1.2rem);
    font-weight: 600;
    line-height: 1.35;
    letter-spacing: -0.015em;
    text-wrap: balance;
    transition: color 0.3s var(--ease-out);
}

html[lang='ar'] .hn-title {
    letter-spacing: 0;
    line-height: 1.6;
}

.hn-card:hover .hn-title {
    color: var(--em-600);
}

.hn-read {
    position: absolute;
    inset-inline-end: 0;
    bottom: 4px;
    color: var(--em-600);
    opacity: 0;
    transform: translateX(calc(-6px * var(--dir)));
    transition:
        opacity 0.3s var(--ease-out),
        transform 0.4s var(--ease-out);
}

.hn-card:hover .hn-read,
.hn-card:focus-visible .hn-read {
    opacity: 1;
    transform: none;
}
</style>
