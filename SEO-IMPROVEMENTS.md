# SEO Improvements for RemplacementChauffeEau.ca

## Overview
The public site helps Greater Montreal homeowners compare up to 3 free quotes
for residential electric water heater installation, replacement or repair,
depending on installer availability.
Public installation rates are not displayed. The lead handler and email pricing
are separate from the public page content.

## Local verification

Use Node 22 and the existing Bun lockfile. For local rendering only, the Resend
client needs a nonempty key at initialization; the dummy value below cannot
deliver quotes. Do not submit a real lead during smoke tests.

```sh
bun install --frozen-lockfile
export RESEND_API_KEY=re_local_build_only
npm run build
npx tsc --noEmit
npm run start -- -H 127.0.0.1 -p 4286
```

In another terminal run `node --test tests/*.mjs`. Set `TEST_ORIGIN` if
using another local server. The tests read the
sitemap and public HTML, not Google’s index. Use Search Console to check actual
indexing and non-brand clicks after release.

## What Was Done

### 1. Robots.txt Implementation (`app/robots.ts`)
- Created dynamic robots.txt file
- Allows all search engines to crawl the site
- Disallows API crawling. `/merci` and `/en/thank-you` remain crawlable so crawlers see `noindex`.
- Explicitly defines sitemap location
- Sets host directive for canonical domain

### 2. Enhanced Metadata (All Pages)
#### Layout-Level Improvements:
- The URL determines the language, including in the initial HTML. The original
  French pages have English equivalents under `/en`. Old cookies are ignored.
- Each indexable page has a self-referencing canonical and reciprocal `fr-CA`
  and `en-CA` alternates. The language links go to the matching page.
- Improved meta descriptions with clear value propositions
- Added Open Graph tags for social sharing
- Implemented Twitter Card tags
- Added proper icons and favicon support
- Configured viewport and theme colors

#### Homepage (`components/home-page.tsx`):
- Specific page metadata with canonical URL
- JSON-LD structured data (WebSite schema)
- Shared model comparison and official RBQ and CMMTQ verification links
- Link to the comparison checklist beside the questions about extra labour and disposal

#### City Pages (`components/city-page.tsx`):
- Dynamic metadata generation per city
- Canonical URLs for each city page
- City-specific JSON-LD (Service + Organization schema)
- Localized Open Graph title and description with the shared site image
- Internal linking grid to other cities

#### Other Pages:
- FAQ: tank age and leaks, insurance notices, condo access and partner verification
- `/comment-ca-marche` and `/en/how-it-works`: how matching works and what to
  confirm in writing about extra time, old tank removal, repairs and warranties
- Partners page: B2B-focused keywords
- Installation page: Technical keywords

### 3. Structured Data (JSON-LD)
#### Homepage:
- WebSite schema
- Organization schema for the platform, not a local plumber
- Service describes matching, not a free installation. No unsupported ratings,
  opening hours, placeholder phone number or internal site search.

#### City Pages:
- Service schema per city
- Organization schema
- Area served and URL tied to the location
- The visible navigation trail and `BreadcrumbList` use the same entries.
  Only cities with a real regional hub have an intermediate link. The comparison
  guide has a two-level trail in each language.

### 4. URL Structure
- Clean, keyword-rich URLs (e.g., `/laval`, `/montreal`)
- No unnecessary parameters
- Proper canonical tags pointing to www version
- Absolute URLs in metadata and schema; relative links for navigation

### 5. Sitemap (`app/sitemap.ts`)
- Automatically generated XML sitemap
- Homepage, comparison guide, repair-or-replace helper, FAQ, partner program and components guide
- Includes all 15 service areas in each language, for 40 URLs in total
- No synthetic modification dates

### 6. Internal Linking
- Crawlable city links with automatic directory prefetches disabled
- Footer links to all major sections
- Links to the quote form, installer checks and product comparison
- Five regional groups on the homepage and local pages, with the current area
  indicated rather than linked to itself. All 15 existing area URLs are retained.
- The same groups populate the quote form. A landing page preselects its area;
  the homeowner can change it. City values sent to the handler stay in French.

### 7. Mobile Optimization
- Responsive meta viewport at normal scale and a single preloaded Geist font
- Mobile-first CSS approach
- Touch-friendly form elements
- Verify real-user load times in Search Console

### 8. Image Optimization
- Responsive WebP hero at 448 or 896 pixels, with high fetch priority on
  desktop. Below the desktop breakpoint an inline placeholder avoids the transfer.
- Presized WebP product thumbnails with explicit dimensions

### 9. Lead measurement
- The form triggers the Google Ads conversion after an HTTP success with
  `success: true`. A callback or a short timeout opens the localized confirmation
  page. Loading that page directly or refreshing it does not fire the event.
- This measures an accepted request, not email delivery or a booked job.
  Do not use page views of `/merci` or `/en/thank-you` as extra conversions.
- For browser checks, intercept the lead API and stub analytics. Verify an error
  leaves the form retryable and that a successful retry triggers one event.

### 10. Follow-up promises
- Contact within 24 hours by phone or email is guaranteed after a request.
  That promise appears on landings, the guide, FAQ, thank-you pages and the
  confirmation email. It does not mean quotes or a visit arrive within 24 hours.
- Confirmation email keeps a bilingual recap and removes the buy-vs-rent upsell.
- FAQ chat answers residential electric questions in French, escalates active
  leaks to emergency plumbing and does not present the platform as an installer.
- Réparation leads receive admin alert + confirmation only. The delayed flat
  tank “SOUMISSION OFFICIELLE” ($1,399 / $1,499) is for installation and
  replacement, not repair.
- FAQ routes publish FAQPage JSON-LD for the main AEO questions (contact timing,
  up to 3 quotes, verification, fixed price / haul-away).

## After release

### 1. Submit to Google Search Console
```
1. Go to https://search.google.com/search-console
2. Add property: www.remplacementchauffeeau.ca
3. Verify ownership (DNS or HTML file)
4. Submit sitemap: https://www.remplacementchauffeeau.ca/sitemap.xml
5. Request indexing for key pages
```

### 2. Google Business Profile
- Do not create profiles for the matching platform or its service areas.
  [Google excludes lead generation companies](https://support.google.com/business/answer/13763036?hl=en).
  Eligible installers manage their own profiles.

### 3. Measure organic results
- Inspect a French and English pair such as `/laval` and `/en/laval`.
  Compare the declared and Google-selected canonical on each page.
- Track indexed URLs, impressions and clicks by language, city and non-brand query.
  Measure completed quote requests separately. A passing build does not imply
  Google has indexed or ranked the pages.

## Maintaining routes
- `app/(fr)/` and `app/en/` provide the two language-specific root layouts
  and page entries. Site-wide settings live in `app/site-layout.tsx`.
- Add a location in `lib/city-data.ts` with copy in both languages and place
  its slug in `lib/service-areas.ts`. Update the expected groups in `tests/seo.mjs`.
  A regional heading should link only when there is an actual hub page.
- For a new non-city page, add both route entries, map any translated slug
  in `lib/locale.ts`, and update `app/sitemap.ts` and `tests/seo.mjs`.
  `/reparer-ou-remplacer` and `/en/repair-or-replace` sort a repair or
  replacement request; they do not diagnose the tank. Under the helper,
  the page explains tank age from about 8 years, tank warranties of 6, 8
  or 10 years, extended labour coverage, and the difference between water
  that turns cold and no hot water at all.
  Use `pageMetadata` for alternates and `localizedPath` for internal links.
