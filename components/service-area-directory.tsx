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
    <nav id="secteurs" aria-label={title} className="scroll-mt-20 border-t border-slate-200 bg-slate-50 px-4 py-8 sm:px-5 sm:py-10">
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-4 flex items-center gap-2 text-xl font-bold text-slate-900 sm:text-2xl">
          <MapPin className="size-5 text-cyan-700" aria-hidden />
          {title}
        </h2>
        <div className="divide-y divide-slate-200 border-y border-slate-200">
          {regions.map(({ name, hub, areas }) => {
            const cities = areas.filter(({ slug }) => slug !== hub)
            return (
              <div key={name} className="grid gap-2 py-3 sm:grid-cols-[11rem_1fr] sm:items-center sm:gap-3">
                <h3 className="text-base font-bold text-slate-900 sm:text-lg">
                  {hub ? areaLink(hub, name) : name}
                </h3>
                {cities.length > 0 ? (
                  <ul className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                    {cities.map(({ slug, label }) => <li key={slug}>{areaLink(slug, label)}</li>)}
                  </ul>
                ) : (
                  <p className="text-sm text-slate-500">
                    {hub === "montreal"
                      ? french
                        ? "Anjou, Saint-Léonard… + Ouest-de-l’Île"
                        : "Anjou, Saint-Léonard… + West Island"
                      : hub === "laval"
                        ? french
                          ? "Incl. Chomedey, Sainte-Rose"
                          : "Incl. Chomedey, Sainte-Rose"
                        : null}
                  </p>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </nav>
  )
}
