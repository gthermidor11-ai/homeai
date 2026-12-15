import HomePage from "@/components/home-page"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata(
  "/",
  "en",
  "Water Heater Replacement in Greater Montreal | Free Quote",
  "Request a free quote to replace your water heater in Greater Montreal. Compare models, learn what to ask and check an installer’s licence.",
)

export default function Page() {
  return <HomePage locale="en" />
}
