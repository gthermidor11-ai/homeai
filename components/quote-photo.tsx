import type { Locale } from "@/lib/translations"

const tanks = [
  { src: "/images/giant.webp", fr: "Giant", en: "Giant" },
  { src: "/images/rheem.webp", fr: "Rheem", en: "Rheem" },
  { src: "/images/bradford-white.webp", fr: "Bradford White", en: "Bradford White" },
]

export default function QuotePhoto({ locale }: { locale: Locale }) {
  const fr = locale === "fr"
  return (
    <div className="mx-auto w-full max-w-lg">
      <img
        src="/images/electric-tanks-448.webp"
        srcSet="/images/electric-tanks-448.webp 1x, /images/electric-tanks-896.webp 2x"
        width={448}
        height={387}
        fetchPriority="high"
        alt={fr ? "Chauffe-eau électriques de différents formats" : "Electric water heaters in different sizes"}
        className="mx-auto hidden h-auto w-full max-w-md object-contain drop-shadow-2xl lg:block"
      />
      <ul className="grid grid-cols-3 gap-2 sm:gap-3 lg:mt-4">
        {tanks.map((tank) => (
          <li key={tank.src} className="rounded-2xl border border-slate-200 bg-white px-2 py-3 text-center shadow-sm">
            <img
              src={tank.src}
              alt={fr ? tank.fr : tank.en}
              width={120}
              height={160}
              className="mx-auto h-24 w-auto object-contain sm:h-32"
            />
            <p className="mt-1 truncate text-[11px] font-bold text-slate-700 sm:text-xs">{fr ? tank.fr : tank.en}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
