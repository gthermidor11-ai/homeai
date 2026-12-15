export interface CityData {
  slug: string
  name: string
  displayName: string
  localInfo: string
  localText: string
  englishAdvice: string
  metaTitle: string
  metaDescription: string
  englishMetaTitle: string
  englishMetaDescription: string
  additionalInfo?: string[]
}

export const cityData: Record<string, CityData> = {
  laval: {
    slug: "laval",
    englishAdvice: "If your basement in Chomedey or Sainte-Rose has been renovated, measure doorways, stair turns and the available height above the drain pan. Tanks of the same capacity can have different diameters. Ask whether removal and reconnection are included.",
    name: "Laval",
    displayName: "Laval",
    localInfo: "À Chomedey comme à Sainte-Rose, un réservoir au sous-sol ne se remplace pas toujours par le même chemin. Si le sous-sol a été aménagé depuis la dernière installation, vérifiez la largeur des portes et le dégagement dans l’escalier.",
    localText: "À capacité égale, deux chauffe-eau peuvent avoir des diamètres différents. Notez la hauteur disponible et demandez à l’installateur de confirmer les dimensions du modèle proposé, bac compris.",
    metaTitle: "Installation de chauffe-eau électrique à Laval",
    metaDescription: "À Laval, comparez jusqu’à 3 soumissions pour installer, remplacer ou réparer un chauffe-eau électrique. Vérifiez les dimensions et l’accès au sous-sol.",
    englishMetaTitle: "Electric Water Heater Installation in Laval",
    englishMetaDescription: "Compare up to 3 quotes for electric water heater installation, replacement and repair in Laval. Note basement access in Chomedey or Sainte-Rose and old-tank removal.",
    additionalInfo: [
      "Mentionnez le quartier lavallois et les heures où vous êtes joignable pour faciliter les visites.",
      "Demandez par écrit ce qui est inclus : retrait du réservoir, raccordements, mise aux normes et permis éventuels.",
      "Comparez la garantie du fabricant et la couverture de la main-d’œuvre proposée par chaque installateur.",
    ],
  },
  montreal: {
    slug: "montreal",
    englishAdvice: "In Anjou or Saint-Léonard, many homes are duplexes or triplexes with a shared mechanical room. Before booking, confirm which electric tank serves your unit and who can unlock the room on the day of the visit. On the West Island, mention if the tank is in a finished basement with a side door or exterior stairs—ask whether hauling the old tank out includes protecting floors along the route.",
    name: "Montréal",
    displayName: "Montréal",
    localInfo: "À Anjou et à Saint-Léonard, le chauffe-eau qui dessert votre logement se trouve parfois dans un local partagé au sous-sol, à côté d’autres réservoirs. Identifiez le bon appareil et notez qui détient la clé du local technique. À l’Ouest-de-l’Île, précisez si l’accès au sous-sol se fait par une porte latérale, un garage ou un escalier extérieur lorsque les finitions sont en place.",
    localText: "Si l’eau est tiède seulement à certains robinets ou si le disjoncteur du chauffe-eau saute régulièrement, décrivez ces symptômes : une réparation peut suffire. Pour un remplacement, demandez si la coupure d’eau doit être coordonnée avec d’autres logements et si le retrait de l’ancien réservoir par un escalier extérieur est prévu dans la soumission.",
    metaTitle: "Installation de chauffe-eau électrique à Montréal",
    metaDescription: "D’Anjou à l’Ouest-de-l’Île, comparez jusqu’à 3 soumissions pour l’installation, le remplacement ou la réparation de votre chauffe-eau électrique à Montréal.",
    englishMetaTitle: "Electric Water Heater Installation in Montreal",
    englishMetaDescription: "From Anjou to the West Island, compare up to 3 quotes for electric water heater installation, replacement or repair anywhere in Montreal.",
    additionalInfo: [
      "En copropriété ou en plex, demandez comment l’installateur accède aux espaces communs le jour des travaux et qui doit être présent pour ouvrir les portes.",
      "Si vous avez ajouté une salle de bain ou un logement au sous-sol depuis la dernière installation, expliquez les usages simultanés (douche, lave-vaisselle) pour valider la capacité proposée.",
      "Pour une réparation, demandez si le diagnostic distingue un élément ou un thermostat défectueux d’un réservoir qu’il vaut mieux remplacer.",
    ],
  },
  rivesud: {
    slug: "rivesud",
    englishAdvice: "Confirm delivery terms for your South Shore municipality. In a finished basement, identify the nearest drain and ask whether the quote covers the pan, its drain connection and protection for the floors.",
    name: "Rive-Sud",
    displayName: "Rive-Sud de Montréal",
    localInfo: "Pour une intervention sur la Rive-Sud, précisez votre municipalité dès le premier échange. Une entreprise qui se déplace à Longueuil peut appliquer des conditions différentes pour un chantier à Chambly ou à Varennes.",
    localText: "Si le sous-sol est aménagé, indiquez où se trouve le drain le plus proche. Demandez si le bac, son raccordement et la protection des planchers sont compris dans le remplacement.",
    metaTitle: "Installation de chauffe-eau électrique sur la Rive-Sud",
    metaDescription: "Sur la Rive-Sud de Montréal, comparez jusqu’à 3 soumissions pour un chauffe-eau électrique. Vérifiez si le bac de récupération et son raccordement sont inclus.",
    englishMetaTitle: "Electric Water Heater Installation on Montreal's South Shore",
    englishMetaDescription: "On Montreal’s South Shore, compare up to 3 quotes for electric water heater installation, replacement and repair in Longueuil, Brossard and Châteauguay.",
    additionalInfo: [
      "Indiquez la municipalité exacte et les contraintes d’accès (allée, garage, condo).",
      "Vérifiez dans chaque soumission le modèle proposé, les raccords et le retrait de l’ancien appareil.",
      "Posez des questions sur les inspections ou démarches municipales mentionnées dans l’offre.",
    ],
  },
  rivenord: {
    slug: "rivenord",
    englishAdvice: "Name your municipality when you write in—an installer may serve Repentigny, Blainville, Terrebonne or Sainte-Thérèse, but travel and access still depend on your street. If the tank sits in a garage or cold room, say whether that space stays heated; setup can differ in an unheated area. Ask whether the new tank arrives and is installed on the same visit so you only clear the path once.",
    name: "Rive-Nord",
    displayName: "Rive-Nord de Montréal",
    localInfo: "Sur la Rive-Nord, indiquez votre ville dès le premier message—Repentigny, Blainville, Terrebonne et Sainte-Thérèse n’entraînent pas toutes les mêmes conditions de déplacement pour un même installateur. Si le chauffe-eau est dans un garage ou une annexe, précisez si cette pièce est chauffée à l’année.",
    localText: "Un grondement dans le réservoir ou de l’eau rougeâtre au robinet peut parfois relever d’un entretien ou d’une réparation plutôt que d’un remplacement immédiat—décrivez ce que vous observez. Pour un changement d’appareil, demandez si la livraison et la pose sont prévues la même journée et ce qui est inclus pour le bac et le drain.",
    metaTitle: "Installation de chauffe-eau électrique sur la Rive-Nord",
    metaDescription: "Sur la Rive-Nord de Montréal, comparez jusqu’à 3 soumissions pour un chauffe-eau électrique. Vérifiez les conditions de livraison et d’installation.",
    englishMetaTitle: "Electric Water Heater Installation on Montreal's North Shore",
    englishMetaDescription: "Compare up to 3 quotes for electric water heater installation on Montreal’s North Shore. Check whether delivery and installation happen on the same visit.",
    additionalInfo: [
      "Indiquez où un véhicule peut s’arrêter et la distance jusqu’au local du chauffe-eau (garage, sous-sol, annexe).",
      "Si le garage sert aussi d’entreposage, notez ce qu’il faudra dégager pour laisser passer le nouveau réservoir.",
      "Comparez ce que chaque soumission inclut pour le bac de récupération, le raccordement au drain et la remise en service de l’eau chaude.",
    ],
  },
  longueuil: {
    slug: "longueuil",
    englishAdvice: "If you added a bathroom in your Saint-Hubert or Vieux-Longueuil home, explain which fixtures run at the same time. Compare the installer’s recommended capacity with your current tank and ask what connections are included.",
    name: "Longueuil",
    displayName: "Longueuil",
    localInfo: "Pour un duplex du Vieux-Longueuil ou une maison à Saint-Hubert, notez les travaux de plomberie effectués depuis la pose du réservoir actuel. Une nouvelle salle de bain peut avoir changé vos besoins en eau chaude.",
    localText: "À Greenfield Park comme ailleurs à Longueuil, conservez la référence du modèle actuel. Si deux installateurs recommandent des capacités différentes, demandez comment ils ont tenu compte des usages simultanés.",
    metaTitle: "Installation de chauffe-eau électrique à Longueuil",
    metaDescription: "Vous avez rénové votre logement à Longueuil? Comparez jusqu’à 3 soumissions pour un chauffe-eau électrique adapté à vos nouveaux besoins.",
    englishMetaTitle: "Electric Water Heater Installation in Longueuil",
    englishMetaDescription: "Compare up to 3 quotes for an electric water heater in Longueuil. After a renovation, match capacity, connections, warranty and old-tank removal across offers.",
    additionalInfo: [
      "Précisez l’arrondissement et les créneaux où une visite est possible.",
      "Vérifiez si la soumission couvre le raccordement aux normes en vigueur au moment des travaux.",
      "Gardez les offres par écrit pour comparer prix, inclusions et conditions de paiement.",
    ],
  },
  brossard: {
    slug: "brossard",
    englishAdvice: "For a high-rise near Quartier DIX30, confirm delivery hours and reserve the service elevator for both tanks. Check the building’s insurance and hallway protection requirements before booking.",
    name: "Brossard",
    displayName: "Brossard",
    localInfo: "Dans une tour près du Quartier DIX30, renseignez-vous auprès du gestionnaire sur les heures de livraison et la réservation de l’ascenseur de service. L’installateur aura besoin d’un accès pour le réservoir neuf et pour l’ancien.",
    localText: "Demandez si la copropriété exige une preuve d’assurance ou des protections dans les corridors. Confirmez ces détails avant de réserver une date pour éviter un second déplacement.",
    metaTitle: "Installation de chauffe-eau électrique à Brossard",
    metaDescription: "En copropriété à Brossard? Comparez jusqu’à 3 soumissions pour un chauffe-eau électrique et vérifiez les conditions de livraison et de retrait du réservoir.",
    englishMetaTitle: "Electric Water Heater Installation in Brossard",
    englishMetaDescription: "Compare up to 3 quotes for an electric water heater in a Brossard condo. Check elevator access, hallway rules, warranty and old-tank removal.",
    additionalInfo: [
      "En copropriété, joignez si possible les consignes du syndicat ou du gestionnaire.",
      "Comparez les propositions pour des réservoirs de capacité et de puissance équivalentes.",
      "Vérifiez qui assume les frais de protection des lieux communs lors des travaux.",
    ],
  },
  terrebonne: {
    slug: "terrebonne",
    englishAdvice: "For a planned replacement in Lachenaie, La Plaine or Vieux-Terrebonne, ask whether the installation date depends on stock. For an active leak, contact an emergency plumber directly instead of waiting for an online response.",
    name: "Terrebonne",
    displayName: "Terrebonne",
    localInfo: "À Lachenaie, à La Plaine ou dans le Vieux-Terrebonne, indiquez si le chauffe-eau fonctionne encore. Un remplacement planifié et une panne complète n’impliquent pas les mêmes délais.",
    localText: "En cas de fuite active, contactez directement un service de plomberie d’urgence sans attendre une réponse en ligne. Pour un projet planifié, demandez si la date proposée dépend de la disponibilité du modèle.",
    metaTitle: "Installation de chauffe-eau électrique à Terrebonne",
    metaDescription: "De Lachenaie à La Plaine, comparez jusqu’à 3 soumissions pour remplacer votre chauffe-eau électrique à Terrebonne. Vérifiez la disponibilité du modèle.",
    englishMetaTitle: "Electric Water Heater Installation in Terrebonne",
    englishMetaDescription: "Compare up to 3 quotes for electric water heater installation or replacement in Terrebonne, Lachenaie or La Plaine. Match model, removal and warranty.",
    additionalInfo: [
      "Mentionnez Lachenaie, La Plaine ou le secteur précis de Terrebonne dans votre demande.",
      "Comparez les marques et modèles proposés, pas seulement le montant total.",
      "Questionnez chaque installateur sur le recyclage de l’ancien réservoir et des débris.",
    ],
  },
  blainville: {
    slug: "blainville",
    englishAdvice: "In many Blainville homes, the electric tank sits under the basement stairs or behind a removable panel. Send a wide photo of the alcove and a clear shot of the label so the installer can judge fit, access and whether a repair visit is realistic. Ask who removes and reinstalls those panels, and whether a replacement model with the same capacity might have a different diameter.",
    name: "Blainville",
    displayName: "Blainville",
    localInfo: "À Blainville, le chauffe-eau est souvent niché sous l’escalier du sous-sol ou derrière un panneau d’accès. Une photo de l’alcôve entière, en plus de la plaque signalétique, permet à l’installateur d’évaluer un remplacement ou une intervention sur place sans surprise le jour du rendez-vous.",
    localText: "Si l’eau chauffe moins qu’avant sans fuite au sol, indiquez depuis combien de temps—un thermostat ou un élément peut être en cause. Pour un remplacement, confirmez qui démonte et remet les panneaux ou portes qui cachent le réservoir, car ce n’est pas toujours inclus dans la plomberie.",
    metaTitle: "Installation de chauffe-eau électrique à Blainville",
    metaDescription: "Installation de chauffe-eau électrique à Blainville : comparez jusqu’à 3 soumissions et vérifiez qui remettra les panneaux d’accès en place.",
    englishMetaTitle: "Electric Water Heater Installation in Blainville",
    englishMetaDescription: "Compare up to 3 quotes for electric water heater installation in Blainville. Check who removes and reinstalls panels when tank access is tight.",
    additionalInfo: [
      "Notez la hauteur et la largeur de l’alcôve si l’accès est étroit; deux réservoirs de même capacité n’ont pas toujours le même diamètre.",
      "Demandez si une réparation nécessite le même dégagement des panneaux qu’un remplacement complet.",
      "Si un bac de récupération est déjà en place, précisez s’il est raccordé à un drain ou s’il sert seulement de protection au sol.",
    ],
  },
  mirabel: {
    slug: "mirabel",
    englishAdvice: "Identify your sector, such as Saint-Janvier or Domaine-Vert. If the tank is in a separate building or down a long driveway, ask whether the quote includes carrying both tanks between the building and the truck.",
    name: "Mirabel",
    displayName: "Mirabel",
    localInfo: "À Mirabel, précisez le secteur, par exemple Saint-Janvier ou le Domaine-Vert. Si la propriété comprend plusieurs bâtiments, indiquez lequel abrite le réservoir et où le véhicule peut se garer.",
    localText: "Pour une longue allée ou une entrée éloignée du local technique, estimez la distance de transport. Vérifiez si la manutention jusqu’au bâtiment et le retour avec l’ancien réservoir sont inclus.",
    metaTitle: "Installation de chauffe-eau électrique à Mirabel",
    metaDescription: "À Mirabel, comparez jusqu’à 3 soumissions pour un chauffe-eau électrique. Précisez le secteur et la distance à parcourir entre le camion et le réservoir.",
    englishMetaTitle: "Electric Water Heater Installation in Mirabel",
    englishMetaDescription: "Compare up to 3 quotes for an electric water heater in Mirabel. For a long driveway or detached building, check what delivery and removal include.",
    additionalInfo: [
      "Précisez le secteur de Mirabel et la facilité d’accès pour un camion (entrée, allée longue).",
      "Pour comparer le coût total installé, vérifiez que les appareils ont la même capacité et la même puissance.",
      "Vérifiez ce qui est prévu pour la mise en service et les tests de sécurité après installation.",
    ],
  },
  steustache: {
    slug: "steustache",
    englishAdvice: "If the water is lukewarm, note when the problem started and whether it affects every tap. Ask whether the installer provides a written diagnosis and credits that visit toward replacement. Check the original invoice for warranty coverage.",
    name: "Saint-Eustache",
    displayName: "Saint-Eustache",
    localInfo: "À Saint-Eustache, une baisse d’eau chaude ne signifie pas toujours que le réservoir doit être remplacé. Notez depuis quand le problème survient et si l’eau est tiède à tous les robinets.",
    localText: "Demandez si une visite de diagnostic est nécessaire et si son coût est déduit en cas de remplacement. Gardez la facture d’origine à portée de main pour vérifier la garantie restante.",
    metaTitle: "Installation de chauffe-eau électrique à Saint-Eustache",
    metaDescription: "Eau tiède à Saint-Eustache? Comparez jusqu’à 3 soumissions pour réparer ou remplacer votre chauffe-eau électrique et vérifiez si le diagnostic est inclus.",
    englishMetaTitle: "Electric Water Heater Installation in Saint-Eustache",
    englishMetaDescription: "Compare up to 3 quotes for electric water heater repair or replacement in Saint-Eustache. Note symptoms, warranty, scope and old-tank removal.",
    additionalInfo: [
      "Vérifiez si la visite inclut un diagnostic écrit.",
      "Comparez les délais annoncés et ce qui déclenche des frais supplémentaires éventuels.",
      "Demandez si la soumission suppose un remplacement à l’identique ou des modifications de plomberie.",
    ],
  },
  stjerome: {
    slug: "stjerome",
    englishAdvice: "For a basement with an outside entrance in Bellefeuille or Saint-Antoine, plan which path to clear for a winter delivery. Tell the installer if the tank is in an unheated room and ask what adaptations the quote covers.",
    name: "Saint-Jérôme",
    displayName: "Saint-Jérôme",
    localInfo: "À Bellefeuille ou à Saint-Antoine, si l’accès au sous-sol se fait par une entrée extérieure, indiquez-le avant de fixer la date du remplacement. En hiver, confirmez le chemin à dégager pour la livraison.",
    localText: "Si le réservoir est installé dans une pièce non chauffée, mentionnez-le à l’entrepreneur. Demandez quelles adaptations sont nécessaires et lesquelles sont comprises dans son offre.",
    metaTitle: "Installation de chauffe-eau électrique à Saint-Jérôme",
    metaDescription: "Comparez jusqu’à 3 soumissions pour l’installation d’un chauffe-eau électrique à Saint-Jérôme. Précisez l’accès au sous-sol pour une livraison en hiver.",
    englishMetaTitle: "Electric Water Heater Installation in Saint-Jérôme",
    englishMetaDescription: "Compare up to 3 quotes for electric water heater installation in Saint-Jérôme. Plan winter delivery to your basement in Bellefeuille or Saint-Antoine.",
    additionalInfo: [
      "Signalez Bellefeuille ou le secteur précis de Saint-Jérôme dans votre description.",
      "Comparez les recommandations d’isolation ou de protection du réservoir, si proposées.",
      "Vérifiez dans chaque soumission les taxes, frais de permis ou de recyclage mentionnés.",
    ],
  },
  stsauveur: {
    slug: "stsauveur",
    englishAdvice: "For a seasonal cottage near Saint-Sauveur or Morin-Heights, arrange access and tell the installer when the water supply is shut off. Ask whether testing the new tank will require a second visit when the cottage reopens.",
    name: "Saint-Sauveur",
    displayName: "Saint-Sauveur",
    localInfo: "Pour un chalet à Saint-Sauveur, Sainte-Adèle ou Morin-Heights, précisez si vous utilisez la propriété à l’année ou seulement en saison. Indiquez qui pourra accueillir l’installateur et vérifier les travaux sur place.",
    localText: "Si l’eau est coupée pendant votre absence, convenez avec l’entrepreneur des conditions nécessaires à la mise en service. Demandez si une seconde visite sera requise à la réouverture du chalet.",
    metaTitle: "Installation de chauffe-eau électrique à Saint-Sauveur",
    metaDescription: "Comparez jusqu’à 3 soumissions pour un chauffe-eau électrique à Saint-Sauveur. Planifiez la mise en service à la réouverture de votre chalet.",
    englishMetaTitle: "Electric Water Heater Installation in Saint-Sauveur",
    englishMetaDescription: "Compare up to 3 quotes for an electric water heater in Saint-Sauveur, Sainte-Adèle or Morin-Heights. Plan cottage access, commissioning and removal.",
    additionalInfo: [
      "Mentionnez Piedmont, Sainte-Adèle ou Morin-Heights si le projet s’y situe.",
      "Comparez les options de prévention des dégâts d’eau proposées dans chaque soumission.",
      "Clarifiez les visites en période hors saison et les conditions d’accès à la propriété.",
    ],
  },
  chateauguay: {
    slug: "chateauguay",
    englishAdvice: "Before moving from 40 to 60 gallons, note which activities use hot water at the same time. Ask whether a larger tank fits your space and whether electrical or plumbing changes are needed.",
    name: "Châteauguay",
    displayName: "Châteauguay",
    localInfo: "À Châteauguay ou à Mercier, un changement de capacité mérite une vérification avant la commande. Notez les moments où vous manquez d’eau chaude, par exemple lorsque deux douches se suivent et que le lave-vaisselle fonctionne.",
    localText: "Avant de passer de 40 à 60 gallons, demandez si le nouveau réservoir entre dans l’espace disponible et si les raccordements électriques ou de plomberie doivent être modifiés.",
    metaTitle: "Installation de chauffe-eau électrique à Châteauguay",
    metaDescription: "Chauffe-eau électrique de 40 ou 60 gallons à Châteauguay? Comparez jusqu’à 3 soumissions et vérifiez si les raccordements doivent être adaptés.",
    englishMetaTitle: "Electric Water Heater Installation in Châteauguay",
    englishMetaDescription: "Compare up to 3 quotes for an electric water heater in Châteauguay or Mercier. Match 40- or 60-gallon fit, connections, warranty and removal.",
    additionalInfo: [
      "Précisez si le projet est à Châteauguay, Mercier ou un secteur voisin du Suroît.",
      "Comparez les modèles proposés pour une capacité équivalente à votre usage.",
      "Demandez si le raccordement au drain et la mise aux normes sont inclus.",
    ],
  },
  stjean: {
    slug: "stjean",
    englishAdvice: "If the tank in your Saint-Luc or Iberville home is rented, check the contract before booking. Ask where the old unit must be returned and who will return it. Removal alone may not end the rental.",
    name: "Saint-Jean-sur-Richelieu",
    displayName: "Saint-Jean-sur-Richelieu",
    localInfo: "À Saint-Luc ou à Iberville, précisez si le réservoir à remplacer vous appartient ou s’il est loué. En cas de location, vérifiez les conditions de fin de contrat avant de planifier la visite.",
    localText: "Demandez au fournisseur où retourner l’ancien appareil, puis confirmez par écrit qui s’en charge. L’enlèvement par l’installateur ne met pas nécessairement fin au contrat de location.",
    metaTitle: "Installation de chauffe-eau électrique à Saint-Jean-sur-Richelieu",
    metaDescription: "À Saint-Jean-sur-Richelieu, comparez jusqu’à 3 soumissions pour remplacer votre chauffe-eau électrique. Vérifiez qui retourne le réservoir loué.",
    englishMetaTitle: "Electric Water Heater Installation in Saint-Jean-sur-Richelieu",
    englishMetaDescription: "Compare up to 3 quotes for an electric water heater in Saint-Jean-sur-Richelieu. Owned or rented tank—check return rules, scope, warranty and removal.",
    additionalInfo: [
      "Indiquez le quartier précis et les jours où une visite est possible.",
      "Comparez les soumissions ligne par ligne : équipement, main-d’œuvre, extras.",
      "Vérifiez les modalités d’acompte et d’annulation avant d’accepter une offre.",
    ],
  },
  repentigny: {
    slug: "repentigny",
    englishAdvice: "In Repentigny or Le Gardeur, describe how you reach the basement—interior stairs, attached garage or exterior entrance—because carrying a tank in and out is not the same in every sector. Ask whether the quote includes the drain pan, electrical disconnect, reconnections and hauling the old tank away. If your insurer asked for a replacement, ask which proof they need on the invoice; the install date there is not the same as the manufacture date on the tank label.",
    name: "Repentigny",
    displayName: "Repentigny",
    localInfo: "À Repentigny comme au Gardeur, l’accès au sous-sol varie selon le secteur : escalier intérieur, garage attenant ou entrée extérieure. Décrivez le vôtre pour que l’installateur prévoie la manutention. Si votre assureur vous a demandé de remplacer le réservoir, mentionnez-le et demandez quelle pièce justificative il attend.",
    localText: "Une fuite lente au pied du réservoir ou une valve de trop-plein qui goutte peut parfois se réparer sans changer l’appareil entier—expliquez ce que vous voyez et depuis quand. Pour un remplacement, vérifiez si le bac, les raccordements et le retrait de l’ancien réservoir figurent clairement dans la soumission.",
    metaTitle: "Installation de chauffe-eau électrique à Repentigny",
    metaDescription: "Installation de chauffe-eau électrique à Repentigny et Le Gardeur : comparez jusqu’à 3 soumissions gratuites, les garanties et le retrait de l’ancien réservoir.",
    englishMetaTitle: "Electric Water Heater Installation in Repentigny",
    englishMetaDescription: "Electric water heater installation in Repentigny and Le Gardeur: compare up to 3 quotes. Match scope, warranty and old-tank removal on each offer.",
    additionalInfo: [
      "Précisez le secteur (centre, bord de l’eau, Le Gardeur) et toute contrainte d’accès au sous-sol ou au garage.",
      "Si vous devez transmettre une preuve à votre assureur, demandez si la facture de fin de travaux indiquera le numéro de série et la date d’installation.",
      "Si le réservoir actuel est loué, signalez-le avant la visite : le retour au fournisseur ne se gère pas comme pour un appareil qui vous appartient.",
    ],
  },
}

export function englishArea(city: CityData): string {
  if (city.slug === "montreal") return "Montreal"
  if (city.slug === "rivenord") return "Montreal’s North Shore"
  if (city.slug === "rivesud") return "Montreal’s South Shore"
  return city.name
}

export function getCityData(slug: string): CityData | undefined {
  return Object.hasOwn(cityData, slug) ? cityData[slug] : undefined
}

export function getAllCitySlugs(): string[] {
  return Object.keys(cityData)
}