<script setup>
// Saudi setup guides and the MISA eligibility check, shown on the Saudi Arabia jurisdiction page
// (id="guides" is the target of the menu links). The copy chunk loads on demand.
import { computed } from 'vue';
import { useLazyContent } from '../lazyContent';
import { useSite } from '../i18n';
import { SAUDI_ELIGIBILITY_SLUG, SAUDI_GUIDE_SLUGS } from '../slugs';
import BpArrow from '../components/BpArrow.vue';
import BpButton from '../components/BpButton.vue';
import BpSectionHead from '../components/BpSectionHead.vue';

defineProps({
    /** Guide to leave out, when shown on a guide page. */
    exclude: { type: String, default: '' }
});

const { c, lp } = useSite();
const saudi = useLazyContent('saudi');
const hub = computed(() => c.value.saudiHub);
</script>

<template>
    <section id="guides" class="bp-section sgs" aria-labelledby="saudi-guides-title">
        <div class="bp-container">
            <BpSectionHead title-id="saudi-guides-title" :eyebrow="hub.eyebrow" :title="hub.title" :lead="hub.lead" />
            <div v-if="saudi" class="sgs-grid">
                <ul v-reveal.children="{ stagger: 0.05 }" class="sgs-list">
                    <li v-for="(slug, i) in SAUDI_GUIDE_SLUGS.filter((s) => s !== exclude)" :key="slug">
                        <RouterLink :to="lp(`jurisdictions/saudi-arabia/${slug}`)" class="sgs-item">
                            <span class="sgs-item__num bp-num">{{ String(i + 1).padStart(2, '0') }}</span>
                            <span class="sgs-item__main">
                                <span class="sgs-item__title">{{ saudi.guides[slug].title }}</span>
                                <span class="sgs-item__short">{{ saudi.guides[slug].short }}</span>
                            </span>
                            <span class="sgs-item__go" aria-hidden="true"><BpArrow :size="18" /></span>
                        </RouterLink>
                    </li>
                </ul>
                <aside v-reveal="0.1" class="sgs-check bp-dark bp-grain">
                    <p class="bp-eyebrow">{{ c.nav.eligibility }}</p>
                    <h3 class="bp-h3">{{ hub.checkTitle }}</h3>
                    <p class="sgs-check__text">{{ hub.checkText }}</p>
                    <BpButton :to="lp(`jurisdictions/saudi-arabia/${SAUDI_ELIGIBILITY_SLUG}`)" variant="gold">{{ hub.checkCta }}</BpButton>
                </aside>
            </div>
        </div>
    </section>
</template>

<style scoped>
.sgs {
    scroll-margin-top: 90px;
}

.sgs-grid {
    display: grid;
    gap: 32px;
    margin-top: clamp(32px, 4vw, 56px);
}

@media (min-width: 1024px) {
    .sgs-grid {
        grid-template-columns: minmax(0, 1.6fr) minmax(0, 1fr);
        align-items: start;
        gap: 56px;
    }
    .sgs-check {
        position: sticky;
        top: 110px;
    }
}

.sgs-list {
    border-top: 1px solid var(--line);
}

.sgs-item {
    display: grid;
    grid-template-columns: 2.6rem minmax(0, 1fr) auto;
    align-items: center;
    gap: 16px;
    padding: 22px 0;
    border-bottom: 1px solid var(--line);
}

.sgs-item__num {
    align-self: start;
    padding-top: 0.3em;
    font-size: 0.82rem;
    font-weight: 600;
    color: var(--gold-700);
}

.sgs-item__main {
    display: grid;
    gap: 6px;
}

.sgs-item__title {
    font-size: 1.15rem;
    font-weight: 600;
    letter-spacing: -0.015em;
    transition: color 0.3s var(--ease-out);
}

html[lang='ar'] .sgs-item__title {
    letter-spacing: 0;
}

.sgs-item:hover .sgs-item__title {
    color: var(--em-600);
}

.sgs-item__short {
    color: var(--ink-2);
    font-size: 0.95rem;
}

.sgs-item__go {
    display: grid;
    place-items: center;
    width: 42px;
    height: 42px;
    border-radius: 50%;
    border: 1px solid var(--line-strong);
    transition:
        background-color 0.3s var(--ease-out),
        color 0.3s var(--ease-out),
        border-color 0.3s var(--ease-out);
}

.sgs-item:hover .sgs-item__go {
    background: var(--em-600);
    border-color: var(--em-600);
    color: #fff;
}

.sgs-check {
    display: grid;
    justify-items: start;
    gap: 16px;
    padding: clamp(28px, 3vw, 40px);
    border-radius: 26px;
}

.sgs-check__text {
    color: var(--on-dark-2);
    margin-bottom: 6px;
}
</style>
