import HowItWorks from "@/components/how-it-works"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata(
  "/comment-ca-marche",
  "en",
  "How It Works | Electric Water Heater Quotes Greater Montreal",
  "Fill the form, we send it to installers in your area, then you get contacted by phone or email with up to 3 free quotes depending on availability.",
)

export default function Page() {
  return <HowItWorks locale="en" />
}
