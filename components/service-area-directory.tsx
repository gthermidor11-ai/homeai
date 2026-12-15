import Link from "next/link"
import { ArrowUpRight, MapPin } from "lucide-react"
import { localizedPath } from "@/lib/locale"
import type { ServiceAreas } from "@/lib/service-areas"
import type { Locale } from "@/lib/translations"

type Props = { locale: Locale; regions: ServiceAreas; current?: string }

export default function ServiceAreaDirectory({ locale, regions, current }: Props) {
  const french = locale === "fr"
  const title = french ? "Secteurs desservis" : "Service areas"

  function areaLink(slug: string, label: string) {
    if (slug === current) {
      return (
        <span aria-current="page" className="inline-flex items-center gap-1.5 font-semibold text-slate-900">
          <MapPin aria-hidden className="size-4 text-cyan-700" />
          {label}
        </span>
      )
    }
    return (
      <Link
        href={localizedPath(`/${slug}`, locale)}
        prefetch={false}
        className="inline-flex items-center gap-1 py-1 text-cyan-800 underline decoration-cyan-700/35 underline-offset-4 hover:decoration-current"
      >
        {label}
        <ArrowUpRight aria-hidden className="size-3.5 shrink-0" />
      </Link>
    )
  }

  return (
    <nav id="secteurs" aria-label={title} className="scroll-mt-20 border-t border-slate-200 bg-slate-50 px-5 py-10 sm:py-14">
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-5 text-2xl font-bold text-slate-900 sm:text-3xl">{title}</h2>
        <div className="divide-y divide-slate-200 border-y border-slate-200">
          {regions.map(({ name, hub, areas }) => {
            const cities = areas.filter(({ slug }) => slug !== hub)
            return (
              <div key={name} className="grid gap-2 py-4 sm:grid-cols-[12rem_1fr] sm:gap-4">
                <h3 className="text-lg font-bold text-slate-900">
                  {hub ? areaLink(hub, name) : name}
                </h3>
                {hub === "montreal" && (
                  <p className="self-center text-slate-600">
                    {french
                      ? "Tous les arrondissements, dont Anjou et Saint-Léonard, ainsi que l’Ouest-de-l’Île."
                      : "All Montreal boroughs, including Anjou and Saint-Léonard, plus the West Island."}
                  </p>
                )}
                {hub === "laval" && (
                  <p className="self-center text-slate-600">
                    {french ? "Laval, y compris Chomedey et Sainte-Rose." : "Laval, including Chomedey and Sainte-Rose."}
                  </p>
                )}
                {cities.length > 0 && (
                  <ul className="flex flex-wrap items-center gap-x-5 gap-y-1">
                    {cities.map(({ slug, label }) => <li key={slug}>{areaLink(slug, label)}</li>)}
                  </ul>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </nav>
  )
}
