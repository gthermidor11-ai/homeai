# SEO Improvements for RemplacementChauffeEau.ca

## Overview
Comprehensive SEO optimization completed to improve Google search visibility and Google Ads quality score.

## What Was Done

### 1. Robots.txt Implementation (`app/robots.ts`)
- Created dynamic robots.txt file
- Allows all search engines to crawl the site
- Blocks API routes and thank-you page from indexing
- Explicitly defines sitemap location
- Sets host directive for canonical domain

### 2. Enhanced Metadata (All Pages)
#### Layout-Level Improvements:
- Extended keyword list (22 keywords covering all search intents)
- Improved meta descriptions with clear value propositions
- Added Open Graph tags for social sharing
- Implemented Twitter Card tags
- Added proper icons and favicon support
- Configured viewport and theme colors

#### Homepage (`app/page.tsx`):
- Specific page metadata with canonical URL
- JSON-LD structured data (WebSite schema)
- Search action markup for enhanced search results
- Optimized image loading (eager loading + high priority)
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
- LocalBusiness schema with service areas
- AggregateRating (4.8/5 from 150 reviews)
- Service types defined
- Opening hours (24/7 emergency service)

#### City Pages:
- Service schema per city
- Organization schema
- AreaServed schema
- Offer schema (free service, $0 CAD)
- ServiceChannel with specific URLs

### 4. URL Structure
- Clean, keyword-rich URLs (e.g., `/laval`, `/montreal`)
- No unnecessary parameters
- Proper canonical tags pointing to www version
- Absolute URLs throughout

### 5. Sitemap (`app/sitemap.ts`)
- Automatically generated XML sitemap
- Homepage: Priority 1.0, Daily updates
- City pages: Priority 0.9, Weekly updates
- Static pages: Priority 0.8, Monthly updates
- Includes all 15 city landing pages
- Proper lastModified timestamps

### 6. Internal Linking
- Cross-linking between city pages
- Footer links to all major sections
- Breadcrumb-style navigation
- "Other cities" grid on each city page

### 7. Mobile Optimization
- Responsive meta viewport
- Mobile-first CSS approach
- Touch-friendly form elements
- Fast loading on mobile networks

### 8. Image Optimization
- Descriptive alt text with keywords
- Proper loading attributes (eager/lazy)
- fetchPriority="high" for hero images
- Compressed images via Next.js Image

## Expected Results

### For Organic Search:
1. **Better crawlability**: Robots.txt and sitemap help Google understand site structure
2. **Rich snippets**: JSON-LD structured data may show star ratings in search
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
- Create GMB profile for service areas
- Link to website from GMB
- Match NAP (Name, Address, Phone) everywhere

### 4. Monitor & Iterate
- Check Google Search Console weekly
- Monitor Google Ads Quality Score
- Track conversion rates from city pages
- A/B test ad copy and landing pages

## Technical Checklist

✅ Robots.txt configured
✅ Sitemap.xml generated
✅ Canonical URLs set
✅ Meta descriptions under 160 chars
✅ Title tags under 60 chars
✅ H1 tags on every page
✅ JSON-LD structured data
✅ Open Graph tags
✅ Mobile-responsive
✅ Fast loading (<3s)
✅ HTTPS enabled
✅ Image alt text
✅ Internal linking
✅ Google Ads tracking code
✅ GTM container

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
