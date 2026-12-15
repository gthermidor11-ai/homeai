import InstallationComposantsClient from "./client"
import { getLocale } from "@/lib/locale"

export const metadata = {
  title: "Composants essentiels à l'installation d'un chauffe-eau | RemplacementChauffeEau.ca",
  description:
    "Guide technique des composants de sécurité indispensables pour une installation conforme : bac de rétention, valve d'arrêt, drop tube sécuritaire.",
  keywords:
    "installation chauffe-eau, composants chauffe-eau, bac de rétention, valve d'arrêt, drop tube, installation conforme Québec",
  alternates: {
    canonical: "https://www.remplacementchauffeeau.ca/installation-composants",
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default async function InstallationComposantsPage() {
  const locale = await getLocale()
  return <InstallationComposantsClient locale={locale} />
}
