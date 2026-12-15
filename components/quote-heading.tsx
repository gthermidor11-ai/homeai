import { getTranslation, type Locale } from "@/lib/translations"

export default function QuoteHeading({ locale, location }: { locale: Locale; location?: string }) {
  const { hero } = getTranslation(locale)

  return (
    <div className="mx-auto mb-4 max-w-5xl px-2 text-center sm:mb-6">
      <h1 className="text-balance text-[1.65rem] font-black leading-tight tracking-tight text-slate-800 sm:text-4xl lg:text-5xl">
        {location ? `${hero.h1City} ${location}` : hero.h1Generic}
      </h1>
      <p className="mt-1.5 text-base font-semibold text-slate-600 sm:text-xl">
        {hero.services}
      </p>
      <p className="mt-2 text-lg font-bold text-cyan-700 sm:text-2xl">
        {hero.subtitle}
      </p>
      <p className="mx-auto mt-2 max-w-xl text-sm text-slate-600 sm:text-base">
        {hero.followUp}
      </p>
      <p className="mx-auto mt-1 max-w-md text-xs text-slate-500 sm:text-sm">
        {hero.availability}
      </p>
    </div>
  )
}
