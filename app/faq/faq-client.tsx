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
      question: "Nouvelle installation, remplacement ou réparation : quelle option choisir?",
      answer: (
        <>
          <p className="mb-3">
            <strong>Nouvelle installation</strong> : il n’y a pas encore de chauffe-eau au même emplacement (nouvelle construction, agrandissement, ajout d’un réservoir).
          </p>
          <p className="mb-3">
            <strong>Installation / Remplacement</strong> : vous voulez changer le réservoir en place. Demandez si l’installateur repart avec l’ancien appareil.
          </p>
          <p className="mb-3">
            <strong>Réparation</strong> : l’eau ne chauffe plus comme avant et vous voulez faire vérifier l’appareil. Vous n’avez pas besoin de savoir quelle pièce est en cause pour faire une demande.
          </p>
          <p>
            Pour trier réparation ou remplacement, ouvrez l’aide{" "}
            <Link href={localizedPath("/reparer-ou-remplacer", locale)} className="text-cyan-600 font-medium underline underline-offset-2 hover:text-cyan-700">
              Réparer ou remplacer
            </Link>
            . Dans le{" "}
            <Link href={localizedPath("/#soumission", locale)} className="text-cyan-600 font-medium underline underline-offset-2 hover:text-cyan-700">
              formulaire
            </Link>
            , choisissez l’option qui correspond à votre situation. Vous pourrez comparer jusqu’à 3 soumissions gratuites pour un chauffe-eau électrique dans le Grand Montréal, selon les disponibilités des installateurs partenaires dans votre secteur.
          </p>
        </>
      ),
    },
    {
      question: "Comment connaître l’âge de mon chauffe-eau?",
      answer: (
        <>
          <p className="mb-3">Pour connaître l&apos;âge de votre chauffe-eau, consultez l&apos;étiquette sur le réservoir (date de fabrication, puissance des éléments, numéro de série). Le fabricant peut aussi déchiffrer l&apos;âge à partir du numéro de série.</p>
          <p className="mb-3">
            Pour la <strong>date d&apos;installation</strong>, la facture ou le contrat de l&apos;installateur fait souvent foi. Elle peut différer de la date de fabrication si l&apos;appareil a été en inventaire avant la pose.
          </p>
          <p>Il n&apos;existe pas d&apos;âge universel après lequel tous les assureurs exigent un remplacement. Chaque police est différente : suivez les instructions de votre assureur et gardez vos documents à portée de main.</p>
        </>
      ),
    },
    {
      question: "Mon assureur demande de remplacer mon chauffe-eau : que faire?",
      answer: (
        <>
          <p className="mb-3">
            Lisez la lettre ou l&apos;avis de votre assureur : il peut demander une preuve d&apos;âge, une inspection ou un remplacement dans un délai précis. Les critères varient d&apos;un contrat à l&apos;autre; il n&apos;y a pas de règle d&apos;âge identique pour tout le Québec.
          </p>
          <p className="mb-3">
            Gardez une photo de l’étiquette et la facture d’installation si vous l’avez. Avant les travaux, demandez à votre assureur ce qu’il veut voir sur la facture finale, par exemple le numéro de série et la date d’installation.
          </p>
          <p>
            Si vous avez une date limite, précisez-la dès le premier échange avec l’installateur.
          </p>
        </>
      ),
    },
    {
      question: "Quelle est la différence entre un chauffe-eau de 40 gallons et de 60 gallons ?",
      answer: (
        <>
          <p className="mb-3">La capacité dépend surtout du nombre d&apos;occupants et de l&apos;usage (douche, bain, lave-vaisselle, etc.).</p>
          <p className="mb-3">En général, 40 gallons convient à un ou deux occupants ou à un usage modéré.</p>
          <p className="mb-3">60 gallons est souvent plus adapté pour trois personnes et plus, une grande baignoire ou une demande simultanée plus élevée.</p>
          <p>
            L&apos;installateur peut confirmer la capacité et les dimensions qui entrent dans l&apos;espace disponible. Vous pouvez{" "}
            <Link href={localizedPath("/#soumission", locale)} className="text-cyan-600 font-medium underline underline-offset-2 hover:text-cyan-700">
              comparer jusqu&apos;à 3 soumissions gratuites
            </Link>{" "}
            dans le Grand Montréal, selon les disponibilités dans votre secteur.
          </p>
        </>
      ),
    },
  ]

  const faqChoixEn = [
    {
      question: "New installation, replacement or repair: which do I need?",
      answer: (
        <>
          <p className="mb-3">
            <strong>New installation</strong>: there is no water heater at that location yet (new build, addition, extra tank).
          </p>
          <p className="mb-3">
            <strong>Installation / Replacement</strong>: you want to replace an existing tank. Ask if the installer will take the old one away.
          </p>
          <p className="mb-3">
            <strong>Repair</strong>: your water isn’t heating as it used to and you’d like someone to check the tank. You don’t need to know which part is at fault.
          </p>
          <p>
            To sort repair or replacement, open{" "}
            <Link href={localizedPath("/reparer-ou-remplacer", locale)} className="text-cyan-600 font-medium underline underline-offset-2 hover:text-cyan-700">
              Repair or replace
            </Link>
            . Pick the option that matches your situation in the{" "}
            <Link href={localizedPath("/#soumission", locale)} className="text-cyan-600 font-medium underline underline-offset-2 hover:text-cyan-700">
              quote form
            </Link>
            . You can compare up to 3 free quotes for an electric water heater in Greater Montreal, depending on verified partner installer availability in your area.
          </p>
        </>
      ),
    },
    {
      question: "How can I find out the age of my water heater?",
      answer: (
        <>
          <p className="mb-3">Check the label on the tank (manufacturing date, element rating, serial number). The manufacturer can often decode age from the serial number.</p>
          <p className="mb-3">
            For the <strong>installation date</strong>, the installer&apos;s invoice or contract is usually the best proof. It may differ from the manufacturing date if the unit sat in stock before install.
          </p>
          <p>There is no universal age when every insurer requires replacement. Policies differ—follow your insurer&apos;s instructions and keep your paperwork handy.</p>
        </>
      ),
    },
    {
      question: "My insurer wants me to replace my water heater: what should I do?",
      answer: (
        <>
          <p className="mb-3">
            Read your insurer&apos;s notice carefully. They may ask for proof of age, an inspection or replacement by a set date. Requirements vary by policy; there is no single age rule across Quebec.
          </p>
          <p className="mb-3">
            Keep a photo of the label and the installation invoice if you have it. Ask your insurer which details they need on the final invoice, such as the serial number and installation date.
          </p>
          <p>
            If there’s a deadline, mention it when you first speak to the installer.
          </p>
        </>
      ),
    },
    {
      question: "What is the difference between a 40-gallon and a 60-gallon water heater?",
      answer: (
        <>
          <p className="mb-3">Capacity depends mainly on how many people live in the home and how you use hot water (showers, baths, dishwasher, etc.).</p>
          <p className="mb-3">40 gallons often suits one or two occupants or lighter use.</p>
          <p className="mb-3">60 gallons is commonly a better fit for three or more people, a large tub or heavier simultaneous demand.</p>
          <p>
            The installer can confirm capacity and whether the tank fits the space. You can{" "}
            <Link href={localizedPath("/#soumission", locale)} className="text-cyan-600 font-medium underline underline-offset-2 hover:text-cyan-700">
              compare up to 3 free quotes
            </Link>{" "}
            in Greater Montreal, depending on availability in your area.
          </p>
        </>
      ),
    },
  ]

  const faqSoumissionFr = [
    {
      question: "Quand va-t-on me contacter après l’envoi du formulaire?",
      answer: `${t.hero.followUp} Ce délai s’applique au premier contact. Il ne garantit ni la réception des soumissions dans les 24 heures ni une visite le jour même. Vous pouvez comparer jusqu’à 3 soumissions gratuites selon les disponibilités locales.`,
    },
    {
      question: "Comment demander jusqu’à 3 soumissions gratuites?",
      answer: (
        <>
          <p className="mb-3">
            Dans le{" "}
            <Link href={localizedPath("/#soumission", locale)} className="text-cyan-600 font-medium underline underline-offset-2 hover:text-cyan-700">
              formulaire
            </Link>, indiquez le type de travaux, la capacité du réservoir et votre secteur, puis vos coordonnées.
          </p>
          <p>
            Vous pouvez comparer jusqu’à 3 soumissions gratuites pour l’installation, le remplacement ou la réparation d’un chauffe-eau électrique dans le Grand Montréal. Le nombre de réponses dépend des disponibilités dans votre secteur.
          </p>
        </>
      ),
    },
    {
      question: "Puis-je refuser toutes les offres?",
      answer: "Oui. La demande est gratuite et sans engagement. Vous pouvez refuser toutes les offres sans frais. L’envoi du formulaire ne réserve pas de rendez-vous.",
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
      question: "Un prix clé en main peut-il changer si les travaux prennent plus de temps?",
      answer: (
        <>
          <p className="mb-3">
            Demandez à l’installateur de confirmer par écrit si le prix est fixe pour les travaux prévus ou si des heures supplémentaires peuvent vous être facturées. Faites aussi préciser ce qui serait considéré comme un travail en plus.
          </p>
          <p className="mb-3">
            Posez la question directement : « Est-ce que vous repartez avec mon ancien chauffe-eau, sans frais supplémentaires? » Le débrancher et l’emporter sont deux choses différentes.
          </p>
          <Link href={localizedPath("/comment-ca-marche", locale)} className="font-medium text-cyan-800 underline">{t.hero.checklist}</Link>
        </>
      ),
    },
    {
      question: "Pourquoi pourrais-je recevoir moins de 3 soumissions?",
      answer: (
        <>
          <p className="mb-3">
            Vous pouvez comparer jusqu’à 3 soumissions gratuites. Le nombre de réponses dépend du type de travaux et des disponibilités dans votre secteur.
          </p>
          <p>
            RemplacementChauffeEau.ca transmet votre demande aux partenaires vérifiés; chaque installateur décide s&apos;il répond. Vous pouvez refuser toutes les offres sans frais.
          </p>
        </>
      ),
    },
    {
      question: "Chauffe-eau en condo dans le Grand Montréal : quoi prévoir?",
      answer: (
        <>
          <p className="mb-3">
            Vérifiez auprès du syndicat ou de la gestion : règles pour les travaux, réservation d&apos;ascenseur ou de salle mécanique, heures autorisées et assurance responsabilité. Certains immeubles exigent un avis écrit avant l&apos;intervention.
          </p>
          <p className="mb-3">
            Quand l’installateur vous contacte, indiquez votre étage et le chemin à prendre pour sortir le réservoir. Une photo prise depuis l’entrée du placard peut l’aider à voir l’espace disponible.
          </p>
          <p>
            Demandez qui protège les planchers des aires communes et qui s’occupe de sortir le vieux réservoir de l’immeuble.
          </p>
        </>
      ),
    },
  ]

  const faqSoumissionEn = [
    {
      question: "How soon will I hear back after submitting the form?",
      answer: `${t.hero.followUp} That’s the time to first contact, not a promise of quotes or a visit within 24 hours. You can compare up to 3 free quotes depending on local availability.`,
    },
    {
      question: "How do I request up to 3 free quotes?",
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
            You can compare up to 3 free quotes for electric water heater installation, replacement or repair in Greater Montreal. The number of responses depends on installer availability in your area.
          </p>
        </>
      ),
    },
    {
      question: "Can I decline all offers?",
      answer: "Yes. The service is free and you can decline all offers without a fee. Submitting the form does not book an appointment.",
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
      question: "Can an all-in price change if the job takes longer?",
      answer: (
        <>
          <p className="mb-3">
            Ask the installer to confirm in writing whether the price is fixed for the agreed work or whether you could be billed for extra hours. Ask what would count as additional work.
          </p>
          <p className="mb-3">
            A useful follow-up is “Will you take my old tank away at no extra charge?” Disconnecting it and hauling it away are separate jobs.
          </p>
          <Link href={localizedPath("/comment-ca-marche", locale)} className="font-medium text-cyan-800 underline">{t.hero.checklist}</Link>
        </>
      ),
    },
    {
      question: "Why might I receive fewer than 3 quotes?",
      answer: (
        <>
          <p className="mb-3">
            You can compare up to 3 free quotes. How many replies you get depends on the work you need and installer availability in your area.
          </p>
          <p>
            RemplacementChauffeEau.ca forwards your request to verified partners; each installer chooses whether to reply. You can decline all offers at no charge.
          </p>
        </>
      ),
    },
    {
      question: "Condo water heater in Greater Montreal: what should I plan for?",
      answer: (
        <>
          <p className="mb-3">
            Check with the syndicate or property manager: work rules, elevator or mechanical room booking, allowed hours and liability insurance. Some buildings require written notice before work starts.
          </p>
          <p className="mb-3">
            When you speak with the installer, mention your floor and the route out of the building. A photo taken from the closet doorway can help show how much space there is around the tank.
          </p>
          <p>
            Ask who will protect the floors in common areas and take the old tank out of the building.
          </p>
        </>
      ),
    },
  ]

  const faqProblemesFr = [
    {
      question: "Il n'y a plus d'eau chaude",
      answer: (
        <>
          <p className="mb-3"><strong>Quel âge a votre chauffe-eau? Est-ce qu’il coule?</strong> Ce sont les deux premières questions à préparer pour le plombier.</p>
          <p className="mb-3">S’il n’y a pas de fuite visible, notez si l’eau est tiède ou complètement froide et si le problème touche tous les robinets. Si vous ne connaissez pas l’âge du réservoir, une photo de son étiquette peut aider.</p>
          <p>Faites évaluer la situation par un plombier licencié avant de décider entre réparation et remplacement. Ne démontez pas les éléments ni le panneau électrique vous-même.</p>
          <p className="mt-3">
            <Link href={localizedPath("/reparer-ou-remplacer", locale)} className="text-cyan-600 font-medium underline underline-offset-2 hover:text-cyan-700">
              Réparer ou remplacer : aide en 4 questions
            </Link>
          </p>
        </>
      ),
    },
    {
      question: "L'eau chaude dégage une mauvaise odeur",
      answer: (
        <>
          <p className="mb-3">Précisez si l’odeur est présente seulement dans l’eau chaude ou aussi dans l’eau froide, et depuis quand vous la remarquez.</p>
          <p>Une anode ou des dépôts dans le réservoir peuvent aussi être en cause. Faites diagnostiquer la situation par un plombier licencié (RBQ) : l&apos;entretien du réservoir et le remplacement d&apos;anode ne sont pas des travaux à entreprendre seul sans formation.</p>
        </>
      ),
    },
    {
      question: "Le réservoir est déformé",
      answer: (
        <>
          <p className="mb-3">Un réservoir déformé ou gonflé indique souvent une surpression ou un problème sérieux. N&apos;essayez pas de réparer ou de percer le réservoir vous-même.</p>
          <p>Cessez d’utiliser l’appareil, gardez vos distances et appelez sans délai un service de plomberie d’urgence.</p>
        </>
      ),
    },
    {
      question: "Je n'ai pas assez d'eau chaude",
      answer: (
        <>
          <p className="mb-3">Notez si le problème est récent ou si plusieurs personnes utilisent l&apos;eau chaude en même temps.</p>
          <p className="mb-3">Vérifiez qu&apos;aucune robinetterie ne coule et qu&apos;aucune valve de dérivation (bidet, etc.) n&apos;envoie de l&apos;eau froide dans le circuit chaud. Ne manipulez pas le câblage ou les éléments chauffants vous-même.</p>
          <p>Si la situation dure ou s&apos;aggrave, faites évaluer le chauffe-eau par un professionnel. Il pourra vérifier thermostat, éléments et capacité par rapport à vos besoins.</p>
        </>
      ),
    },
    {
      question: "Il y a de l'eau au sol ou dans le bac de rétention",
      answer: (
        <>
          <p>Faites inspecter l&apos;appareil par un plombier licencié pour confirmer la cause et la marche à suivre (réparation ou remplacement).</p>
        </>
      ),
    },
  ]

  const faqProblemesEn = [
    {
      question: "There is no more hot water",
      answer: (
        <>
          <p className="mb-3"><strong>How old is your water heater? Is it leaking?</strong> Start with those two details when you call a plumber.</p>
          <p className="mb-3">If there’s no visible leak, note whether the water is lukewarm or completely cold and whether every tap is affected. If you’re unsure of the tank’s age, a photo of the label can help.</p>
          <p>Have a licensed plumber assess the situation before choosing repair or replacement. Do not open the electrical cover or remove heating elements on your own.</p>
          <p className="mt-3">
            <Link href={localizedPath("/reparer-ou-remplacer", locale)} className="text-cyan-600 font-medium underline underline-offset-2 hover:text-cyan-700">
              Repair or replace: 4-question helper
            </Link>
          </p>
        </>
      ),
    },
    {
      question: "The hot water has a bad smell",
      answer: (
        <>
          <p className="mb-3">Tell the plumber whether you notice the smell in hot water only or in cold water too, and when it started.</p>
          <p>The anode or sediment in the tank can also contribute. Have a licensed plumber (RBQ) diagnose it—tank flushing and anode work are not DIY jobs without proper training.</p>
        </>
      ),
    },
    {
      question: "The tank is deformed",
      answer: (
        <>
          <p className="mb-3">A bulging or deformed tank often signals overpressure or a serious failure. Do not try to repair or puncture the tank yourself.</p>
          <p>Stop using the unit and keep your distance.</p>
        </>
      ),
    },
    {
      question: "I don't have enough hot water",
      answer: (
        <>
          <p className="mb-3">Note whether the issue is new or happens when several people use hot water at once.</p>
          <p className="mb-3">Check for dripping fixtures or bypass valves sending cold into the hot line. Do not open the electrical cover or adjust heating elements on your own.</p>
          <p>If it continues or worsens, have a professional assess the unit. They can check thermostat, elements and whether capacity still fits your household.</p>
        </>
      ),
    },
    {
      question: "There is water on the floor or in the drip pan",
      answer: (
        <>
          <p>Have a licensed plumber inspect the unit to confirm the cause and whether repair or replacement is appropriate.</p>
        </>
      ),
    },
  ]

  const faqChoix = locale === "fr" ? faqChoixFr : faqChoixEn
  const faqSoumission = locale === "fr" ? faqSoumissionFr : faqSoumissionEn
  const faqProblemes = locale === "fr" ? faqProblemesFr : faqProblemesEn

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-white to-cyan-50">
      <section className="py-12 lg:py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-800 mb-4">
              {locale === "fr" ? (
                <>Foire aux questions – <span className="text-cyan-600">chauffe-eau électrique</span></>
              ) : (
                <>Frequently Asked Questions – <span className="text-cyan-600">electric water heaters</span></>
              )}
            </h1>
            <p className="text-lg text-slate-600">
              {locale === "fr"
                ? "Grand Montréal : comparer jusqu’à 3 soumissions, vérifier un installateur et préparer une réparation ou un remplacement"
                : "Greater Montreal: compare up to 3 quotes, check an installer and prepare a repair or replacement"}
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
                ? "Jusqu’à 3 soumissions gratuites et sans engagement dans le Grand Montréal (selon la disponibilité des installateurs)."
                : "Up to 3 free, no-obligation quotes in Greater Montreal (installer availability may affect how many you receive)."}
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
