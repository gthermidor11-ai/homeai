import type { Metadata } from "next"
import { localizedPath } from "./locale"
import type { Locale } from "./translations"

export const siteUrl = "https://www.remplacementchauffeeau.ca"
export const siteName = "RemplacementChauffeEau.ca"
const organizationId = `${siteUrl}/#organization`

export function pageMetadata(path: string, locale: Locale, title: string, description: string): Metadata {
  const url = siteUrl + localizedPath(path, locale)
  const languages = {
    "fr-CA": siteUrl + localizedPath(path, "fr"),
    "en-CA": siteUrl + localizedPath(path, "en"),
  }
  const images = [{ url: "/og-image.jpg", width: 1024, height: 1024, alt: siteName }]
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url, languages },
    openGraph: { type: "website", siteName, title, description, url, locale: `${locale}_CA`, images },
    twitter: { card: "summary_large_image", title, description, images },
  }
}

export const websiteSchema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": organizationId, name: siteName, url: siteUrl },
    { "@type": "WebSite", name: siteName, url: siteUrl, inLanguage: ["fr-CA", "en-CA"], publisher: { "@id": organizationId } },
  ],
}

export function quoteService(area: string, path: string, locale: Locale) {
  const english = locale === "en"
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: english
      ? `Compare up to 3 electric water heater quotes – ${area}`
      : `Comparez jusqu’à 3 soumissions pour un chauffe-eau électrique – ${area}`,
    serviceType: english
      ? "Installer matching for electric water heater installation, replacement and repair"
      : "Mise en relation pour l’installation, le remplacement et la réparation de chauffe-eau électriques",
    provider: { "@id": organizationId },
    areaServed: area,
    url: siteUrl + localizedPath(path, locale),
  }
}
