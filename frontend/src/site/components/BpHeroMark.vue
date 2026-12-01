<script>
// SVG ids must be unique in the document; the outgoing page's hero can briefly share it with this one.
let count = 0;
</script>

<script setup>
// The BizPath mark drawn across a page hero, in the home hero's motion (HomeHero.vue, which runs
// the same pass once per jurisdiction): each blade grows from its base to its tip behind a soft
// point of light, gold a beat after emerald, then a glint travels up the finished mark and it
// rests. The mark drifts gently away from the pointer. Reduced motion shows it already drawn.
// Geometry matches BpMark and the home hero (keep the three in step).
import { onBeforeUnmount, onMounted, ref } from 'vue';
import { useSite } from '../i18n';
import { gsap, reducedMotion } from '../motion';

const props = defineProps({
    /** Draw on mount (after `delay`). Off when the parent times it with play(), as BpPageHero does. */
    autoplay: { type: Boolean, default: true },
    /** Seconds after mount before the first blade starts to grow (autoplay only). */
    delay: { type: Number, default: 0.4 }
});

const { isRtl } = useSite();

const MARK = {
    em: 'M197 902C330 640 640 380 1003 346C760 420 540 600 455 902Z',
    gold: 'M524 902C610 650 820 450 1071 348C880 470 752 680 746 902Z'
};
// Centre line of each blade, run a little past base and tip so a blade starts and ends hidden.
const RAIL = {
    em: 'M308 948L326 902C435 620 700 400 1003 346L1023 342',
    gold: 'M629 931L635 902C681 665 850 460 1071 348L1089 339'
};
const TIMING = { grow: 2.4, stagger: 0.4, glint: 1.5 };

const id = `bphm-${++count}`;

const root = ref(null);
let ctx;
let tl;
let observer;
let unbindPointer;
let inView = true;

function bindPointer(mark) {
    if (!window.matchMedia('(pointer: fine)').matches) return undefined;
    const x = gsap.quickTo(mark, 'x', { duration: 1.6, ease: 'power3' });
    const y = gsap.quickTo(mark, 'y', { duration: 1.6, ease: 'power3' });
    const onMove = (e) => {
        if (!inView) return;
        x((e.clientX / window.innerWidth - 0.5) * -24);
        y((e.clientY / window.innerHeight - 0.5) * -24);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
}

onMounted(() => {
    if (reducedMotion() || !root.value) return;
    const q = gsap.utils.selector(root.value);

    ctx = gsap.context(() => {
        tl = gsap.timeline({ paused: true });
        ['em', 'gold'].forEach((k, i) => {
            const reveal = q(`.bphm-draw.is-${k}`)[0];
            const rail = q(`.bphm-rail.is-${k}`)[0];
            const light = q(`.bphm-comet.is-${k}`)[0];
            const len = rail.getTotalLength();
            // One progress value per blade drives both its reveal mask and its light, so the light
            // always sits on the growing edge.
            const s = { p: 0 };
            const render = () => {
                reveal.style.strokeDashoffset = (1 - s.p).toFixed(4);
                const pt = rail.getPointAtLength(s.p * len);
                light.setAttribute('transform', `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)})`);
            };
            render();
            const at = i * TIMING.stagger;
            tl.to(s, { p: 1, duration: TIMING.grow, ease: 'sine.inOut', onUpdate: render }, at)
                .fromTo(light, { opacity: 0 }, { opacity: 1, duration: 0.5, ease: 'sine.out' }, at)
                .to(light, { opacity: 0, duration: 0.7, ease: 'sine.in' }, at + TIMING.grow - 0.25);
        });
        const glint = q('.bphm-glint')[0];
        const glintAt = TIMING.stagger + TIMING.grow + 0.1;
        tl.fromTo(glint, { x: -640 }, { x: 640, duration: TIMING.glint, ease: 'sine.inOut' }, glintAt)
            .fromTo(glint, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: 'none' }, glintAt)
            .to(glint, { opacity: 0, duration: 0.45, ease: 'none' }, glintAt + TIMING.glint - 0.45);

        unbindPointer = bindPointer(q('.bphm-svg')[0]);
    }, root.value);

    observer = new IntersectionObserver(([entry]) => (inView = entry.isIntersecting));
    observer.observe(root.value);
    if (props.autoplay) play(props.delay);
});

/** Draw the mark, `delay` seconds from now. No-op under reduced motion (it is already drawn). */
function play(delay = 0) {
    if (tl) ctx.add(() => gsap.delayedCall(delay, () => tl.play(0)));
}

defineExpose({ play });

onBeforeUnmount(() => {
    observer?.disconnect();
    unbindPointer?.();
    ctx?.revert();
});
</script>

<template>
    <div ref="root" class="bphm" aria-hidden="true">
        <svg class="bphm-svg" viewBox="180 330 910 590" fill="none">
            <defs>
                <linearGradient :id="`${id}-fill-em`" x1="1" y1="0" x2="0" y2="1">
                    <stop offset="0" stop-color="#22A47C" stop-opacity="0.3" />
                    <stop offset="1" stop-color="#006B4F" stop-opacity="0" />
                </linearGradient>
                <linearGradient :id="`${id}-fill-gold`" x1="1" y1="0" x2="0" y2="1">
                    <stop offset="0" stop-color="#E3C68C" stop-opacity="0.3" />
                    <stop offset="1" stop-color="#C89B48" stop-opacity="0" />
                </linearGradient>
                <radialGradient :id="`${id}-halo`">
                    <stop offset="0" stop-color="#FFF4DA" stop-opacity="0.7" />
                    <stop offset="0.35" stop-color="#E3C68C" stop-opacity="0.28" />
                    <stop offset="1" stop-color="#C89B48" stop-opacity="0" />
                </radialGradient>
                <linearGradient :id="`${id}-shine`">
                    <stop offset="0" stop-color="#FFF4DA" stop-opacity="0" />
                    <stop offset="0.5" stop-color="#FFF4DA" stop-opacity="0.2" />
                    <stop offset="1" stop-color="#FFF4DA" stop-opacity="0" />
                </linearGradient>
                <linearGradient :id="`${id}-base-fade`" x1="0" y1="1" x2="0" y2="0">
                    <stop offset="0" stop-color="#fff" stop-opacity="0" />
                    <stop offset="0.42" stop-color="#fff" />
                    <stop offset="1" stop-color="#fff" />
                </linearGradient>
                <!-- Keep the dissolve inside the SVG instead of masking the root SVG box. The
                     wider horizontal region leaves room for each tip's halo in both LTR and RTL. -->
                <mask :id="`${id}-base-mask`" maskUnits="userSpaceOnUse" x="120" y="290" width="1040" height="660">
                    <rect x="120" y="330" width="1040" height="590" :fill="`url(#${id}-base-fade)`" />
                </mask>
                <!-- Each blade shows through a wide stroke along its centre line. -->
                <mask :id="`${id}-draw-em`"><path class="bphm-draw is-em" pathLength="1" :d="RAIL.em" /></mask>
                <mask :id="`${id}-draw-gold`"><path class="bphm-draw is-gold" pathLength="1" :d="RAIL.gold" /></mask>
                <clipPath :id="`${id}-blades`">
                    <path :d="MARK.em" />
                    <path :d="MARK.gold" />
                </clipPath>
            </defs>
            <g :mask="`url(#${id}-base-mask)`">
                <g :transform="isRtl ? 'translate(1270 0) scale(-1 1)' : undefined">
                    <g :mask="`url(#${id}-draw-em)`">
                        <path :fill="`url(#${id}-fill-em)`" :d="MARK.em" />
                        <path class="bphm-line is-em" :d="MARK.em" />
                    </g>
                    <g :mask="`url(#${id}-draw-gold)`">
                        <path :fill="`url(#${id}-fill-gold)`" :d="MARK.gold" />
                        <path class="bphm-line is-gold" :d="MARK.gold" />
                    </g>
                    <g :clip-path="`url(#${id}-blades)`">
                        <g transform="translate(634 624) rotate(-30)">
                            <rect class="bphm-glint" x="-90" y="-700" width="180" height="1400" :fill="`url(#${id}-shine)`" />
                        </g>
                    </g>
                    <path class="bphm-rail is-em" :d="RAIL.em" />
                    <path class="bphm-rail is-gold" :d="RAIL.gold" />
                    <g class="bphm-comet is-em">
                        <circle r="30" :fill="`url(#${id}-halo)`" />
                        <circle r="3.2" fill="#FFF8E8" />
                    </g>
                    <g class="bphm-comet is-gold">
                        <circle r="30" :fill="`url(#${id}-halo)`" />
                        <circle r="3.2" fill="#FFF8E8" />
                    </g>
                </g>
            </g>
        </svg>
    </div>
</template>

<style scoped>
/* The whole mark sits inside the hero: its tips end at the page gutter (in line with the content's
   edge), and it is sized by the hero's height as well as the viewport's width, so on short banners
   (Authorities) it stays below the site header instead of running up behind it. */
.bphm {
    position: absolute;
    inset-inline-end: var(--gutter);
    bottom: 4%;
    z-index: 0;
    height: min(78%, calc(96% - var(--header-h) - 16px), calc(min(52vw, 900px) * 590 / 910));
    aspect-ratio: 910 / 590;
    pointer-events: none;
}

.bphm-svg {
    display: block;
    width: 100%;
    height: 100%;
    overflow: visible;
}

.bphm-line {
    stroke-width: 1.3;
    vector-effect: non-scaling-stroke;
}

.bphm-line.is-em {
    stroke: #2fae86;
}

.bphm-line.is-gold {
    stroke: #e3c68c;
}

/* Reveal strokes cover a whole blade at offset 0 (the still state); the timeline runs 1 → 0. */
.bphm-draw {
    fill: none;
    stroke: #fff;
    stroke-width: 300;
    stroke-dasharray: 1 1;
}

.bphm-rail {
    stroke: none;
}

.bphm-comet,
.bphm-glint {
    opacity: 0;
}

@media (max-width: 767px) {
    .bphm {
        height: min(60%, calc((100vw - 2 * var(--gutter)) * 590 / 910));
        inset-inline-end: var(--gutter);
        bottom: 0;
        opacity: 0.6;
    }
}
</style>
