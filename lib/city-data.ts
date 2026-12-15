export interface CityData {
  slug: string
  name: string
  displayName: string
  region: string
  h1: string
  subtitle: string
  localInfo: string
  localText: string
  metaTitle: string
  metaDescription: string
  additionalInfo?: string[]
}

export const cityData: Record<string, CityData> = {
  laval: {
    slug: "laval",
    name: "Laval",
    displayName: "Laval",
    region: "Région de Laval",
    h1: "Installation de Chauffe-Eau à Laval",
    subtitle: "Service Professionnel de Remplacement & Installation à Laval",
    localInfo: "À Chomedey comme à Sainte-Rose, un réservoir au sous-sol ne se remplace pas toujours par le même chemin. Si le sous-sol a été aménagé depuis la dernière installation, vérifiez la largeur des portes et le dégagement dans l’escalier.",
    localText: "À capacité égale, deux chauffe-eau peuvent avoir des diamètres différents. Notez la hauteur disponible et demandez à l’installateur de confirmer les dimensions du modèle proposé, bac compris.",
    metaTitle: "Remplacement de chauffe-eau à Laval | Soumission",
    metaDescription: "À Laval, préparez les mesures du sous-sol et des accès. Demandez une soumission pour un chauffe-eau adapté à l’espace disponible.",
    additionalInfo: [
      "Mentionnez le quartier lavallois et les heures où vous êtes joignable pour faciliter les visites.",
      "Demandez par écrit ce qui est inclus : retrait du réservoir, raccordements, mise aux normes et permis éventuels.",
      "Comparez la garantie du fabricant et la couverture de la main-d’œuvre proposée par chaque installateur.",
    ],
  },
  montreal: {
    slug: "montreal",
    name: "Montréal",
    displayName: "Montréal",
    region: "Île de Montréal",
    h1: "Installation de Chauffe-Eau à Montréal",
    subtitle: "Remplacement & Réparation de Chauffe-Eau sur l'Île de Montréal",
    localInfo: "Dans un plex de Rosemont ou du Plateau-Mont-Royal, plusieurs réservoirs peuvent être regroupés au sous-sol. Avant la visite, faites identifier celui qui dessert votre logement et vérifiez qui peut ouvrir le local technique.",
    localText: "Si une coupure d’eau touche d’autres occupants, convenez d’une plage horaire avec le propriétaire ou le syndicat. Demandez à l’installateur si le transport de l’ancien réservoir dans un escalier extérieur est inclus.",
    metaTitle: "Remplacement de chauffe-eau à Montréal | Soumission",
    metaDescription: "Remplacez un chauffe-eau à Montréal : accès aux plex, coupure d’eau partagée et règles de copropriété. Préparez votre demande de soumission.",
    additionalInfo: [
      "En copropriété, notez les exigences du syndicat (horaires, ascenseur, accès aux espaces communs).",
      "Signalez les logements multiples ou locaux communs si le projet touche plus qu’un logement.",
      "Comparez les délais indicatifs et la façon de joindre l’installateur après les travaux.",
    ],
  },
  rivesud: {
    slug: "rivesud",
    name: "Rive-Sud",
    displayName: "Rive-Sud de Montréal",
    region: "Rive-Sud de Montréal",
    h1: "Installation de Chauffe-Eau Rive-Sud",
    subtitle: "Service de Chauffe-Eau sur la Rive-Sud de Montréal",
    localInfo: "Pour une intervention sur la Rive-Sud, précisez votre municipalité dès le premier échange. Une entreprise qui se déplace à Longueuil peut appliquer des conditions différentes pour un chantier à Chambly ou à Varennes.",
    localText: "Si le sous-sol est aménagé, indiquez où se trouve le drain le plus proche. Demandez si le bac, son raccordement et la protection des planchers sont compris dans le remplacement.",
    metaTitle: "Remplacement de chauffe-eau sur la Rive-Sud | Soumission",
    metaDescription: "Sur la Rive-Sud de Montréal, vérifiez les frais de déplacement, le raccordement du bac et le retrait du réservoir avant de choisir votre installateur.",
    additionalInfo: [
      "Indiquez la municipalité exacte et les contraintes d’accès (allée, garage, condo).",
      "Vérifiez dans chaque soumission le modèle proposé, les raccords et le retrait de l’ancien appareil.",
      "Posez des questions sur les inspections ou démarches municipales mentionnées dans l’offre.",
    ],
  },
  rivenord: {
    slug: "rivenord",
    name: "Rive-Nord",
    displayName: "Rive-Nord de Montréal",
    region: "Rive-Nord incluant Blainville et Sainte-Thérèse",
    h1: "Installation de Chauffe-Eau Rive-Nord",
    subtitle: "Remplacement de Chauffe-Eau Rive-Nord & Laurentides",
    localInfo: "De Sainte-Thérèse à Terrebonne, confirmez avec l’installateur que votre adresse est desservie et demandez si la livraison et l’installation se font lors d’une même visite.",
    localText: "Si le réservoir se trouve dans un garage ou une annexe, précisez si la pièce est chauffée toute l’année. Vérifiez si la proposition prévoit des travaux supplémentaires pour cet emplacement.",
    metaTitle: "Remplacement de chauffe-eau sur la Rive-Nord | Soumission",
    metaDescription: "Remplacement sur la Rive-Nord de Montréal : préparez les renseignements sur votre garage ou annexe et vérifiez le nombre de visites prévues.",
    additionalInfo: [
      "Si le chauffe-eau est dans un garage non chauffé, indiquez-le pour une soumission réaliste.",
      "Comparez les options d’isolation ou de protection contre le gel proposées, le cas échéant.",
      "Demandez une ventilation claire des frais de déplacement ou de visites supplémentaires.",
    ],
  },
  longueuil: {
    slug: "longueuil",
    name: "Longueuil",
    displayName: "Longueuil",
    region: "Longueuil - Rive-Sud",
    h1: "Installation de Chauffe-Eau à Longueuil",
    subtitle: "Service de Remplacement de Chauffe-Eau à Longueuil",
    localInfo: "Pour un duplex du Vieux-Longueuil ou une maison à Saint-Hubert, notez les travaux de plomberie effectués depuis la pose du réservoir actuel. Une nouvelle salle de bain peut avoir changé vos besoins en eau chaude.",
    localText: "À Greenfield Park comme ailleurs à Longueuil, conservez la référence du modèle actuel. Si deux installateurs recommandent des capacités différentes, demandez comment ils ont tenu compte des usages simultanés.",
    metaTitle: "Remplacement de chauffe-eau à Longueuil | Soumission",
    metaDescription: "À Longueuil, comparez la capacité proposée après une rénovation et les raccordements inclus dans votre soumission de remplacement.",
    additionalInfo: [
      "Précisez l’arrondissement et les créneaux où une visite est possible.",
      "Vérifiez si la soumission couvre le raccordement aux normes en vigueur au moment des travaux.",
      "Gardez les offres par écrit pour comparer prix, inclusions et conditions de paiement.",
    ],
  },
  brossard: {
    slug: "brossard",
    name: "Brossard",
    displayName: "Brossard",
    region: "Brossard - Rive-Sud",
    h1: "Installation de Chauffe-Eau à Brossard",
    subtitle: "Remplacement & Réparation de Chauffe-Eau à Brossard",
    localInfo: "Dans une tour près du Quartier DIX30, renseignez-vous auprès du gestionnaire sur les heures de livraison et la réservation de l’ascenseur de service. L’installateur aura besoin d’un accès pour le réservoir neuf et pour l’ancien.",
    localText: "Demandez si la copropriété exige une preuve d’assurance ou des protections dans les corridors. Confirmez ces détails avant de réserver une date pour éviter un second déplacement.",
    metaTitle: "Remplacement de chauffe-eau à Brossard | Soumission",
    metaDescription: "À Brossard, planifiez le remplacement de votre chauffe-eau en copropriété : accès à l’ascenseur, protection des lieux et retrait de l’ancien appareil.",
    additionalInfo: [
      "En copropriété, joignez si possible les consignes du syndicat ou du gestionnaire.",
      "Comparez les propositions pour des réservoirs de capacité et de puissance équivalentes.",
      "Vérifiez qui assume les frais de protection des lieux communs lors des travaux.",
    ],
  },
  terrebonne: {
    slug: "terrebonne",
    name: "Terrebonne",
    displayName: "Terrebonne",
    region: "Terrebonne - Lanaudière",
    h1: "Installation de Chauffe-Eau à Terrebonne",
    subtitle: "Service de Chauffe-Eau à Terrebonne & Lachenaie",
    localInfo: "À Lachenaie, à La Plaine ou dans le Vieux-Terrebonne, indiquez si le chauffe-eau fonctionne encore. Un remplacement planifié et une panne complète n’impliquent pas les mêmes délais.",
    localText: "En cas de fuite active, contactez directement un service de plomberie d’urgence sans attendre une réponse en ligne. Pour un projet planifié, demandez si la date proposée dépend de la disponibilité du modèle.",
    metaTitle: "Remplacement de chauffe-eau à Terrebonne | Soumission",
    metaDescription: "Panne ou remplacement planifié à Terrebonne? Vérifiez les disponibilités, le modèle offert et le retrait du réservoir avant de choisir.",
    additionalInfo: [
      "Mentionnez Lachenaie, La Plaine ou le secteur précis de Terrebonne dans votre demande.",
      "Comparez les marques et modèles proposés, pas seulement le montant total.",
      "Questionnez chaque installateur sur le recyclage de l’ancien réservoir et des débris.",
    ],
  },
  blainville: {
    slug: "blainville",
    name: "Blainville",
    displayName: "Blainville",
    region: "Blainville - Rive-Nord",
    h1: "Installation de Chauffe-Eau à Blainville",
    subtitle: "Remplacement de Chauffe-Eau à Blainville",
    localInfo: "À Blainville, si le chauffe-eau est logé sous un escalier ou derrière une cloison amovible, une photo d’ensemble peut être plus utile qu’un gros plan de la plaque signalétique. Préparez les deux pour votre échange avec l’installateur.",
    localText: "Vérifiez qui libérera l’accès au réservoir et remettra les portes ou panneaux en place. Ces travaux ne font pas nécessairement partie de la prestation de plomberie.",
    metaTitle: "Remplacement de chauffe-eau à Blainville | Soumission",
    metaDescription: "À Blainville, préparez les photos et les dimensions utiles pour un chauffe-eau difficile d’accès. Demandez le détail des travaux inclus.",
    additionalInfo: [
      "Indiquez si l’accès se fait par escalier étroit ou trappe de visite.",
      "Demandez le détail de la main-d’œuvre et des pièces dans chaque soumission.",
      "Comparez la garantie du fabricant et celle de l’installateur.",
    ],
  },
  mirabel: {
    slug: "mirabel",
    name: "Mirabel",
    displayName: "Mirabel",
    region: "Mirabel - Basses-Laurentides",
    h1: "Installation de Chauffe-Eau à Mirabel",
    subtitle: "Service de Chauffe-Eau dans la Région de Mirabel",
    localInfo: "À Mirabel, précisez le secteur, par exemple Saint-Janvier ou le Domaine-Vert. Si la propriété comprend plusieurs bâtiments, indiquez lequel abrite le réservoir et où le véhicule peut se garer.",
    localText: "Pour une longue allée ou une entrée éloignée du local technique, estimez la distance de transport. Vérifiez si la manutention jusqu’au bâtiment et le retour avec l’ancien réservoir sont inclus.",
    metaTitle: "Remplacement de chauffe-eau à Mirabel | Soumission",
    metaDescription: "À Mirabel, vérifiez la livraison et la manutention du chauffe-eau jusqu’au bâtiment concerné. Préparez votre demande par secteur.",
    additionalInfo: [
      "Précisez le secteur de Mirabel et la facilité d’accès pour un camion (entrée, allée longue).",
      "Comparez les soumissions pour la même capacité ou puissance afin de évaluer le coût total installé.",
      "Vérifiez ce qui est prévu pour la mise en service et les tests de sécurité après installation.",
    ],
  },
  steustache: {
    slug: "steustache",
    name: "Saint-Eustache",
    displayName: "Saint-Eustache",
    region: "Région de Saint-Eustache",
    h1: "Installation de Chauffe-Eau à Saint-Eustache",
    subtitle: "Remplacement & Réparation de Chauffe-Eau à Saint-Eustache",
    localInfo: "À Saint-Eustache, une baisse d’eau chaude ne signifie pas toujours que le réservoir doit être remplacé. Notez depuis quand le problème survient et si l’eau est tiède à tous les robinets.",
    localText: "Demandez si une visite de diagnostic est nécessaire et si son coût est déduit en cas de remplacement. Gardez la facture d’origine à portée de main pour vérifier la garantie restante.",
    metaTitle: "Remplacement de chauffe-eau à Saint-Eustache | Soumission",
    metaDescription: "À Saint-Eustache, préparez les questions à poser sur le diagnostic, la garantie restante et le remplacement de votre chauffe-eau.",
    additionalInfo: [
      "Vérifiez si la visite inclut un diagnostic écrit.",
      "Comparez les délais annoncés et ce qui déclenche des frais supplémentaires éventuels.",
      "Demandez si la soumission suppose un remplacement à l’identique ou des modifications de plomberie.",
    ],
  },
  stjerome: {
    slug: "stjerome",
    name: "Saint-Jérôme",
    displayName: "Saint-Jérôme",
    region: "Région de Saint-Jérôme",
    h1: "Installation de Chauffe-Eau à Saint-Jérôme",
    subtitle: "Service de Chauffe-Eau dans les Laurentides - Saint-Jérôme",
    localInfo: "À Bellefeuille ou à Saint-Antoine, si l’accès au sous-sol se fait par une entrée extérieure, indiquez-le avant de fixer la date du remplacement. En hiver, confirmez le chemin à dégager pour la livraison.",
    localText: "Si le réservoir est installé dans une pièce non chauffée, mentionnez-le à l’entrepreneur. Demandez quelles adaptations sont nécessaires et lesquelles sont comprises dans son offre.",
    metaTitle: "Remplacement de chauffe-eau à Saint-Jérôme | Soumission",
    metaDescription: "À Saint-Jérôme, planifiez la livraison hivernale et les travaux en local non chauffé pour votre remplacement de chauffe-eau.",
    additionalInfo: [
      "Signalez Bellefeuille ou le secteur précis de Saint-Jérôme dans votre description.",
      "Comparez les recommandations d’isolation ou de protection du réservoir, si proposées.",
      "Vérifiez dans chaque soumission les taxes, frais de permis ou de recyclage mentionnés.",
    ],
  },
  stsauveur: {
    slug: "stsauveur",
    name: "Saint-Sauveur",
    displayName: "Saint-Sauveur",
    region: "Région de Saint-Sauveur, Sainte-Adèle et Morin-Heights",
    h1: "Installation de Chauffe-Eau à Saint-Sauveur",
    subtitle: "Remplacement de Chauffe-Eau dans les Hautes-Laurentides",
    localInfo: "Pour un chalet à Saint-Sauveur, Sainte-Adèle ou Morin-Heights, précisez si vous utilisez la propriété à l’année ou seulement en saison. Indiquez qui pourra accueillir l’installateur et vérifier les travaux sur place.",
    localText: "Si l’eau est coupée pendant votre absence, convenez avec l’entrepreneur des conditions nécessaires à la mise en service. Demandez si une seconde visite sera requise à la réouverture du chalet.",
    metaTitle: "Remplacement de chauffe-eau à Saint-Sauveur | Soumission",
    metaDescription: "Remplacement de chauffe-eau à Saint-Sauveur : organisez l’accès au chalet, la mise en service et une éventuelle visite de réouverture.",
    additionalInfo: [
      "Mentionnez Piedmont, Sainte-Adèle ou Morin-Heights si le projet s’y situe.",
      "Comparez les options de prévention des dégâts d’eau proposées dans chaque soumission.",
      "Clarifiez les visites en période hors saison et les conditions d’accès à la propriété.",
    ],
  },
  chateauguay: {
    slug: "chateauguay",
    name: "Châteauguay",
    displayName: "Châteauguay",
    region: "Région de Châteauguay",
    h1: "Installation de Chauffe-Eau à Châteauguay",
    subtitle: "Service de Remplacement de Chauffe-Eau à Châteauguay",
    localInfo: "À Châteauguay ou à Mercier, un changement de capacité mérite une vérification avant la commande. Notez les moments où vous manquez d’eau chaude, par exemple lorsque deux douches se suivent et que le lave-vaisselle fonctionne.",
    localText: "Avant de passer de 40 à 60 gallons, demandez si le nouveau réservoir entre dans l’espace disponible et si les raccordements électriques ou de plomberie doivent être modifiés.",
    metaTitle: "Remplacement de chauffe-eau à Châteauguay | Soumission",
    metaDescription: "À Châteauguay, comparez un chauffe-eau de 40 ou 60 gallons selon votre consommation, l’espace disponible et les raccordements nécessaires.",
    additionalInfo: [
      "Précisez si le projet est à Châteauguay, Mercier ou un secteur voisin du Suroît.",
      "Comparez les modèles proposés pour une capacité équivalente à votre usage.",
      "Demandez si le raccordement au drain et la mise aux normes sont inclus.",
    ],
  },
  stjean: {
    slug: "stjean",
    name: "Saint-Jean-sur-Richelieu",
    displayName: "Saint-Jean-sur-Richelieu",
    region: "Région de Saint-Jean-sur-Richelieu",
    h1: "Installation de Chauffe-Eau à Saint-Jean-sur-Richelieu",
    subtitle: "Remplacement de Chauffe-Eau dans la Vallée-du-Richelieu",
    localInfo: "À Saint-Luc ou à Iberville, précisez si le réservoir à remplacer vous appartient ou s’il est loué. En cas de location, vérifiez les conditions de fin de contrat avant de planifier la visite.",
    localText: "Demandez au fournisseur où retourner l’ancien appareil, puis confirmez par écrit qui s’en charge. L’enlèvement par l’installateur ne met pas nécessairement fin au contrat de location.",
    metaTitle: "Remplacement de chauffe-eau à Saint-Jean-sur-Richelieu",
    metaDescription: "À Saint-Jean-sur-Richelieu, vérifiez les conditions de retour d’un réservoir loué et préparez votre soumission de remplacement.",
    additionalInfo: [
      "Indiquez le quartier précis et les jours où une visite est possible.",
      "Comparez les soumissions ligne par ligne : équipement, main-d’œuvre, extras.",
      "Vérifiez les modalités d’acompte et d’annulation avant d’accepter une offre.",
    ],
  },
  repentigny: {
    slug: "repentigny",
    name: "Repentigny",
    displayName: "Repentigny",
    region: "Région de Repentigny et Le Gardeur",
    h1: "Installation de Chauffe-Eau à Repentigny",
    subtitle: "Service de Chauffe-Eau à Repentigny & Le Gardeur",
    localInfo: "À Repentigny et dans le secteur Le Gardeur, si votre assureur demande un remplacement avant une date précise, communiquez cette échéance à l’installateur dès le premier échange.",
    localText: "Vérifiez auprès de l’assureur quelle preuve il accepte. La date de fabrication indiquée sur le réservoir peut différer de la date d’installation figurant sur la facture.",
    metaTitle: "Remplacement de chauffe-eau à Repentigny | Soumission",
    metaDescription: "À Repentigny, y compris Le Gardeur, préparez le remplacement demandé par votre assureur et vérifiez les pièces justificatives à conserver.",
    additionalInfo: [
      "Demandez une facture avec le numéro de série et la date de pose.",
      "Comparez les garanties et la durée de validité de chaque soumission.",
      "Notez les coordonnées de l’entrepreneur retenu pour le suivi après installation.",
    ],
  },
}

export const cityList = Object.values(cityData)

export function getCityData(slug: string): CityData | undefined {
  return Object.hasOwn(cityData, slug) ? cityData[slug] : undefined
}

export function getAllCitySlugs(): string[] {
  return Object.keys(cityData)
}