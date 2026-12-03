import { createApp } from 'vue';
import Aura from '@primeuix/themes/aura';
import PrimeVue from 'primevue/config';
import SiteApp from './SiteApp.vue';
import router from './router';
import { directives } from './motion';
import './styles/site.css';
import { installAnalytics } from './analytics';

const app = createApp(SiteApp);
app.use(router);
app.use(PrimeVue, { theme: { preset: Aura, options: { darkModeSelector: false } } });
for (const [name, directive] of Object.entries(directives)) app.directive(name, directive);

// The router's beforeEach loads the page language before the first render.
router.isReady().then(() => {
    app.mount('#app');
    installAnalytics(router);
    const loader = document.querySelector('.loader-container');
    if (loader) {
        loader.classList.add('is-done');
        setTimeout(() => loader.remove(), 600);
    }
});
