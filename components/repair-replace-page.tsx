"use client"

import Link from "next/link"
import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  CalendarClock,
  ChevronDown,
  CircleHelp,
  Clock,
  Droplets,
  ExternalLink,
  Gauge,
  HardHat,
  ListChecks,
  MapPin,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  Thermometer,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react"
import PageTrail from "@/components/page-trail"
import RepairReplaceQuiz from "@/components/repair-replace-quiz"
import { Button } from "@/components/ui/button"
import { localizedPath } from "@/lib/locale"
import { repairReplaceFaq } from "@/lib/repair-replace"
import { getTranslation, type Locale } from "@/lib/translations"

type Tone = "danger" | "warn" | "ok"
type NoteIcon = "calendar" | "shield" | "hardhat" | "thermometer"
type CaseIcon = "thermometer" | "zap"
type QuickIcon = "alert" | "droplets" | "wrench" | "refresh"
type ResourceIcon = "workflow" | "help" | "pipette" | "models"

interface QuickItem {
  tone: Tone
  icon: QuickIcon
  sign: string
  advice: string
}

interface ScaleSegment {
  label: string
  detail: string
  tone: Tone
}

interface WarrantyTable {
  caption: string
  head: [string, string, string]
  rows: [string, string, string][]
  footnote: string
}

interface NoteCase {
  icon: CaseIcon
  title: string
  body: string
}

interface Note {
  id: string
  icon: NoteIcon
  eyebrow: string
  title: string
  lead?: string
  bullets?: string[]
  scale?: ScaleSegment[]
  scaleLabel?: string
  table?: WarrantyTable
  cases?: NoteCase[]
  footnote?: string
}

interface ResourceItem {
  href: string
  icon: ResourceIcon
  title: string
  text: string
}

interface PageCopy {
  eyebrow: string
  title: string
  lead: string
  disclaimer: string
  safety: string
  heroCta: string
  heroCtaSecondary: string
  quickTitle: string
  quickLead: string
  quick: QuickItem[]
  quickLink: string
  tocLabel: string
  toc: { href: string; label: string }[]
  testTitle: string
  testLead: string
  notesTitle: string
  notesLead: string
  notes: Note[]
  faqTitle: string
  linksTitle: string
  linksLead: string
  resources: ResourceItem[]
  citiesTitle: string
  citiesLead: string
  cities: { slug: string; label: string }[]
  officialTitle: string
  official: { href: string; label: string }[]
  newTab: string
  ctaTitle: string
  ctaText: string
  ctaButton: string
}

const noteIcons: Record<NoteIcon, LucideIcon> = {
  calendar: CalendarClock,
  shield: ShieldCheck,
  hardhat: HardHat,
  thermometer: Thermometer,
}

const caseIcons: Record<CaseIcon, LucideIcon> = { thermometer: Thermometer, zap: Zap }

const quickIcons: Record<QuickIcon, LucideIcon> = {
  alert: AlertTriangle,
  droplets: Droplets,
  wrench: Wrench,
  refresh: RefreshCw,
}

const resourceIcons: Record<ResourceIcon, LucideIcon> = {
  workflow: ListChecks,
  help: CircleHelp,
  pipette: Wrench,
  models: BadgeCheck,
}

const tones: Record<Tone, { tile: string; dot: string }> = {
  danger: { tile: "bg-red-100 text-red-700", dot: "bg-red-500" },
  warn: { tile: "bg-amber-100 text-amber-800", dot: "bg-amber-500" },
  ok: { tile: "bg-cyan-100 text-cyan-800", dot: "bg-cyan-600" },
}

const rbqUrl = "https://www.rbq.gouv.qc.ca/vous-etes/citoyen/verifier-la-licence-dun-entrepreneur/"
const cmmtqUrl = "https://www.cmmtq.org/boutique/repertoire_membres_cmmtq.php"
const opcUrl =
  "https://www.opc.gouv.qc.ca/consommateur/bien-service/habitation-renovation/renovation/conseils/electricien-plombier"

const copy: Record<Locale, PageCopy> = {
  fr: {
    eyebrow: "4 questions · 2 minutes",
    title: "Réparer ou remplacer un chauffe-eau électrique?",
    lead: "Quatre questions pour trier la demande. Ce n’est pas un diagnostic : un plombier licencié confirme sur place. Ensuite, vous pouvez comparer jusqu’à 3 soumissions gratuites selon les disponibilités dans votre secteur.",
    disclaimer: "RemplacementChauffeEau.ca met en relation. Nous n’intervenons pas sur l’appareil et nous n’ouvrons pas de dossier d’urgence.",
    safety: "N’ouvrez pas le panneau électrique et ne démontez pas les éléments vous-même.",
    heroCta: "Faire le test en 4 questions",
    heroCtaSecondary: "Comparer jusqu’à 3 soumissions gratuites",
    quickTitle: "En bref",
    quickLead: "Ce que le triage donne le plus souvent :",
    quick: [
      {
        tone: "danger",
        icon: "alert",
        sign: "Réservoir déformé ou gonflé",
        advice: "Urgence : cessez d’utiliser l’appareil et appelez un service de plomberie d’urgence.",
      },
      {
        tone: "warn",
        icon: "droplets",
        sign: "Eau qui sort du réservoir",
        advice: "Remplacement : un réservoir qui fuit par la paroi ne se répare pas.",
      },
      {
        tone: "ok",
        icon: "wrench",
        sign: "Moins de 8 ans, sans fuite",
        advice: "Réparation d’abord : élément ou thermostat à vérifier.",
      },
      {
        tone: "warn",
        icon: "refresh",
        sign: "10 ans ou plus, eau tiède",
        advice: "Remplacement à envisager : un plombier confirme sur place.",
      },
    ],
    quickLink: "Pas sûr de votre cas? Répondez aux 4 questions",
    tocLabel: "Sur cette page",
    toc: [
      { href: "#test", label: "Le test en 4 questions" },
      { href: "#comprendre", label: "Les 4 repères" },
      { href: "#faq", label: "Questions fréquentes" },
      { href: "#pour-aller-plus-loin", label: "Pour aller plus loin" },
    ],
    testTitle: "Réparer ou remplacer : le test en 4 questions",
    testLead: "Répondez selon ce que vous voyez. Le résultat s’affiche tout de suite, sans inscription.",
    notesTitle: "Ce qui compte vraiment avant de décider",
    notesLead: "Quatre repères pour comprendre ce qu’un plombier regarde.",
    notes: [
      {
        id: "age",
        icon: "calendar",
        eyebrow: "L’âge du réservoir",
        title: "À partir d’environ 8 ans, une panne coûte souvent plus cher à réparer qu’à remplacer",
        scaleLabel: "Durée de vie d’un chauffe-eau électrique à réservoir",
        scale: [
          { label: "Moins de 8 ans", detail: "Réparation d’abord", tone: "ok" },
          { label: "8 à 12 ans", detail: "Réparation ou remplacement", tone: "warn" },
          { label: "Plus de 12 ans", detail: "Remplacement à prévoir", tone: "danger" },
        ],
        bullets: [
          "Un chauffe-eau électrique à réservoir dure souvent entre 8 et 12 ans.",
          "L’année à retenir est celle de la plaque signalétique, sur le côté du réservoir. L’année où vous avez emménagé ne dit rien.",
        ],
      },
      {
        id: "garantie",
        icon: "shield",
        eyebrow: "La garantie du réservoir",
        title: "La garantie n’est pas de 10 ans pour tous",
        lead: "La garantie indiquée en années porte surtout sur le réservoir : s’il fuit pendant cette période, le fabricant fournit en général un appareil de remplacement.",
        table: {
          caption: "Garanties courantes au Québec pour des modèles résidentiels",
          head: ["Modèle", "Réservoir", "Pièces"],
          rows: [
            ["Giant Standard", "6 ans", "1 an"],
            ["Cascade", "8 ans", "5 ans"],
            ["Super Cascade", "10 ans", "5 ans"],
          ],
          footnote: "Garanties courantes au Québec pour des modèles résidentiels. La durée part en général de la date d’installation.",
        },
        bullets: [
          "John Wood et Rheem vendent aussi des modèles résidentiels à 6 ans.",
          "Même quand le fabricant fournit le réservoir, le retrait, la pose et la reprise de l’ancien appareil restent souvent à part.",
        ],
      },
      {
        id: "main-oeuvre",
        icon: "hardhat",
        eyebrow: "La garantie de main-d’œuvre",
        title: "Le fabricant couvre souvent la main-d’œuvre un an seulement",
        bullets: [
          "Une garantie prolongée de main-d’œuvre, si elle a été achetée, peut couvrir le déplacement et la pose pendant quelques années de plus.",
          "Elle est distincte de la garantie du réservoir. Elle ne répare pas un réservoir qui fuit par la paroi.",
          "Si vous ne savez pas si vous en avez une, la facture d’installation le dit en général.",
        ],
      },
      {
        id: "eau-chaude",
        icon: "thermometer",
        eyebrow: "Ce que fait l’eau chaude",
        title: "Eau tiède et plus d’eau chaude du tout ne se traitent pas de la même façon",
        cases: [
          {
            icon: "thermometer",
            title: "Eau tiède, ou froide de plus en plus vite",
            body: "Une partie du réservoir ne chauffe souvent plus : c’est souvent un élément ou un thermostat. Sur un appareil de moins d’environ 8 ans, sans fuite du réservoir, une réparation est le premier geste raisonnable.",
          },
          {
            icon: "zap",
            title: "Plus d’eau chaude du tout, à tous les robinets",
            body: "La cause peut être le courant, un disjoncteur ou le circuit de chauffage. Si le disjoncteur déclenche et redéclenche, laissez-le ouvert.",
          },
        ],
        footnote:
          "Dans les deux cas, n’ouvrez pas les panneaux et ne démontez pas les éléments. Un plombier ou un électricien licencié confirme sur place.",
      },
    ],
    faqTitle: "Questions fréquentes : réparer ou remplacer un chauffe-eau électrique",
    linksTitle: "Pour aller plus loin",
    linksLead: "Guides et ressources utiles avant de choisir.",
    resources: [
      {
        href: "/comment-ca-marche",
        icon: "workflow",
        title: "Comment ça marche",
        text: "De la demande aux soumissions : les 4 étapes de la mise en relation.",
      },
      {
        href: "/faq",
        icon: "help",
        title: "FAQ chauffe-eau électrique",
        text: "Âge du réservoir, fuites, condo, assureur et jusqu’à 3 soumissions gratuites.",
      },
      {
        href: "/installation-composants",
        icon: "pipette",
        title: "Bac, robinet et tuyau d’évacuation",
        text: "Repérez les composants et ce qu’il faut demander à l’installateur.",
      },
      {
        href: "/#modeles",
        icon: "models",
        title: "Comparer les modèles de chauffe-eau",
        text: "Garantie, pièces et espace : ce qui change d’une marque à l’autre.",
      },
    ],
    citiesTitle: "Votre secteur",
    citiesLead: "Informations locales et disponibilités des installateurs :",
    cities: [
      { slug: "montreal", label: "Montréal" },
      { slug: "laval", label: "Laval" },
      { slug: "longueuil", label: "Longueuil" },
      { slug: "brossard", label: "Brossard" },
      { slug: "terrebonne", label: "Terrebonne" },
      { slug: "stjerome", label: "Saint-Jérôme" },
    ],
    officialTitle: "Vérifier avant d’embaucher",
    official: [
      { href: rbqUrl, label: "Vérifier la licence d’un entrepreneur (RBQ)" },
      { href: cmmtqUrl, label: "Répertoire des membres (CMMTQ)" },
      { href: opcUrl, label: "Conseils OPC : plombier ou électricien" },
    ],
    newTab: "nouvel onglet",
    ctaTitle: "Prêt à comparer?",
    ctaText: "Selon les disponibilités dans votre secteur, comparez jusqu’à 3 soumissions gratuites pour une réparation ou un remplacement.",
    ctaButton: "Comparer jusqu’à 3 soumissions gratuites",
  },
  en: {
    eyebrow: "4 questions · 2 minutes",
    title: "Repair or replace an electric water heater?",
    lead: "Four questions to sort the request. This is not a diagnosis: a licensed plumber confirms on site. Then you can compare up to 3 free quotes depending on availability in your area.",
    disclaimer: "RemplacementChauffeEau.ca is a matching platform. We do not work on the tank and we do not open emergency tickets.",
    safety: "Do not open the electrical cover or remove heating elements yourself.",
    heroCta: "Take the 4-question check",
    heroCtaSecondary: "Compare up to 3 free quotes",
    quickTitle: "At a glance",
    quickLead: "What the check usually points to:",
    quick: [
      {
        tone: "danger",
        icon: "alert",
        sign: "Tank deformed or swollen",
        advice: "Emergency: stop using the unit and call emergency plumbing.",
      },
      {
        tone: "warn",
        icon: "droplets",
        sign: "Water coming from the tank",
        advice: "Replace: a tank leaking through the shell cannot be repaired.",
      },
      {
        tone: "ok",
        icon: "wrench",
        sign: "Under 8 years, no leak",
        advice: "Repair first: have the element or thermostat checked.",
      },
      {
        tone: "warn",
        icon: "refresh",
        sign: "10 years or more, lukewarm water",
        advice: "Consider replacement: a plumber confirms on site.",
      },
    ],
    quickLink: "Not sure about your case? Answer the 4 questions",
    tocLabel: "On this page",
    toc: [
      { href: "#test", label: "The 4-question check" },
      { href: "#comprendre", label: "The 4 things that matter" },
      { href: "#faq", label: "FAQ" },
      { href: "#pour-aller-plus-loin", label: "Read next" },
    ],
    testTitle: "Repair or replace: the 4-question check",
    testLead: "Answer based on what you see. The result appears right away, with no sign-up.",
    notesTitle: "What actually matters before you decide",
    notesLead: "Four things a plumber looks at.",
    notes: [
      {
        id: "age",
        icon: "calendar",
        eyebrow: "The year of the tank",
        title: "From about 8 years on, a fault often costs more to repair than to replace",
        scaleLabel: "Lifespan of a tank-style electric water heater",
        scale: [
          { label: "Under 8 years", detail: "Repair first", tone: "ok" },
          { label: "8 to 12 years", detail: "Repair or replace", tone: "warn" },
          { label: "Over 12 years", detail: "Plan a replacement", tone: "danger" },
        ],
        bullets: [
          "A tank-style electric water heater often lasts 8 to 12 years.",
          "The year that counts is on the rating plate, on the side of the tank. The year you moved in does not tell you the age.",
        ],
      },
      {
        id: "garantie",
        icon: "shield",
        eyebrow: "The tank warranty",
        title: "The warranty is not 10 years on every heater",
        lead: "The warranty stated in years is mainly about the tank: if it leaks during that period, the maker usually supplies a replacement heater.",
        table: {
          caption: "Typical warranties in Quebec for residential models",
          head: ["Model", "Tank", "Parts"],
          rows: [
            ["Giant Standard", "6 years", "1 year"],
            ["Cascade", "8 years", "5 years"],
            ["Super Cascade", "10 years", "5 years"],
          ],
          footnote: "Typical warranties in Quebec for residential models. The term usually starts on the installation date.",
        },
        bullets: [
          "John Wood and Rheem also sell 6-year residential models.",
          "Even when the maker supplies the tank, removal, installation and haul-away are often separate.",
        ],
      },
      {
        id: "main-oeuvre",
        icon: "hardhat",
        eyebrow: "The labour warranty",
        title: "The manufacturer’s labour coverage often lasts only one year",
        bullets: [
          "An extended labour warranty, if one was bought, can cover the visit and the installation for a few more years.",
          "It is separate from the tank warranty. It does not repair a tank that leaks through the shell.",
          "If you do not know whether you have one, the installation invoice usually says so.",
        ],
      },
      {
        id: "eau-chaude",
        icon: "thermometer",
        eyebrow: "What the hot water is doing",
        title: "Lukewarm water and no hot water at all are not handled the same way",
        cases: [
          {
            icon: "thermometer",
            title: "Lukewarm, or cold faster than it used to be",
            body: "Part of the tank is often no longer heating: that is often an element or a thermostat. On a unit under about 8 years, with no tank leak, a repair is the reasonable first step.",
          },
          {
            icon: "zap",
            title: "No hot water at all, at every tap",
            body: "The cause can be the power supply, a breaker or the heating circuit. If the breaker trips and trips again, leave it off.",
          },
        ],
        footnote:
          "In both cases, do not open the covers or remove the elements. A licensed plumber or electrician confirms on site.",
      },
    ],
    faqTitle: "FAQ: repairing or replacing an electric water heater",
    linksTitle: "Read next",
    linksLead: "Useful guides and resources before you choose.",
    resources: [
      {
        href: "/comment-ca-marche",
        icon: "workflow",
        title: "How it works",
        text: "From request to quotes: the 4 steps of the matching process.",
      },
      {
        href: "/faq",
        icon: "help",
        title: "Water heater FAQ",
        text: "Tank age, leaks, condos, insurers and up to 3 free quotes.",
      },
      {
        href: "/installation-composants",
        icon: "pipette",
        title: "Pan, shutoff valve and drain tube",
        text: "Spot the parts and know what to ask your installer.",
      },
      {
        href: "/#modeles",
        icon: "models",
        title: "Compare water heater models",
        text: "Warranty, parts and space: what differs from one brand to another.",
      },
    ],
    citiesTitle: "Your area",
    citiesLead: "Local information and installer availability:",
    cities: [
      { slug: "montreal", label: "Montreal" },
      { slug: "laval", label: "Laval" },
      { slug: "longueuil", label: "Longueuil" },
      { slug: "brossard", label: "Brossard" },
      { slug: "terrebonne", label: "Terrebonne" },
      { slug: "stjerome", label: "Saint-Jérôme" },
    ],
    officialTitle: "Check before you hire",
    official: [
      { href: rbqUrl, label: "Check a contractor’s licence (RBQ)" },
      { href: cmmtqUrl, label: "Member directory (CMMTQ)" },
      { href: opcUrl, label: "OPC advice: plumber or electrician" },
    ],
    newTab: "new tab",
    ctaTitle: "Ready to compare?",
    ctaText: "Depending on availability in your area, compare up to 3 free quotes for a repair or a replacement.",
    ctaButton: "Compare up to 3 free quotes",
  },
}

export default function RepairReplacePage({ locale }: { locale: Locale }) {
  const t = getTranslation(locale)
  const text = copy[locale]
  const path = (url: string) => localizedPath(url, locale)
  const faq = repairReplaceFaq(locale)

  return (
    <main className="bg-slate-50 text-slate-800">
      <div className="mx-auto max-w-4xl px-4 pt-6 sm:px-6 sm:pt-8">
        <PageTrail locale={locale} current={{ path: "/reparer-ou-remplacer", name: t.nav.repairReplace }} />
      </div>

      <article className="mx-auto max-w-4xl px-4 pb-14 sm:px-6">
        <header className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start lg:gap-8">
          <div className="min-w-0">
            <p className="inline-flex items-center gap-2 rounded-full border border-cyan-200 bg-cyan-50 px-3 py-1 text-xs font-bold uppercase tracking-wide text-cyan-900">
              <Clock className="size-3.5" aria-hidden />
              {text.eyebrow}
            </p>
            <h1 className="mt-4 text-balance text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
              {text.title}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg">{text.lead}</p>

            <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
              <Button
                asChild
                className="h-auto whitespace-normal bg-cyan-800 px-5 py-3 text-center text-base font-bold leading-snug text-white hover:bg-cyan-900"
              >
                <a href="#test">
                  {text.heroCta}
                  <ArrowRight aria-hidden className="size-4" />
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="h-auto whitespace-normal border-slate-300 bg-white px-5 py-3 text-center text-base font-bold leading-snug text-slate-800 hover:bg-slate-50"
              >
                <a href={path("/#soumission")}>{text.heroCtaSecondary}</a>
              </Button>
            </div>

            <div className="mt-5 flex gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-amber-100 text-amber-800">
                <ShieldAlert className="size-5" aria-hidden />
              </span>
              <div>
                <p className="text-sm font-bold text-amber-950">{text.safety}</p>
                <p className="mt-1 text-sm leading-relaxed text-amber-900">{text.disclaimer}</p>
              </div>
            </div>
          </div>

          <aside aria-labelledby="en-bref" className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <h2 id="en-bref" className="flex items-center gap-2.5 text-lg font-black tracking-tight text-slate-900">
              <span className="flex size-9 items-center justify-center rounded-xl bg-cyan-50 text-cyan-800">
                <Gauge className="size-5" aria-hidden />
              </span>
              {text.quickTitle}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{text.quickLead}</p>
            <ul className="mt-4 grid gap-2.5">
              {text.quick.map((item) => {
                const QuickIcon = quickIcons[item.icon]
                return (
                  <li key={item.sign} className="flex gap-3 rounded-2xl bg-slate-50 p-3">
                    <span className={`flex size-9 shrink-0 items-center justify-center rounded-xl ${tones[item.tone].tile}`}>
                      <QuickIcon className="size-5" aria-hidden />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-slate-900">{item.sign}</p>
                      <p className="mt-0.5 text-sm leading-snug text-slate-600">{item.advice}</p>
                    </div>
                  </li>
                )
              })}
            </ul>
            <a
              href="#test"
              className="mt-4 inline-flex items-start gap-1.5 text-sm font-semibold text-cyan-800 underline underline-offset-4 hover:text-cyan-900"
            >
              {text.quickLink}
              <ArrowRight className="mt-0.5 size-4 shrink-0" aria-hidden />
            </a>
          </aside>
        </header>

        <nav aria-label={text.tocLabel} className="mt-6 flex flex-wrap gap-2">
          {text.toc.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-sm font-semibold text-slate-700 transition-colors hover:border-cyan-300 hover:text-cyan-900"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <section id="test" aria-labelledby="test-title" className="mt-10 scroll-mt-24">
          <h2 id="test-title" className="text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">
            {text.testTitle}
          </h2>
          <p className="mt-1.5 text-base text-slate-600">{text.testLead}</p>
          <div className="mt-4">
            <RepairReplaceQuiz locale={locale} />
          </div>
        </section>

        <section id="comprendre" aria-labelledby="notes-title" className="mt-12 scroll-mt-24">
          <h2 id="notes-title" className="text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">
            {text.notesTitle}
          </h2>
          <p className="mt-1.5 text-base text-slate-600">{text.notesLead}</p>

          <div className="mt-5 grid gap-4">
            {text.notes.map((note) => {
              const Icon = noteIcons[note.icon]
              return (
                <article
                  key={note.id}
                  id={note.id}
                  className="scroll-mt-24 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
                >
                  <div className="grid gap-4 md:grid-cols-[16rem_minmax(0,1fr)] md:gap-6">
                    <div>
                      <span className="flex size-11 items-center justify-center rounded-2xl bg-cyan-50 text-cyan-800">
                        <Icon className="size-5" aria-hidden />
                      </span>
                      <p className="mt-3 text-xs font-bold uppercase tracking-wide text-slate-500">{note.eyebrow}</p>
                      <h3 className="mt-1.5 text-balance text-lg font-bold leading-snug text-slate-900 sm:text-xl">
                        {note.title}
                      </h3>
                    </div>

                    <div className="min-w-0 border-t border-slate-100 pt-4 md:border-l md:border-t-0 md:pl-6 md:pt-0">
                      {note.lead ? (
                        <p className="text-sm leading-relaxed text-slate-700 sm:text-base">{note.lead}</p>
                      ) : null}

                      {note.scale ? (
                        <div role="list" aria-label={note.scaleLabel} className="grid grid-cols-3 gap-2">
                          {note.scale.map((segment) => (
                            <div
                              key={segment.label}
                              role="listitem"
                              className="rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-center sm:p-3"
                            >
                              <span
                                className={`mx-auto block h-1.5 w-10 rounded-full ${tones[segment.tone].dot}`}
                                aria-hidden
                              />
                              <p className="mt-2 text-xs font-bold text-slate-900 sm:text-sm">{segment.label}</p>
                              <p className="mt-0.5 text-xs leading-snug text-slate-600">{segment.detail}</p>
                            </div>
                          ))}
                        </div>
                      ) : null}

                      {note.table ? (
                        <div>
                          <div className="overflow-x-auto">
                            <table className="w-full border-collapse text-left text-sm">
                              <caption className="sr-only">{note.table.caption}</caption>
                              <thead>
                                <tr className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-500">
                                  {note.table.head.map((label) => (
                                    <th key={label} scope="col" className="py-2 pr-3 font-bold">
                                      {label}
                                    </th>
                                  ))}
                                </tr>
                              </thead>
                              <tbody>
                                {note.table.rows.map((row) => (
                                  <tr key={row[0]} className="border-b border-slate-100 last:border-0">
                                    <th scope="row" className="py-2 pr-3 font-semibold text-slate-800">
                                      {row[0]}
                                    </th>
                                    <td className="py-2 pr-3 font-bold text-cyan-900">{row[1]}</td>
                                    <td className="py-2 text-slate-600">{row[2]}</td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                          <p className="mt-2 text-xs leading-relaxed text-slate-500">{note.table.footnote}</p>
                        </div>
                      ) : null}

                      {note.cases ? (
                        <div className="grid gap-3">
                          {note.cases.map((item) => {
                            const CaseIcon = caseIcons[item.icon]
                            return (
                              <div key={item.title} className="rounded-xl bg-slate-50 p-3.5 sm:p-4">
                                <p className="flex items-start gap-2 text-sm font-bold text-slate-900 sm:text-base">
                                  <CaseIcon className="mt-0.5 size-4 shrink-0 text-cyan-700" aria-hidden />
                                  {item.title}
                                </p>
                                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{item.body}</p>
                              </div>
                            )
                          })}
                        </div>
                      ) : null}

                      {note.bullets ? (
                        <ul
                          className={`grid gap-2 ${
                            note.lead || note.scale || note.table || note.cases ? "mt-3" : ""
                          }`}
                        >
                          {note.bullets.map((bullet) => (
                            <li
                              key={bullet}
                              className="flex gap-2.5 text-sm leading-relaxed text-slate-700 sm:text-base"
                            >
                              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-cyan-600" aria-hidden />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      ) : null}

                      {note.footnote ? (
                        <p className="mt-4 flex gap-2 rounded-xl bg-amber-50 p-3 text-sm leading-relaxed text-amber-950">
                          <ShieldAlert className="mt-0.5 size-4 shrink-0 text-amber-700" aria-hidden />
                          <span>{note.footnote}</span>
                        </p>
                      ) : null}
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </section>

        <section id="faq" aria-labelledby="faq-title" className="mt-12 scroll-mt-24">
          <h2 id="faq-title" className="text-balance text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">
            {text.faqTitle}
          </h2>
          <div className="mt-5 grid gap-3">
            {faq.map((entry) => (
              <details
                key={entry.question}
                className="group rounded-2xl border border-slate-200 bg-white shadow-sm open:border-cyan-300"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-4 text-left text-base font-bold text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-700 sm:p-5 [&::-webkit-details-marker]:hidden">
                  {entry.question}
                  <ChevronDown
                    className="size-5 shrink-0 text-cyan-700 transition-transform group-open:rotate-180"
                    aria-hidden
                  />
                </summary>
                <p className="border-t border-slate-100 px-4 py-4 text-sm leading-relaxed text-slate-600 sm:px-5 sm:text-base">
                  {entry.answer}
                </p>
              </details>
            ))}
          </div>
        </section>

        <section id="pour-aller-plus-loin" aria-labelledby="links-title" className="mt-12 scroll-mt-24">
          <h2 id="links-title" className="text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">
            {text.linksTitle}
          </h2>
          <p className="mt-1.5 text-base text-slate-600">{text.linksLead}</p>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {text.resources.map((item) => {
              const Icon = resourceIcons[item.icon]
              return (
                <Link
                  key={item.href}
                  href={path(item.href)}
                  className="group flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-colors hover:border-cyan-300 hover:bg-cyan-50/40"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-cyan-50 text-cyan-800 group-hover:bg-white">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <span className="min-w-0">
                    <span className="flex items-start gap-1.5 text-base font-bold text-slate-900 group-hover:text-cyan-900">
                      {item.title}
                      <ArrowUpRight className="mt-0.5 size-4 shrink-0 text-cyan-700" aria-hidden />
                    </span>
                    <span className="mt-1 block text-sm leading-relaxed text-slate-600">{item.text}</span>
                  </span>
                </Link>
              )
            })}
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
              <h3 className="flex items-center gap-2 text-base font-bold text-slate-900">
                <MapPin className="size-4 shrink-0 text-cyan-700" aria-hidden />
                {text.citiesTitle}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">{text.citiesLead}</p>
              <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm font-semibold text-cyan-800">
                {text.cities.map((city) => (
                  <li key={city.slug}>
                    <Link href={path(`/${city.slug}`)} className="underline underline-offset-4 hover:text-cyan-900">
                      {city.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
              <h3 className="flex items-center gap-2 text-base font-bold text-slate-900">
                <ExternalLink className="size-4 shrink-0 text-cyan-700" aria-hidden />
                {text.officialTitle}
              </h3>
              <ul className="mt-3 grid gap-2 text-sm">
                {text.official.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-start gap-1.5 font-semibold text-cyan-800 underline underline-offset-4 hover:text-cyan-900"
                    >
                      {item.label}
                      <ExternalLink className="mt-0.5 size-3.5 shrink-0" aria-hidden />
                      <span className="sr-only"> ({text.newTab})</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section aria-labelledby="cta-title" className="mt-10 rounded-3xl bg-cyan-900 p-6 sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-xl">
              <h2 id="cta-title" className="text-2xl font-black tracking-tight text-white">
                {text.ctaTitle}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-cyan-50 sm:text-base">{text.ctaText}</p>
            </div>
            <Button
              asChild
              className="h-auto shrink-0 whitespace-normal bg-white px-5 py-3 text-center text-base font-bold leading-snug text-cyan-900 hover:bg-cyan-50"
            >
              <a href={path("/#soumission")}>
                {text.ctaButton}
                <ArrowRight aria-hidden className="size-4" />
              </a>
            </Button>
          </div>
        </section>
      </article>
    </main>
  )
}
