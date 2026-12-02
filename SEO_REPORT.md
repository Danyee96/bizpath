# BizPath SEO implementation report

**Audit and implementation date:** 1 December 2026  
**Production origin:** `https://bizpath.org`  
**Languages:** English (`/en`), Arabic (`/ar`) and Turkish (`/tr`, added 2 December 2026)  
**Official email:** `hello@bizpath.org`

## Executive summary

BizPath already had unusually strong localized service, jurisdiction, guide, resource and news content, plus responsive imagery, local fonts, semantic headings, an accessible enquiry flow, client-side metadata and JSON-LD. The largest technical weakness was that public pages were still delivered as a generic Vue application shell: their unique copy, canonical URL and metadata appeared only after JavaScript ran.

The production build now emits a static HTML response for every indexable route while retaining the existing Vue experience and design. It generates **140 localized HTML pages** (70 English and 70 Arabic), reciprocal hreflang references, canonical URLs, crawlable H1/introductory content, social metadata and JSON-LD. Portal URLs are excluded from crawling, localized unknown URLs can return a real HTTP 404 under the supplied Nginx configuration, and the build includes automated SEO validation.

The implementation follows Google's preference for static rendering or server-side rendering over bot-specific dynamic rendering. Google also notes that pre-rendering helps both users and crawlers and avoids relying on every crawler to execute JavaScript: [JavaScript SEO basics](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics) and [dynamic rendering guidance](https://developers.google.com/search/docs/crawling-indexing/javascript/dynamic-rendering).

## Architecture audited

- Vue 3 and Vue Router public website, built with Vite.
- Laravel API and mail layer for consultation requests.
- A shared frontend bundle selector separates the public site from the authenticated client portal.
- Locale-specific English and Arabic content modules, with long-form Saudi guides, resources and news split into lazy chunks.
- Public route families: home, services, service details, jurisdictions, Saudi guides and eligibility tool, authorities, resources, news, company pages, FAQ, contact and legal documents.
- Existing Nginx container deployment and WebP responsive image library.

## Initial findings

### Critical

1. Unique metadata and primary page content were added only after client-side JavaScript executed. Non-JavaScript crawlers received the same generic application shell.
2. Unknown localized routes fell back to the SPA shell with HTTP 200, creating soft-404 risk.
3. The XML sitemap was omitted whenever `VITE_SITE_URL` was not explicitly supplied during the build.
4. Authenticated portal paths were only partially excluded in `robots.txt`.

### High

1. The official company email was absent from public contact areas and Organization structured data.
2. No configurable analytics or conversion-event layer existed for enquiry submissions, WhatsApp, telephone or email clicks.
3. No analytics consent mechanism existed, so enabling a measurement ID later could have caused privacy and policy issues.
4. There was no automated check for localized route output, canonical URLs, reciprocal hreflang, sitemap coverage or parseable JSON-LD.

### Medium

1. The backend example configuration still used generic Laravel/example mail identity values.
2. The initial portal document could be indexable until client routing completed.
3. The frontend had no ESLint configuration in the repository, making the supplied lint command unusable.
4. Sitemap `<lastmod>` used build day rather than a verified content modification date. This was removed instead of sending an unreliable signal.

### Existing strengths retained

- Naturally localized Arabic copy and RTL layouts rather than mechanical translation.
- Unique page-level titles and descriptions across services, jurisdictions, guides, resources and news.
- Existing Organization/ProfessionalService, WebSite, WebPage, Service, BreadcrumbList, Article/NewsArticle and visible FAQ schema.
- Clear H1/H2/H3 structure, internal service/jurisdiction links, breadcrumbs, FAQ content and consultation CTAs.
- Descriptive hero alternatives, decorative empty alternatives where appropriate, explicit image dimensions, responsive `srcset`, lazy loading and high-priority LCP imagery.
- Local WOFF2 fonts, reduced-motion support, skip navigation, keyboard-accessible menus and form error messaging.
- Long-form content with dates, tables of contents, related content and cited primary sources.
- Privacy, terms and disclaimer pages with no fabricated testimonials, ratings or credentials.

## Implemented changes

### Crawlability and rendering

- Added a build-time static rendering step for every route in `SITE_PATHS` and both locales.
- Each generated route contains a unique title, description, canonical URL, reciprocal `en`/`ar` hreflang, `x-default`, Open Graph tags, X/Twitter tags, JSON-LD, H1, introduction and official email before JavaScript runs.
- Retained the existing Vue application; the static route content is replaced when Vue mounts, so design, animations and behavior remain unchanged.
- Generated `404.html` and configured localized unknown paths to return HTTP 404 in Nginx.
- Added `noindex, nofollow` to the authenticated portal surface.

### International targeting (language and country), 2 December 2026

- **One URL form:** `/<lang>/<path>/` with a trailing slash. Hostinger serves each page from `<path>/index.html` and 301-redirects the slashless URL, so canonicals, hreflang, `og:url`, the sitemap and internal links all used to point at redirects. They now use the 200 URL. `sitePath()` in `frontend/src/site/slugs.js` is the single source, and `validate:seo` fails the build on any slashless sitemap URL.
- **Language targeting:** every page lists exactly `en`, `ar`, `tr` and `x-default` (English), identically in the static HTML, the rendered page and the sitemap. Languages are defined once in `SITE_LOCALES` and `LOCALE_META` (`frontend/src/site/slugs.js`). To add one, add it there, add its content files and add it to the backend enquiry validation. Turkish uses the Latin Extended font subsets in `public/fonts`.
- **Country home pages:** `/<lang>/<market>/`, e.g. `/en/sa/`, `/ar/sa/`, `/tr/uk/`, `/en/us/`, `/en/tr/` (Türkiye), `/en/pk/` and `/en/bvi/` (18 pages: six countries in three languages, statically generated and in the sitemap). `/tr/tr/` is the Turkish-language Türkiye home; `/tr/` stays the Turkish global home. Language comes first, like every other URL on the site. Each has its own canonical, title, description and H1 naming the country. The hero stays on that country, the services grid shows only services offered there, and its jurisdiction is listed first. `/en/ksa/`, `/en/gb/` and `/en/vg/` 301 to the canonical codes. So do the earlier country-first URLs (`/sa/en/`, `/ksa/ar/`, `/uk/en/`), which go to the matching `/<lang>/<market>/` page. Markets are defined once in `MARKETS` (`frontend/src/site/slugs.js`).
- **hreflang:** the home cluster (`/en/`, `/ar/`, `/tr/` and the 18 country homes) lists all 21 URLs: `en`, `ar`, `tr`, and `en-SA`, `ar-SA`, `tr-SA`, `en-GB` and so on per country home, with `x-default` set to `/en/`. Every other page lists `en`, `ar`, `tr` and `x-default`. Other pages stay shared at `/<lang>/<path>/` and are not duplicated per country. A country URL for an inner page (`/en/uk/services/`) redirects to the shared page (`/en/services/`) and remembers the market. Duplicating 70 pages × 5 markets with near-identical copy would only create pages that Google consolidates. Add per-country inner pages only when their content genuinely differs (prices, contacts, legal terms).
- **Country targeting:** every page's JSON-LD names the countries it covers as `Country` entities with ISO codes (`spatialCoverage`). Values: a service's regions, the single country for jurisdiction pages and Saudi guides, Saudi Arabia for the resource library, a news story's own jurisdiction, and all five elsewhere (`pageJurisdictions()` in `config.js`). Jurisdiction pages add a country-targeted `Service`. The five jurisdiction pages remain the country landing pages.
- **Automatic country routing:** `bizpath.org/` sends visitors to their country home in their language. The country comes from their remembered market (set whenever they open a country URL), then time zone, then browser language. Visitors outside the six markets get `/en/`, `/ar/` or `/tr/`. Only `/` redirects. An explicit URL is never overridden by location, because Google crawls mostly from the US and would otherwise never see the other country pages. The logo returns visitors to their country home, and the language switch (EN · AR · TR) keeps the page and the country (`/en/uk/` ↔ `/tr/uk/`). `index.html` preloads the same country's hero photograph.
- **Country accents:** the brand palette (emerald and gold, from the logo) is the same everywhere. Each jurisdiction adds one accent colour (`accent` in `config.js`): Saudi Arabia emerald, the US slate blue, the UK royal blue, Türkiye tulip coral, Pakistan leaf green and the BVI ocean teal. It appears on the hero's country tabs and eyebrow rule (following the photograph on screen), on jurisdiction page heroes and on the jurisdiction cards. Flag palettes are avoided because they could suggest a government affiliation.
- **Türkiye (added 2 December 2026):** the sixth jurisdiction, with a page in all three languages, a hero scene (Galata Tower, Pexels 18656142, graded to the brand like the others), a country home, menu entries and authorities. Its agencies (MERSİS, GİB, SGK) show as wordmarks because no logo files were added.
- **HTTP status:** unknown `/en/…` and `/ar/…` URLs return a real 404, and HTML is served `no-cache` so releases reach browsers immediately (`deploy/hostinger-release.sh`). The 404 page carries `noindex` with no canonical or hreflang.

### Indexing controls

- Sitemap generation now defaults to the verified BizPath origin and includes all 140 localized URLs.
- Removed artificial build-date `<lastmod>` values.
- Expanded `robots.txt` exclusions for authentication, API, dashboard, BSC/KPI, apps, UI kit, ecommerce, profile, role and permission routes.
- Added short cache rules for sitemap/robots, no-cache HTML, and retained immutable caching for hashed/static assets.

### Contact identity and local trust

- Added `hello@bizpath.org` to the contact page, footer, mailto links, static HTML and Organization schema.
- Updated privacy and terms contact copy in both languages.
- Updated Laravel mail defaults and the enquiry notification example destination to the official email.
- Preserved the existing verified business name, address, phone and social URLs; no new business claim or location was invented.

### Analytics and conversions

- Added optional environment variables for GTM and GA4. No fictional ID is hardcoded.
- Implemented basic consent mode: Google scripts do not load and no data is sent before explicit acceptance. This matches Google's definition of basic consent mode: [Set up consent mode](https://support.google.com/analytics/answer/14009635).
- Added a bilingual privacy-choice banner and persistent settings control.
- Added events for:
  - `page_view`
  - `generate_lead` after a successful consultation request
  - `whatsapp_click`
  - `phone_click`
  - `email_click`
- Updated both privacy-policy versions to explain the optional analytics behavior and stored preference.

### Structured data

- Consolidated the entity as `Organization` + `ProfessionalService` with the verified legal name, address, phone, email, logo and social profiles.
- Organization URL now points to the stable root entity rather than whichever language page is open.
- Preserved visible-content-matched Service, BreadcrumbList, FAQPage, Article and NewsArticle graph nodes.
- Added secure social-image and image-alt metadata.
- Avoided review, rating, credential and unsupported LocalBusiness claims. This follows Google's rule that structured data must describe visible page content and use applicable types: [structured data guidelines](https://developers.google.com/search/docs/appearance/structured-data/sd-policies).

### Answer-engine and generative-engine optimization (AEO/GEO), 2 December 2026

Goal: make BizPath the source that Google AI Overviews, ChatGPT search, Copilot, Perplexity, Claude and Gemini read, quote and link to when someone asks how to set up a company in one of the six countries.

- **AI crawlers welcomed by name** in `robots.txt`. These are the crawlers that answer engines search, fetch and train with: OpenAI (OAI-SearchBot, ChatGPT-User, GPTBot), Anthropic (Claude-SearchBot, Claude-User, ClaudeBot, anthropic-ai), Perplexity, Google-Extended (Gemini SGE), Applebot, Bing/Copilot, Meta AI, Amazon, DuckDuckGo, Mistral, Common Crawl, ByteDance (Bytespider), Allen AI (AI2Bot), Diffbot, You.com (YouBot) and Cohere. Private paths stay blocked for every one of them (`scripts/site-discovery.mjs`, `AI_CRAWLERS`).
- **`/llms.txt` and `/llms-full.txt`** ([llmstxt.org](https://llmstxt.org)), generated at build time from the same content files as the pages, so they cannot drift from the site.
  - `llms.txt` is a one-line-per-page map of the countries, services, Saudi guides, articles, FAQ, social profiles and the other languages.
  - `llms-full.txt` (~140 KB) is the complete English reference text with a generation date header and a social profiles section, so assistants cite the right page and can link to BizPath's social presence.
- **Answer-first home pages.** `/en/`, `/ar/` and `/tr/` now show a visible FAQ of the six most-asked questions. Each country home (`/en/sa/` …) answers that country's own questions instead. Both are marked up as FAQPage (`HomeFaq.vue`, `homeFaqs()` in `config.js`). Question-and-answer pairs are the format answer engines lift most directly.
- **More of the content in the pre-rendered HTML.** This is the HTML that AI crawlers read, since most of them do not run JavaScript. It now includes jurisdiction "Things to consider", service "Good to know" notes and the home and country-home FAQs. Service how-it-works steps each carry an `id="step-N"` anchor matching the HowTo schema's step URLs.
- **Entity signals.**
  - `Organization` declares `knowsAbout`, covering every live service and every country formation topic in the page's language.
  - It declares `knowsLanguage`, and `contactPoint.availableLanguage` lists English, Arabic and Turkish.
  - `Organization` now also exposes `hasOfferCatalog`, listing all 22 live services as schema.org `Offer`→`Service` items so AI engines can enumerate the full service catalog from structured data.
  - Every WebPage carries `author` and `publisher` pointing to the Organization node (E-E-A-T signal).
  - `SpeakableSpecification` covers the H1, the lead paragraph and FAQ answer paragraphs (`.bp-faq__a p`) so voice assistants can read them aloud.
- **Page-type accuracy.** The contact page's WebPage node uses `@type: ContactPage`; the about and why-BizPath pages use `@type: AboutPage`. Service and jurisdiction pages use `@type: WebPage` with a co-resident `Service` node.
- **HowTo schema** on every live service page. The service's process steps (title + text) are exposed as `HowToStep` items, each linked to its `#step-N` anchor in the HTML. This enables voice AI and Google AI Overviews to answer "how do I set up a company in X?" step by step.
- **`potentialAction: ReserveAction`** on every Service and jurisdiction schema node, pointing to the contact/consultation page in the page's language. AI booking assistants use this to surface the consultation action directly in search results.
- **Article metadata.** News and resource article pages carry `article:published_time`, `article:modified_time`, `article:author` and `article:section` Open Graph tags. `datePublished` and `dateModified` are also set on the WebPage node.
- **`twitter:site`** handle (`@bizpathorg`) added to every page's social card metadata.
- **IndexNow.** The key file is `/2aeaca9ed8cabe7afe3d4ebeb82c9b43.txt`. After every deploy, `deploy/hostinger-release.sh` submits every sitemap URL to IndexNow, which reaches Bing, Yandex, Seznam and Naver. Bing's index also feeds ChatGPT search and Copilot, so changes reach them within hours instead of weeks. A failed ping never fails the deploy.
- **Validator** (`npm run validate:seo`) now checks:
  - `author` and `publisher` on every WebPage node.
  - `hasOfferCatalog` on the Organization node.
  - `ContactPage`/`AboutPage` `@type` on the matching pages.
  - `HowTo` schema and `id="step-1"` HTML anchors on service pages.
  - `@id` and `potentialAction` on Service nodes.
  - `article:published_time` and `article:section` OG tags on article/news pages.
  - `twitter:site` handle on every page.
  - Every AI crawler allowed with private paths blocked.
  - `llms.txt` and `llms-full.txt` exist and link only to real pages.

### Quality controls

- Added `npm run validate:seo`, which checks all 140 route files for:
  - unique titles and descriptions per language;
  - exact canonical URLs;
  - index directives;
  - crawlable H1 content;
  - reciprocal English and Arabic hreflang;
  - valid JSON-LD;
  - complete sitemap coverage;
  - robots sitemap declaration;
  - generated 404 output.
- Added a working ESLint configuration and a focused `npm run lint:site` command for the public website and SEO build tooling.

## Keyword-to-page map

No search-volume or keyword-difficulty numbers are claimed. Validate prioritization with Search Console, Keyword Planner or a subscribed research platform after data is available.

| Search intent / primary keyword theme | English landing page | Arabic equivalent | Cannibalization boundary |
|---|---|---|---|
| International business setup / international company formation | `/en/services/company-formation` | `/ar/services/company-formation` | Generic formation service; country pages own geographic queries |
| Business setup in Saudi Arabia / company formation in Saudi Arabia | `/en/jurisdictions/saudi-arabia` | `/ar/jurisdictions/saudi-arabia` | Main Saudi commercial landing page |
| تأسيس الشركات في السعودية / تأسيس شركة للأجانب في السعودية | `/ar/jurisdictions/saudi-arabia` | `/en/jurisdictions/saudi-arabia` | Arabic intent maps to localized Saudi page, not a duplicate new page |
| MISA licence / Saudi investment licence | `/en/jurisdictions/saudi-arabia/misa-licence` | Arabic reciprocal route | Licence-specific informational intent |
| Saudi services licence / trading licence / manufacturing licence | Respective Saudi guide routes | Arabic reciprocal routes | Each guide owns one licence/entity intent |
| MISA eligibility | `/en/jurisdictions/saudi-arabia/eligibility-check` | Arabic reciprocal route | Interactive assessment intent |
| US LLC formation / company formation in USA | `/en/jurisdictions/united-states` | Arabic reciprocal route | US geographic formation intent |
| UK company registration | `/en/jurisdictions/united-kingdom` | Arabic reciprocal route | UK geographic registration intent |
| Pakistan company registration | `/en/jurisdictions/pakistan` | Arabic reciprocal route | Pakistan geographic registration intent |
| BVI company formation | `/en/jurisdictions/british-virgin-islands` | Arabic reciprocal route | BVI holding/formation intent |
| Business licences and registrations | `/en/services/licences-registrations` | Arabic reciprocal route | Cross-jurisdiction operational service |
| Business banking / corporate bank account setup | `/en/services/banking-payments` | Arabic reciprocal route | Service page owns commercial lead intent; Saudi resource owns informational Saudi banking query |
| Corporate structuring / shareholder agreements | `/en/services/corporate-structuring` | Arabic reciprocal route | Structure and governance lead intent |
| Corporate legal support / due diligence | `/en/services/legal-support` | Arabic reciprocal route | Legal-support lead intent |
| IPO readiness / business process development | `/en/services/process-ipo-readiness` | Arabic reciprocal route | Growth-readiness lead intent |
| Saudi foreign ownership | `/en/resources/foreign-ownership-saudi-arabia` | Arabic reciprocal route | Educational ownership intent; links to Saudi lead page |
| Saudi commercial registration, GOSI, Nitaqat, zakat and VAT | Respective `/resources/...` routes | Arabic reciprocal routes | One focused educational article per topic |
| Regulatory and market changes | `/en/news` and individual news routes | Arabic reciprocal routes | Time-sensitive news, distinct from evergreen resources |

Every remaining service route targets its exact service name plus relevant jurisdiction context. Avoid creating city or industry pages until there is enough unique, verified content and genuine service demand to prevent doorway-page patterns.

## Files created

- `SEO_REPORT.md`
- `SEO_CHECKLIST.md`
- `frontend/.eslintrc.cjs`
- `frontend/scripts/generate-static-site.mjs`
- `frontend/scripts/validate-seo.mjs`
- `frontend/src/site/analytics.js`
- `frontend/src/site/components/BpAnalyticsConsent.vue`

## Principal files modified

- `frontend/index.html`
- `frontend/package.json`
- `frontend/postcss.config.js`
- `frontend/vite.config.mjs`
- `frontend/docker/nginx.conf`
- `frontend/.env.example`
- `frontend/src/site/config.js`
- `frontend/src/site/seo.js`
- `frontend/src/site/main.js`
- `frontend/src/site/SiteApp.vue`
- `frontend/src/site/components/BpInquiryForm.vue`
- `frontend/src/site/content/en.js`
- `frontend/src/site/content/ar.js`
- `backend/.env.example`
- `backend/config/mail.php`

The production build also regenerates `frontend/dist`, including the localized route directories, `sitemap.xml`, `robots.txt` and `404.html`.

## Validation results

| Check | Result |
|---|---|
| Production frontend build | Passed; 3,543 modules transformed |
| Static localized route generation | Passed; 140 route files + 404 |
| Automated SEO validation | Passed for titles, descriptions, canonicals, hreflang, JSON-LD, sitemap, robots and 404 |
| Public-site/tooling lint | Passed with zero warnings/errors |
| Laravel test suite | Passed; 10 tests, 42 assertions |
| Inquiry-specific tests | Passed; 8 tests, 40 assertions |
| Generated English homepage HTML | 21,539 bytes / 5,710 bytes gzip |
| Generated English contact HTML | 21,263 bytes / 5,723 bytes gzip |
| Sitemap | 58,209 bytes / 2,412 bytes gzip |

The full legacy frontend lint still reports pre-existing portal/demo issues (duplicate translation/store keys, undefined variables and unused template variables). They are outside the public SEO surface and were not modified as part of this implementation.

## Performance and Core Web Vitals

### Implemented or already present

- Static initial page content removes the search crawler's render dependency.
- Route-level JavaScript splitting and language/content chunking remain in place.
- Hero preloads, responsive WebP source sets, explicit image dimensions, lazy loading and local font preloads remain in place.
- Public and portal surfaces continue loading as separate dynamic bundles.
- Hashed assets retain long immutable caching; HTML is not cached as immutable.

### Measurement limitations

No valid before/after Lighthouse or field Core Web Vitals result is claimed. The sandbox could not bind a local preview port, and production field data requires a deployed origin with real traffic. The build reports large portal-only chunks (`exceljs`, PDF tooling and the portal entry); confirm through a production network trace that these do not load on `/en` or `/ar`.

After deployment, record mobile and desktop Lighthouse runs for the homepage, Saudi jurisdiction page, a service detail, an article and contact page. Then monitor CrUX/Search Console for LCP ≤ 2.5 s, INP ≤ 200 ms and CLS ≤ 0.1 at the 75th percentile.

## Manual production configuration

1. Deploy through the supplied Nginx config, or reproduce its static-route and 404 behavior on the actual host. Vite preview alone does not validate production HTTP status handling.
2. Set `VITE_SITE_URL=https://bizpath.org` and the production API URL in the build environment.
3. Configure SMTP/provider secrets. Keep `MAIL_FROM_ADDRESS=hello@bizpath.org` and `INQUIRY_NOTIFY_EMAIL=hello@bizpath.org` unless operations requires a separate internal recipient.
4. Configure SPF, DKIM and DMARC for `bizpath.org`; verify the From address with the mail provider.
5. Add the real GTM container or GA4 measurement ID only after the account is created. Test the consent and events with Tag Assistant and DebugView.
6. Obtain legal/privacy review for the consent language in the markets served. For stricter requirements, replace the lightweight banner with an approved CMP.
7. Verify the domain in Google Search Console and Bing Webmaster Tools, submit `https://bizpath.org/sitemap.xml`, and inspect representative English/Arabic URLs.
8. Connect GA4/Search Console and mark `generate_lead` as a key event if appropriate.
9. Create or connect a Google Business Profile only if BizPath is eligible and the displayed business details accurately match a real customer-facing location/service-area setup.
10. Validate JSON-LD with Google's Rich Results Test and Schema.org validator after deployment.
11. Confirm every listed social profile is controlled by BizPath.
12. Run a production crawler for broken internal/external links and redirects. External regulatory sources change and cannot be guaranteed at build time.

## Remaining opportunities

- Add named, verified author profiles and review dates to evergreen resources once actual authorship/review ownership is established. Expose them as `Person` schema nodes linked from `Article.author`.
- Add genuine team profiles, credentials, client cases and testimonials only after approval and evidence are available.
- Introduce CMS/editorial workflow if publication frequency grows; keep slugs, canonical URLs and update dates stable.
- Add redirects when any existing path changes. The current implementation intentionally avoids speculative redirects.
- Expand commercial pages only from Search Console demand and sales evidence, with substantial unique content.
- Run a privacy/security review before enabling third-party analytics or advertising tags.
- Add `SearchAction` to `WebSite` schema once a public site-search endpoint exists.
- Add `VideoObject` schema if video content is published.

## 30/60/90-day roadmap

### First 30 days — launch and verify

- Deploy, confirm real 200/404/redirect status codes, and inspect rendered/static HTML.
- Submit sitemap to Google and Bing; verify indexing of representative English and Arabic pages.
- Configure mail authentication and test real consultation delivery/reply behavior.
- Configure consent-reviewed analytics and validate all five event types.
- Capture Lighthouse and PageSpeed baselines for the five page templates.
- Fix any production-only broken links, mixed content, canonical or hreflang issues.

### Days 31–60 — measure and strengthen trust

- Review Search Console queries by country, language and page; refine titles/introductions where impressions do not produce qualified clicks.
- Add verified team/author/reviewer information and editorial review dates.
- Publish two to four high-quality resources based on actual sales questions and query data.
- Build contextual internal links from new resources to one primary service/jurisdiction page.
- Review enquiry quality by landing page and improve CTAs without creating duplicate landing pages.
- Address measured LCP/INP/CLS bottlenecks, especially third-party scripts and oversized images.

### Days 61–90 — authority and scalable growth

- Build a quarterly editorial calendar around proven Saudi formation, compliance and international expansion demand.
- Seek relevant, legitimate citations/links from partners, chambers, professional directories and authored contributions.
- Evaluate industry pages only where BizPath has real expertise, proof and enough unique content.
- Compare English/Arabic coverage and conversion quality; localize successful content rather than translating mechanically.
- Review news freshness and archive/redirect any story that no longer provides accurate value.
- Repeat the technical crawl, structured-data validation and Core Web Vitals review.

## Ongoing checklist

The operational checklist is maintained separately in `SEO_CHECKLIST.md` so it can be used during every release and content update.

