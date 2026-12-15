import HomePage from "@/components/home-page"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata(
  "/",
  "en",
  "Electric Water Heaters in Greater Montreal | Up to 3 Quotes",
  "Compare up to 3 free quotes for electric water heater installation, replacement or repair in Greater Montreal. No obligation. Responses depend on availability.",
)

export default function Page() {
  return <HomePage locale="en" />
}
