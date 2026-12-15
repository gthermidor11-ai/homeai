import InstallationComposantsClient from "@/app/installation-composants/client"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata(
  "/installation-composants",
  "en",
  "Electric Water Heater Parts | Pan, Valve and Discharge Pipe",
  "Use the interactive diagram to identify the drain pan, shut-off valve and discharge pipe on a residential electric water heater. Prepare questions for your installer.",
)

export default function Page() {
  return <InstallationComposantsClient />
}
