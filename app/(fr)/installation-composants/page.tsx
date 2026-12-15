import InstallationComposantsClient from "@/app/installation-composants/client"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata(
  "/installation-composants",
  "fr",
  "Installation de chauffe-eau : les composants à vérifier",
  "Repérez le bac de rétention, la valve d’arrêt et le tube plongeur sur le schéma et préparez vos questions pour l’installateur.",
)

export default function Page() {
  return <InstallationComposantsClient />
}
