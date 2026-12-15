"use client"

import Accordion from "@/components/accordion"
import Link from "next/link"
import ChatWidget from "@/components/chat-widget"
import { MessageCircle } from "lucide-react"
import { localizedPath } from "@/lib/locale"
import { useLocale } from "@/lib/locale-context"
import { getTranslation } from "@/lib/translations"

export default function FAQClient() {
  const { locale } = useLocale()
  const t = getTranslation(locale)

  const faqChoixFr = [
    {
      question: "Comment connaître l'âge de mon chauffe-eau ?",
      answer: (
        <>
          <p className="mb-3">Pour connaître l'âge de votre chauffe-eau, consultez l'étiquette apposée sur le réservoir.</p>
          <p className="mb-3">Elle indique notamment :</p>
          <ul className="list-disc pl-5 mb-3 space-y-1">
            <li>la date de fabrication</li>
            <li>la puissance des éléments</li>
            <li>le numéro de série</li>
          </ul>
          <p>Si votre assureur demande la date d’installation, consultez la facture de l’installateur. Cette date peut différer de la date de fabrication.</p>
        </>
      ),
    },
    {
      question: "Quelle est la différence entre un chauffe-eau de 40 gallons et de 60 gallons ?",
      answer: (
        <>
          <p className="mb-3">Le choix de la capacité dépend principalement du nombre d'occupants et de vos habitudes de consommation.</p>
          <p className="mb-3">Un chauffe-eau de 40 gallons convient généralement aux logements occupés par une ou deux personnes, ou aux petits espaces avec une utilisation modérée.</p>
          <p className="mb-3">Un chauffe-eau de 60 gallons est recommandé pour les familles de trois personnes ou plus, ou si vous possédez une grande baignoire ou un spa.</p>
          <p>
            Pour confirmer la capacité adaptée,{" "}
            <Link href={localizedPath("/#soumission", locale)} className="text-cyan-600 font-medium underline underline-offset-2 hover:text-cyan-700">
              soumettez une demande gratuite et sans engagement
            </Link>{" "}
            et comparez jusqu&apos;à trois soumissions d&apos;installateurs, selon leur disponibilité dans votre secteur.
          </p>
        </>
      ),
    },
  ]

  const faqChoixEn = [
    {
      question: "How can I find out the age of my water heater?",
      answer: (
        <>
          <p className="mb-3">To find out the age of your water heater, check the label on the tank.</p>
          <p className="mb-3">It indicates:</p>
          <ul className="list-disc pl-5 mb-3 space-y-1">
            <li>the manufacturing date</li>
            <li>the element power</li>
            <li>the serial number</li>
          </ul>
          <p>If your insurer asks for the installation date, check the installer’s invoice. It may differ from the manufacturing date.</p>
        </>
      ),
    },
    {
      question: "What is the difference between a 40-gallon and a 60-gallon water heater?",
      answer: (
        <>
          <p className="mb-3">The choice of capacity depends mainly on the number of occupants and your consumption habits.</p>
          <p className="mb-3">A 40-gallon water heater is generally suitable for homes occupied by one or two people, or small spaces with moderate use.</p>
          <p className="mb-3">A 60-gallon water heater is recommended for families of three or more, or if you have a large bathtub or spa.</p>
          <p>
            To confirm the right capacity,{" "}
            <Link href={localizedPath("/#soumission", locale)} className="text-cyan-600 font-medium underline underline-offset-2 hover:text-cyan-700">
              submit a free, no-obligation request
            </Link>{" "}
            and compare up to three installer quotes, depending on availability in your area.
          </p>
        </>
      ),
    },
  ]

  const faqSoumissionFr = [
    {
      question: "Comment demander une soumission sur le site?",
      answer: (
        <>
          <p className="mb-3">
            Dans le{" "}
            <Link href={localizedPath("/#soumission", locale)} className="text-cyan-600 font-medium underline underline-offset-2 hover:text-cyan-700">
              formulaire de soumission
            </Link>, indiquez le type de travaux, la capacité du réservoir et votre secteur, puis vos coordonnées.
          </p>
          <p>
            Ce site est une plateforme de comparaison pour l&apos;installation, le remplacement ou la réparation de chauffe-eau électriques dans le Grand Montréal. Selon la disponibilité des installateurs, vous pourrez comparer jusqu&apos;à trois soumissions gratuites et sans engagement.
          </p>
        </>
      ),
    },
    {
      question: "Dois-je accepter une soumission?",
      answer: "Non. La demande est gratuite et sans engagement. Vous pouvez refuser toutes les offres sans frais. L’envoi du formulaire ne réserve pas de rendez-vous.",
    },
    {
      question: "Comment les installateurs sont-ils vérifiés?",
      answer: (
        <>
          <p className="mb-3">Nous vérifions la licence de la Régie du bâtiment du Québec (RBQ) et l’adhésion à la Corporation des maîtres mécaniciens en tuyauterie du Québec (CMMTQ) de chaque installateur partenaire avant de lui transmettre une demande.</p>
          <p className="mb-3">
            Avant de vous engager, demandez le nom légal de l&apos;entreprise et son numéro de licence. Vérifiez que la licence couvre les travaux proposés et que le nom sur le contrat correspond au registre.
          </p>
          <p>
            Les étapes et liens utiles sont résumés sur l&apos;accueil dans la section{" "}
            <Link href={localizedPath("/#verification", locale)} className="text-cyan-600 font-medium underline underline-offset-2 hover:text-cyan-700">
              vérification d&apos;un installateur
            </Link>
            .
          </p>
        </>
      ),
    },
    {
      question: "Que comparer dans les soumissions (travaux et garanties)?",
      answer: (
        <>
          <p className="mb-3">
            Vérifiez si chaque soumission couvre le même modèle, la main-d’œuvre, les raccordements et le retrait de l’ancien appareil.
          </p>
          <p className="mb-3">
            Demandez le prix total et la date des travaux par écrit.
          </p>
          <p>Distinguez la garantie du fabricant sur l&apos;équipement de celle sur la main-d&apos;œuvre offerte par l&apos;installateur.</p>
        </>
      ),
    },
  ]

  const faqSoumissionEn = [
    {
      question: "How do I request a quote on this site?",
      answer: (
        <>
          <p className="mb-3">
            Use the{" "}
            <Link href={localizedPath("/#soumission", locale)} className="text-cyan-600 font-medium underline underline-offset-2 hover:text-cyan-700">
              quote form
            </Link>{" "}
            to describe the work, tank capacity and your area. Enter your contact details in the last step.
          </p>
          <p>
            This site is a comparison platform for electric water heater installation, replacement or repair in Greater Montreal. Depending on installer availability, you may compare up to three free, no-obligation quotes.
          </p>
        </>
      ),
    },
    {
      question: "Do I have to accept a quote?",
      answer: "No. Requesting a quote is free, and you can decline all offers without a fee. Submitting the form does not book an appointment.",
    },
    {
      question: "How are installers verified?",
      answer: (
        <>
          <p className="mb-3">Before sharing a request with a partner installer, we check their licence with the Régie du bâtiment du Québec (RBQ) and their membership in the Corporation des maîtres mécaniciens en tuyauterie du Québec (CMMTQ).</p>
          <p className="mb-3">
            Before committing, ask for the company&apos;s legal name and licence number. Confirm the licence covers the proposed work and that the name on the contract matches the registry.
          </p>
          <p>
            Steps and helpful links are on the home page under{" "}
            <Link href={localizedPath("/#verification", locale)} className="text-cyan-600 font-medium underline underline-offset-2 hover:text-cyan-700">
              checking an installer
            </Link>
            .
          </p>
        </>
      ),
    },
    {
      question: "What should I compare in quotes (scope and warranties)?",
      answer: (
        <>
          <p className="mb-3">
            Check whether each quote covers the same model, labour, connections and removal of the old tank.
          </p>
          <p className="mb-3">
            Ask for the total price and installation date in writing.
          </p>
          <p>Separate the manufacturer&apos;s equipment warranty from the installer&apos;s labour warranty.</p>
        </>
      ),
    },
  ]

  const faqProblemesFr = [
    {
      question: "Il n'y a plus d'eau chaude",
      answer: (
        <>
          <p className="mb-3">L'eau est-elle tiède ou complètement froide ?</p>
          <p className="mb-3">Si l'eau est froide et qu'un problème électrique a été exclu, le réservoir pourrait être vide ou un composant défectueux.</p>
          <p>Faites évaluer le problème par un plombier avant de décider de remplacer le réservoir.</p>
        </>
      ),
    },
    {
      question: "L'eau chaude dégage une mauvaise odeur",
      answer: (
        <>
          <p className="mb-3">Certaines sources d'eau peuvent contenir du soufre, ce qui peut causer une odeur désagréable sans être dangereuse.</p>
          <p>Une réaction chimique entre l'eau et l'anode en magnésium peut aussi être responsable. Dans ce cas, le remplacement par une anode en aluminium et un nettoyage du réservoir sont recommandés.</p>
        </>
      ),
    },
    {
      question: "Le réservoir est déformé",
      answer: (
        <>
          <p className="mb-3">Un problème de pression est probable.</p>
          <p className="mb-3">Assurez-vous qu'une soupape de sûreté et un réservoir d'expansion sont installés correctement.</p>
          <p>Contactez rapidement un plombier.</p>
        </>
      ),
    },
    {
      question: "Je n'ai pas assez d'eau chaude",
      answer: (
        <>
          <p className="mb-3">Vérifiez que les conduites d'eau chaude et froide sont bien raccordées (non inversées).</p>
          <p className="mb-3">Assurez-vous qu'il n'y a aucune fuite, que le thermostat est réglé à 60 °C (140 °F) et qu'il n'y a pas eu une demande inhabituelle d'eau chaude.</p>
          <p>Si le problème persiste, il est possible que votre chauffe-eau ne soit plus adapté à vos besoins actuels.</p>
        </>
      ),
    },
    {
      question: "Il y a de l'eau au sol ou dans le bac de rétention",
      answer: (
        <>
          <p className="mb-3">Le chauffe-eau, un élément ou la soupape de sûreté peut être en cause.</p>
          <p className="mb-3">Fermez l'arrivée d'eau froide, épongez l'eau et tentez d'identifier la source.</p>
          <p>Si le problème persiste, une intervention urgente est nécessaire.</p>
        </>
      ),
    },
  ]

  const faqProblemesEn = [
    {
      question: "There is no more hot water",
      answer: (
        <>
          <p className="mb-3">Is the water lukewarm or completely cold?</p>
          <p className="mb-3">If the water is cold and an electrical problem has been ruled out, the tank may be empty or a component may be defective.</p>
          <p>Have a plumber assess the problem before deciding whether to replace the tank.</p>
        </>
      ),
    },
    {
      question: "The hot water has a bad smell",
      answer: (
        <>
          <p className="mb-3">Some water sources may contain sulfur, which can cause an unpleasant smell without being dangerous.</p>
          <p>A chemical reaction between the water and the magnesium anode can also be responsible. In this case, replacement with an aluminum anode and tank cleaning are recommended.</p>
        </>
      ),
    },
    {
      question: "The tank is deformed",
      answer: (
        <>
          <p className="mb-3">A pressure problem is likely.</p>
          <p className="mb-3">Make sure a safety valve and expansion tank are properly installed.</p>
          <p>Contact a plumber promptly.</p>
        </>
      ),
    },
    {
      question: "I don't have enough hot water",
      answer: (
        <>
          <p className="mb-3">Check that the hot and cold water pipes are properly connected (not reversed).</p>
          <p className="mb-3">Make sure there are no leaks, that the thermostat is set to 60°C (140°F), and that there has not been an unusual demand for hot water.</p>
          <p>If the problem persists, your water heater may no longer be suited to your current needs.</p>
        </>
      ),
    },
    {
      question: "There is water on the floor or in the drip pan",
      answer: (
        <>
          <p className="mb-3">The water heater, an element, or the safety valve may be the cause.</p>
          <p className="mb-3">Turn off the cold water supply, sponge up the water, and try to identify the source.</p>
          <p>If the problem persists, urgent intervention is necessary.</p>
        </>
      ),
    },
  ]

  const faqChoix = locale === "fr" ? faqChoixFr : faqChoixEn
  const faqSoumission = locale === "fr" ? faqSoumissionFr : faqSoumissionEn
  const faqProblemes = locale === "fr" ? faqProblemesFr : faqProblemesEn

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-white to-cyan-50">
      <header className="py-4 border-b border-slate-200 bg-white/80 backdrop-blur-sm">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <Link href={localizedPath("/", locale)} className="text-slate-800 font-bold text-lg hover:text-cyan-600 transition-colors">
              RemplacementChauffeEau.ca
            </Link>
            <Link
              href={localizedPath("/", locale)}
              className="text-sm text-cyan-600 hover:text-cyan-700 font-medium transition-colors flex items-center gap-1"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              {locale === "fr" ? "Retour au site" : "Back to site"}
            </Link>
          </div>
        </div>
      </header>

      <section className="py-12 lg:py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-800 mb-4">
              {locale === "fr" ? (
                <>Foire aux questions – <span className="text-cyan-600">Chauffe-eau</span></>
              ) : (
                <>Frequently Asked Questions – <span className="text-cyan-600">Water Heaters</span></>
              )}
            </h1>
            <p className="text-lg text-slate-600">
              {locale === "fr" 
                ? "Réponses claires aux questions les plus fréquentes sur les chauffe-eau résidentiels"
                : "Clear answers to the most frequently asked questions about residential water heaters"}
            </p>
          </div>
        </div>
      </section>

      <section className="pb-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto space-y-12">
            <div>
              <h2 className="text-2xl font-bold text-slate-800 mb-6 pb-3 border-b-2 border-cyan-500">
                {locale === "fr" ? "Choix du chauffe-eau" : "Choosing a Water Heater"}
              </h2>
              <Accordion items={faqChoix} />
            </div>

            <div>
              <h2 className="text-2xl font-bold text-slate-800 mb-6 pb-3 border-b-2 border-cyan-500">
                {locale === "fr" ? "Soumissions et installateurs" : "Quotes and installers"}
              </h2>
              <Accordion items={faqSoumission} />
            </div>

            <div>
              <h2 className="text-2xl font-bold text-slate-800 mb-6 pb-3 border-b-2 border-cyan-500">
                {locale === "fr" ? "Problèmes courants et dépannage" : "Common Problems and Troubleshooting"}
              </h2>
              <Accordion items={faqProblemes} />
            </div>

            <div className="mt-12 text-center">
              <button
                onClick={() => {
                  const event = new CustomEvent("openChat")
                  window.dispatchEvent(event)
                }}
                className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-600 to-cyan-700 text-white px-8 py-4 rounded-lg font-bold text-lg hover:from-cyan-700 hover:to-cyan-800 transition-all shadow-lg hover:shadow-xl hover:scale-105"
              >
                <MessageCircle className="w-6 h-6" />
                {t.faq.askJade}
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-gradient-to-r from-cyan-600 to-cyan-700">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-2xl lg:text-3xl font-bold text-white mb-4">
              {locale === "fr" 
                ? "Comparer des soumissions pour un chauffe-eau électrique"
                : "Compare quotes for an electric water heater"}
            </h2>
            <p className="text-lg text-white/90 mb-6">
              {locale === "fr"
                ? "Jusqu’à 3 soumissions gratuites et sans engagement dans le Grand Montréal (selon la disponibilité des installateurs). En cas de fuite active, contactez un service d’urgence."
                : "Up to 3 free, no-obligation quotes in Greater Montreal (installer availability may affect how many you receive). For an active leak, contact an emergency plumbing service."}
            </p>
            <Link
              href={localizedPath("/#soumission", locale)}
              className="inline-flex items-center gap-2 bg-white text-cyan-600 px-8 py-3.5 rounded-lg font-bold text-lg hover:bg-slate-50 transition-all shadow-lg hover:shadow-xl hover:scale-105"
            >
              {locale === "fr" ? "Comparer jusqu’à 3 soumissions gratuites" : "Compare up to 3 free quotes"}
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      <footer className="bg-gradient-to-b from-slate-800 to-slate-900 text-white py-10 border-t-4 border-cyan-500">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-6 mb-8">
            <div>
              <h3 className="font-bold text-lg mb-3 text-cyan-400">{t.footer.siteName}</h3>
              <p className="text-sm text-slate-300">{t.footer.description}</p>
            </div>
            <div>
              <h3 className="font-bold mb-3 text-white">{t.footer.regions}</h3>
              <ul className="text-sm text-slate-300 space-y-1">
                <li>Montréal {locale === "fr" ? "et" : "and"} Rive-Sud</li>
                <li>Laval {locale === "fr" ? "et" : "and"} Rive-Nord</li>
                <li>Longueuil {locale === "fr" ? "et" : "and"} Brossard</li>
                <li>Terrebonne {locale === "fr" ? "et" : "and"} Repentigny</li>
                <li>{locale === "fr" ? "Laurentides" : "Laurentians"}</li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-3 text-white">{t.footer.brands}</h3>
              <ul className="text-sm text-slate-300 space-y-1">
                <li>Giant Expert Plus</li>
                <li>Bradford White</li>
                <li>John Wood</li>
                <li>Rheem</li>
                <li>GSW</li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-3 text-white">{locale === "fr" ? "Liens Rapides" : "Quick Links"}</h3>
              <ul className="text-sm text-slate-300 space-y-1">
                <li>
                  <Link href={localizedPath("/", locale)} className="hover:text-cyan-400 transition-colors">
                    {t.nav.home}
                  </Link>
                </li>
                <li>
                  <Link href={localizedPath("/faq", locale)} className="hover:text-cyan-400 transition-colors">
                    {t.nav.faq}
                  </Link>
                </li>
                <li>
                  <Link href={localizedPath("/partenaires", locale)} className="hover:text-cyan-400 transition-colors">
                    {t.footer.becomePartner}
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-700 pt-6 text-center">
            <p className="text-sm text-slate-400">© 2025 RemplacementChauffeEau.ca - {t.footer.rights}</p>
          </div>
        </div>
      </footer>

      <ChatWidget />
    </div>
  )
}
