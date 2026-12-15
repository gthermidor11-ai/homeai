import { localizedPath } from "./locale"
import { siteUrl } from "./seo"
import type { Locale } from "./translations"

type FaqEntry = { question: string; answer: string }

const faqFr: FaqEntry[] = [
  {
    question: "Nouvelle installation, remplacement ou réparation : quelle option choisir?",
    answer:
      "Nouvelle installation : il n’y a pas encore de chauffe-eau au même emplacement. Installation / Remplacement : vous changez le réservoir en place et demandez si l’installateur repart avec l’ancien appareil. Réparation : l’eau ne chauffe plus comme avant et vous voulez faire vérifier l’appareil. Via le formulaire, vous pouvez comparer jusqu’à 3 soumissions gratuites pour un chauffe-eau électrique dans le Grand Montréal, selon les disponibilités locales.",
  },
  {
    question: "Quand va-t-on me contacter après l’envoi du formulaire?",
    answer:
      "Après l’envoi du formulaire, nous vous garantissons un contact sous 24 h par téléphone ou par courriel. Ce délai concerne le premier échange, pas la date des travaux ni la réception des soumissions.",
  },
  {
    question: "Comment demander jusqu’à 3 soumissions gratuites?",
    answer:
      "Remplissez le formulaire en indiquant le type de travaux, la capacité du réservoir et votre secteur. Selon les disponibilités des installateurs partenaires vérifiés, vous pouvez comparer jusqu’à 3 soumissions gratuites, sans engagement.",
  },
  {
    question: "Puis-je refuser toutes les offres?",
    answer:
      "Oui. Les soumissions sont sans engagement. Vous pouvez refuser toutes les offres si aucune ne convient.",
  },
  {
    question: "Comment les installateurs sont-ils vérifiés?",
    answer:
      "Les installateurs partenaires sont vérifiés pour le travail sur chauffe-eau électriques résidentiels, notamment les licences et affiliations pertinentes (RBQ, CMMTQ). La plateforme met en relation; les travaux sont réalisés par les installateurs.",
  },
  {
    question: "Pourquoi pourrais-je recevoir moins de 3 soumissions?",
    answer:
      "Le nombre de réponses dépend des disponibilités locales. Nous ne garantissons pas toujours 3 soumissions; nous promettons un contact sous 24 h et jusqu’à 3 soumissions lorsque des partenaires sont disponibles dans votre secteur.",
  },
  {
    question: "Un prix clé en main peut-il changer si les travaux prennent plus de temps?",
    answer:
      "Demandez confirmation écrite que le prix est fixe et tout compris pour le travail prévu, et que le retrait de l’ancien réservoir est inclus. Clarifiez ce qui arrive si la main-d’œuvre dépasse le temps estimé.",
  },
]

const faqEn: FaqEntry[] = [
  {
    question: "New installation, replacement or repair: which do I need?",
    answer:
      "New installation: there is no water heater yet at that location. Installation / Replacement: you are changing the tank in place and should ask whether the installer hauls away the old unit. Repair: hot water is no longer reliable and you want the unit checked. Through the form you can compare up to 3 free quotes for an electric water heater in Greater Montreal, depending on local availability.",
  },
  {
    question: "How soon will I hear back after submitting the form?",
    answer:
      "After you submit the form, we guarantee contact within 24 hours by phone or email. That covers the first follow-up, not the job date or when quotes arrive.",
  },
  {
    question: "How do I request up to 3 free quotes?",
    answer:
      "Fill out the form with the type of work, tank capacity and your area. Depending on verified partner installer availability, you can compare up to 3 free quotes with no obligation.",
  },
  {
    question: "Can I decline all offers?",
    answer: "Yes. Quotes are no-obligation. You can decline every offer if none fit.",
  },
  {
    question: "How are installers verified?",
    answer:
      "Partner installers are checked for residential electric water heater work, including relevant licences and affiliations (RBQ, CMMTQ). The platform connects homeowners; installers carry out the work.",
  },
  {
    question: "Why might I receive fewer than 3 quotes?",
    answer:
      "The number of replies depends on local availability. We do not always guarantee 3 quotes; we guarantee contact within 24 hours and up to 3 quotes when partners are available in your area.",
  },
  {
    question: "Can an all-in price change if the job takes longer?",
    answer:
      "Ask for written confirmation that the price is fixed and all-in for the planned work, and that old-tank haul-away is included. Clarify what happens if labour exceeds the estimated time.",
  },
]

export function faqPageSchema(locale: Locale) {
  const entries = locale === "fr" ? faqFr : faqEn
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: entries.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
    url: siteUrl + localizedPath("/faq", locale),
  }
}
