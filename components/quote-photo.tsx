import type { Locale } from "@/lib/translations"

export default function QuotePhoto({ locale }: { locale: Locale }) {
  return (
    <picture className="hidden justify-center lg:flex">
      {/* Below the desktop breakpoint the form occupies the full width. */}
      <source media="(width < 64rem)" srcSet="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=" />
      <img
        src="/images/electric-tanks-448.webp"
        srcSet="/images/electric-tanks-448.webp 1x, /images/electric-tanks-896.webp 2x"
        width={448}
        height={387}
        fetchPriority="high"
        alt={locale === "fr" ? "Chauffe-eau électriques Giant de différents formats" : "Giant electric water heaters in different sizes"}
        className="h-auto w-full max-w-md rounded-lg drop-shadow-2xl"
      />
    </picture>
  )
}
