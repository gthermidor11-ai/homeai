import type { Metadata } from "next"

export const siteUrl = "https://www.remplacementchauffeeau.ca"
export const siteName = "RemplacementChauffeEau.ca"
const organizationId = `${siteUrl}/#organization`

// The English preference uses a cookie, not a separate crawlable URL.
export function pageMetadata(path: string, title: string, description: string): Metadata {
  const url = new URL(path, siteUrl).href
  const images = [{ url: "/og-image.jpg", width: 1024, height: 1024, alt: siteName }]
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", siteName, title, description, url, locale: "fr_CA", images },
    twitter: { card: "summary_large_image", title, description, images },
  }
}

export const websiteSchema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": organizationId, name: siteName, url: siteUrl },
    { "@type": "WebSite", name: siteName, url: siteUrl, publisher: { "@id": organizationId } },
  ],
}

export function quoteService(area: string, path: string, english: boolean) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: english ? `Water heater quote request – ${area}` : `Demande de soumission pour chauffe-eau – ${area}`,
    serviceType: english ? "Installer matching" : "Mise en relation avec des installateurs",
    provider: { "@id": organizationId },
    areaServed: area,
    url: new URL(path, siteUrl).href,
  }
}
