import type { MetadataRoute } from "next"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // Crawlers must be able to read the noindex directive on /merci.
        disallow: ["/api/", "/admin"],
      },
    ],
    sitemap: "https://www.remplacementchauffeeau.ca/sitemap.xml",
    host: "https://www.remplacementchauffeeau.ca",
  }
}
