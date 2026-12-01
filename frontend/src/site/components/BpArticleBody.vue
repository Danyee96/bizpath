<script setup>
// Long-form body shared by the Saudi guides and resource articles: an "On this page" sidebar and
// sections of { h, p: [], list?: [], note? }.
defineProps({
    sections: { type: Array, required: true },
    contentsLabel: { type: String, required: true }
});

const anchor = (i) => `section-${i + 1}`;
</script>

<template>
    <div class="ba">
        <aside class="ba-side">
            <nav class="ba-toc" :aria-label="contentsLabel">
                <p class="ba-toc__title">{{ contentsLabel }}</p>
                <ol>
                    <li v-for="(s, i) in sections" :key="s.h">
                        <RouterLink :to="{ hash: `#${anchor(i)}` }">{{ s.h }}</RouterLink>
                    </li>
                </ol>
            </nav>
            <slot name="aside" />
        </aside>

        <div class="ba-body">
            <slot name="before" />
            <section v-for="(s, i) in sections" :id="anchor(i)" :key="s.h" class="ba-section">
                <h2 class="bp-h3">{{ s.h }}</h2>
                <p v-for="(para, j) in s.p" :key="j">{{ para }}</p>
                <ul v-if="s.list" class="ba-list">
                    <li v-for="item in s.list" :key="item">{{ item }}</li>
                </ul>
                <p v-if="s.note" class="ba-note">{{ s.note }}</p>
            </section>
            <slot name="after" />
        </div>
    </div>
</template>

<style scoped>
.ba {
    display: grid;
    gap: 48px;
}

@media (min-width: 1024px) {
    .ba {
        grid-template-columns: 17rem minmax(0, 46rem);
        gap: clamp(64px, 8vw, 120px);
    }
    .ba-side {
        position: sticky;
        top: 110px;
        align-self: start;
    }
}

.ba-side {
    display: grid;
    align-content: start;
    justify-items: start;
    gap: 28px;
}

.ba-toc__title {
    font-size: 0.75rem;
    font-weight: 600;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: var(--gold-700);
    margin-bottom: 12px;
}

html[lang='ar'] .ba-toc__title {
    letter-spacing: 0;
    text-transform: none;
    font-size: 0.9rem;
}

.ba-toc ol {
    display: grid;
    gap: 9px;
    font-size: 0.92rem;
    counter-reset: toc;
}

.ba-toc li {
    counter-increment: toc;
    display: grid;
    grid-template-columns: 1.6rem 1fr;
}

.ba-toc li::before {
    content: counter(toc, decimal-leading-zero);
    color: var(--ink-3);
    font-size: 0.78rem;
    padding-top: 0.15em;
}

.ba-toc a {
    color: var(--ink-2);
    transition: color 0.3s;
}

.ba-toc a:hover {
    color: var(--em-600);
}

.ba-body {
    display: grid;
    gap: 48px;
}

.ba-section {
    display: grid;
    gap: 16px;
    scroll-margin-top: 110px;
}

.ba-section p,
.ba-list {
    color: var(--ink-2);
    line-height: 1.75;
}

html[lang='ar'] .ba-section p,
html[lang='ar'] .ba-list {
    line-height: 1.95;
}

.ba-list {
    display: grid;
    gap: 10px;
}

.ba-list li {
    position: relative;
    padding-inline-start: 26px;
}

.ba-list li::before {
    content: '';
    position: absolute;
    inset-inline-start: 2px;
    top: 0.72em;
    width: 12px;
    height: 1.5px;
    background: var(--gold);
}

.ba-note {
    padding: 18px 22px;
    border-inline-start: 3px solid var(--em-600);
    border-radius: 0 14px 14px 0;
    background: var(--paper-2);
    font-size: 0.96rem;
}

html[dir='rtl'] .ba-note {
    border-radius: 14px 0 0 14px;
}
</style>
