import PartnerForm from "@/components/partner-form"
import { CheckCircle, Users, TrendingUp, Shield, Zap, DollarSign, MapPin } from "lucide-react"
import Link from "next/link"
import { getLocale } from "@/lib/locale"
import { getTranslation } from "@/lib/translations"

export const metadata = {
  title: "Devenir Partenaire | Become a Partner | RemplacementChauffeEau.ca",
  description:
    "Recevez des demandes de clients qualifiés en chauffe-eau dans le Grand Montréal. Receive qualified water heater customer leads in Greater Montreal.",
  keywords:
    "partenaire plombier, demandes clients chauffe-eau, leads plomberie Montréal, entrepreneurs chauffe-eau, soumissions plomberie Grand Montréal",
  alternates: {
    canonical: "https://www.remplacementchauffeeau.ca/partenaires",
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default async function PartenairesPage() {
  const locale = await getLocale()
  const t = getTranslation(locale)

  const content = {
    fr: {
      badge: "Places limitées par région",
      h1: "Recevez des demandes de",
      h1Highlight: "clients qualifiés",
      h1End: "en chauffe-eau",
      subtitle: "Nous vous envoyons des demandes réelles. Vous gérez vos prix et vos contrats. Aucune publicité à gérer.",
      trust1: "Partenaires licenciés RBQ",
      trust2: "Vérification effectuée",
      trust3: "Plateforme 100% québécoise",
      offerTitle: "Offre de lancement",
      offerDesc: "Recevez vos premières demandes gratuitement pour tester la plateforme",
      offerNote: "Sans engagement - Places limitées",
      stat1Label: "Demandes/mois",
      stat2Label: "Temps de réponse",
      stat3Label: "Taux de satisfaction",
      howTitle: "Comment fonctionne la plateforme?",
      steps: [
        { step: "1", title: "Le client demande", desc: "Le consommateur remplit une seule demande sur notre plateforme" },
        { step: "2", title: "Analyse automatique", desc: "La demande est analysée et classée selon le secteur et les besoins" },
        { step: "3", title: "Vous recevez", desc: "La demande est envoyée uniquement aux partenaires pertinents" },
        { step: "4", title: "Vous contactez", desc: "Vous contactez le client directement et faites votre offre" },
      ],
      creditNote: "Les demandes non pertinentes sont créditées. Vous ne payez jamais pour des demandes inutiles.",
      pricingTitle: "Modèle économique transparent",
      pricingSubtitle: "Choisissez la formule qui convient à votre volume d'activité",
      starter: "Lot Starter",
      starterDesc: "Idéal pour commencer et tester la plateforme",
      pro: "Lot Pro",
      proDesc: "Meilleur rapport qualité/prix pour volume régulier",
      requests: "demandes",
      popular: "POPULAIRE",
      pricingNote: "Plus le volume est élevé, plus le coût unitaire diminue. Aucun engagement long terme.",
      benefitsTitle: "Avantages pour les partenaires",
      benefits: [
        { icon: TrendingUp, title: "Flux constant de demandes", desc: "Recevez des nouvelles demandes chaque semaine sans effort", color: "text-cyan-400" },
        { icon: Users, title: "Clients déjà motivés", desc: "Les clients ont activement cherché un service de remplacement", color: "text-emerald-400" },
        { icon: DollarSign, title: "Aucun investissement pub", desc: "Pas de Google Ads, pas de SEO à gérer vous-même", color: "text-amber-400" },
        { icon: Shield, title: "Contrôle total", desc: "Gérez votre budget et votre volume selon vos capacités", color: "text-blue-400" },
        { icon: Zap, title: "Plateforme simple", desc: "Interface pensée pour les entrepreneurs, pas le marketing", color: "text-purple-400" },
        { icon: CheckCircle, title: "Demandes qualifiées", desc: "Chaque demande est vérifiée avant d'être envoyée", color: "text-rose-400" },
      ],
      filterTitle: "Nous travaillons uniquement avec des partenaires fiables",
      filterDesc: "Le nombre de partenaires est volontairement limité par région pour garantir la qualité du service et un volume de demandes suffisant pour chaque partenaire.",
      ctaTitle: "Inscrivez-vous maintenant",
      ctaDesc: "Recevez vos premières demandes gratuitement et développez votre entreprise",
      allRegions: "+ toutes les régions",
      backToSite: "Retour au site",
      footerText: "Programme Partenaires",
    },
    en: {
      badge: "Limited spots per region",
      h1: "Receive requests from",
      h1Highlight: "qualified customers",
      h1End: "for water heaters",
      subtitle: "We send you real requests. You manage your prices and contracts. No advertising to manage.",
      trust1: "RBQ licensed partners",
      trust2: "Verification completed",
      trust3: "100% Quebec platform",
      offerTitle: "Launch offer",
      offerDesc: "Receive your first requests free to test the platform",
      offerNote: "No commitment - Limited spots",
      stat1Label: "Requests/month",
      stat2Label: "Response time",
      stat3Label: "Satisfaction rate",
      howTitle: "How does the platform work?",
      steps: [
        { step: "1", title: "Customer requests", desc: "The customer fills out a single request on our platform" },
        { step: "2", title: "Automatic analysis", desc: "The request is analyzed and classified by sector and needs" },
        { step: "3", title: "You receive", desc: "The request is sent only to relevant partners" },
        { step: "4", title: "You contact", desc: "You contact the customer directly and make your offer" },
      ],
      creditNote: "Irrelevant requests are credited. You never pay for useless requests.",
      pricingTitle: "Transparent pricing model",
      pricingSubtitle: "Choose the formula that suits your activity volume",
      starter: "Starter Pack",
      starterDesc: "Ideal to start and test the platform",
      pro: "Pro Pack",
      proDesc: "Best value for regular volume",
      requests: "requests",
      popular: "POPULAR",
      pricingNote: "The higher the volume, the lower the unit cost. No long-term commitment.",
      benefitsTitle: "Benefits for partners",
      benefits: [
        { icon: TrendingUp, title: "Constant flow of requests", desc: "Receive new requests every week without effort", color: "text-cyan-400" },
        { icon: Users, title: "Already motivated customers", desc: "Customers have actively sought a replacement service", color: "text-emerald-400" },
        { icon: DollarSign, title: "No advertising investment", desc: "No Google Ads, no SEO to manage yourself", color: "text-amber-400" },
        { icon: Shield, title: "Total control", desc: "Manage your budget and volume according to your capacity", color: "text-blue-400" },
        { icon: Zap, title: "Simple platform", desc: "Interface designed for contractors, not marketing", color: "text-purple-400" },
        { icon: CheckCircle, title: "Qualified requests", desc: "Each request is verified before being sent", color: "text-rose-400" },
      ],
      filterTitle: "We only work with reliable partners",
      filterDesc: "The number of partners is intentionally limited per region to ensure service quality and sufficient request volume for each partner.",
      ctaTitle: "Sign up now",
      ctaDesc: "Receive your first requests free and grow your business",
      allRegions: "+ all regions",
      backToSite: "Back to site",
      footerText: "Partner Program",
    },
  }

  const c = content[locale]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <header className="py-3 border-b border-white/10 bg-black/30 backdrop-blur-sm">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-cyan-500 rounded-full flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
                </svg>
              </div>
              <span className="text-white font-bold">RemplacementChauffeEau.ca</span>
            </Link>
            <Link href="/" className="text-sm text-cyan-400 hover:text-cyan-300 transition-colors">
              {c.backToSite}
            </Link>
          </div>
        </div>
      </header>

      <section className="py-10 lg:py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start max-w-6xl mx-auto">
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 px-3 py-1.5 rounded-full text-sm font-medium mb-4">
                <Users className="w-4 h-4" />
                {c.badge}
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 leading-tight">
                {c.h1} <span className="text-cyan-400">{c.h1Highlight}</span> {c.h1End}
              </h1>

              <p className="text-lg text-slate-300 mb-6">{c.subtitle}</p>

              <div className="flex flex-wrap gap-3 justify-center lg:justify-start mb-8">
                <div className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-full">
                  <Shield className="w-4 h-4 text-cyan-400" />
                  <span className="text-sm text-white">{c.trust1}</span>
                </div>
                <div className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-full">
                  <CheckCircle className="w-4 h-4 text-emerald-400" />
                  <span className="text-sm text-white">{c.trust2}</span>
                </div>
                <div className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-full">
                  <MapPin className="w-4 h-4 text-amber-400" />
                  <span className="text-sm text-white">{c.trust3}</span>
                </div>
              </div>

              <div className="bg-gradient-to-r from-emerald-600/20 to-cyan-600/20 border border-emerald-500/30 rounded-xl p-5 mb-8">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-emerald-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <Zap className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-1">{c.offerTitle}</h3>
                    <p className="text-emerald-300 font-medium">{c.offerDesc}</p>
                    <p className="text-sm text-slate-400 mt-1">{c.offerNote}</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 text-center lg:text-left">
                <div>
                  <div className="text-2xl lg:text-3xl font-bold text-cyan-400">500+</div>
                  <div className="text-sm text-slate-400">{c.stat1Label}</div>
                </div>
                <div>
                  <div className="text-2xl lg:text-3xl font-bold text-emerald-400">24h</div>
                  <div className="text-sm text-slate-400">{c.stat2Label}</div>
                </div>
                <div>
                  <div className="text-2xl lg:text-3xl font-bold text-amber-400">95%</div>
                  <div className="text-sm text-slate-400">{c.stat3Label}</div>
                </div>
              </div>
            </div>

            <div>
              <PartnerForm locale={locale} />
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-slate-800/50">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl lg:text-3xl font-bold text-center text-white mb-10">{c.howTitle}</h2>

          <div className="grid md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {c.steps.map((item, i) => (
              <div key={i} className="text-center">
                <div className="w-12 h-12 bg-cyan-500 rounded-full flex items-center justify-center mx-auto mb-3 text-xl font-bold text-white">
                  {item.step}
                </div>
                <h3 className="font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-sm text-slate-400">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <div className="inline-flex items-center gap-2 bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 px-4 py-2 rounded-lg">
              <CheckCircle className="w-5 h-5" />
              <span>{c.creditNote}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl lg:text-3xl font-bold text-center text-white mb-4">{c.pricingTitle}</h2>
          <p className="text-center text-slate-400 mb-10 max-w-2xl mx-auto">{c.pricingSubtitle}</p>

          <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 text-center hover:border-cyan-500/50 transition-colors">
              <h3 className="font-bold text-white mb-2">{c.starter}</h3>
              <div className="text-3xl font-bold text-cyan-400 mb-1">50</div>
              <div className="text-sm text-slate-400 mb-4">{c.requests}</div>
              <p className="text-xs text-slate-500">{c.starterDesc}</p>
            </div>

            <div className="bg-gradient-to-b from-cyan-900/50 to-slate-800 border-2 border-cyan-500 rounded-xl p-6 text-center relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-cyan-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                {c.popular}
              </div>
              <h3 className="font-bold text-white mb-2">{c.pro}</h3>
              <div className="text-3xl font-bold text-cyan-400 mb-1">200</div>
              <div className="text-sm text-slate-400 mb-4">{c.requests}</div>
              <p className="text-xs text-slate-500">{c.proDesc}</p>
            </div>
          </div>

          <p className="text-center text-sm text-slate-500 mt-6">{c.pricingNote}</p>
        </div>
      </section>

      <section className="py-12 bg-slate-800/50">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl lg:text-3xl font-bold text-center text-white mb-10">{c.benefitsTitle}</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {c.benefits.map((item, i) => (
              <div key={i} className="bg-slate-900/50 border border-slate-700 rounded-xl p-5">
                <item.icon className={`w-8 h-8 ${item.color} mb-3`} />
                <h3 className="font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-sm text-slate-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center bg-gradient-to-r from-slate-800 to-slate-900 border border-slate-700 rounded-xl p-8">
            <Shield className="w-12 h-12 text-cyan-400 mx-auto mb-4" />
            <h2 className="text-xl lg:text-2xl font-bold text-white mb-3">{c.filterTitle}</h2>
            <p className="text-slate-400">{c.filterDesc}</p>
          </div>
        </div>
      </section>

      <section className="py-12 bg-gradient-to-r from-cyan-600 to-emerald-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl lg:text-3xl font-bold text-white mb-4">{c.ctaTitle}</h2>
          <p className="text-lg text-white/90 mb-6">{c.ctaDesc}</p>
          <div className="flex flex-wrap gap-2 justify-center text-sm text-white/80">
            <span className="bg-white/20 px-3 py-1 rounded-full">Montréal</span>
            <span className="bg-white/20 px-3 py-1 rounded-full">Laval</span>
            <span className="bg-white/20 px-3 py-1 rounded-full">Rive-Nord</span>
            <span className="bg-white/20 px-3 py-1 rounded-full">Rive-Sud</span>
            <span className="bg-white/20 px-3 py-1 rounded-full">Longueuil</span>
            <span className="bg-white/20 px-3 py-1 rounded-full">Laurentides</span>
          </div>
        </div>
      </section>

      <footer className="bg-slate-900 text-white py-6 border-t border-slate-800">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm text-slate-400">© 2025 RemplacementChauffeEau.ca - {c.footerText}</p>
        </div>
      </footer>
    </div>
  )
}
