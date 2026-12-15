/** Normalize once: lowercase + strip accents for matching. */
export function normalizeChatText(value: string): string {
  return value
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
}

function includesNorm(norm: string, phrase: string): boolean {
  return norm.includes(normalizeChatText(phrase))
}

function includesAny(norm: string, phrases: string[]): boolean {
  return phrases.some((p) => includesNorm(norm, p))
}

function hasWord(norm: string, word: string): boolean {
  const w = normalizeChatText(word).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
  return new RegExp(`(?:^|[^a-z0-9])${w}(?:[^a-z0-9]|$)`).test(norm)
}

const FALLBACK =
  "Bonjour! Je peux vous aider avec les chauffe-eau électriques résidentiels dans le Grand Montréal : installation, remplacement, réparation, soumissions et problèmes courants.\n\nRemplacementChauffeEau.ca transmet votre demande à des installateurs partenaires vérifiés (RBQ et CMMTQ); nous ne sommes pas le plombier sur place. En cas de fuite active, appelez un service de plomberie d’urgence.\n\nPrécisez votre question, ou utilisez le formulaire pour comparer jusqu’à 3 soumissions gratuites (selon les disponibilités), sans engagement."

const CONTACT_24H =
  "Après le formulaire, nous vous garantissons un contact sous 24 h pour faire avancer votre demande. Ce délai concerne la prise de contact, pas le nombre de soumissions ni la date des travaux.\n\nLes installateurs partenaires répondent selon leurs disponibilités : vous pouvez comparer jusqu’à 3 soumissions gratuites, sans engagement."

const QUOTES_TIMING =
  "Nous vous garantissons un contact sous 24 h après votre demande. Le moment où vous recevez chaque soumission dépend des installateurs disponibles dans votre secteur et du type de travaux : jusqu’à 3 soumissions gratuites sont possibles, pas garanties. Sans engagement."

export function generateResponse(userMessage: string): string {
  const norm = normalizeChatText(userMessage)

  if (includesNorm(norm, "gaz") && (includesNorm(norm, "chauffe") || includesNorm(norm, "eau chaude"))) {
    return "Ce service couvre les chauffe-eau électriques résidentiels seulement, dans le Grand Montréal. Pour un appareil au gaz, contactez un entrepreneur qualifié pour ce type d’équipement."
  }

  const activeLeak =
    includesAny(norm, [
      "fuite active",
      "grosse fuite",
      "beaucoup d eau",
      "inond",
      "eau au sol",
      "bac de retention",
      "bac recuperation",
      "il coule",
      "ca coule",
      "coule partout",
      "coule sur le plancher",
    ]) ||
    (includesNorm(norm, "fuite") && includesAny(norm, ["urgence", "urgent", "active"])) ||
    (includesNorm(norm, "coule") && includesAny(norm, ["partout", "sol", "plancher", "urgence", "chauffe-eau", "chauffe eau", "reservoir"]))

  if (activeLeak) {
    return "En cas de fuite active, appelez un service de plomberie d’urgence sans attendre de réponse en ligne. Restez à l’écart de l’eau et ne touchez pas aux équipements électriques.\n\nRemplacementChauffeEau.ca ne dépêche pas d’urgence. Une fois la situation stabilisée, demandez jusqu’à 3 soumissions gratuites via le formulaire (selon les disponibilités dans votre secteur)."
  }

  const electricalDanger =
    includesAny(norm, [
      "etincelle",
      "odeur de brule",
      "choc electrique",
      "eau sur le panneau",
      "eau sur le disjoncteur",
      "disjoncteur saute",
      "disjoncteur declenche",
    ]) ||
    (includesAny(norm, ["mouille", "inond", "fuite"]) &&
      includesAny(norm, ["panneau electrique", "disjoncteur", "cablage", "fil electrique"]))

  if (electricalDanger) {
    return "Si l’eau touche l’électricité, si vous voyez des étincelles ou sentez une odeur de brûlé : gardez vos distances, n’ouvrez pas le panneau du chauffe-eau et n’essayez pas de réparer vous-même. Appelez un professionnel qualifié ou un service d’urgence si la situation l’exige.\n\nRemplacementChauffeEau.ca ne fait pas de dépannage d’urgence."
  }

  if (includesAny(norm, ["deforme", "gonfle", "bombe"])) {
    return "Un réservoir déformé ou gonflé indique souvent une surpression ou un problème sérieux. N’essayez pas de réparer ou de percer le réservoir vous-même.\n\nCessez d’utiliser l’appareil, gardez vos distances et appelez sans délai un service de plomberie d’urgence."
  }

  if (includesAny(norm, ["puis-je refuser", "refuser toutes", "refuser les offres"]) || (includesNorm(norm, "refuser") && includesAny(norm, ["offre", "soumission", "devis"]))) {
    return "Oui : la demande est gratuite et sans engagement. Vous pouvez refuser toutes les offres sans frais. L’envoi du formulaire ne réserve pas de rendez-vous."
  }

  if (
    includesAny(norm, ["recevoir mes soumissions", "recevoir les soumissions"]) ||
    ((hasWord(norm, "quand") || includesNorm(norm, "delai")) &&
      includesAny(norm, ["soumission", "devis", "offre", "recevoir"]))
  ) {
    return QUOTES_TIMING
  }

  if (includesAny(norm, ["24h", "24 h", "24 heures", "me contacter", "prise de contact", "va-t-on me contacter"]) || (hasWord(norm, "quand") && includesAny(norm, ["contact", "appelez", "rappel"]))) {
    return CONTACT_24H
  }

  if (
    includesAny(norm, ["prix cle", "cle en main", "plus de temps", "heures supplementaires", "frais supplementaire"]) ||
    includesAny(norm, ["repartez avec", "emporter", "ancien chauffe-eau", "vieux reservoir", "retrait de l ancien"])
  ) {
    return "Demandez par écrit si le prix est fixe pour les travaux prévus ou si des heures supplémentaires peuvent être facturées, et ce qui compterait comme un extra.\n\nPosez clairement : « Est-ce que vous repartez avec mon ancien chauffe-eau, sans frais supplémentaires? » Débrancher et emporter ne sont pas la même chose. Comparez jusqu’à 3 soumissions gratuites via le formulaire (selon disponibilités), sans engagement."
  }

  if (includesAny(norm, ["prix", "cout", "tarif", "combien"]) && !includesAny(norm, ["comparer", "soumission", "devis"])) {
    return "Je ne peux pas indiquer de montant ici : tout dépend du travail, de l’accès et de l’installateur. Demandez jusqu’à 3 soumissions gratuites via le formulaire (selon les disponibilités) et comparez le détail par écrit, sans engagement."
  }

  if (includesAny(norm, ["moins de 3", "moins de trois", "pas trois", "une seule soumission", "pourquoi pas 3"])) {
    return "Vous pouvez comparer jusqu’à 3 soumissions gratuites. Le nombre de réponses dépend du type de travaux et des disponibilités dans votre secteur.\n\nRemplacementChauffeEau.ca transmet votre demande aux partenaires vérifiés (RBQ et CMMTQ); chaque installateur décide s’il répond. Vous pouvez refuser toutes les offres sans frais."
  }

  if (includesAny(norm, ["rbq", "cmmtq", "licence rbq", "verifier un installateur"])) {
    return "Avant de transmettre une demande, nous vérifions la licence RBQ et l’adhésion CMMTQ de chaque installateur partenaire.\n\nAvant de vous engager, demandez le nom légal de l’entreprise et son numéro de licence. Vérifiez que la licence couvre les travaux proposés et que le nom sur le contrat correspond au registre."
  }

  if (includesAny(norm, ["condo", "copropriete", "syndicat", "ascenseur"])) {
    return "En condo, vérifiez auprès du syndicat ou de la gestion : règles pour les travaux, réservation d’ascenseur, heures autorisées et assurance responsabilité.\n\nQuand l’installateur vous contacte, indiquez l’étage et le chemin pour sortir le réservoir; une photo depuis l’entrée du placard aide. Demandez qui protège les planchers communs et qui sort le vieux réservoir."
  }

  if (includesAny(norm, ["assureur", "assurance"])) {
    return "Lisez l’avis de votre assureur : preuve d’âge, inspection ou remplacement avant une date. Les critères varient; il n’y a pas d’âge unique pour tout le Québec.\n\nGardez une photo de l’étiquette et la facture d’installation. Demandez ce que l’assureur veut sur la facture finale (série, date d’installation). Mentionnez toute date limite dès le premier échange avec l’installateur."
  }

  if (includesAny(norm, ["nouvelle installation", "remplacement", "reparation"]) && includesAny(norm, ["choisir", "difference", "option", "quel type", "quelle option"])) {
    return "Nouvelle installation : pas encore de chauffe-eau à cet emplacement.\n\nInstallation / remplacement : changer le réservoir en place — demandez si l’installateur repart avec l’ancien appareil.\n\nRéparation : l’eau ne chauffe plus comme avant; pas besoin de savoir quelle pièce est en cause.\n\nChoisissez l’option dans le formulaire pour comparer jusqu’à 3 soumissions gratuites (selon disponibilités)."
  }

  if (
    includesAny(norm, ["soumission", "devis", "comparer", "formulaire"]) &&
    includesAny(norm, ["garantie", "inclus", "retrait", "modele", "raccord"])
  ) {
    return "Installation ou remplacement : modèle (ou équivalent), raccordements, retrait et disposition de l’ancien réservoir, garanties équipement vs main-d’œuvre.\n\nRéparation : diagnostic, pièces et main-d’œuvre inclus ou non. Demandez si le prix est fixe pour le travail prévu et si l’installateur repart avec l’ancien réservoir sans frais supplémentaires. Jusqu’à 3 soumissions gratuites, selon disponibilités — sans engagement."
  }

  if (includesAny(norm, ["soumission", "devis", "comparer", "formulaire", "demande"]) || includesNorm(norm, "3 soumission")) {
    return "Dans le formulaire, indiquez le type de travaux, la capacité du réservoir et votre secteur, puis vos coordonnées.\n\nVous pouvez comparer jusqu’à 3 soumissions gratuites pour un chauffe-eau électrique dans le Grand Montréal. Le nombre de réponses dépend des disponibilités. Nous vous garantissons un contact sous 24 h; la demande est sans engagement."
  }

  if (
    hasWord(norm, "age") ||
    includesAny(norm, ["vieux chauffe", "ancien chauffe"]) ||
    (includesNorm(norm, "date") && includesAny(norm, ["fabrication", "installation", "etiquette", "serie"]))
  ) {
    return "Consultez l’étiquette sur le réservoir : date de fabrication, puissance, numéro de série. Le fabricant peut déchiffrer l’âge à partir du numéro de série.\n\nPour la date d’installation, la facture de l’installateur fait souvent foi. Il n’existe pas d’âge universel imposé par tous les assureurs : suivez votre police."
  }

  if (
    includesAny(norm, ["plus d eau chaude", "pas d eau chaude", "ne chauffe plus", "ne chauffe pas", "pas assez chaud"]) ||
    (includesAny(norm, ["pas", "plus", "aucune"]) && includesNorm(norm, "eau chaude"))
  ) {
    return "Quel âge a votre chauffe-eau? Est-ce qu’il coule? Ce sont les deux premières questions à préparer. Fuite active : appelez un service de plomberie d’urgence sans attendre une réponse en ligne.\n\nSans fuite visible, notez si l’eau est tiède ou froide et si tous les robinets sont touchés. Faites évaluer par un plombier licencié; ne démontez pas le panneau électrique vous-même."
  }

  if (includesNorm(norm, "fuite") || (includesNorm(norm, "coule") && includesAny(norm, ["soupape", "reservoir", "vidange"]))) {
    return "Fuite active : service de plomberie d’urgence immédiatement, sans attendre ce clavardage. Restez à l’écart de l’eau.\n\nFuite lente : faites inspecter par un plombier licencié pour confirmer réparation ou remplacement."
  }

  if (includesNorm(norm, "odeur") || includesAny(norm, ["mauvaise odeur", "sent mauvais", "puant"]) || hasWord(norm, "soufre")) {
    return "Notez si l’odeur est seulement dans l’eau chaude ou aussi dans l’eau froide, et depuis quand.\n\nFaites diagnostiquer par un plombier licencié (RBQ). Entretien du réservoir et anode ne sont pas des travaux à faire seul sans formation."
  }

  if (includesAny(norm, ["pas assez", "manque", "suffisant"])) {
    return "Le problème est-il récent? Plusieurs douches en même temps?\n\nVérifiez qu’aucune robinetterie ne coule. Ne touchez pas au câblage ni aux éléments. Si ça dure, faites évaluer thermostat, éléments et capacité par un professionnel."
  }

  if (includesAny(norm, ["40 gallon", "60 gallon", "capacite", "gallon"])) {
    return "En général, 40 gallons convient à un ou deux occupants; 60 gallons est souvent mieux pour trois personnes et plus ou une grande baignoire.\n\nL’installateur confirme capacité et dimensions. Comparez jusqu’à 3 soumissions gratuites dans le Grand Montréal (selon disponibilités)."
  }

  if (hasWord(norm, "bruit") || includesNorm(norm, "bruyant") || includesAny(norm, ["bourdonnement", "cliquetis"])) {
    return "Notez le type de bruit et depuis quand. Un plombier licencié peut inspecter sur place.\n\nN’ouvrez pas le panneau électrique et ne serrez pas les connexions vous-même."
  }

  if (includesAny(norm, ["disjoncteur", "fusible", "element chauffant", "panneau electrique"])) {
    return "Ne manipulez pas le câblage, les éléments ou le panneau vous-même. Disjoncteur qui saute ou odeur de brûlé : gardez vos distances et appelez un professionnel qualifié.\n\nPour planifier des travaux, utilisez le formulaire (jusqu’à 3 soumissions gratuites, selon disponibilités)."
  }

  if (includesAny(norm, ["chauffe-eau", "chauffe eau", "eau chaude", "reservoir", "soumission", "devis", "plomberie", "thermostat", "anode"])) {
    return "Pour cibler une réponse utile : indiquez s’il s’agit d’installation, de remplacement ou de réparation, et s’il y a une fuite active.\n\nComparez jusqu’à 3 soumissions gratuites via le formulaire (chauffe-eau électrique, Grand Montréal). Nous vous garantissons un contact sous 24 h; sans engagement."
  }

  return FALLBACK
}