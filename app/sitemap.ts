import type { MetadataRoute } from "next"
import { getAllCitySlugs } from "@/lib/city-data"
import { localizedPath } from "@/lib/locale"
import { siteUrl } from "@/lib/seo"

export default function sitemap(): MetadataRoute.Sitemap {
  // A build timestamp is not a reliable last-modified date for individual pages.
  const slugs = ["", "comment-ca-marche", "reparer-ou-remplacer", "faq", "partenaires", "installation-composants", "confidentialite", ...getAllCitySlugs()]
  return slugs.flatMap((slug) => [
    { url: `${siteUrl}/${slug}` },
    { url: siteUrl + localizedPath(`/${slug}`, "en") },
  ])
}
