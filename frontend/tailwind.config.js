/** @type {import('tailwindcss').Config} */
import PrimeUI from 'tailwindcss-primeui';
import tailwindcssRtl from 'tailwindcss-rtl';

export default {
    darkMode: ['selector', '[class*="app-dark"]'],
    content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
    plugins: [PrimeUI, tailwindcssRtl],
    theme: {
        extend: {
            colors: {
                border: 'var(--border)',
                background: 'var(--background)',
                foreground: 'var(--foreground)',
                'primary-active': 'var(--p-primary-active)',
                'primary-active-contrast': 'var(--p-primary-active-contrast)',
                // Opt-in semantic surface aliases — new utilities, don't touch existing bg-* usage.
                'surface-canvas': 'var(--background)',
                'surface-card': 'var(--p-surface-0)'
            },
            // Overrides Tailwind's default shadow-sm/md/lg scale with the app's soft, restrained
            // elevation tokens (defined in app.css) — applies retroactively to every existing
            // shadow-sm/md/lg usage app-wide since shadows don't affect layout/spacing.
            boxShadow: {
                stroke: 'var(--shadow-stroke)',
                xs: 'var(--shadow-xs)',
                sm: 'var(--shadow-sm)',
                md: 'var(--shadow-md)',
                lg: 'var(--shadow-lg)'
            },
            // Opt-in Apple-style radius scale — new `rounded-apple-*` utilities, left alongside
            // (not replacing) Tailwind's default rounded-* scale to avoid layout risk across
            // the existing 209-file surface.
            borderRadius: {
                'apple-sm': 'var(--radius-sm)',
                'apple-md': 'var(--radius-md)',
                'apple-lg': 'var(--radius-lg)',
                'apple-xl': 'var(--radius-xl)'
            },
            fontFamily: {
                sans: ['var(--font-primary)']
            },
            transitionTimingFunction: {
                standard: 'var(--ease-standard)'
            }
        },
        screens: {
            sm: '576px',
            md: '768px',
            lg: '992px',
            xl: '1200px',
            '2xl': '1920px'
        }
    }
};
