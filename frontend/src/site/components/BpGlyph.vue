<script setup>
// Line-art illustrations for the services (see SERVICE_META in ../config.js), drawn with the brand's two strokes.
defineProps({
    name: { type: String, required: true },
    animate: { type: Boolean, default: true },
    duration: { type: Number, default: 1.8 },
    stagger: { type: Number, default: 0.1 },
    delay: { type: Number, default: 0 }
});
</script>

<template>
    <svg v-draw="{ duration, stagger, delay, off: !animate }" class="bp-glyph" viewBox="0 0 240 240" fill="none" aria-hidden="true">
        <template v-if="name === 'formation'">
            <path pathLength="1" class="bp-draw g-line" d="M40 200h160" />
            <path pathLength="1" class="bp-draw g-em" d="M52 196C78 140 120 98 186 82" />
            <path pathLength="1" class="bp-draw g-gold" d="M86 196C104 150 134 116 190 100" />
            <rect pathLength="1" class="bp-draw g-line" x="150" y="42" width="52" height="52" rx="6" />
            <path pathLength="1" class="bp-draw g-line" d="M162 62h28M162 74h18" />
            <circle pathLength="1" class="bp-draw g-gold" cx="52" cy="196" r="5" />
        </template>
        <template v-else-if="name === 'licences'">
            <rect pathLength="1" class="bp-draw g-line" x="54" y="36" width="112" height="150" rx="8" />
            <path pathLength="1" class="bp-draw g-line" d="M76 66h68M76 84h68M76 102h46" />
            <circle pathLength="1" class="bp-draw g-gold" cx="160" cy="172" r="34" />
            <circle pathLength="1" class="bp-draw g-em" cx="160" cy="172" r="22" />
            <path pathLength="1" class="bp-draw g-gold" d="m149 172 8 8 15-16" />
        </template>
        <template v-else-if="name === 'banking'">
            <rect pathLength="1" class="bp-draw g-line" x="34" y="66" width="140" height="92" rx="12" />
            <path pathLength="1" class="bp-draw g-line" d="M34 92h140M54 134h40" />
            <circle pathLength="1" class="bp-draw g-em" cx="170" cy="150" r="38" />
            <circle pathLength="1" class="bp-draw g-gold" cx="170" cy="150" r="24" />
            <path pathLength="1" class="bp-draw g-gold" d="M120 200c30 10 66 2 88-22" />
        </template>
        <template v-else-if="name === 'structuring'">
            <rect pathLength="1" class="bp-draw g-gold" x="98" y="34" width="44" height="34" rx="6" />
            <path pathLength="1" class="bp-draw g-line" d="M120 68v28M56 96h128M56 96v26M120 96v26M184 96v26" />
            <rect pathLength="1" class="bp-draw g-em" x="36" y="122" width="40" height="30" rx="6" />
            <rect pathLength="1" class="bp-draw g-em" x="100" y="122" width="40" height="30" rx="6" />
            <rect pathLength="1" class="bp-draw g-em" x="164" y="122" width="40" height="30" rx="6" />
            <path pathLength="1" class="bp-draw g-line" d="M120 152v22M96 174h48M96 174v14M144 174v14" />
            <circle pathLength="1" class="bp-draw g-line" cx="96" cy="196" r="8" />
            <circle pathLength="1" class="bp-draw g-line" cx="144" cy="196" r="8" />
        </template>
        <template v-else-if="name === 'ipo'">
            <path pathLength="1" class="bp-draw g-line" d="M36 204h168" />
            <path pathLength="1" class="bp-draw g-line" d="M52 204v-34h26v34M90 204v-56h26v56M128 204v-80h26v80M166 204v-108h26v108" />
            <path pathLength="1" class="bp-draw g-em" d="M44 150C84 136 128 104 176 60" />
            <path pathLength="1" class="bp-draw g-gold" d="M179 60V24M179 24h26l-7 9 7 9h-26" />
        </template>
        <template v-else-if="name === 'legal'">
            <path pathLength="1" class="bp-draw g-line" d="M120 40v152M84 200h72" />
            <path pathLength="1" class="bp-draw g-gold" d="M56 70h128" />
            <circle pathLength="1" class="bp-draw g-gold" cx="120" cy="58" r="8" />
            <path pathLength="1" class="bp-draw g-em" d="M56 70 32 128h48L56 70ZM184 70l-24 58h48l-24-58Z" />
            <path pathLength="1" class="bp-draw g-em" d="M32 128c4 16 44 16 48 0M160 128c4 16 44 16 48 0" />
        </template>
        <template v-else-if="name === 'compass'">
            <circle pathLength="1" class="bp-draw g-line" cx="120" cy="120" r="80" />
            <path pathLength="1" class="bp-draw g-line" d="M120 28v14M120 198v14M28 120h14M198 120h14" />
            <path pathLength="1" class="bp-draw g-em" d="M120 56 138 120 120 184 102 120Z" />
            <path pathLength="1" class="bp-draw g-gold" d="M102 120h36" />
            <circle pathLength="1" class="bp-draw g-gold" cx="120" cy="120" r="7" />
        </template>
        <template v-else-if="name === 'partners'">
            <circle pathLength="1" class="bp-draw g-em" cx="92" cy="112" r="54" />
            <circle pathLength="1" class="bp-draw g-gold" cx="148" cy="112" r="54" />
            <path pathLength="1" class="bp-draw g-line" d="M56 200h128" />
            <circle pathLength="1" class="bp-draw g-line" cx="120" cy="112" r="7" />
        </template>
        <template v-else-if="name === 'zones'">
            <rect pathLength="1" class="bp-draw g-line" x="36" y="44" width="168" height="152" rx="10" />
            <path pathLength="1" class="bp-draw g-line" d="M36 100h168M100 44v152" />
            <path pathLength="1" class="bp-draw g-em" d="m118 112 52-14 20 46-38 34-44-18Z" />
            <circle pathLength="1" class="bp-draw g-gold" cx="150" cy="134" r="9" />
        </template>
        <template v-else-if="name === 'incubator'">
            <path pathLength="1" class="bp-draw g-line" d="M48 128a72 72 0 0 1 144 0M40 198h160" />
            <path pathLength="1" class="bp-draw g-em" d="M120 198v-74" />
            <path pathLength="1" class="bp-draw g-em" d="M120 156c-30 0-46-18-48-44 28 0 46 16 48 44Z" />
            <path pathLength="1" class="bp-draw g-gold" d="M120 132c4-30 24-46 52-46-2 30-22 46-52 46Z" />
        </template>
        <template v-else-if="name === 'government'">
            <path pathLength="1" class="bp-draw g-gold" d="M40 92 120 46l80 46Z" />
            <circle pathLength="1" class="bp-draw g-gold" cx="120" cy="74" r="7" />
            <path pathLength="1" class="bp-draw g-line" d="M48 92h144M64 104v70M96 104v70M144 104v70M176 104v70" />
            <path pathLength="1" class="bp-draw g-em" d="M52 176h136M40 192h160" />
        </template>
        <template v-else-if="name === 'stamp'">
            <rect pathLength="1" class="bp-draw g-line" x="40" y="40" width="112" height="144" rx="8" />
            <path pathLength="1" class="bp-draw g-line" d="M62 70h68M62 88h68M62 106h42" />
            <circle pathLength="1" class="bp-draw g-em" cx="100" cy="146" r="20" />
            <circle pathLength="1" class="bp-draw g-gold" cx="176" cy="92" r="14" />
            <path pathLength="1" class="bp-draw g-gold" d="M170 106v22M182 106v22" />
            <rect pathLength="1" class="bp-draw g-em" x="150" y="128" width="52" height="16" rx="4" />
            <path pathLength="1" class="bp-draw g-line" d="M140 200h64" />
        </template>
        <template v-else-if="name === 'translation'">
            <rect pathLength="1" class="bp-draw g-line" x="36" y="52" width="100" height="128" rx="8" />
            <path pathLength="1" class="bp-draw g-line" d="M54 80h52M54 98h40" />
            <rect pathLength="1" class="bp-draw g-em" x="104" y="76" width="100" height="128" rx="8" />
            <path pathLength="1" class="bp-draw g-em" d="M122 108h64M122 126h64M122 144h42" />
            <path pathLength="1" class="bp-draw g-gold" d="M150 38c20 0 34 10 40 26m0 0-2-14m2 14-14-2" />
            <path pathLength="1" class="bp-draw g-gold" d="M90 216c-20 0-34-10-40-26m0 0 2 14m-2-14 14 2" />
        </template>
        <template v-else-if="name === 'vendor'">
            <rect pathLength="1" class="bp-draw g-line" x="56" y="44" width="128" height="160" rx="10" />
            <rect pathLength="1" class="bp-draw g-gold" x="92" y="32" width="56" height="24" rx="6" />
            <path pathLength="1" class="bp-draw g-em" d="m76 92 8 8 14-14M76 132l8 8 14-14" />
            <path pathLength="1" class="bp-draw g-line" d="M112 94h52M112 134h52M112 174h40" />
            <circle pathLength="1" class="bp-draw g-gold" cx="86" cy="172" r="7" />
        </template>
        <template v-else-if="name === 'iso'">
            <path pathLength="1" class="bp-draw g-line" d="m94 146-18 60 26-12 16 22 10-52M146 146l18 60-26-12-16 22-10-52" />
            <circle pathLength="1" class="bp-draw g-gold" cx="120" cy="100" r="56" />
            <circle pathLength="1" class="bp-draw g-em" cx="120" cy="100" r="40" />
            <path pathLength="1" class="bp-draw g-gold" d="m120 78 6 14 15 1-11 10 4 15-14-8-14 8 4-15-11-10 15-1Z" />
        </template>
        <template v-else-if="name === 'property'">
            <path pathLength="1" class="bp-draw g-line" d="M40 200h160" />
            <rect pathLength="1" class="bp-draw g-line" x="56" y="100" width="44" height="100" />
            <path pathLength="1" class="bp-draw g-line" d="M68 124h20M68 148h20M68 172h20" />
            <rect pathLength="1" class="bp-draw g-em" x="110" y="56" width="52" height="144" />
            <path pathLength="1" class="bp-draw g-em" d="M122 84h28M122 108h28M122 132h28" />
            <circle pathLength="1" class="bp-draw g-gold" cx="186" cy="90" r="14" />
            <path pathLength="1" class="bp-draw g-gold" d="M186 104v46M186 128h12M186 142h10" />
        </template>
        <template v-else-if="name === 'passport'">
            <rect pathLength="1" class="bp-draw g-em" x="64" y="32" width="112" height="172" rx="12" />
            <circle pathLength="1" class="bp-draw g-gold" cx="120" cy="100" r="32" />
            <path pathLength="1" class="bp-draw g-gold" d="M88 100h64M120 68c-14 18-14 46 0 64M120 68c14 18 14 46 0 64" />
            <path pathLength="1" class="bp-draw g-line" d="M88 156h64M100 174h40" />
        </template>
        <template v-else-if="name === 'plane'">
            <path pathLength="1" class="bp-draw g-line" d="M36 200c34-8 60-26 76-52" />
            <path pathLength="1" class="bp-draw g-em" d="M40 116 200 48l-44 140-38-52Z" />
            <path pathLength="1" class="bp-draw g-em" d="M118 136 200 48" />
            <path pathLength="1" class="bp-draw g-gold" d="m118 136-6 42 28-26" />
        </template>
        <template v-else-if="name === 'residency'">
            <rect pathLength="1" class="bp-draw g-line" x="36" y="72" width="168" height="112" rx="12" />
            <circle pathLength="1" class="bp-draw g-em" cx="88" cy="128" r="26" />
            <path pathLength="1" class="bp-draw g-line" d="M128 112h52M128 132h52M128 152h32" />
            <path pathLength="1" class="bp-draw g-gold" d="m140 28 12 22 18-18 18 18 12-22v32h-60Z" />
        </template>
        <template v-else-if="name === 'payroll'">
            <circle pathLength="1" class="bp-draw g-em" cx="84" cy="82" r="20" />
            <path pathLength="1" class="bp-draw g-em" d="M48 156c4-28 20-44 36-44s32 16 36 44" />
            <circle pathLength="1" class="bp-draw g-line" cx="144" cy="74" r="16" />
            <path pathLength="1" class="bp-draw g-line" d="M120 134c4-22 12-34 24-34s20 12 24 34M36 200h104" />
            <circle pathLength="1" class="bp-draw g-gold" cx="170" cy="170" r="30" />
            <circle pathLength="1" class="bp-draw g-gold" cx="170" cy="170" r="16" />
        </template>
        <template v-else-if="name === 'career'">
            <rect pathLength="1" class="bp-draw g-line" x="40" y="34" width="108" height="146" rx="8" />
            <circle pathLength="1" class="bp-draw g-em" cx="72" cy="70" r="14" />
            <path pathLength="1" class="bp-draw g-em" d="M54 108c3-12 10-18 18-18s15 6 18 18" />
            <path pathLength="1" class="bp-draw g-line" d="M102 64h30M102 78h22M60 130h66M60 148h66M60 166h40" />
            <rect pathLength="1" class="bp-draw g-gold" x="132" y="142" width="78" height="56" rx="8" />
            <path pathLength="1" class="bp-draw g-gold" d="M156 142v-10a6 6 0 0 1 6-6h18a6 6 0 0 1 6 6v10" />
            <path pathLength="1" class="bp-draw g-em" d="M132 166h78" />
        </template>
        <template v-else-if="name === 'ledger'">
            <path pathLength="1" class="bp-draw g-line" d="M120 64v136" />
            <path pathLength="1" class="bp-draw g-em" d="M120 64C96 48 64 48 36 56v136c28-8 60-8 84 8" />
            <path pathLength="1" class="bp-draw g-em" d="M120 64c24-16 56-16 84-8v136c-28-8-60-8-84 8" />
            <path pathLength="1" class="bp-draw g-line" d="M56 88h44M56 108h44M56 128h30" />
            <path pathLength="1" class="bp-draw g-gold" d="M146 164v-24M166 164v-40M186 164v-58" />
        </template>
        <template v-else-if="name === 'tax'">
            <path pathLength="1" class="bp-draw g-line" d="M64 32h112v176l-14-10-14 10-14-10-14 10-14-10-14 10-14-10-14 10Z" />
            <circle pathLength="1" class="bp-draw g-gold" cx="100" cy="84" r="10" />
            <circle pathLength="1" class="bp-draw g-gold" cx="140" cy="124" r="10" />
            <path pathLength="1" class="bp-draw g-em" d="m146 72-52 64" />
            <path pathLength="1" class="bp-draw g-line" d="M88 160h64M88 178h40" />
        </template>
    </svg>
</template>

<style scoped>
.bp-glyph {
    width: 100%;
    height: auto;
    overflow: visible;
}

path,
rect,
circle {
    stroke-width: 1.6;
    stroke-linecap: round;
    stroke-linejoin: round;
    vector-effect: non-scaling-stroke;
}

.g-line {
    stroke: currentColor;
    opacity: 0.55;
}

.g-em {
    stroke: #1f8a69;
}

.g-gold {
    stroke: var(--gold);
}
</style>
