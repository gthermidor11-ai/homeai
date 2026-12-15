import { Fragment } from "react"
import {
  Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { localizedPath } from "@/lib/locale"
import { siteUrl } from "@/lib/seo"
import { getTranslation, type Locale } from "@/lib/translations"

type Entry = { name: string; path: string }

export default function PageTrail({ locale, parent, current }: { locale: Locale; parent?: Entry; current: Entry }) {
  const home = { name: getTranslation(locale).nav.home, path: "/" }
  const entries = (parent ? [home, parent, current] : [home, current]).map(({ name, path }, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name,
    item: siteUrl + localizedPath(path, locale),
  }))
  const schema = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: entries }

  return (
    <Breadcrumb aria-label={locale === "fr" ? "Fil d’Ariane" : "Breadcrumb"} className="mx-auto mb-4 max-w-6xl">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <BreadcrumbList>
        {entries.map(({ name, item, position }) => (
          <Fragment key={item}>
            {position > 1 && <BreadcrumbSeparator />}
            <BreadcrumbItem>
              {position === entries.length
                ? <BreadcrumbPage>{name}</BreadcrumbPage>
                : <BreadcrumbLink href={new URL(item).pathname} className="text-cyan-800 underline underline-offset-4">{name}</BreadcrumbLink>}
            </BreadcrumbItem>
          </Fragment>
        ))}
      </BreadcrumbList>
    </Breadcrumb>
  )
}
