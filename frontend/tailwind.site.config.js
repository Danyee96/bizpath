/**
 * Tailwind config for the public BizPath website only (src/site). It is referenced from
 * src/site/styles/site.css via @config, so the site's CSS contains only the utilities the site
 * uses and none of the client portal's theme.
 * @type {import('tailwindcss').Config}
 */
export default {
    content: ['./src/site/**/*.{vue,js}'],
    theme: {
        screens: { sm: '640px', md: '768px', lg: '1024px', xl: '1280px', '2xl': '1536px' },
        extend: {
            colors: {
                paper: { DEFAULT: '#FAF8F3', 2: '#F2EEE5', 3: '#E7E1D3' },
                ink: { DEFAULT: '#0F1512', 2: '#3B4440', 3: '#5F6863' },
                em: {
                    50: '#EEF6F2',
                    100: '#D5EAE1',
                    200: '#A9D3C2',
                    300: '#6FB49B',
                    400: '#2F8F70',
                    500: '#007A5A',
                    600: '#006B4F',
                    700: '#00573F',
                    800: '#00412F',
                    900: '#032C21',
                    950: '#021A14'
                },
                gold: {
                    100: '#F6EBD3',
                    200: '#EBD3A2',
                    300: '#DDBE82',
                    400: '#D3AC62',
                    500: '#C89B48',
                    600: '#A97F33',
                    700: '#8A6524',
                    800: '#6A4D1C'
                }
            },
            fontFamily: {
                sans: ['var(--font-sans)'],
                serif: ['var(--font-serif)']
            },
            maxWidth: { site: '1320px', prose: '42rem' },
            transitionTimingFunction: { out: 'cubic-bezier(.16,1,.3,1)' }
        }
    },
    plugins: []
};
