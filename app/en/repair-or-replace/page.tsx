import RepairReplacePage from "@/components/repair-replace-page"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata(
  "/reparer-ou-remplacer",
  "en",
  "Repair or replace an electric water heater | Greater Montreal",
  "Leak, no hot water or an older tank: sort repair or replacement, then compare up to 3 free quotes in Greater Montreal.",
)

export default function Page() {
  return <RepairReplacePage locale="en" />
}