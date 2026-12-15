import { NextResponse } from "next/server"

// FAQ Knowledge Base
const FAQ_KNOWLEDGE = `
CHAUFFE-EAU RÉSIDENTIELS - GUIDE DE RÉFÉRENCE

CAPACITÉ:
- 40 gallons: Pour 1-2 personnes, utilisation modérée
- 60 gallons: Pour 3+ personnes ou grande baignoire/spa

TECHNOLOGIE ECOPEAK:
- 3 éléments chauffants (vs 2 standard)
- Réduit consommation aux heures de pointe (6h-9h, 16h-20h)
- Idéal pour 3 personnes ou moins
- Fabriqué au Québec, écoresponsable

ÂGE DU CHAUFFE-EAU:
- Consulter l'étiquette sur le réservoir
- Indique: date fabrication, puissance, numéro série
- Assurances exigent date d'installation (peut différer)

DIAGNOSTIC RAPIDE:
- Vérifier thermostat et alimentation électrique
- Vérifier fusibles et disjoncteurs
- Vérifier que l'interrupteur est activé
- Vérifier valve eau froide opérationnelle
- Changements dans consommation d'eau
- Température ambiante adéquate (éviter gel des tuyaux)

PROBLÈMES - EAU CHAUDE:

Plus d'eau chaude:
- Eau tiède ou froide: vérifier alimentation électrique
- Réservoir peut être vide ou composant défectueux
- Retour de vacances: attendre réchauffement complet

Pas assez d'eau chaude:
- Vérifier conduites non inversées (chaud/froid)
- Thermostat réglé à 60°C (140°F)
- Vérifier fuites système plomberie
- Demande inhabituelle possible
- Capacité insuffisante pour besoins actuels

Eau trop chaude/bouillante:
- Ajuster thermostat à 60°C
- Nouveau chauffe-eau plus performant
- Ajuster robinet eau froide si disponible
- Élément chauffant corrodé par gaz carbonique
- Thermostat ou élément à remplacer

PROBLÈMES - QUALITÉ EAU:

Rouille dans eau chaude:
- Vérifier si eau froide aussi affectée (travaux municipaux)
- Réservoir interne corrodé
- Anode complètement dissoute (remplacement requis)

Mauvaise odeur (soufre):
- Eau aqueducs peut contenir soufre (non dangereux)
- Eau de puits: considérer filtration
- Réaction chimique anode magnésium + sulfate/minéraux
- Solution: remplacer par anode aluminium + nettoyage javel

PROBLÈMES - FUITES:

Robinet vidange fuit:
- Réservoir percé possible
- Soupape sécurité coule
- Raccords non étanches
- Robinet ouvert ou défectueux
- URGENCE: fermer eau froide, couper électricité, éponger

Soupape sûreté coule:
- Problème thermostat
- Soupape mal positionnée ou défectueuse
- Pression excessive dans réservoir
- Dilatation thermique système eau
- Si après installation récente: rappeler techniciens

Eau au sol ou dans bassin récupération:
- Soupape sûreté, élément, ou réservoir en cause
- Fermer valve eau froide
- Éponger avant dommages
- Éliminer toutes possibilités
- Appel urgence si non résolu

Isolant mouillé:
- Raccords plomberie coulent
- Soupape sûreté fuit
- Fuite autour élément

Réservoir déformé/bombé:
- Vérifier présence soupape sûreté
- Installer soupape appropriée
- Installer réservoir expansion sur conduite eau froide

PROBLÈMES - ÉLECTRIQUES/MÉCANIQUES:

Chauffe-eau fonctionne constamment:
- Capacité insuffisante pour besoins
- Thermostat défectueux ou mal raccordé
- Interrupteur auxiliaire défectueux

Un ou plusieurs éléments défectueux:
- Connexions câblage inadéquates ou desserrées
- Voltage trop élevé
- Court-circuit

Fusible saute fréquemment:
- Connexions oxydées ou desserrées
- Voltage alimentation faible

Bruits inhabituels:
- Identifier type: bourdonnement, cliquetis, gouttes
- Dégel hivernal peut causer bruit
- Accumulation calcaire sur élément
- Thermostat mal raccordé
- Connexions câblage desserrées
`

function isWaterHeaterQuestion(message: string): boolean {
  const waterHeaterKeywords = [
    "chauffe-eau",
    "chauffe eau",
    "eau chaude",
    "réservoir",
    "gallon",
    "ecopeak",
    "fuite",
    "rouille",
    "odeur",
    "soupape",
    "thermostat",
    "élément",
    "capacité",
    "installation",
    "remplacement",
    "âge",
    "vidange",
    "pression",
    "isolant",
    "anode",
    "bradford",
    "giant",
    "rheem",
    "john wood",
    "gsw",
    "bruit",
    "fusible",
    "voltage",
    "câblage",
    "déformé",
    "bombé",
    "calcaire",
    "dégel",
    "gel",
  ]

  const lowerMessage = message.toLowerCase()
  return waterHeaterKeywords.some((keyword) => lowerMessage.includes(keyword))
}

function generateResponse(userMessage: string): string {
  const lowerMessage = userMessage.toLowerCase()

  if (!isWaterHeaterQuestion(userMessage)) {
    return "Je suis spécialisé uniquement dans les questions relatives aux chauffe-eau résidentiels. Pour d'autres questions techniques, je vous recommande de contacter directement un technicien certifié."
  }

  // Noise problems
  if (lowerMessage.includes("bruit") || lowerMessage.includes("son") || lowerMessage.includes("bruyant")) {
    return "Pour des bruits inhabituels:\n\n• Identifiez le type: bourdonnement, cliquetis, gouttes\n• En hiver, le dégel peut causer du bruit\n• Accumulation de calcaire sur l'élément possible\n• Thermostat mal raccordé ou câblage desserré\n\nNos techniciens certifiés peuvent diagnostiquer et réparer rapidement."
  }

  // Electrical problems
  if (
    lowerMessage.includes("fusible") ||
    lowerMessage.includes("disjoncteur") ||
    lowerMessage.includes("électrique") ||
    lowerMessage.includes("voltage")
  ) {
    return "Pour des problèmes électriques:\n\n• Vérifiez fusibles et disjoncteurs (peuvent brûler)\n• Vérifiez que l'interrupteur est activé\n• Fusibles sautent: connexions oxydées ou voltage faible\n• Fonctionnement constant: thermostat défectueux ou capacité insuffisante\n\nIntervention d'un technicien certifié recommandée pour toute manipulation électrique."
  }

  // Constantly running
  if (
    lowerMessage.includes("constamment") ||
    lowerMessage.includes("toujours") ||
    lowerMessage.includes("arrête pas")
  ) {
    return "Si votre chauffe-eau fonctionne constamment:\n\n• Capacité peut être insuffisante pour vos besoins\n• Thermostat défectueux ou mal raccordé\n• Interrupteur auxiliaire défectueux\n\nCela peut entraîner une surconsommation d'énergie. Nos conseillers peuvent évaluer si un remplacement est nécessaire."
  }

  // Deformed/bulging tank
  if (lowerMessage.includes("déformé") || lowerMessage.includes("bombé") || lowerMessage.includes("gonflé")) {
    return "Un réservoir déformé indique un problème de pression URGENT:\n\n• Vérifiez qu'une soupape de sûreté est installée\n• Installation d'un réservoir d'expansion nécessaire\n• Intervention immédiate recommandée\n\nContactez-nous en urgence pour éviter des dommages graves."
  }

  // Cold weather / freezing
  if (lowerMessage.includes("gel") || lowerMessage.includes("froid") || lowerMessage.includes("hiver")) {
    return "Pour les problèmes liés au froid:\n\n• Les tuyaux risquent de geler en hiver\n• Chauffez adéquatement la pièce du chauffe-eau\n• Maintenez température sécuritaire pour tuyaux\n• Le dégel peut causer des bruits temporaires\n\nAssurez une température ambiante minimale pour éviter le gel."
  }

  // Diagnosis / troubleshooting
  if (
    lowerMessage.includes("diagnostic") ||
    lowerMessage.includes("problème") ||
    lowerMessage.includes("panne") ||
    lowerMessage.includes("défectueux")
  ) {
    return "Pour un diagnostic rapide:\n\n• Vérifiez l'alimentation électrique (fusibles, disjoncteurs)\n• Vérifiez que l'interrupteur est activé\n• Vérifiez la valve d'eau froide\n• Y a-t-il eu des changements dans vos habitudes?\n• Température de la pièce adéquate?\n\nSi le problème persiste, nos techniciens experts peuvent intervenir rapidement."
  }

  // Capacity questions
  if (
    lowerMessage.includes("40") ||
    lowerMessage.includes("60") ||
    lowerMessage.includes("capacité") ||
    lowerMessage.includes("taille")
  ) {
    return "Pour choisir la bonne capacité:\n\n• 40 gallons: Convient pour 1-2 personnes avec utilisation modérée\n• 60 gallons: Recommandé pour 3+ personnes ou si vous avez une grande baignoire/spa\n\nNos spécialistes peuvent vous aider à déterminer le modèle optimal pour vos besoins spécifiques."
  }

  // ECOPEAK questions
  if (lowerMessage.includes("ecopeak") || lowerMessage.includes("éco") || lowerMessage.includes("économie")) {
    return "Les chauffe-eau ECOPEAK® sont fabriqués au Québec et offrent:\n\n• 3 éléments chauffants (vs 2 standard)\n• Réduction de consommation aux heures de pointe (6h-9h, 16h-20h)\n• Solution écoresponsable\n• Idéal pour foyers de 3 personnes ou moins\n\nIl est recommandé de vérifier que ce modèle répond bien à vos habitudes quotidiennes."
  }

  // Age/date questions
  if (
    lowerMessage.includes("âge") ||
    lowerMessage.includes("age") ||
    lowerMessage.includes("vieux") ||
    lowerMessage.includes("ancien") ||
    lowerMessage.includes("date")
  ) {
    return "Pour connaître l'âge de votre chauffe-eau:\n\n• Consultez l'étiquette sur le réservoir\n• Elle indique: date de fabrication, puissance, numéro de série\n\nNote: Les assurances exigent la date d'installation (peut différer de la fabrication). Si vous avez de la difficulté à lire l'étiquette, nos conseillers peuvent vous aider."
  }

  // No hot water
  if (
    (lowerMessage.includes("pas") || lowerMessage.includes("plus") || lowerMessage.includes("aucun")) &&
    (lowerMessage.includes("eau chaude") || lowerMessage.includes("chaude"))
  ) {
    return "Si vous n'avez plus d'eau chaude:\n\n• Vérifiez d'abord l'alimentation électrique\n• L'eau est-elle tiède ou complètement froide?\n• Le réservoir pourrait être vide ou un composant défectueux\n\nSi vous n'êtes pas à l'aise avec la plomberie, nos techniciens certifiés peuvent intervenir rapidement."
  }

  // Not enough hot water
  if (lowerMessage.includes("assez") || lowerMessage.includes("suffisant") || lowerMessage.includes("manque")) {
    return "Pour un manque d'eau chaude:\n\n• Vérifiez que les conduites chaude/froide ne sont pas inversées\n• Assurez-vous qu'il n'y a pas de fuite\n• Le thermostat doit être réglé à 60°C (140°F)\n• Vérifiez s'il y a eu une demande inhabituelle\n\nSi le problème persiste, votre chauffe-eau n'est peut-être plus adapté à vos besoins actuels."
  }

  // Too hot
  if (lowerMessage.includes("trop chaude") || lowerMessage.includes("brûlante")) {
    return "Si l'eau est trop chaude:\n\n• Ajustez le thermostat à 60°C\n• Un chauffe-eau neuf peut être plus performant\n• Certains modèles permettent d'ajuster l'entrée d'eau froide\n\nUn thermostat ou élément défectueux peut aussi être en cause. Nos techniciens peuvent effectuer les correctifs."
  }

  // Rust
  if (lowerMessage.includes("rouille") || lowerMessage.includes("brun") || lowerMessage.includes("orange")) {
    return "Pour des traces de rouille:\n\n• Si l'eau froide aussi: peut provenir de travaux municipaux\n• Si seulement l'eau chaude: réservoir ou anode corrodé\n• Un remplacement de l'anode est souvent suffisant\n\nNos techniciens peuvent évaluer la situation et proposer la solution appropriée."
  }

  // Odor
  if (lowerMessage.includes("odeur") || lowerMessage.includes("sent") || lowerMessage.includes("mauvaise")) {
    return "Pour une mauvaise odeur:\n\n• Certaines sources d'eau contiennent du soufre (non dangereux)\n• Réaction chimique entre l'eau et l'anode en magnésium possible\n• Solution: remplacement par anode en aluminium + nettoyage du réservoir\n\nNos techniciens peuvent effectuer ce service."
  }

  // Leak
  if (lowerMessage.includes("fuite") || lowerMessage.includes("coule") || lowerMessage.includes("eau au sol")) {
    return "En cas de fuite:\n\n• Fermez immédiatement l'arrivée d'eau froide\n• Coupez l'alimentation électrique\n• Épongez l'eau et tentez d'identifier la source\n\nLa cause peut être: robinet de vidange, soupape de sûreté, raccords, ou réservoir percé. Contactez-nous immédiatement pour une intervention urgente."
  }

  // Pressure valve
  if (lowerMessage.includes("soupape") || lowerMessage.includes("pression") || lowerMessage.includes("valve")) {
    return "Si la soupape de sûreté coule:\n\n• Pression excessive possible\n• Thermostat défectueux\n• Dilatation thermique\n\nSi la fuite est survenue après une installation récente, contactez immédiatement l'équipe ayant effectué les travaux."
  }

  // General or unclear
  return "Je peux vous aider avec des questions spécifiques sur:\n\n• Choix de capacité (40 vs 60 gallons)\n• Problèmes d'eau chaude (pas assez, trop chaude, etc.)\n• Fuites, odeurs, rouille\n• Soupapes et valves\n• Âge du chauffe-eau\n\nPourriez-vous préciser votre question? Ou contactez-nous directement pour une évaluation professionnelle."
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
