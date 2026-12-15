import type { MetadataRoute } from "next"
import { getAllCitySlugs } from "@/lib/city-data"
import { siteUrl } from "@/lib/seo"

export default function sitemap(): MetadataRoute.Sitemap {
  // A build timestamp is not a reliable last-modified date for individual pages.
  const slugs = ["", "faq", "partenaires", "installation-composants", ...getAllCitySlugs()]
  return slugs.map((slug) => ({ url: `${siteUrl}/${slug}` }))
}
