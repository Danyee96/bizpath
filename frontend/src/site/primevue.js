// PrimeVue and its Aura theme engine are installed the first time a page needs one of its form
// controls (the consultation form, the library filters, the eligibility check and the market
// picker), so the home page and most content pages never download or run them. Installing after
// the app has mounted is fine: components look PrimeVue up when they are created.
let siteApp = null;
let installing = null;

/** main.js hands over the app before the first navigation, so PrimeVue can be installed on it. */
export function registerSiteApp(app) {
    siteApp = app;
}

/** Install PrimeVue once; resolves when its components can render. */
export function primeVueReady() {
    installing ??= Promise.all([import('primevue/config'), import('@primeuix/themes/aura')]).then(([{ default: PrimeVue }, { default: Aura }]) => {
        siteApp.use(PrimeVue, { theme: { preset: Aura, options: { darkModeSelector: false } } });
    });
    return installing;
}

/** A route component loader that also installs PrimeVue, for pages built on its form controls. */
export function withPrimeVue(load) {
    return () => Promise.all([load(), primeVueReady()]).then(([module]) => module);
}
