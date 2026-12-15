# SEO Improvements for RemplacementChauffeEau.ca

## Overview
The public site helps homeowners request a quote and find a water heater installer.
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

In another terminal run `node --test tests/seo.mjs`. The tests read the
sitemap and public HTML, not Google’s index. Use Search Console to check actual
indexing and non-brand clicks after release.

## What Was Done

### 1. Robots.txt Implementation (`app/robots.ts`)
- Created dynamic robots.txt file
- Allows all search engines to crawl the site
- Disallows API crawling. `/merci` remains crawlable so crawlers see `noindex`.
- Explicitly defines sitemap location
- Sets host directive for canonical domain

### 2. Enhanced Metadata (All Pages)
#### Layout-Level Improvements:
- Shared French metadata for the default pages. The English preference uses
  a cookie. Add reciprocal hreflang only when distinct language URLs exist.
- Improved meta descriptions with clear value propositions
- Added Open Graph tags for social sharing
- Implemented Twitter Card tags
- Added proper icons and favicon support
- Configured viewport and theme colors

#### Homepage (`app/page.tsx`):
- Specific page metadata with canonical URL
- JSON-LD structured data (WebSite schema)
- Shared model comparison and official RBQ and CMMTQ verification links
- Deferred image loading and high priority for the visible desktop hero
- Proper alt text with location keywords

#### City Pages (`app/[city]/page.tsx`):
- Dynamic metadata generation per city
- Canonical URLs for each city page
- City-specific JSON-LD (Service + Organization schema)
- Open Graph images with city-specific alt text
- Internal linking grid to other cities

#### Other Pages:
- FAQ page: SEO-optimized metadata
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

### 4. URL Structure
- Clean, keyword-rich URLs (e.g., `/laval`, `/montreal`)
- No unnecessary parameters
- Proper canonical tags pointing to www version
- Absolute URLs throughout

### 5. Sitemap (`app/sitemap.ts`)
- Automatically generated XML sitemap
- Homepage, FAQ, partner program and components guide
- Includes all 15 city landing pages
- No synthetic modification dates

### 6. Internal Linking
- Cross-linking between city pages
- Footer links to all major sections
- Links to the quote form, installer checks and product comparison
- "Other cities" grid on each city page

### 7. Mobile Optimization
- Responsive meta viewport
- Mobile-first CSS approach
- Touch-friendly form elements
- Verify real-user load times in Search Console

### 8. Image Optimization
- Descriptive alt text with keywords
- Proper loading attributes (eager/lazy)
- fetchPriority="high" for hero images
- Presized WebP product thumbnails with explicit dimensions

## Expected Results

### For Organic Search:
1. **Better crawlability**: Robots.txt and sitemap help Google understand site structure
2. **Structured data**: Identify the quote platform consistently
3. **Local SEO**: City-specific pages target local searches
4. **Internal link juice**: Cross-linking boosts page authority

### For Google Ads:
1. **Higher Quality Score**: Well-structured pages with relevant content
2. **Better landing page experience**: Fast loading, mobile-optimized
3. **Ad relevance**: Keywords in metadata match ad copy
4. **Lower CPC**: Higher quality score = lower cost per click

## Next Steps to Get Impressions

### 1. Submit to Google Search Console
```
1. Go to https://search.google.com/search-console
2. Add property: www.remplacementchauffeeau.ca
3. Verify ownership (DNS or HTML file)
4. Submit sitemap: https://www.remplacementchauffeeau.ca/sitemap.xml
5. Request indexing for key pages
```

### 2. Google Ads Setup
- **Create campaigns** targeting your keywords:
  - "remplacement chauffe-eau [ville]"
  - "installation chauffe-eau [ville]"
  - "plombier chauffe-eau [ville]"
  - "prix chauffe-eau [ville]"

- **Landing page mapping**:
  - Montréal ads → `/montreal`
  - Laval ads → `/laval`
  - Generic ads → `/` (homepage)

- **Quality Score factors**:
  - ✅ Expected CTR: Good (relevant keywords in page title)
  - ✅ Ad relevance: Good (page content matches ad copy)
  - ✅ Landing page experience: Good (fast, mobile-friendly)

### 3. Google My Business (if applicable)
- Do not create profiles for the matching platform or its service areas.
  [Google excludes lead generation companies](https://support.google.com/business/answer/13763036?hl=en).
  Eligible installers manage their own profiles.

### 4. Monitor & Iterate
- Check Google Search Console weekly
- Monitor Google Ads Quality Score
- Track conversion rates from city pages
- A/B test ad copy and landing pages

## Technical Checklist

✅ Robots.txt configured
✅ Sitemap.xml generated
✅ Canonical URLs set
✅ Distinct page titles and descriptions
✅ H1 tags on every page
✅ JSON-LD structured data
✅ Open Graph tags
✅ Mobile-responsive
✅ HTTPS enabled
✅ Image alt text
✅ Internal linking
✅ Google Ads tracking code

## Common Issues & Fixes

### "0 Impressions" Causes:
1. **New site**: Can take 1-2 weeks for Google to crawl and index
2. **Low bids**: Increase your max CPC bid
3. **Low budget**: Daily budget too low for competitive keywords
4. **Geo-targeting**: Ensure ads target Quebec/Canada
5. **Ad approval**: Check if ads are approved and running
6. **Keyword match type**: Use phrase/broad match, not exact only

### Quick Win Tactics:
1. Start with broad match keywords + "Québec"
2. Bid higher for first week to get data
3. Use ad extensions (sitelinks, callouts)
4. Add negative keywords (DIY, YouTube, etc.)
5. Target mobile users specifically

## Files Modified
- `app/robots.ts` (NEW)
- `app/sitemap.ts` (existing, verified correct)
- `app/layout.tsx` (metadata enhanced)
- `app/page.tsx` (metadata + JSON-LD)
- `app/[city]/page.tsx` (metadata + JSON-LD)
- All other pages already had proper metadata

---

**Need help?** Check Google Search Console and Google Ads help centers for platform-specific guidance.
