import { fileURLToPath, URL } from 'node:url';

import { PrimeVueResolver } from '@primevue/auto-import-resolver';
import vue from '@vitejs/plugin-vue';
import Components from 'unplugin-vue-components/vite';
import { defineConfig, loadEnv } from 'vite';
import { SITE_ALTERNATES, SITE_PATHS } from './src/site/slugs.js';

/**
 * Emits robots.txt and a multilingual sitemap.xml (with hreflang alternates) for the public
 * website. VITE_SITE_URL can override the default production origin.
 */
function siteSeoFiles(siteUrl) {
    const origin = (siteUrl || 'https://bizpath.org').replace(/\/+$/, '');
    const url = (lang, path) => `${origin}/${lang}${path ? `/${path}` : ''}`;
    return {
        name: 'bizpath-site-seo',
        apply: 'build',
        generateBundle() {
            const robots = [
                'User-agent: *',
                'Allow: /',
                'Disallow: /auth/',
                'Disallow: /api/',
                'Disallow: /dashboard',
                'Disallow: /analytics',
                'Disallow: /organization',
                'Disallow: /kpi',
                'Disallow: /bsc',
                'Disallow: /apps/',
                'Disallow: /uikit/',
                'Disallow: /ecommerce/',
                'Disallow: /profile/',
                'Disallow: /roles',
                'Disallow: /permissions'
            ];
            if (origin) {
                const entries = SITE_PATHS.flatMap((path) =>
                    ['en', 'ar'].map(
                        (lang) => `  <url>
    <loc>${url(lang, path)}</loc>
${Object.entries(SITE_ALTERNATES).map(([hreflang, language]) => `    <xhtml:link rel="alternate" hreflang="${hreflang}" href="${url(language, path)}"/>`).join('\n')}
  </url>`
                    )
                );
                this.emitFile({
                    type: 'asset',
                    fileName: 'sitemap.xml',
                    source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries.join('\n')}\n</urlset>\n`
                });
                robots.push('', `Sitemap: ${origin}/sitemap.xml`);
            }
            this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `${robots.join('\n')}\n` });
        }
    };
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, process.cwd(), 'VITE_');
    return {
        optimizeDeps: {
            noDiscovery: true,
            /** html2pdf.js is CJS/UMD — must be prebundled or dynamic import yields a non-callable `default`. */
            include: ['quill', 'html2pdf.js']
        },
        build: {
            // top-level await (src/app/main.js) requires ES2022+
            target: 'es2022'
        },
        plugins: [
            vue(),
            Components({
                resolvers: [PrimeVueResolver()]
            }),
            siteSeoFiles(env.VITE_SITE_URL)
        ],
        resolve: {
            alias: {
                '@': fileURLToPath(new URL('./src', import.meta.url))
            }
        },
        css: {
            preprocessorOptions: {
                scss: {
                    api: 'modern-compiler'
                }
            }
        }
    };
});
