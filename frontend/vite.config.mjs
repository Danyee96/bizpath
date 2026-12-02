import { fileURLToPath, URL } from 'node:url';

import { PrimeVueResolver } from '@primevue/auto-import-resolver';
import vue from '@vitejs/plugin-vue';
import Components from 'unplugin-vue-components/vite';
import { defineConfig } from 'vite';

// https://vitejs.dev/config/
export default defineConfig(() => {
    return {
        optimizeDeps: {
            noDiscovery: true,
            /** html2pdf.js is CJS/UMD — must be prebundled or dynamic import yields a non-callable `default`. */
            include: ['quill', 'html2pdf.js']
        },
        build: {
            manifest: true,
            // top-level await (src/app/main.js) requires ES2022+
            target: 'es2022'
        },
        plugins: [
            vue(),
            Components({
                resolvers: [PrimeVueResolver()]
            })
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
