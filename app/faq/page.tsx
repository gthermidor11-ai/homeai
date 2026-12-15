import FAQClient from "./faq-client"
import { getLocale } from "@/lib/locale"

export const metadata = {
  title: "Foire aux questions – Chauffe-eau | RemplacementChauffeEau.ca",
  description:
    "Réponses claires aux questions les plus fréquentes sur les chauffe-eau résidentiels au Québec : choix, capacité, dépannage, problèmes courants et solutions.",
  keywords:
    "FAQ chauffe-eau, questions chauffe-eau, problèmes chauffe-eau, dépannage chauffe-eau Québec, capacité chauffe-eau",
  alternates: {
    canonical: "https://www.remplacementchauffeeau.ca/faq",
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default async function FAQPage() {
  const locale = await getLocale()
  return <FAQClient locale={locale} />
}
