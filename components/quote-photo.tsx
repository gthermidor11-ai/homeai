import type { Locale } from "@/lib/translations"

export default function QuotePhoto({ locale }: { locale: Locale }) {
  const alt =
    locale === "fr"
      ? "Chauffe-eau électriques Giant de différents formats"
      : "Giant electric water heaters in different sizes"

  return (
    <>
      {/* Compact visual for phones — full photo stays on desktop beside the form */}
      <div className="mb-4 flex justify-center lg:hidden">
        <img
          src="/images/electric-tanks-448.webp"
          srcSet="/images/electric-tanks-448.webp 1x, /images/electric-tanks-896.webp 2x"
          width={280}
          height={242}
          fetchPriority="high"
          alt={alt}
          className="h-auto w-[min(70vw,17.5rem)] object-contain drop-shadow-xl"
        />
      </div>
      <picture className="hidden justify-center lg:flex">
        <img
          src="/images/electric-tanks-448.webp"
          srcSet="/images/electric-tanks-448.webp 1x, /images/electric-tanks-896.webp 2x"
          width={448}
          height={387}
          fetchPriority="high"
          alt={alt}
          className="h-auto w-full max-w-md rounded-lg drop-shadow-2xl"
        />
      </picture>
    </>
  )
}
