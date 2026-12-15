import ThankYouClient from "@/app/merci/thank-you-client"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Request received | RemplacementChauffeEau.ca",
  robots: { index: false, follow: false },
}

export default function Page() {
  return <ThankYouClient />
}
