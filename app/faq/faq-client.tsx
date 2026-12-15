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
            <strong>Installation / remplacement</strong> : un réservoir est déjà en place et doit être remplacé (fin de vie, fuite du réservoir, obligation d’assurance, capacité inadéquate). L’installateur retire l’ancien appareil et raccorde le nouveau.
          </p>
          <p className="mb-3">
            <strong>Réparation</strong> : le réservoir est encore utilisable, mais un composant pose problème (thermostat, élément, soupape, anode). Une réparation peut suffire; l’installateur pourra dire si un remplacement vaut mieux selon l’état du réservoir.
          </p>
          <p>
            Dans le{" "}
            <Link href={localizedPath("/#soumission", locale)} className="text-cyan-600 font-medium underline underline-offset-2 hover:text-cyan-700">
              formulaire
            </Link>
            , choisissez l’option qui correspond à votre situation. Vous pourrez comparer jusqu’à 3 soumissions gratuites pour un chauffe-eau électrique dans le Grand Montréal, selon les disponibilités des installateurs partenaires dans votre secteur.
          </p>
        </>
      ),
    },
    {
      question: "Comment connaître l'âge de mon chauffe-eau ?",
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
            Rassemblez la plaque signalétique, la facture d&apos;installation si vous l&apos;avez, et les photos utiles. Après les travaux, conservez la facture finale de l&apos;installateur : c&apos;est souvent ce document que l&apos;assureur veut pour clore le dossier.
          </p>
          <p>
            RemplacementChauffeEau.ca n&apos;est pas le plombier : nous transmettons votre demande à des installateurs partenaires vérifiés qui réalisent les travaux. Pour comparer jusqu&apos;à 3 soumissions gratuites,{" "}
            <Link href={localizedPath("/#soumission", locale)} className="text-cyan-600 font-medium underline underline-offset-2 hover:text-cyan-700">
              utilisez le formulaire
            </Link>{" "}
            (disponibilité selon votre secteur).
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
            <strong>Installation / replacement</strong>: a tank is already there and must be swapped (end of life, tank leak, insurer requirement, undersized unit). The installer removes the old unit and connects the new one.
          </p>
          <p className="mb-3">
            <strong>Repair</strong>: the tank is still serviceable but a part is failing (thermostat, element, valve, anode). Repair may be enough; the installer can advise if replacement makes more sense given tank condition.
          </p>
          <p>
            Pick the option that matches your situation in the{" "}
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
            Gather the rating label, installation invoice if you have it, and helpful photos. After the work, keep the installer&apos;s final invoice—insurers often need it to close the file.
          </p>
          <p>
            RemplacementChauffeEau.ca connects you with verified partner installers; we are not the plumber doing the work. To compare up to 3 free quotes,{" "}
            <Link href={localizedPath("/#soumission", locale)} className="text-cyan-600 font-medium underline underline-offset-2 hover:text-cyan-700">
              use the form
            </Link>{" "}
            (availability varies by area).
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
      question: "Que comparer dans les soumissions (travaux et garanties)?",
      answer: (
        <>
          <p className="mb-3">
            Pour une <strong>installation ou un remplacement</strong> : même capacité et dimensions, modèle ou équivalent, raccordements, permis si requis, retrait et disposition de l&apos;ancien réservoir, mise en service et tests de sécurité.
          </p>
          <p className="mb-3">
            Pour une <strong>réparation</strong> : diagnostic, pièces, main-d&apos;œuvre, et ce qui se passe si le réservoir doit finalement être remplacé.
          </p>
          <p className="mb-3">
            Dans tous les cas : prix total, taxes, date prévue, et ce qui est exclu (travaux électriques majeurs, réparations de plancher, etc.).
          </p>
          <p>Séparez la garantie du fabricant sur l&apos;équipement de la garantie de main-d&apos;œuvre de l&apos;installateur, et gardez les soumissions par écrit.</p>
        </>
      ),
    },
    {
      question: "Pourquoi pourrais-je recevoir moins de 3 soumissions?",
      answer: (
        <>
          <p className="mb-3">
            Jusqu&apos;à 3 soumissions gratuites est un maximum, pas une garantie. Le nombre de réponses dépend des installateurs partenaires disponibles dans votre secteur, de la nature des travaux (réparation, urgence, accès difficile) et de leur charge de travail.
          </p>
          <p className="mb-3">
            Une demande très détaillée (type de travaux, capacité, municipalité, photos d&apos;accès) aide les installateurs à évaluer le mandat. En copropriété, précisez les contraintes d&apos;accès dès le départ.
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
            Décrivez l&apos;accès dans le formulaire : étage, dimensions de portes et couloirs, présence d&apos;un bac de rétention, drain et espace pour retirer l&apos;ancien réservoir. Les photos larges de l&apos;emplacement sont souvent plus utiles qu&apos;un gros plan de la plaque.
          </p>
          <p>
            Demandez dans chaque soumission si la livraison, la protection des lieux communs et le retrait du vieux réservoir sont inclus. Pour comparer jusqu&apos;à 3 soumissions gratuites,{" "}
            <Link href={localizedPath("/#soumission", locale)} className="text-cyan-600 font-medium underline underline-offset-2 hover:text-cyan-700">
              indiquez votre secteur
            </Link>{" "}
            (selon les disponibilités des installateurs partenaires).
          </p>
        </>
      ),
    },
  ]

  const faqSoumissionEn = [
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
      question: "What should I compare in quotes (scope and warranties)?",
      answer: (
        <>
          <p className="mb-3">
            For <strong>installation or replacement</strong>: same capacity and dimensions, model or equivalent, connections, permits if required, old tank removal and disposal, startup and safety checks.
          </p>
          <p className="mb-3">
            For <strong>repair</strong>: diagnosis, parts, labour, and what happens if the tank must be replaced after all.
          </p>
          <p className="mb-3">
            In every case: total price, taxes, scheduled date, and exclusions (major electrical work, floor repairs, etc.).
          </p>
          <p>Separate the manufacturer&apos;s equipment warranty from the installer&apos;s labour warranty, and keep quotes in writing.</p>
        </>
      ),
    },
    {
      question: "Why might I receive fewer than 3 quotes?",
      answer: (
        <>
          <p className="mb-3">
            Up to 3 free quotes is a maximum, not a guarantee. How many installers respond depends on verified partner availability in your area, the type of job (repair, urgency, difficult access) and their workload.
          </p>
          <p className="mb-3">
            A clear request (work type, capacity, municipality, access photos) helps installers assess the job. In a condo, mention access rules up front.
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
            Describe access in the form: floor, door and hallway sizes, drip pan, drain and space to remove the old tank. Wide photos of the whole area often help more than a close-up of the label.
          </p>
          <p>
            Ask in each quote whether delivery, protection of common areas and old tank removal are included. To compare up to 3 free quotes,{" "}
            <Link href={localizedPath("/#soumission", locale)} className="text-cyan-600 font-medium underline underline-offset-2 hover:text-cyan-700">
              enter your service area
            </Link>{" "}
            (depending on partner installer availability).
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
          <p className="mb-3">L'eau est-elle tiède ou complètement froide ?</p>
          <p className="mb-3">Si l'eau est froide et qu'un problème électrique a été exclu, le réservoir pourrait être vide ou un composant défectueux.</p>
          <p>Faites évaluer la situation par un plombier licencié avant de décider entre réparation et remplacement. Ne démontez pas les éléments ni le panneau électrique vous-même.</p>
        </>
      ),
    },
    {
      question: "L'eau chaude dégage une mauvaise odeur",
      answer: (
        <>
          <p className="mb-3">Certaines sources d&apos;eau contiennent du soufre, ce qui peut donner une odeur désagréable sans signifier un danger immédiat.</p>
          <p>Une anode ou des dépôts dans le réservoir peuvent aussi être en cause. Faites diagnostiquer la situation par un plombier licencié (RBQ) : l&apos;entretien du réservoir et le remplacement d&apos;anode ne sont pas des travaux à entreprendre seul sans formation.</p>
        </>
      ),
    },
    {
      question: "Le réservoir est déformé",
      answer: (
        <>
          <p className="mb-3">Un réservoir déformé ou gonflé indique souvent une surpression ou un problème sérieux. N&apos;essayez pas de réparer ou de percer le réservoir vous-même.</p>
          <p>Coupez l&apos;alimentation électrique au disjoncteur si vous pouvez le faire en toute sécurité, évitez d&apos;utiliser l&apos;appareil et appelez sans délai un plombier licencié ou, en cas de fuite active, un service d&apos;urgence.</p>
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
          <p className="mb-3">Une fuite peut venir du réservoir, d&apos;un raccord, de la soupape de sûreté ou d&apos;un élément. En cas de fuite importante, contactez un service d&apos;urgence plutôt que d&apos;attendre une réponse en ligne.</p>
          <p className="mb-3">Si la fuite est lente et que vous savez comment fermer l&apos;arrivée d&apos;eau froide vers le chauffe-eau, vous pouvez le faire pour limiter les dégâts — sans toucher au panneau électrique si l&apos;eau risque d&apos;atteindre le câblage.</p>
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
          <p className="mb-3">Is the water lukewarm or completely cold?</p>
          <p className="mb-3">If the water is cold and an electrical problem has been ruled out, the tank may be empty or a component may be defective.</p>
          <p>Have a licensed plumber assess the situation before choosing repair or replacement. Do not open the electrical cover or remove heating elements on your own.</p>
        </>
      ),
    },
    {
      question: "The hot water has a bad smell",
      answer: (
        <>
          <p className="mb-3">Some water supplies contain sulfur, which can cause an unpleasant smell without necessarily meaning immediate danger.</p>
          <p>The anode or sediment in the tank can also contribute. Have a licensed plumber (RBQ) diagnose it—tank flushing and anode work are not DIY jobs without proper training.</p>
        </>
      ),
    },
    {
      question: "The tank is deformed",
      answer: (
        <>
          <p className="mb-3">A bulging or deformed tank often signals overpressure or a serious failure. Do not try to repair or puncture the tank yourself.</p>
          <p>Shut off power at the breaker if you can do so safely, stop using the unit, and call a licensed plumber promptly—or emergency service if there is active leaking.</p>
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
          <p className="mb-3">Leaks can come from the tank, fittings, relief valve or an element. For a major leak, call emergency service rather than waiting for an online quote response.</p>
          <p className="mb-3">If the leak is slow and you know how to shut off cold water to the heater, you may do that to limit damage—without touching electrical parts if water could reach wiring.</p>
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
                ? "Chauffe-eau électrique résidentiel dans le Grand Montréal : choix, soumissions et situations courantes"
                : "Residential electric water heaters in Greater Montreal: choices, quotes and common situations"}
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
