EMpower template should help get you started developing with Vue in Vite.

## Customize configuration

See [Vite Configuration Reference](https://vitejs.dev/config/).

## Project Setup

```sh
npm install
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Compile and Minify for Production

```sh
npm run build
```

The production build generates and validates `sitemap.xml` and the English, Arabic, and Turkish sitemaps it lists. It also generates HTML with the existing localized FAQ answers, guides, and news sources available before JavaScript runs.

After publishing the release, submit `https://bizpath.org/sitemap.xml` in Google Search Console. Verify that the index, its three child files, and representative URLs from each language return HTTP 200. Check that the site host allows requests from OAI-SearchBot's [published IP ranges](https://openai.com/searchbot.json).

### Landing-page regression tests

```sh
npm ci
npx playwright-core install chromium
npm run test:landing
```

If Chrome is already installed, run `LANDING_CHROME_CHANNEL=chrome npm run test:landing` to use it. The suite builds the production site in a temporary directory. It checks the generated pages, desktop and mobile navigation, carousel, analytics consent, and consultation and booking flows. The tests simulate external services and use a local preview server.

### Lint with [ESLint](https://eslint.org/)

```sh
npm run lint
```
