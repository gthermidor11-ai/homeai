import type { MetadataRoute } from "next"
import { cityData } from "@/lib/city-data"

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.remplacementchauffeeau.ca"

  // Homepage
  const routes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1.0,
    },
  ]

  // Static pages
  const staticPages = ["/faq", "/partenaires", "/installation-composants"]
  staticPages.forEach((page) => {
    routes.push({
      url: `${baseUrl}${page}`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    })
  })

  // Dynamic city pages - main landing pages
  Object.keys(cityData).forEach((citySlug) => {
    routes.push({
      url: `${baseUrl}/${citySlug}`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    })
  })

  return routes
}
