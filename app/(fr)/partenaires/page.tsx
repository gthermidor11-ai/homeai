import PartenairesPage from "@/components/partners-page"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata(
  "/partenaires",
  "fr",
  "Chauffe-eau électriques | Devenir installateur partenaire",
  "Vous installez ou réparez des chauffe-eau électriques dans le Grand Montréal? Découvrez les critères du réseau, la vérification RBQ et l’adhésion à la CMMTQ.",
)

export default function Page() {
  return <PartenairesPage locale="fr" />
}
