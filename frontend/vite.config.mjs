import { fileURLToPath, URL } from 'node:url';

import { PrimeVueResolver } from '@primevue/auto-import-resolver';
import vue from '@vitejs/plugin-vue';
import Components from 'unplugin-vue-components/vite';
import { defineConfig, loadEnv } from 'vite';
import { SITE_PATHS } from './src/site/slugs.js';

/**
 * Emits robots.txt and a multilingual sitemap.xml (with hreflang alternates) for the public
 * website. The sitemap needs absolute URLs, so it is only generated when VITE_SITE_URL is set.
 */
function siteSeoFiles(siteUrl) {
    const origin = (siteUrl || '').replace(/\/+$/, '');
    const url = (lang, path) => `${origin}/${lang}${path ? `/${path}` : ''}`;
    return {
        name: 'bizpath-site-seo',
        apply: 'build',
        generateBundle() {
            const robots = ['User-agent: *', 'Allow: /', 'Disallow: /auth/', 'Disallow: /api/'];
            if (origin) {
                const today = new Date().toISOString().slice(0, 10);
                const entries = SITE_PATHS.flatMap((path) =>
                    ['en', 'ar'].map(
                        (lang) => `  <url>
    <loc>${url(lang, path)}</loc>
    <lastmod>${today}</lastmod>
    <xhtml:link rel="alternate" hreflang="en" href="${url('en', path)}"/>
    <xhtml:link rel="alternate" hreflang="ar" href="${url('ar', path)}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${url('en', path)}"/>
  </url>`
                    )
                );
                this.emitFile({
                    type: 'asset',
                    fileName: 'sitemap.xml',
                    source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries.join('\n')}\n</urlset>\n`
                });
                robots.push('', `Sitemap: ${origin}/sitemap.xml`);
            } else {
                this.warn('VITE_SITE_URL is not set — sitemap.xml was not generated and canonical URLs will use the browser origin.');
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
