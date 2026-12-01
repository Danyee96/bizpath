<script setup>
// Social profile links from CONTACT.social (../config.js), in that order. Renders nothing until a
// URL is set. Networks: linkedin, x, instagram, facebook, youtube, tiktok.
import { SOCIAL_LINKS } from '../config';
import { useSite } from '../i18n';

const { c } = useSite();
</script>

<template>
    <ul v-if="SOCIAL_LINKS.length" class="bp-social">
        <li v-for="s in SOCIAL_LINKS" :key="s.network">
            <a :href="s.url" target="_blank" rel="noopener me" :aria-label="c.footer.social[s.network]" :title="c.footer.social[s.network]">
                <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                    <path
                        v-if="s.network === 'linkedin'"
                        fill="currentColor"
                        d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11H3v-11Zm6.5 0h3.8v1.5h.06c.53-.95 1.83-1.95 3.77-1.95 4.03 0 4.77 2.5 4.77 5.75v5.7h-4v-5.05c0-1.2-.02-2.75-1.8-2.75-1.8 0-2.6 1.3-2.6 2.66v5.14h-4v-11Z"
                    />
                    <path
                        v-else-if="s.network === 'x'"
                        fill="currentColor"
                        d="M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.77L17.75 3Zm-1.08 16.2h1.7L7.4 4.73H5.58L16.67 19.2Z"
                    />
                    <g v-else-if="s.network === 'instagram'" fill="none" stroke="currentColor" stroke-width="1.8">
                        <rect x="3" y="3" width="18" height="18" rx="5" />
                        <circle cx="12" cy="12" r="4" />
                        <circle cx="17.3" cy="6.7" r="0.6" fill="currentColor" stroke="none" />
                    </g>
                    <path
                        v-else-if="s.network === 'facebook'"
                        fill="currentColor"
                        d="M13.5 21v-7.6h2.55l.38-2.96H13.5V8.56c0-.86.24-1.44 1.47-1.44h1.57V4.47a21 21 0 0 0-2.29-.12c-2.27 0-3.82 1.38-3.82 3.92v2.18H7.87v2.96h2.56V21h3.07Z"
                    />
                    <path
                        v-else-if="s.network === 'youtube'"
                        fill="currentColor"
                        d="M21.58 7.19a2.51 2.51 0 0 0-1.77-1.77C18.25 5 12 5 12 5s-6.25 0-7.81.42A2.51 2.51 0 0 0 2.42 7.19 26.3 26.3 0 0 0 2 12a26.3 26.3 0 0 0 .42 4.81 2.51 2.51 0 0 0 1.77 1.77C5.75 19 12 19 12 19s6.25 0 7.81-.42a2.51 2.51 0 0 0 1.77-1.77A26.3 26.3 0 0 0 22 12a26.3 26.3 0 0 0-.42-4.81ZM10 15V9l5.2 3L10 15Z"
                    />
                    <path
                        v-else-if="s.network === 'tiktok'"
                        fill="currentColor"
                        d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5 2.6 2.6 0 0 1-2.59-2.6 2.6 2.6 0 0 1 3.34-2.49V9.66a5.7 5.7 0 0 0-.75-.05 5.69 5.69 0 0 0-5.69 5.69A5.69 5.69 0 0 0 9.86 21a5.69 5.69 0 0 0 5.69-5.69V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3a4.28 4.28 0 0 1-3.25-1.48Z"
                    />
                </svg>
            </a>
        </li>
    </ul>
</template>

<style scoped>
/* Class doubled on purpose: as a component root this list also takes its parent's scoped list
   styles (the footer's `.bp-footer__cols ul { display: grid }` would stack the icons one per
   line), so its own layout must outrank them */
.bp-social.bp-social {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
}

.bp-social a {
    display: grid;
    place-items: center;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    border: 1px solid currentColor;
    opacity: 0.75;
    transition:
        opacity 0.3s,
        color 0.3s;
}

.bp-social a:hover,
.bp-social a:focus-visible {
    opacity: 1;
    color: var(--gold);
}
</style>
