import Link from "next/link"
import { localizedPath } from "@/lib/locale"
import type { Locale } from "@/lib/translations"

export default function PrivacyPage({ locale }: { locale: Locale }) {
  const fr = locale === "fr"
  const home = localizedPath("/", locale)
  const form = localizedPath("/#soumission", locale)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-white to-cyan-50">
      <main className="mx-auto max-w-3xl px-4 py-10 sm:py-14">
        <p className="text-sm text-slate-500">
          <Link href={home} className="text-cyan-800 underline-offset-2 hover:underline">
            RemplacementChauffeEau.ca
          </Link>
        </p>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          {fr ? "Confidentialité" : "Privacy"}
        </h1>
        <p className="mt-3 text-slate-600">
          {fr
            ? "Comment RemplacementChauffeEau.ca traite les renseignements personnels des propriétaires du Grand Montréal (Loi 25)."
            : "How RemplacementChauffeEau.ca handles personal information for Greater Montreal homeowners (Quebec Law 25)."}
        </p>

        <div className="prose prose-slate mt-8 max-w-none space-y-6 text-slate-700">
          <section>
            <h2 className="text-xl font-semibold text-slate-900">
              {fr ? "Qui nous sommes" : "Who we are"}
            </h2>
            <p>
              {fr
                ? "RemplacementChauffeEau.ca est une plateforme de mise en relation. Nous facilitons la comparaison d’un maximum de 3 soumissions gratuites pour l’installation, le remplacement ou la réparation de chauffe-eau électriques résidentiels. Les travaux sont réalisés par des installateurs partenaires vérifiés, pas par la plateforme."
                : "RemplacementChauffeEau.ca is a matching platform. We help homeowners compare up to 3 free quotes for residential electric water heater installation, replacement or repair. Verified partner installers carry out the work — not the platform."}
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-900">
              {fr ? "Renseignements recueillis" : "Information we collect"}
            </h2>
            <p>
              {fr
                ? "Lorsque vous utilisez le "
                : "When you use the "}
              <Link href={form} className="text-cyan-800 underline underline-offset-2">
                {fr ? "formulaire de demande" : "request form"}
              </Link>
              {fr
                ? ", nous recueillons notamment votre nom, courriel, téléphone, ville ou code postal, type de travaux, capacité du réservoir et les détails que vous fournissez. Un témoin sur votre navigateur retient si la visite vient d’une annonce, d’une recherche ou d’un accès direct, et la dernière étape du formulaire atteinte. Il ne contient ni nom ni coordonnées. Lorsque vous ouvrez une soumission ou cliquez pour l’accepter, nous enregistrons cette action pour savoir où la demande s’arrête. Le chat FAQ peut enregistrer les messages que vous envoyez pour y répondre."
                : ", we collect your name, email, phone, city or postal code, type of work, tank capacity and any details you provide. A cookie on your browser stores whether the visit came from an ad, a search, or a direct visit, and the last form step reached. It does not store your name or contact details. When you open a quote or click to accept it, we record that action so we can see where the request stopped. The FAQ chat may store the messages you send so we can reply."}
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-900">
              {fr ? "Utilisation" : "How we use it"}
            </h2>
            <p>
              {fr
                ? "Nous utilisons ces renseignements pour vous contacter sous 24 h, transmettre votre demande aux installateurs partenaires disponibles dans votre secteur, et améliorer le service. Nous n’affichons pas de tarifs publics et nous ne traitons pas de paiement sur le site."
                : "We use this information to contact you within 24 hours, share your request with available partner installers in your area, and improve the service. We do not publish public rates and we do not process payments on the site."}
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-900">
              {fr ? "Communication aux partenaires" : "Sharing with partners"}
            </h2>
            <p>
              {fr
                ? "Les détails de votre projet et vos coordonnées sont transmis aux installateurs partenaires vérifiés (licence RBQ et appartenance à la CMMTQ) susceptibles d’intervenir dans votre secteur. Chaque partenaire traite ces renseignements pour vous proposer une soumission ou un diagnostic."
                : "Your project details and contact information are shared with verified partner installers (RBQ licence and CMMTQ membership) who may serve your area. Each partner uses that information to prepare a quote or assessment."}
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-900">
              {fr ? "Conservation et sécurité" : "Retention and security"}
            </h2>
            <p>
              {fr
                ? "Nous conservons les demandes le temps nécessaire au suivi et aux obligations légales, puis les limitons ou les supprimons. L’accès est restreint aux personnes qui traitent les demandes."
                : "We keep requests as long as needed for follow-up and legal obligations, then limit or delete them. Access is limited to people who handle requests."}
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-900">
              {fr ? "Vos droits" : "Your rights"}
            </h2>
            <p>
              {fr
                ? "Vous pouvez demander l’accès, la rectification ou le retrait de vos renseignements, sous réserve des exceptions prévues par la loi. Écrivez à "
                : "You may request access to, correction of, or withdrawal of your information, subject to legal exceptions. Email "}
              <a href="mailto:inforemplacementchauffeeau@gmail.com" className="text-cyan-800 underline underline-offset-2">
                inforemplacementchauffeeau@gmail.com
              </a>
              {fr ? "." : "."}
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-900">
              {fr ? "Mise à jour" : "Updates"}
            </h2>
            <p>
              {fr
                ? "Cette page peut être mise à jour lorsque nos pratiques changent. La version publiée ici fait foi."
                : "This page may be updated when our practices change. The version published here is the current one."}
            </p>
          </section>
        </div>
      </main>
    </div>
  )
}
