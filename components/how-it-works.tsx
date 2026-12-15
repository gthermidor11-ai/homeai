import { ArrowRight, Check } from "lucide-react"
import PageTrail from "@/components/page-trail"
import { Button } from "@/components/ui/button"
import { localizedPath } from "@/lib/locale"
import { getTranslation, type Locale } from "@/lib/translations"

const guide = {
  fr: {
    title: "Chauffe-eau électrique : que comprend le prix clé en main?",
    intro: "Votre vieux chauffe-eau est au troisième étage d’un triplex à Montréal. Quand vous lisez « retrait inclus », est-ce que l’équipe va le descendre et repartir avec, ou faudra-t-il vous occuper du ramassage?",
    lead: "Voici les questions à garder sous la main quand vous parlez à un installateur. Demandez-lui de préciser les réponses par écrit pour pouvoir comparer les mêmes travaux.",
    questions: [
      ["Si ça prend plus de temps, est-ce que le prix change?", "Faites préciser si le total inclut les taxes et toute la main-d’œuvre pour les travaux convenus. Si des travaux imprévus sont nécessaires, demandez qu’on vous explique le coût et qu’on attende votre accord avant de commencer."],
      ["Est-ce que vous repartez avec mon ancien chauffe-eau?", "Vérifiez si le prix couvre le débranchement, le transport dans l’escalier et la prise en charge du vieux réservoir. S’il est loué, vérifiez d’abord les modalités de retour avec le fournisseur."],
      ["Quel modèle allez-vous installer et qui fait les raccordements?", "Notez le numéro de modèle et la capacité. Pour une nouvelle installation, demandez qui s’occupe de la plomberie et du branchement électrique, et quels travaux restent à votre charge."],
      ["Et si une réparation suffit?", "Commencez par l’âge du réservoir et la présence ou non d’une fuite. Demandez ce que couvre la visite de diagnostic et ce que vous aurez à payer si vous décidez de ne pas faire réparer l’appareil."],
      ["Si le problème revient, qui dois-je appeler?", "Faites distinguer la garantie du fabricant sur le réservoir et les pièces de celle de l’installateur sur la main-d’œuvre et les déplacements."],
    ],
    process: "Que se passe-t-il après ma demande?",
    steps: [
      "RemplacementChauffeEau.ca vous met en contact avec des installateurs de chauffe-eau électriques résidentiels du Grand Montréal. Indiquez le type de travaux, le nombre de réservoirs, la capacité, la marque, votre secteur, le moment souhaité et vos coordonnées.",
      "Avant de transmettre vos renseignements à un partenaire, nous vérifions sa licence RBQ et son adhésion à la CMMTQ. Chaque installateur décide s’il peut répondre. Vous pouvez comparer jusqu’à 3 soumissions gratuites selon les disponibilités dans votre secteur.",
      "On vous contacte par téléphone ou par courriel dans les 24 heures. Ce délai concerne le premier contact, pas la date des travaux. Vous choisissez directement avec l’installateur quand procéder, ou vous refusez toutes les offres sans frais.",
    ],
    safety: "Une fuite est en cours? Appelez un service de plomberie d’urgence sans attendre de réponse en ligne.",
    sources: "Avant de vous engager",
    verification: "Vérifier une licence RBQ et une adhésion à la CMMTQ",
    consumer: "Conseils de l’Office de la protection du consommateur pour engager un plombier",
    faq: "Où trouver l’âge de mon chauffe-eau?",
    areas: "Voir les secteurs desservis",
  },
  en: {
    title: "What does an all-in price for an electric water heater cover?",
    intro: "Your old water heater is on the third floor of a Montreal triplex. When you read “removal included,” will the crew carry the tank downstairs and take it away, or do you need to arrange pickup?",
    lead: "Keep these questions handy when you speak with an installer. Ask for the answers in writing so you can compare the same work side by side.",
    questions: [
      ["Will the price change if the job takes longer?", "Check whether the total includes taxes and all labour for the agreed work. If the installer finds a separate issue, ask them to explain the extra cost and wait for your approval before doing that work."],
      ["Will you take my old tank away?", "Check that the price covers disconnecting the tank, carrying it down the stairs and hauling it away. If you rent the tank, check the return terms with your supplier first."],
      ["Which model will you install and who handles the connections?", "Write down the model number and capacity. For a new installation, ask who will handle the plumbing and electrical work and what you’ll need to arrange separately."],
      ["What if a repair is enough?", "Start with the tank’s age and whether it’s leaking. Ask what the diagnostic visit covers and what you’d owe if you decide not to go ahead with a repair."],
      ["Who do I call if the problem comes back?", "Ask what the manufacturer covers for the tank and parts, then what the installer covers for labour and return visits."],
    ],
    process: "What happens after I submit my request?",
    steps: [
      "RemplacementChauffeEau.ca connects you with residential electric water heater installers in Greater Montreal. The form asks about the work, number of tanks, capacity, brand, location, timing and how to reach you.",
      "Before sharing your details with a partner, we check their RBQ licence and CMMTQ membership. Each installer decides whether they can respond. You can compare up to 3 free quotes depending on availability in your area.",
      "We’ll contact you by phone or email within 24 hours. That’s a commitment to get in touch, not an appointment. If you like an offer, arrange the work directly with the installer. You can also decline all offers at no charge.",
    ],
    safety: "Active leak? Call an emergency plumbing service now rather than waiting for a reply online.",
    sources: "Before you agree to the work",
    verification: "Check an installer’s RBQ licence and CMMTQ membership",
    consumer: "Hiring a plumber: Quebec consumer protection advice (in French)",
    faq: "How can I find out the age of my tank?",
    areas: "View service areas",
  },
}

export default function HowItWorks({ locale }: { locale: Locale }) {
  const copy = guide[locale]
  const t = getTranslation(locale)
  const path = (url: string) => localizedPath(url, locale)

  return (
    <main className="bg-slate-50 text-slate-800">
      <article className="mx-auto max-w-6xl px-5 py-6 sm:px-8 sm:py-10">
        <PageTrail locale={locale} current={{ path: "/comment-ca-marche", name: t.nav.how }} />
        <h1 className="mt-8 max-w-4xl text-balance text-3xl font-black tracking-tight sm:text-5xl">{copy.title}</h1>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-slate-700 sm:text-xl">{copy.intro}</p>
        <div className="mt-10 grid items-start gap-10 lg:grid-cols-[3fr_2fr]">
          <section>
            <h2 className="text-2xl font-bold">{t.hero.compareTitle}</h2>
            <p className="my-4 leading-relaxed">{copy.lead}</p>
            <ul className="divide-y divide-slate-200 border-t border-slate-200">
              {copy.questions.map(([question, detail]) => (
                <li className="flex gap-3 py-5" key={question}>
                  <Check className="mt-1 size-5 shrink-0 text-cyan-700" aria-hidden />
                  <div>
                    <h3 className="text-lg font-bold">{question}</h3>
                    <p className="mt-2 leading-relaxed text-slate-700">{detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
          <section className="rounded-2xl border border-cyan-200 bg-white p-5 shadow-sm sm:p-7">
            <h2 className="text-2xl font-bold">{copy.process}</h2>
            <ol className="my-6 list-decimal space-y-4 pl-5 leading-relaxed marker:font-bold marker:text-cyan-800">
              {copy.steps.map((step) => <li className="pl-1" key={step}>{step}</li>)}
            </ol>
            <p className="mb-5 border-l-4 border-amber-500 pl-3 text-sm font-medium">{copy.safety}</p>
            <Button asChild className="h-auto w-full whitespace-normal bg-cyan-800 py-3 text-center text-base font-bold text-white hover:bg-cyan-900">
              <a href={path("/#soumission")}>{t.hero.subtitle}<ArrowRight aria-hidden /></a>
            </Button>
          </section>
        </div>
        <section className="mt-8 border-t border-slate-300 py-6">
          <h2 className="mb-4 text-xl font-bold">{copy.sources}</h2>
          <div className="flex flex-col items-start gap-3 font-medium text-cyan-800 underline underline-offset-4">
            <a href={path("/#verification")}>{copy.verification}</a>
            <a href="https://www.opc.gouv.qc.ca/consommateur/bien-service/habitation-renovation/renovation/conseils/electricien-plombier">{copy.consumer}</a>
            <a href={path("/faq")}>{copy.faq}</a>
            <a href={path("/#secteurs")}>{copy.areas}</a>
          </div>
        </section>
      </article>
    </main>
  )
}
