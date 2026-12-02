# BizPath ongoing SEO checklist

## P0 — every production release

- [ ] Run `npm run build` in `frontend`.
- [ ] Run `npm run lint:site`.
- [ ] Run `npm run validate:seo` after the build.
- [ ] Run the Laravel test suite with a valid test `APP_KEY`.
- [ ] Confirm no secrets or SMTP credentials were committed, and verify the public analytics IDs.
- [ ] Confirm `VITE_SITE_URL` is `https://bizpath.org` in production.
- [ ] Test equivalent English, Arabic, and Turkish URLs for HTTP 200 and an unknown localized URL for HTTP 404.
- [ ] Check canonical and reciprocal hreflang in the raw HTML response, not only the rendered DOM.
- [ ] Confirm that `robots.txt`, `sitemap.xml`, `sitemap-en.xml`, `sitemap-ar.xml`, and `sitemap-tr.xml` return HTTP 200 and reference the production origin.
- [ ] Submit the sitemap index in Search Console and check that it reads all three child sitemaps.
- [ ] Confirm the host and CDN allow OAI-SearchBot on public URLs and that portal routes stay excluded from crawling.
- [ ] Submit a real test enquiry and verify database storage, notification delivery and Reply-To behavior.

## P0 — every new or changed public page

- [ ] Give the page one distinct search intent and primary topic.
- [ ] Add complete, naturally localized English, Arabic, and Turkish content before adding its slug to `SITE_PATHS`.
- [ ] Write a unique title, meta description, H1 and useful opening answer.
- [ ] Add the route to navigation/internal links where appropriate.
- [ ] Use one canonical URL and reciprocal `en`, `ar`, `tr`, and `x-default` references. Country home pages also have language-region alternates.
- [ ] Check that question headings, direct answers, and article sources are available in raw HTML and that structured data matches the page.
- [ ] Add descriptive alternatives for informative images; use empty alternatives for decorative images.
- [ ] Set explicit image dimensions and responsive sources.
- [ ] Link to the primary service/jurisdiction page and at least one useful related page.
- [ ] Confirm no duplicate/thin doorway page was created.

## P1 — weekly

- [ ] Review consultation delivery failures and spam/rate-limit logs.
- [ ] Check Search Console indexing, enhancement and manual-action/security reports.
- [ ] Review newly broken internal/external links in current news and regulatory sources.
- [ ] Check analytics events only if consented analytics is enabled.
- [ ] Review new search queries for mismatched intent or cannibalization.

## P1 — monthly

- [ ] Review Core Web Vitals and mobile usability by template.
- [ ] Refresh time-sensitive legal/regulatory/news content and show genuine update dates.
- [ ] Recheck company name, address, phone, email and social-profile consistency.
- [ ] Review top landing pages by qualified leads, not traffic alone.
- [ ] Add contextual links from new content to existing commercial pages.
- [ ] Validate a sample of JSON-LD with Google's Rich Results Test.
- [ ] Compare the count in each language sitemap with the current public route list. Each starts with 77 URLs, including six country home pages.
- [ ] Review Search Console impressions and clicks by country, query, and language URL. Compare qualified enquiries and ChatGPT referrals over the same period.

## P2 — quarterly

- [ ] Run a full production crawl for status codes, redirect chains, canonicals, hreflang, titles, descriptions and orphan pages.
- [ ] Re-run mobile/desktop Lighthouse on home, jurisdiction, service, article and contact templates.
- [ ] Review keyword-to-page mapping and consolidate pages competing for the same intent.
- [ ] Audit authorship, reviewer ownership, credentials and source quality.
- [ ] Review privacy/consent behavior and third-party tags with legal/technical owners.
- [ ] Confirm SPF, DKIM and DMARC remain valid.
- [ ] Remove or redirect stale content only after checking traffic, links and business value.
- [ ] Update the 90-day content plan from Search Console and sales-team evidence.

## Never do

- [ ] Do not invent ratings, testimonials, offices, credentials, authors, search volume or keyword difficulty.
- [ ] Do not publish mass-generated city/industry pages without substantial unique value.
- [ ] Do not add a URL to the sitemap until it is canonical, indexable, localized and useful.
- [ ] Do not change an established URL without a tested permanent redirect and updated internal links.
- [ ] Do not load analytics or advertising tags before the required visitor consent.
