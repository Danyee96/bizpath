<script setup>
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { useSite } from '../i18n';
import { breadcrumbLd, faqLd, useSeo } from '../seo';
import BpPageHero from '../components/BpPageHero.vue';
import BpPageFaq from '../components/BpPageFaq.vue';

const route = useRoute();
const { c, lp } = useSite();
const key = computed(() => route.params.doc);
const doc = computed(() => c.value.legal.docs[key.value]);
const faqs = computed(() => c.value.pageFaqs.legal[key.value]);
const anchor = (i) => `section-${i + 1}`;
const crumbs = computed(() => [
    { name: c.value.ui.home, path: '' },
    { name: doc.value.title, path: `/legal/${key.value}` }
]);
const others = computed(() => Object.keys(c.value.legal.docs).filter((k) => k !== key.value));

useSeo(() => ({
    title: doc.value.title,
    description: doc.value.description,
    path: `/legal/${key.value}`,
    jsonLd: [breadcrumbLd(crumbs.value), faqLd(faqs.value)]
}));
</script>

<template>
    <div>
        <BpPageHero :title="doc.title" :lead="doc.intro" :crumbs="crumbs" compact />

        <section class="bp-section--tight">
            <div class="bp-container lg">
                <aside class="lg-side">
                    <p class="lg-updated">{{ c.legal.updatedLabel }}: {{ c.legal.updated }}</p>
                    <nav :aria-label="c.legal.contents">
                        <p class="lg-side__title">{{ c.legal.contents }}</p>
                        <ol>
                            <li v-for="(s, i) in doc.sections" :key="s.h">
                                <RouterLink :to="{ hash: `#${anchor(i)}` }">{{ s.h }}</RouterLink>
                            </li>
                        </ol>
                    </nav>
                    <ul class="lg-others">
                        <li v-for="k in others" :key="k">
                            <RouterLink :to="lp(`legal/${k}`)" class="bp-link">{{ c.legal.docs[k].title }}</RouterLink>
                        </li>
                    </ul>
                </aside>

                <article class="lg-body">
                    <section v-for="(s, i) in doc.sections" :id="anchor(i)" :key="s.h" class="lg-section">
                        <h2 class="bp-h4"><span class="bp-num">{{ i + 1 }}.</span> {{ s.h }}</h2>
                        <p v-for="(para, j) in s.p" :key="j">{{ para }}</p>
                    </section>
                </article>
            </div>
        </section>
        <BpPageFaq :items="faqs" :eyebrow="c.ui.commonQuestions" :title="c.home.faq.title" />
    </div>
</template>

<style scoped>
.lg {
    display: grid;
    gap: 48px;
}

@media (min-width: 1024px) {
    .lg {
        grid-template-columns: 18rem minmax(0, 46rem);
        gap: clamp(64px, 8vw, 128px);
    }
}

.lg-side {
    display: grid;
    align-content: start;
    gap: 28px;
}

.lg-updated {
    font-size: 0.86rem;
    color: var(--ink-3);
}

.lg-side__title {
    font-size: 0.75rem;
    font-weight: 600;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: var(--gold-700);
    margin-bottom: 12px;
}

html[lang='ar'] .lg-side__title {
    letter-spacing: 0;
    text-transform: none;
    font-size: 0.9rem;
}

.lg-side ol {
    display: grid;
    gap: 8px;
    font-size: 0.92rem;
}

.lg-side ol a {
    color: var(--ink-2);
    transition: color 0.3s;
}

.lg-side ol a:hover {
    color: var(--em-600);
}

.lg-others {
    display: grid;
    gap: 10px;
    padding-top: 24px;
    border-top: 1px solid var(--line);
}

.lg-body {
    display: grid;
    gap: 44px;
}

.lg-section {
    display: grid;
    gap: 14px;
    scroll-margin-top: 110px;
}

.lg-section h2 .bp-num {
    color: var(--gold-700);
}

.lg-section p {
    color: var(--ink-2);
    line-height: 1.75;
}

html[lang='ar'] .lg-section p {
    line-height: 1.95;
}
</style>
