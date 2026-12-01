<script setup>
// Cover for a news story: the jurisdiction, the topic and the one figure the story turns on
// (a deadline, a percentage), drawn in the brand palette instead of a stock photo. The figure is
// repeated in the story text, so the cover is hidden from assistive technology.
defineProps({
    /** A story from useNews(): needs code, topic, topicLabel and cover { figure, label }. */
    story: { type: Object, required: true },
    /** 'card' for lists, 'wide' for the top of an article. */
    size: { type: String, default: 'card' }
});
</script>

<template>
    <div class="nc" :class="[`is-${story.topic}`, `is-${size}`]" aria-hidden="true">
        <svg class="nc-path" viewBox="0 0 400 240" preserveAspectRatio="none">
            <path d="M-8 112 C 100 110 150 84 230 86 S 340 64 408 58" />
        </svg>
        <!-- On the path at (230, 86) of the 400×240 view box; HTML, so it stays round when the SVG stretches. -->
        <span class="nc-dot" />
        <span class="nc-top">
            <span class="nc-code">{{ story.code }}</span>
            <span class="nc-topic">{{ story.topicLabel }}</span>
        </span>
        <span class="nc-figure">{{ story.cover.figure }}</span>
        <span class="nc-label">{{ story.cover.label }}</span>
    </div>
</template>

<style scoped>
.nc {
    --nc-glow: rgba(200, 155, 72, 0.22);
    --nc-base: var(--em-950);
    container-type: inline-size;
    position: relative;
    display: grid;
    grid-template-rows: auto 1fr auto;
    align-content: stretch;
    aspect-ratio: 1.65;
    padding: clamp(14px, 6cqi, 26px);
    overflow: clip;
    isolation: isolate;
    border-radius: 18px;
    color: var(--on-dark);
    background:
        radial-gradient(120% 90% at 100% 0%, var(--nc-glow), transparent 60%),
        linear-gradient(var(--line-dark) 1px, transparent 1px) 0 0 / 28px 28px,
        linear-gradient(90deg, var(--line-dark) 1px, transparent 1px) 0 0 / 28px 28px,
        var(--nc-base);
    background-blend-mode: normal, soft-light, soft-light, normal;
}

html[dir='rtl'] .nc {
    background:
        radial-gradient(120% 90% at 0% 0%, var(--nc-glow), transparent 60%),
        linear-gradient(var(--line-dark) 1px, transparent 1px) 0 0 / 28px 28px,
        linear-gradient(90deg, var(--line-dark) 1px, transparent 1px) 0 0 / 28px 28px,
        var(--nc-base);
    background-blend-mode: normal, soft-light, soft-light, normal;
}

/* One tone per topic, all inside the emerald family so a row of cards reads as one set. */
.nc.is-tax {
    --nc-base: var(--em-900);
    --nc-glow: rgba(221, 190, 130, 0.2);
}

.nc.is-compliance {
    --nc-base: #08130f;
    --nc-glow: rgba(0, 107, 79, 0.45);
}

.nc.is-property {
    --nc-base: var(--em-800);
    --nc-glow: rgba(200, 155, 72, 0.3);
}

.nc.is-registration {
    --nc-base: #062a22;
    --nc-glow: rgba(0, 107, 79, 0.55);
}

/* Hover sheen; its hover state is set in the unscoped block below, from the wrapping link. */
.nc::after {
    content: '';
    position: absolute;
    inset: 0;
    z-index: 3;
    background: linear-gradient(115deg, transparent 30%, rgba(246, 243, 236, 0.1) 48%, transparent 66%);
    transform: translateX(calc(-120% * var(--dir)));
    transition: transform 0.8s var(--ease-out);
    pointer-events: none;
}

.nc-path {
    position: absolute;
    inset: 0;
    z-index: 0;
    width: 100%;
    height: 100%;
    overflow: visible;
}

html[dir='rtl'] .nc-path {
    transform: scaleX(-1);
}

.nc-path path {
    fill: none;
    stroke: var(--gold);
    stroke-width: 1.2;
    stroke-opacity: 0.45;
    vector-effect: non-scaling-stroke;
    transition: stroke-opacity 0.5s var(--ease-out);
}

.nc-dot {
    position: absolute;
    z-index: 0;
    top: 35.83%;
    inset-inline-start: 57.5%;
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--gold);
    opacity: 0.85;
    translate: calc(-50% * var(--dir)) -50%;
}

.nc-top,
.nc-figure,
.nc-label {
    position: relative;
    z-index: 1;
}

.nc-top {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 8px;
    min-width: 0;
}

.nc-code {
    padding: 3px 9px;
    border: 1px solid rgba(200, 155, 72, 0.55);
    border-radius: 999px;
    color: var(--gold-300);
    font-size: 0.68rem;
    font-weight: 600;
    letter-spacing: 0.12em;
    font-family: 'Inter', sans-serif;
}

.nc-topic {
    color: var(--on-dark-2);
    font-size: 0.72rem;
    font-weight: 500;
    letter-spacing: 0.04em;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    min-width: 0;
}

.nc-figure {
    align-self: end;
    color: var(--gold-300);
    font-size: min(12cqi, 5.5rem);
    font-weight: 600;
    line-height: 1;
    letter-spacing: -0.04em;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
}

html[lang='ar'] .nc-figure {
    letter-spacing: 0;
    line-height: 1.25;
    font-size: min(10.5cqi, 5rem);
}

.nc-label {
    margin-top: 8px;
    max-width: 30ch;
    color: var(--on-dark-2);
    font-size: clamp(0.72rem, 4cqi, 0.95rem);
    line-height: 1.35;
    text-wrap: balance;
}

/* Wide: the opening image of an article. */
.nc.is-wide {
    aspect-ratio: 3.2;
    padding: clamp(22px, 4cqi, 48px);
    border-radius: 24px;
}

.nc.is-wide .nc-figure {
    font-size: min(9cqi, 6.5rem);
}

html[lang='ar'] .nc.is-wide .nc-figure {
    font-size: min(8cqi, 5.75rem);
}

.nc.is-wide .nc-label {
    font-size: clamp(0.9rem, 1.9cqi, 1.15rem);
    max-width: 40ch;
}

.nc.is-wide .nc-code {
    font-size: 0.76rem;
}

.nc.is-wide .nc-topic {
    font-size: 0.82rem;
}

@media (max-width: 640px) {
    .nc.is-wide {
        aspect-ratio: 1.7;
    }
    .nc.is-wide .nc-figure {
        font-size: min(13cqi, 4rem);
    }
    .nc.is-wide .nc-label {
        font-size: clamp(0.8rem, 3.8cqi, 0.95rem);
    }
}

@media (prefers-reduced-motion: reduce) {
    .nc::after {
        display: none;
    }
}
</style>

<style>
/* Hover comes from the link that wraps the cover, which belongs to the parent component, so these
   rules can't be scoped. Don't write them as `:global(a:hover) > .nc` in the scoped block: Vue
   compiles `:global(x) y` to just `x`, which put the transform on every hovered link on the site. */
a:hover > .nc::after,
a:focus-visible > .nc::after {
    transform: translateX(calc(120% * var(--dir)));
}

a:hover > .nc .nc-path path {
    stroke-opacity: 0.8;
}
</style>
