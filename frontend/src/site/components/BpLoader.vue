<script>
// SVG ids must be unique in the document; index.html already holds two copies (-c, -p).
let count = 0;
</script>

<script setup>
// The page preloader's animated BizPath mark, for use inside the site (the page-transition
// curtain in SiteApp.vue): the same markup as `.bp-loader` in index.html, styled and animated by
// the rules and keyframes defined there, so the two stay identical. Keep the geometry in step
// with index.html, BpMark, BpHeroMark and the home hero.
const id = `s${++count}`;
const MARK = {
    em: 'M197 902C330 640 640 380 1003 346C760 420 540 600 455 902Z',
    gold: 'M524 902C610 650 820 450 1071 348C880 470 752 680 746 902Z'
};
const RAIL = {
    em: 'M308 948L326 902C435 620 700 400 1003 346L1023 342',
    gold: 'M629 931L635 902C681 665 850 460 1071 348L1089 339'
};
</script>

<template>
    <div class="bp-loader">
        <svg class="bp-loader__mark" viewBox="150 290 980 660" aria-hidden="true" focusable="false">
            <defs>
                <linearGradient :id="`bpl-em-${id}`" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#006B4F" /><stop offset="1" stop-color="#13936F" /></linearGradient>
                <linearGradient :id="`bpl-gold-${id}`" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#C89B48" /><stop offset="1" stop-color="#E4C78C" /></linearGradient>
                <linearGradient :id="`bpl-shine-${id}`">
                    <stop offset="0" stop-color="#FFF7E6" stop-opacity="0" />
                    <stop offset=".5" stop-color="#FFF7E6" stop-opacity=".55" />
                    <stop offset="1" stop-color="#FFF7E6" stop-opacity="0" />
                </linearGradient>
                <filter :id="`bpl-soft-${id}`" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="13" /></filter>
                <mask :id="`bpl-mask-em-${id}`"><path class="bpl-reveal is-em" pathLength="1" :d="RAIL.em" /></mask>
                <mask :id="`bpl-mask-gold-${id}`"><path class="bpl-reveal is-gold" pathLength="1" :d="RAIL.gold" /></mask>
                <clipPath :id="`bpl-clip-${id}`"><path :d="MARK.em" /><path :d="MARK.gold" /></clipPath>
            </defs>
            <path :fill="`url(#bpl-em-${id})`" :mask="`url(#bpl-mask-em-${id})`" :d="MARK.em" />
            <path :fill="`url(#bpl-gold-${id})`" :mask="`url(#bpl-mask-gold-${id})`" :d="MARK.gold" />
            <g :clip-path="`url(#bpl-clip-${id})`">
                <g transform="translate(634 624) rotate(-30)"><rect class="bpl-glint" x="-90" y="-700" width="180" height="1400" :fill="`url(#bpl-shine-${id})`" /></g>
            </g>
            <g class="bpl-comet is-em">
                <path class="bpl-halo" :filter="`url(#bpl-soft-${id})`" pathLength="1" :d="RAIL.em" />
                <path pathLength="1" :d="RAIL.em" />
            </g>
            <g class="bpl-comet is-gold">
                <path class="bpl-halo" :filter="`url(#bpl-soft-${id})`" pathLength="1" :d="RAIL.gold" />
                <path pathLength="1" :d="RAIL.gold" />
            </g>
        </svg>
    </div>
</template>
