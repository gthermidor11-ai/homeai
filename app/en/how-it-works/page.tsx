import HowItWorks from "@/components/how-it-works"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata(
  "/comment-ca-marche",
  "en",
  "How to Compare Up to 3 Electric Water Heater Quotes",
  "Compare up to 3 free quotes for an electric water heater in Greater Montreal. Ask about extra labour time, old tank removal, repairs and warranties.",
)

export default function Page() {
  return <HowItWorks locale="en" />
}
