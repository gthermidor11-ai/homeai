import InstallationComposantsClient from "@/app/installation-composants/client"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata(
  "/installation-composants",
  "fr",
  "Installation de chauffe-eau : les composants à vérifier",
  "Repérez le bac de rétention, le robinet d’arrêt et le tuyau d’évacuation sur le schéma du chauffe-eau électrique. Voyez quoi demander à l’installateur.",
)

export default function Page() {
  return <InstallationComposantsClient />
}
