import PartenairesPage from "@/components/partners-page"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata(
  "/partenaires",
  "en",
  "Electric Water Heater Installers | Greater Montreal Partners",
  "Install or repair residential electric water heaters in Greater Montreal? Learn about RBQ licence and CMMTQ membership checks and apply to join the network.",
)

export default function Page() {
  return <PartenairesPage locale="en" />
}
