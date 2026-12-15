import PartenairesPage from "@/components/partners-page"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata(
  "/partenaires",
  "fr",
  "Installateurs de chauffe-eau | Devenir partenaire",
  "Recevez des demandes de soumission pour des chauffe-eau dans le Grand Montréal. Découvrez le fonctionnement du réseau et les modalités de participation.",
)

export default function Page() {
  return <PartenairesPage locale="fr" />
}
