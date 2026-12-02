import router from '@/router';
import { definePreset } from '@primeuix/themes';
import Aura from '@primeuix/themes/aura';
import PrimeVue from 'primevue/config';
import ConfirmationService from 'primevue/confirmationservice';
import ToastService from 'primevue/toastservice';
import Tooltip from 'primevue/tooltip';
import { createApp } from 'vue';
import { createPinia } from 'pinia';
import App from '@/App.vue';
import { useLanguageStore } from '@/stores/language';
import { useAuthStore } from '@/stores/auth';
import i18n from '@/i18n';

import '@/assets/styles.scss';

const app = createApp(App);
const pinia = createPinia();

app.use(pinia);
app.use(router);
app.use(i18n);

const MyPreset = definePreset(Aura, {
    // Bumps PrimeVue's radius scale app-wide (buttons, inputs, dialogs, menus, popovers, cards)
    // from Aura's tight defaults (2-12px) to a softer, more Apple-like scale (4-16px) — every
    // component referencing {border.radius.*} picks this up automatically.
    primitive: {
        borderRadius: {
            none: '0',
            xs: '4px',
            sm: '8px',
            md: '10px',
            lg: '12px',
            xl: '16px'
        }
    },
    semantic: {
        focusRing: {
            width: '2px',
            style: 'solid',
            color: '{primary.color}',
            offset: '2px',
            shadow: 'none'
        },
        formField: {
            paddingX: '0.875rem',
            paddingY: '0.625rem',
            borderRadius: '{border.radius.md}'
        },
        select: {
            borderRadius: '{border.radius.lg}',
            height: '2rem'
        },
        // Soft, restrained overlay elevation — replaces Aura's default heavier drop shadows with
        // the app's own --shadow-lg token (app.css), which already adapts for dark mode.
        overlay: {
            select: {
                borderRadius: '{border.radius.md}',
                shadow: 'var(--shadow-lg)'
            },
            popover: {
                borderRadius: '{border.radius.md}',
                shadow: 'var(--shadow-lg)'
            },
            modal: {
                borderRadius: '{border.radius.xl}',
                shadow: 'var(--shadow-lg)'
            }
        },
        primary: {
            50:  '#eefbea',   /* lightest tint  */
            100: '#d6f4d0',
            200: '#8fdb8f',
            300: '#8fdb8f',
            400: '#6FCE74',   /* MODERN BLUE    */
            500: '#3fae70',
            600: '#2c8f6a',
            700: '#1a4f4f',   /* MODERN (navy)  */
            800: '#1f6b5c',
            900: '#123C3F',   /* FLIXIBLE       */
            950: '#0a2325'    /* deepest shade  */
        },
        colorScheme: {
            dark: {
                primary: {
                    color: '#6FCE74',
                    contrastColor: '#ffffff',
                    hoverColor: '#8fdb8f',
                    activeColor: '#8fdb8f'
                },
                highlight: {
                    background: 'rgba(111, 206, 116, 0.18)',
                    focusBackground: 'rgba(111, 206, 116, 0.28)',
                    color: '#ffffff',
                    focusColor: '#ffffff'
                }
            },
            light: {
                primary: {
                    color: '#1a4f4f',
                    contrastColor: '#ffffff',
                    hoverColor: '#2c8f6a',
                    activeColor: '#6FCE74'
                },
                highlight: {
                    background: '#eefbea',
                    focusBackground: '#d6f4d0',
                    color: '#123C3F',
                    focusColor: '#123C3F'
                }
            }
        }
    }
});
app.use(PrimeVue, {
    theme: {
        preset: MyPreset,
        options: {
            darkModeSelector: '.app-dark'
        }
    }
});
app.use(ToastService);
app.use(ConfirmationService);
app.directive('tooltip', Tooltip);

// Initialize language store
const languageStore = useLanguageStore();
languageStore.initializeLanguage();

// Initialize auth (restore session + refresh effective permissions from API)
const authStore = useAuthStore();
await authStore.initializeAuth();

//app.component('BlockViewer', BlockViewer);

app.mount('#app');

const loader = document.querySelector('.loader-container');
if (loader) {
    loader.classList.add('is-done');
    setTimeout(() => loader.remove(), 600);
}
