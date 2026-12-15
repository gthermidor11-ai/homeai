import InstallationComposantsClient from "@/app/installation-composants/client"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata(
  "/installation-composants",
  "en",
  "Water Heater Installation | Components to Check",
  "Use the interactive diagram to identify the drain pan, shut-off valve and discharge pipe. Prepare questions for your electric water heater installer.",
)

export default function Page() {
  return <InstallationComposantsClient />
}
