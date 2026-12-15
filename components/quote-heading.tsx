import { getTranslation, type Locale } from "@/lib/translations"

export default function QuoteHeading({ locale, location }: { locale: Locale; location?: string }) {
  const { hero } = getTranslation(locale)

  return (
    <div className="mx-auto mb-7 max-w-5xl px-2 text-center sm:mb-8">
      <h1 className="text-balance text-2xl font-black leading-tight text-slate-800 sm:text-4xl lg:text-5xl xl:text-6xl">
        {location ? `${hero.h1City} ${location}` : hero.h1Generic}
        <span className="mt-2 block text-base font-semibold text-slate-600 sm:text-xl lg:text-2xl">
          {hero.services}
        </span>
      </h1>
      <p className="mt-2 text-lg font-bold text-cyan-700 sm:text-2xl lg:text-3xl">
        {hero.subtitle}
      </p>
      <p className="mx-auto mt-2 max-w-3xl text-balance text-sm text-slate-600 sm:text-base">
        {hero.followUp} {hero.availability}
      </p>
    </div>
  )
}
