# BizPath SEO implementation report

**Audit and implementation dates:** 1–2 December 2026

**Production origin:** `https://bizpath.org`

**Languages:** English (`/en`) and Arabic (`/ar`)

**Official email:** `hello@bizpath.org`

## Executive summary

BizPath already had unusually strong localized service, jurisdiction, guide, resource and news content, plus responsive imagery, local fonts, semantic headings, an accessible enquiry flow, client-side metadata and JSON-LD. The largest technical weakness was that public pages were still delivered as a generic Vue application shell: their unique copy, canonical URL and metadata appeared only after JavaScript ran.

The production build generates **140 localized HTML pages** (70 English and 70 Arabic) with reciprocal hreflang, canonical URLs, visible headings, localized internal links, social metadata and JSON-LD. Key service copy, article sections and FAQs also appear in the initial HTML. Vue still provides full styled pages and interactions. The Hostinger configuration returns HTTP 404 for missing localized URLs and issues permanent redirects for legacy market aliases and duplicate paths.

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
- Generated `404.html` and configured missing localized paths to return HTTP 404 on Hostinger.
- Added a server-side `X-Robots-Tag: noindex, nofollow` on Hostinger portal routes.
- Kept market-prefixed URLs out of the sitemap. A homepage alias passes its market choice to the corresponding language homepage, where the clean language URL remains canonical.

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

- Moved the existing GTM and Clarity IDs out of the page HTML and into the production build configuration. Direct GA4 is also supported when GTM is unset.
- Google and Clarity scripts load only after opt-in. Advertising consent stays denied. On revocation, both vendor APIs receive the updated choice and the page reloads without their scripts. [Google consent mode](https://support.google.com/analytics/answer/14009635), [Microsoft Clarity Consent API](https://learn.microsoft.com/en-gb/clarity/setup-and-installation/clarity-consent-api-v2).
- Added a bilingual privacy-choice banner and persistent settings control.
- Added events for:
  - `page_view`
  - `generate_lead` after a successful consultation request
  - `whatsapp_click`
  - `phone_click`
  - `email_click`
  - `consultation_click`
- Updated both privacy-policy versions to explain the optional analytics behavior and stored preference.

### Structured data

- Consolidated the entity as `Organization` + `ProfessionalService` with the verified legal name, address, phone, email, logo and social profiles.
- Organization URL now points to the stable root entity rather than whichever language page is open.
- Preserved visible-content-matched Service, BreadcrumbList, FAQPage, Article and NewsArticle graph nodes.
- Added secure social-image and image-alt metadata.
- Avoided review, rating, credential and unsupported LocalBusiness claims. This follows Google's rule that structured data must describe visible page content and use applicable types: [structured data guidelines](https://developers.google.com/search/docs/appearance/structured-data/sd-policies).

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
- `deploy/hostinger-web.htaccess`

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
- `deploy/package.sh`, `deploy/hostinger-release.sh` and `.github/workflows/deploy.yml`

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
| Local Apache release-layout smoke test | Passed. Canonical English and Arabic contact pages returned HTTP 200, a missing Arabic page returned 404, duplicate URLs and market aliases returned 301, and the portal returned its noindex header. |
| Chrome mobile smoke test | Passed at 390 px. Verified Arabic RTL, official email links, viewport fit, analytics consent and US market selection. Analytics vendor requests were intercepted locally. |
| Sitemap XML syntax | Passed with `xmllint` |

The full legacy frontend lint still reports pre-existing portal/demo issues (duplicate translation/store keys, undefined variables and unused template variables). They are outside the public SEO surface and were not modified as part of this implementation.

## Performance and Core Web Vitals

### Implemented or already present

- Static initial page content removes the search crawler's render dependency.
- Route-level JavaScript splitting and language/content chunking remain in place.
- Hero preloads, responsive WebP source sets, explicit image dimensions, lazy loading and local font preloads remain in place.
- Public and portal surfaces continue loading as separate dynamic bundles.
- Hashed assets retain long immutable caching; HTML is not cached as immutable.

### Measurement limitations

Before/after Lighthouse scores and production field Core Web Vitals remain unmeasured. The build reports large portal chunks including `exceljs` and the portal entry. Confirm public bundle isolation in a production network trace.

After deployment, record mobile and desktop Lighthouse runs for the homepage, Saudi jurisdiction page, a service detail, an article and contact page. Then monitor CrUX/Search Console for LCP ≤ 2.5 s, INP ≤ 200 ms and CLS ≤ 0.1 at the 75th percentile.

## Manual production configuration

1. Deploy through the Hostinger workflow. The release package bundles Apache rewrite rules, and the workflow checks the new public URLs before accepting the release.
2. Set `VITE_SITE_URL=https://bizpath.org` and the production API URL in the build environment.
3. Configure SMTP/provider secrets. Keep `MAIL_FROM_ADDRESS=hello@bizpath.org` and `INQUIRY_NOTIFY_EMAIL=hello@bizpath.org` unless operations requires a separate internal recipient.
4. Configure SPF, DKIM and DMARC for `bizpath.org`; verify the From address with the mail provider.
5. Check the configured GTM container and Clarity project. Remove duplicate tags from GTM if they load Clarity or fire extra page views. Verify the consent and events with Tag Assistant and DebugView.
6. Obtain legal/privacy review for the consent language in the markets served. For stricter requirements, replace the lightweight banner with an approved CMP.
7. Verify the domain in Google Search Console and Bing Webmaster Tools, submit `https://bizpath.org/sitemap.xml`, and inspect representative English/Arabic URLs.
8. Connect GA4/Search Console and mark `generate_lead` as a key event if appropriate.
9. Create or connect a Google Business Profile only if BizPath is eligible and the displayed business details accurately match a real customer-facing location/service-area setup.
10. Validate JSON-LD with Google's Rich Results Test and Schema.org validator after deployment.
11. Confirm every listed social profile is controlled by BizPath.
12. Run a production crawler for broken internal/external links and redirects. External regulatory sources change and cannot be guaranteed at build time.

## Remaining opportunities

- Add named, verified author profiles and review dates to evergreen resources once actual authorship/review ownership is established.
- Add genuine team profiles, credentials, client cases and testimonials only after approval and evidence are available.
- Introduce CMS/editorial workflow if publication frequency grows; keep slugs, canonical URLs and update dates stable.
- Add redirects when established URLs change and check existing redirects for chains after each release.
- Expand commercial pages only from Search Console demand and sales evidence, with substantial unique content.
- `llms.txt` was not added: it is optional and is not an established ranking requirement. Re-evaluate if major AI search platforms publish a stable standard with measurable benefit.
- Run a privacy/security review before enabling third-party analytics or advertising tags.

## 30/60/90-day roadmap

### First 30 days — launch and verify

- Deploy, confirm real 200/404/redirect status codes, and inspect rendered/static HTML.
- Submit sitemap to Google and Bing; verify indexing of representative English and Arabic pages.
- Configure mail authentication and test real consultation delivery/reply behavior.
- Validate all six analytics events and the consent behavior with the production containers.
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

