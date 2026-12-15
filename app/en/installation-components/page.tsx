import InstallationComposantsClient from "@/app/installation-composants/client"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata(
  "/installation-composants",
  "en",
  "Water Heater Installation | Components to Check",
  "Use the interactive diagram to identify the drip pan, shut-off valve and dip tube. Prepare questions for your water heater installer.",
)

export default function Page() {
  return <InstallationComposantsClient />
}
