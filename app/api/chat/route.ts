import { NextResponse } from "next/server"

/** Fold accents for matching user input (âge → age, etc.). */
export function foldAccents(value: string): string {
  return value
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
}

function foldedIncludes(haystack: string, needle: string): boolean {
  return foldAccents(haystack).includes(foldAccents(needle))
}

/** Word-boundary match on folded text (avoids false hits like « son » in « maison »). */
function foldedHasWord(haystack: string, word: string): boolean {
  const escaped = foldAccents(word).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
  return new RegExp(`(?:^|[^a-z0-9])${escaped}(?:[^a-z0-9]|$)`, "i").test(foldAccents(haystack))
}

function matchesAnyFolded(haystack: string, needles: string[]): boolean {
  return needles.some((n) => foldedIncludes(haystack, n))
}

function isWaterHeaterQuestion(message: string): boolean {
  const keywords = [
    "chauffe-eau",
    "chauffe eau",
    "eau chaude",
    "reservoir",
    "réservoir",
    "gallon",
    "soumission",
    "devis",
    "assureur",
    "assurance",
    "rbq",
    "cmmtq",
    "installateur",
    "condo",
    "copropriete",
    "copropriété",
    "montréal",
    "montreal",
    "grand montreal",
    "fuite",
    "odeur",
    "soupape",
    "thermostat",
    "element",
    "élément",
    "anode",
    "plomberie",
    "remplacement",
    "installation",
    "reparation",
    "réparation",
    "40",
    "60",
    "capacite",
    "capacité",
  ]
  return keywords.some((k) => foldedIncludes(message, k))
}

const OUT_OF_SCOPE =
  "Je réponds aux questions sur les chauffe-eau électriques résidentiels dans le Grand Montréal (choix, soumissions, problèmes courants).\n\nRemplacementChauffeEau.ca est une plateforme qui transmet votre demande à des installateurs partenaires vérifiés (licence RBQ et adhésion CMMTQ); nous ne sommes pas le plombier sur place.\n\nPour comparer jusqu’à 3 soumissions gratuites, utilisez le formulaire sur le site (selon les disponibilités dans votre secteur)."

export function generateResponse(userMessage: string): string {
  const folded = foldAccents(userMessage)

  if (foldedIncludes(userMessage, "gaz") && (foldedIncludes(userMessage, "chauffe") || foldedIncludes(userMessage, "eau chaude"))) {
    return "Ce service couvre les chauffe-eau électriques résidentiels seulement, dans le Grand Montréal. Pour un appareil au gaz, contactez un entrepreneur qualifié pour ce type d’équipement."
  }

  if (!isWaterHeaterQuestion(userMessage)) {
    return OUT_OF_SCOPE
  }

  const activeLeak =
    matchesAnyFolded(userMessage, [
      "fuite active",
      "grosse fuite",
      "beaucoup d'eau",
      "beaucoup d eau",
      "inond",
      "eau au sol",
      "bac de retention",
      "bac de rétention",
      "bac recuperation",
    ]) ||
    (foldedIncludes(userMessage, "fuite") &&
      matchesAnyFolded(userMessage, ["urgence", "urgent", "maintenant", "active", "coule"])) ||
    (foldedIncludes(userMessage, "coule") && matchesAnyFolded(userMessage, ["partout", "sol", "plancher", "urgence"]))

  if (activeLeak) {
    return "En cas de fuite active, appelez un service de plomberie d’urgence sans attendre de réponse en ligne. Restez à l’écart de l’eau et ne touchez pas aux équipements électriques.\n\nRemplacementChauffeEau.ca ne dépêche pas d’urgence. Une fois la situation stabilisée, vous pouvez demander jusqu’à 3 soumissions gratuites pour un chauffe-eau électrique via le formulaire (selon les disponibilités dans votre secteur)."
  }

  const electricalDanger = matchesAnyFolded(userMessage, [
    "etincelle",
    "étincelle",
    "odeur de brule",
    "odeur de brûlé",
    "brule",
    "brûlé",
    "disjoncteur saute",
    "disjoncteur declenche",
    "choc electrique",
    "choc électrique",
    "eau sur le panneau",
    "eau sur le disjoncteur",
  ])

  if (electricalDanger || (matchesAnyFolded(userMessage, ["electrique", "électrique", "disjoncteur", "fusible"]) && matchesAnyFolded(userMessage, ["eau", "mouille", "inonde"]))) {
    return "Si l’eau touche l’électricité, si vous voyez des étincelles ou sentez une odeur de brûlé : gardez vos distances, n’ouvrez pas le panneau du chauffe-eau et n’essayez pas de réparer vous-même. Appelez un professionnel qualifié ou un service d’urgence si la situation l’exige.\n\nRemplacementChauffeEau.ca ne fait pas de dépannage d’urgence."
  }

  if (matchesAnyFolded(userMessage, ["deforme", "déformé", "gonfle", "gonflé", "bombé", "bombe"])) {
    return "Un réservoir déformé ou gonflé indique souvent une surpression ou un problème sérieux. N’essayez pas de réparer ou de percer le réservoir vous-même.\n\nCessez d’utiliser l’appareil, gardez vos distances et appelez sans délai un service de plomberie d’urgence."
  }

  if (matchesAnyFolded(userMessage, ["prix", "cout", "coût", "tarif", "combien"]) && !matchesAnyFolded(userMessage, ["comparer", "soumission", "devis"])) {
    return "Je ne peux pas indiquer de prix : les montants dépendent du travail, de l’accès et de l’installateur. Demandez jusqu’à 3 soumissions gratuites via le formulaire (selon les disponibilités dans votre secteur) et comparez le détail par écrit, sans engagement."
  }

  if (
    matchesAnyFolded(userMessage, ["24h", "24 h", "24 heures", "delai", "délai", "reponse", "réponse", "contact", "quand"]) &&
    !matchesAnyFolded(userMessage, ["soumission", "devis", "offre"])
  ) {
    return "RemplacementChauffeEau.ca vise un premier contact sous 24 h pour orienter votre demande vers des installateurs partenaires disponibles. Ce délai ne garantit pas le nombre de soumissions reçues ni la date des travaux.\n\nVous pouvez comparer jusqu’à 3 soumissions gratuites pour un chauffe-eau électrique dans le Grand Montréal, selon les disponibilités dans votre secteur, sans engagement."
  }

  if (
    matchesAnyFolded(userMessage, ["soumission", "devis", "comparer", "formulaire", "demande"]) ||
    foldedIncludes(userMessage, "3 soumission")
  ) {
    if (matchesAnyFolded(userMessage, ["moins de 3", "moins de trois", "une seule", "deux soumission", "pas trois", "pourquoi"])) {
      return "Vous pouvez comparer jusqu’à 3 soumissions gratuites. Le nombre de réponses dépend du type de travaux et des disponibilités dans votre secteur.\n\nRemplacementChauffeEau.ca transmet votre demande aux partenaires vérifiés (RBQ et CMMTQ); chaque installateur décide s’il répond. Vous pouvez refuser toutes les offres sans frais."
    }

    if (matchesAnyFolded(userMessage, ["comparer", "difference", "différence", "garantie", "inclus", "retrait", "ancien"])) {
      return "Pour une installation ou un remplacement, comparez le modèle (ou équivalent), le retrait de l’ancien réservoir, les raccordements et les garanties (équipement vs main-d’œuvre).\n\nPour une réparation, vérifiez si le diagnostic, les pièces et la main-d’œuvre sont inclus. Demandez le prix total et la date prévue par écrit. Jusqu’à 3 soumissions gratuites via le formulaire, selon les disponibilités — sans engagement."
    }

    return "Dans le formulaire sur le site, indiquez le type de travaux, la capacité du réservoir et votre secteur, puis vos coordonnées.\n\nVous pouvez comparer jusqu’à 3 soumissions gratuites pour l’installation, le remplacement ou la réparation d’un chauffe-eau électrique dans le Grand Montréal. Le nombre de réponses dépend des disponibilités dans votre secteur. La demande est gratuite et sans engagement."
  }

  if (matchesAnyFolded(userMessage, ["rbq", "cmmtq", "verif", "vérifi", "licence", "license", "installateur verif"])) {
    return "Avant de transmettre une demande, nous vérifions la licence RBQ et l’adhésion CMMTQ de chaque installateur partenaire.\n\nAvant de vous engager, demandez le nom légal de l’entreprise et son numéro de licence. Vérifiez que la licence couvre les travaux proposés et que le nom sur le contrat correspond au registre. La section vérification sur l’accueil résume les étapes."
  }

  if (matchesAnyFolded(userMessage, ["refuser", "sans engagement", "obligation"])) {
    return "Oui : la demande est gratuite et sans engagement. Vous pouvez refuser toutes les offres sans frais. L’envoi du formulaire ne réserve pas de rendez-vous."
  }

  if (matchesAnyFolded(userMessage, ["condo", "copropriete", "copropriété", "syndicat", "ascenseur"])) {
    return "En condo, vérifiez auprès du syndicat ou de la gestion : règles pour les travaux, réservation d’ascenseur ou de salle mécanique, heures autorisées et assurance responsabilité.\n\nQuand l’installateur vous contacte, indiquez votre étage et le chemin pour sortir le réservoir; une photo depuis l’entrée du placard aide. Demandez qui protège les planchers des aires communes et qui sort le vieux réservoir de l’immeuble."
  }

  if (matchesAnyFolded(userMessage, ["assureur", "assurance"])) {
    return "Lisez la lettre de votre assureur : preuve d’âge, inspection ou remplacement dans un délai précis. Les critères varient; il n’y a pas de règle d’âge identique pour tout le Québec.\n\nGardez une photo de l’étiquette et la facture d’installation si vous l’avez. Avant les travaux, demandez à votre assureur ce qu’il veut sur la facture finale (numéro de série, date d’installation). Si vous avez une date limite, précisez-la dès le premier échange avec l’installateur."
  }

  if (
    matchesAnyFolded(userMessage, ["nouvelle installation", "remplacement", "reparation", "réparation", "reparer", "réparer"]) &&
    matchesAnyFolded(userMessage, ["difference", "différence", "choisir", "option", "quel type", "quelle option"])
  ) {
    return "Nouvelle installation : pas encore de chauffe-eau à cet emplacement.\n\nInstallation / remplacement : changer le réservoir en place — demandez si l’installateur repart avec l’ancien appareil.\n\nRéparation : l’eau ne chauffe plus comme avant; vous n’avez pas à identifier la pièce en cause pour faire une demande.\n\nChoisissez l’option correspondante dans le formulaire pour comparer jusqu’à 3 soumissions gratuites (selon les disponibilités)."
  }

  if (
    foldedHasWord(userMessage, "age") ||
    foldedIncludes(userMessage, "vieux") ||
    foldedIncludes(userMessage, "ancien") ||
    (foldedIncludes(userMessage, "date") && matchesAnyFolded(userMessage, ["fabrication", "installation", "serie", "série", "etiquette", "étiquette"]))
  ) {
    return "Consultez l’étiquette sur le réservoir : date de fabrication, puissance des éléments, numéro de série. Le fabricant peut déchiffrer l’âge à partir du numéro de série.\n\nPour la date d’installation, la facture ou le contrat de l’installateur fait souvent foi (elle peut différer de la fabrication). Il n’existe pas d’âge universel après lequel tous les assureurs exigent un remplacement : suivez votre police et gardez vos documents."
  }

  if (
    (matchesAnyFolded(userMessage, ["plus", "aucune", "aucun", "tiède", "tiede", "froide"]) && foldedIncludes(userMessage, "eau chaude")) ||
    foldedIncludes(userMessage, "plus d eau chaude") ||
    foldedIncludes(userMessage, "pas d eau chaude")
  ) {
    return "Quel âge a votre chauffe-eau? Est-ce qu’il coule? Ce sont les deux premières questions à préparer pour le plombier. S’il y a une fuite active, éloignez-vous de la zone mouillée et appelez un service de plomberie d’urgence sans attendre de réponse en ligne.\n\nS’il n’y a pas de fuite visible, notez si l’eau est tiède ou complètement froide et si tous les robinets sont touchés. Faites évaluer la situation par un plombier licencié avant de décider entre réparation et remplacement. Ne démontez pas les éléments ni le panneau électrique vous-même."
  }

  if (foldedIncludes(userMessage, "fuite") || (foldedIncludes(userMessage, "coule") && matchesAnyFolded(userMessage, ["soupape", "reservoir", "réservoir", "vidange"]))) {
    return "En cas de fuite active, appelez un service de plomberie d’urgence sans attendre de réponse en ligne. Restez à l’écart de l’eau et ne touchez pas aux équipements électriques.\n\nPour une fuite lente, faites inspecter l’appareil par un plombier licencié pour confirmer la cause (réparation ou remplacement). Ne comptez pas sur ce clavardage pour une intervention d’urgence."
  }

  if (foldedIncludes(userMessage, "odeur") || matchesAnyFolded(userMessage, ["mauvaise odeur", "sent mauvais", "puant"]) || foldedHasWord(userMessage, "soufre")) {
    return "Précisez si l’odeur est seulement dans l’eau chaude ou aussi dans l’eau froide, et depuis quand vous la remarquez.\n\nFaites diagnostiquer par un plombier licencié (RBQ). L’entretien du réservoir et le remplacement d’anode ne sont pas des bricolages sans formation."
  }

  if (matchesAnyFolded(userMessage, ["assez", "suffisant", "manque", "pas assez"])) {
    return "Notez si le problème est récent ou si plusieurs personnes utilisent l’eau chaude en même temps.\n\nVérifiez qu’aucune robinetterie ne coule. Ne manipulez pas le câblage ou les éléments chauffants vous-même. Si la situation dure ou s’aggrave, faites évaluer le chauffe-eau par un professionnel (thermostat, éléments, capacité)."
  }

  if (matchesAnyFolded(userMessage, ["40", "60", "capacite", "capacité", "gallon", "taille"])) {
    return "La capacité dépend surtout du nombre d’occupants et de l’usage (douche, bain, lave-vaisselle, etc.). En général, 40 gallons convient à un ou deux occupants; 60 gallons est souvent plus adapté pour trois personnes et plus ou une grande baignoire.\n\nL’installateur peut confirmer capacité et dimensions dans l’espace disponible. Vous pouvez comparer jusqu’à 3 soumissions gratuites dans le Grand Montréal, selon les disponibilités."
  }

  if (foldedHasWord(userMessage, "bruit") || foldedIncludes(userMessage, "bruyant") || matchesAnyFolded(userMessage, ["bourdonnement", "cliquetis", "goutte"])) {
    return "Notez le type de bruit (bourdonnement, cliquetis, gouttes) et depuis quand il apparaît. Des bruits peuvent avoir plusieurs causes; un plombier licencié peut inspecter l’appareil sur place.\n\nN’ouvrez pas le panneau électrique et ne serrez pas les connexions vous-même."
  }

  if (matchesAnyFolded(userMessage, ["diagnostic", "probleme", "problème", "panne", "defectueux", "défectueux", "depannage", "dépannage"])) {
    return "Pour tout problème, préparez l’âge du chauffe-eau et s’il y a une fuite. En cas de fuite active ou de réservoir déformé, appelez un service de plomberie d’urgence sans attendre ce clavardage.\n\nSinon, faites évaluer l’appareil par un plombier licencié. RemplacementChauffeEau.ca peut vous aider à comparer jusqu’à 3 soumissions gratuites pour installation, remplacement ou réparation (selon les disponibilités), sans engagement."
  }

  if (matchesAnyFolded(userMessage, ["electrique", "électrique", "disjoncteur", "fusible", "voltage", "element", "élément"])) {
    return "Ne manipulez pas le câblage, les éléments ou le panneau électrique vous-même. Si un disjoncteur saute ou si vous sentez une odeur de brûlé, gardez vos distances et faites appel à un professionnel qualifié.\n\nPour planifier installation, remplacement ou réparation, utilisez le formulaire pour jusqu’à 3 soumissions gratuites (selon les disponibilités dans votre secteur)."
  }

  return "Je peux vous orienter sur :\n• installation, remplacement ou réparation d’un chauffe-eau électrique\n• jusqu’à 3 soumissions gratuites (selon disponibilités) et vérification RBQ/CMMTQ\n• âge du réservoir, assureur, condo, fuites et odeurs\n\nPrécisez votre question, ou utilisez le formulaire sur le site. En cas de fuite active, appelez un service de plomberie d’urgence."
}

export async function POST(request: Request) {
  try {
    const { message } = await request.json()

    if (!message || typeof message !== "string") {
      return NextResponse.json({ error: "Message invalide" }, { status: 400 })
    }

    const response = generateResponse(message)

    return NextResponse.json({ response })
  } catch (error) {
    console.error("[v0] Chat API error:", error)
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 })
  }
}