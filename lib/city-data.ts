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
    englishAdvice: "In Chomedey or Sainte-Rose, a finished basement can narrow the path for a new electric tank. Before you speak with an installer, measure doorways, stair landings and the height above the drain pan—two tanks with the same capacity can have different diameters. If hot water is lukewarm at only some taps, say so; a repair may still be worth discussing. For a replacement, ask what is included to disconnect, remove and reconnect.",
    name: "Laval",
    displayName: "Laval",
    localInfo: "À Chomedey comme à Sainte-Rose, un réservoir au sous-sol ne sort pas toujours par le même chemin qu’il est entré. Si le sous-sol a été aménagé depuis la dernière installation, vérifiez la largeur des portes et le dégagement dans l’escalier avant de fixer une date.",
    localText: "Si l’eau est tiède seulement à certains robinets, décrivez-le lors du suivi : une réparation peut parfois suffire. Pour un remplacement, demandez à l’installateur de confirmer les dimensions du modèle proposé, bac compris, et ce qui est prévu pour débrancher et raccorder l’appareil.",
    metaTitle: "Chauffe-eau électrique à Laval | Jusqu’à 3 soumissions",
    metaDescription: "À Laval, comparez jusqu’à 3 soumissions pour installer, remplacer ou réparer un chauffe-eau électrique. Vérifiez les dimensions et l’accès au sous-sol.",
    englishMetaTitle: "Electric Water Heater in Laval | Up to 3 Quotes",
    englishMetaDescription: "Compare up to 3 quotes for electric water heater installation, replacement and repair in Laval. Note basement access in Chomedey or Sainte-Rose and old-tank removal.",
    additionalInfo: [
      "Mentionnez le quartier et les heures où vous êtes joignable pour faciliter une visite.",
      "Si le réservoir doit monter ou descendre un escalier, demandez si la manutention est incluse ou facturée à part.",
      "Pour une première installation dans un espace neuf au sous-sol, précisez l’emplacement prévu et l’accès au panneau électrique.",
    ],
  },
  montreal: {
    slug: "montreal",
    englishAdvice: "We cover all Montreal boroughs and the West Island. If you live in a duplex in Anjou or Saint-Léonard and several tanks share a utility room, ask the owner which one supplies your unit and who has the key. If the water needs to be shut off, find out which neighbours will need notice. For a repair, mention whether you’ve lost hot water at every tap or just in the shower.",
    name: "Montréal",
    displayName: "Montréal",
    localInfo: "Vous pouvez faire une demande pour tous les arrondissements de Montréal ainsi que pour l’Ouest-de-l’Île. Dans un duplex à Anjou ou à Saint-Léonard, par exemple, il peut y avoir deux chauffe-eau côte à côte au sous-sol. Lequel dessert votre logement? Qui a la clé du local?",
    localText: "Si vous n’avez plus d’eau chaude, dites à l’installateur si le problème touche tous les robinets ou seulement la douche. Pour un remplacement, vérifiez si les voisins seront privés d’eau pendant les travaux et qui se chargera de les avertir.",
    metaTitle: "Chauffe-eau électrique à Montréal | Jusqu’à 3 soumissions",
    metaDescription: "D’Anjou à l’Ouest-de-l’Île, comparez jusqu’à 3 soumissions pour l’installation, le remplacement ou la réparation de votre chauffe-eau électrique à Montréal.",
    englishMetaTitle: "Electric Water Heater in Montreal | Up to 3 Quotes",
    englishMetaDescription: "From Anjou to the West Island, compare up to 3 quotes for electric water heater installation, replacement or repair anywhere in Montreal.",
    additionalInfo: [
      "En condo, vérifiez auprès du syndicat si vous devez réserver l’ascenseur.",
      "Si le réservoir doit passer par un escalier extérieur, demandez si le transport est inclus.",
      "Vous avez ajouté une salle de bain? Mentionnez si les deux douches servent en même temps.",
    ],
  },
  rivesud: {
    slug: "rivesud",
    englishAdvice: "If you selected South Shore, name your municipality when an installer calls—scheduling for Longueuil or Brossard is not the same as for Châteauguay, Chambly or a smaller town farther out. In a finished basement, point out the nearest drain and ask whether the quote covers the pan, its drain connection and floor protection.",
    name: "Rive-Sud",
    displayName: "Rive-Sud de Montréal",
    localInfo: "Vous avez choisi « Rive-Sud » dans le formulaire? Indiquez votre municipalité dès le premier appel. Une entreprise qui se déplace souvent à Longueuil ou à Brossard peut avoir d’autres conditions pour un chantier à Chambly, à Saint-Bruno ou plus loin sur la rive.",
    localText: "Si le sous-sol est aménagé, dites où se trouve le drain le plus proche du chauffe-eau. Pour une réparation, notez si le problème touche tous les robinets ou seulement un étage. Pour un remplacement, demandez si le bac, son raccordement et la protection des planchers figurent dans la soumission.",
    metaTitle: "Chauffe-eau électrique sur la Rive-Sud | Jusqu’à 3 soumissions",
    metaDescription: "Sur la Rive-Sud de Montréal, comparez jusqu’à 3 soumissions pour un chauffe-eau électrique. Vérifiez si le bac de récupération et son raccordement sont inclus.",
    englishMetaTitle: "Electric Water Heater on Montreal's South Shore | Up to 3 Quotes",
    englishMetaDescription: "On Montreal’s South Shore, compare up to 3 quotes for electric water heater installation, replacement and repair in Longueuil, Brossard and Châteauguay.",
    additionalInfo: [
      "Indiquez la municipalité exacte et les contraintes d’accès (allée, garage, copropriété).",
      "Si le réservoir est dans un condo, vérifiez auprès du syndicat les heures et l’ascenseur avant de réserver une date.",
      "Demandez ce qui déclenche des frais supplémentaires, par exemple une deuxième visite ou un accès difficile.",
    ],
  },
  rivenord: {
    slug: "rivenord",
    englishAdvice: "If you selected North Shore, give the installer your town and postal code when you speak. A delivery route through Blainville may differ from one through Terrebonne or Repentigny. Ask whether delivery and installation happen on the same visit. If your tank is in a garage, mention whether the space stays heated all winter.",
    name: "Rive-Nord",
    displayName: "Rive-Nord de Montréal",
    localInfo: "Vous avez choisi « Rive-Nord » dans le formulaire? Précisez votre ville au premier appel. De Sainte-Thérèse à Repentigny en passant par Terrebonne, les journées de livraison peuvent varier. Demandez si le chauffe-eau sera installé dès son arrivée ou s’il faudra prévoir une deuxième visite.",
    localText: "Si le réservoir est dans le garage ou dans une annexe, dites à l’installateur si la pièce est chauffée tout l’hiver. Pour une réparation, indiquez aussi à quel moment le problème se manifeste, par exemple au premier usage le matin ou après quelques douches.",
    metaTitle: "Chauffe-eau électrique sur la Rive-Nord | Jusqu’à 3 soumissions",
    metaDescription: "Sur la Rive-Nord de Montréal, comparez jusqu’à 3 soumissions pour un chauffe-eau électrique. Vérifiez les conditions de livraison et d’installation.",
    englishMetaTitle: "Electric Water Heater on Montreal's North Shore | Up to 3 Quotes",
    englishMetaDescription: "Compare up to 3 quotes for electric water heater installation on Montreal’s North Shore. Check whether delivery and installation happen on the same visit.",
    additionalInfo: [
      "Indiquez où un véhicule peut s’arrêter et la distance jusqu’au local du chauffe-eau (garage, sous-sol, annexe).",
      "Si le garage sert aussi d’entreposage, notez ce qu’il faudra dégager pour laisser passer le nouveau réservoir.",
      "Comparez ce que chaque soumission inclut pour le bac de récupération, le raccordement au drain et la remise en service de l’eau chaude.",
    ],
  },
  longueuil: {
    slug: "longueuil",
    englishAdvice: "Longueuil spans Vieux-Longueuil, Saint-Hubert and Greenfield Park. When an installer follows up, name your borough and whether you share a mechanical room in a duplex. If you renovated or added a bathroom, explain which fixtures run at the same time and compare each recommended capacity with your current electric tank.",
    name: "Longueuil",
    displayName: "Longueuil",
    localInfo: "Pour un duplex du Vieux-Longueuil ou une maison à Saint-Hubert, notez les changements depuis la pose du réservoir actuel : nouvelle salle de bain, sous-sol aménagé ou logement locatif ajouté. Chaque usage en simultané peut influencer la capacité recommandée.",
    localText: "À Greenfield Park comme ailleurs à Longueuil, gardez la référence du modèle actuel pour en discuter au suivi. Si deux installateurs suggèrent des capacités différentes, demandez comment chacun a tenu compte des douches, du lave-vaisselle ou de la laveuse qui tournent en même temps.",
    metaTitle: "Chauffe-eau électrique à Longueuil | Jusqu’à 3 soumissions",
    metaDescription: "Vous avez rénové votre logement à Longueuil? Comparez jusqu’à 3 soumissions pour un chauffe-eau électrique adapté à vos nouveaux besoins.",
    englishMetaTitle: "Electric Water Heater in Longueuil | Up to 3 Quotes",
    englishMetaDescription: "Compare up to 3 quotes for an electric water heater in Longueuil. After a renovation, match capacity, connections, warranty and old-tank removal across offers.",
    additionalInfo: [
      "Précisez l’arrondissement et les créneaux où une visite est possible.",
      "Si un seul robinet manque d’eau chaude, signalez-le : ce n’est pas toujours le réservoir qui est en cause.",
      "Pour une première installation, indiquez où le réservoir sera posé et si un bac de récupération est déjà prévu.",
    ],
  },
  brossard: {
    slug: "brossard",
    englishAdvice: "In a Brossard condo or townhouse, ask the manager or syndicate about delivery hours, elevator use and hallway protection before you book. The installer needs a clear path for both the new electric tank and the old one. In a single-family home, mention whether the tank is in a garage or a finished basement with tight stairs.",
    name: "Brossard",
    displayName: "Brossard",
    localInfo: "En copropriété à Brossard, renseignez-vous auprès du gestionnaire sur les heures de livraison et la réservation de l’ascenseur de service. L’installateur doit pouvoir faire entrer le réservoir neuf et sortir l’ancien sans contredire les règles de l’immeuble.",
    localText: "Demandez si la copropriété exige une preuve d’assurance ou des protections dans les corridors, et qui paie ces frais. Dans une maison, précisez si le trajet passe par le garage ou un escalier étroit. Confirmez ces points au suivi pour éviter un second déplacement.",
    metaTitle: "Chauffe-eau électrique à Brossard | Jusqu’à 3 soumissions",
    metaDescription: "En copropriété à Brossard? Comparez jusqu’à 3 soumissions pour un chauffe-eau électrique et vérifiez les conditions de livraison et de retrait du réservoir.",
    englishMetaTitle: "Electric Water Heater in Brossard | Up to 3 Quotes",
    englishMetaDescription: "Compare up to 3 quotes for an electric water heater in a Brossard condo. Check elevator access, hallway rules, warranty and old-tank removal.",
    additionalInfo: [
      "Notez les consignes du syndicat ou du gestionnaire pour les transmettre à l’installateur lors du suivi.",
      "Comparez les propositions pour des réservoirs de capacité et de puissance équivalentes.",
      "Si vous n’êtes pas propriétaire occupant, vérifiez qui doit autoriser les travaux et la coupure d’eau.",
    ],
  },
  terrebonne: {
    slug: "terrebonne",
    englishAdvice: "In Lachenaie, La Plaine or Vieux-Terrebonne, say whether you still have hot water and whether you see moisture under the tank when an installer follows up—planned replacements and complete failures do not follow the same timeline. For an active leak, call an emergency plumber directly; do not wait for a callback from a quote request.",
    name: "Terrebonne",
    displayName: "Terrebonne",
    localInfo: "À Lachenaie, à La Plaine ou dans le Vieux-Terrebonne, indiquez si le chauffe-eau fonctionne encore et si vous remplacez par précaution ou après une panne. Un projet planifié et une perte complète d’eau chaude n’impliquent pas les mêmes délais.",
    localText: "En cas de fuite active, contactez directement un service de plomberie d’urgence sans attendre une réponse en ligne. Pour un projet planifié, demandez si la date proposée dépend du stock et quelles informations l’installateur voudra sur l’âge du réservoir et son état.",
    metaTitle: "Chauffe-eau électrique à Terrebonne | Jusqu’à 3 soumissions",
    metaDescription: "De Lachenaie à La Plaine, comparez jusqu’à 3 soumissions pour remplacer votre chauffe-eau électrique à Terrebonne. Vérifiez la disponibilité du modèle.",
    englishMetaTitle: "Electric Water Heater in Terrebonne | Up to 3 Quotes",
    englishMetaDescription: "Compare up to 3 quotes for electric water heater installation or replacement in Terrebonne, Lachenaie or La Plaine. Match model, removal and warranty.",
    additionalInfo: [
      "Mentionnez Lachenaie, La Plaine ou le secteur précis de Terrebonne lors du suivi.",
      "Si le réservoir est dans un garage, dites si la pièce est chauffée toute l’année.",
      "Demandez si le recyclage ou l’enlèvement de l’ancien réservoir est inclus ou facturé séparément.",
    ],
  },
  blainville: {
    slug: "blainville",
    englishAdvice: "Is the tank tucked under the stairs or behind a panel in your Blainville basement? Have two photos ready for the installer: one of the label and one taken far enough back to show the opening. Two tanks with the same capacity can have different diameters. Ask who will remove and refit the panel, even if you only need a repair.",
    name: "Blainville",
    displayName: "Blainville",
    localInfo: "Votre chauffe-eau est sous l’escalier ou derrière un panneau au sous-sol? Pour votre échange avec l’installateur à Blainville, préparez deux photos : un gros plan de l’étiquette et une vue d’ensemble qui montre l’ouverture et le passage devant le réservoir.",
    localText: "Si le sous-sol a été aménagé depuis la dernière installation, le passage est peut-être plus étroit aujourd’hui. Demandez qui enlèvera et remettra le panneau en place et si ce travail fait partie du prix convenu.",
    metaTitle: "Chauffe-eau électrique à Blainville | Jusqu’à 3 soumissions",
    metaDescription: "Installation de chauffe-eau électrique à Blainville : comparez jusqu’à 3 soumissions et vérifiez qui remettra les panneaux d’accès en place.",
    englishMetaTitle: "Electric Water Heater in Blainville | Up to 3 Quotes",
    englishMetaDescription: "Compare up to 3 quotes for electric water heater installation in Blainville. Check who removes and reinstalls panels when tank access is tight.",
    additionalInfo: [
      "Notez la hauteur et la largeur de l’alcôve si l’accès est étroit; deux réservoirs de même capacité n’ont pas toujours le même diamètre.",
      "Demandez si une réparation nécessite le même dégagement des panneaux qu’un remplacement complet.",
      "Si un bac de récupération est déjà en place, précisez s’il est raccordé à un drain ou s’il sert seulement de protection au sol.",
    ],
  },
  mirabel: {
    slug: "mirabel",
    englishAdvice: "Mirabel mixes rural lots and newer sectors. Name your area—for example Saint-Janvier or Domaine-Vert—and whether the electric tank is in the house, a garage or a separate building. If the driveway is long, ask whether carrying the old and new tanks between the truck and the unit is included or billed extra.",
    name: "Mirabel",
    displayName: "Mirabel",
    localInfo: "À Mirabel, précisez le secteur et le bâtiment qui abrite le chauffe-eau si la propriété en compte plusieurs. Indiquez aussi où un camion peut s’arrêter sans bloquer le voisinage.",
    localText: "Pour une longue allée ou un local technique éloigné de la rue, estimez la distance à parcourir à pied. Demandez si la manutention, le raccordement et le retour avec l’ancien réservoir sont compris. Pour une première installation dans un garage neuf, confirmez l’emplacement du panneau électrique et du drain.",
    metaTitle: "Chauffe-eau électrique à Mirabel | Jusqu’à 3 soumissions",
    metaDescription: "À Mirabel, comparez jusqu’à 3 soumissions pour un chauffe-eau électrique. Précisez le secteur et la distance à parcourir entre le camion et le réservoir.",
    englishMetaTitle: "Electric Water Heater in Mirabel | Up to 3 Quotes",
    englishMetaDescription: "Compare up to 3 quotes for an electric water heater in Mirabel. For a long driveway or detached building, check what delivery and removal include.",
    additionalInfo: [
      "Précisez le secteur de Mirabel et toute contrainte d’accès saisonnière (boue, neige).",
      "Comparez les soumissions pour la même capacité afin d’évaluer le coût total installé.",
      "Si le sous-sol ou le garage n’est pas encore fini, dites où le réservoir sera posé.",
    ],
  },
  steustache: {
    slug: "steustache",
    englishAdvice: "If the water is lukewarm in Saint-Eustache, note when it started and whether every tap is affected—some issues point to a repair rather than a full replacement. Ask whether the installer provides a written diagnosis, what that visit costs if you decline the work, and whether that amount is credited toward a replacement. Keep your original invoice handy to discuss remaining warranty.",
    name: "Saint-Eustache",
    displayName: "Saint-Eustache",
    localInfo: "À Saint-Eustache, une baisse d’eau chaude ne signifie pas toujours qu’il faut changer le réservoir. Notez depuis quand le problème survient, si l’eau est tiède à tous les robinets et si vous entendez un bruit inhabituel près de l’appareil.",
    localText: "Demandez si une visite de diagnostic est nécessaire, ce qu’elle comprend et si son coût est déduit en cas de remplacement. Pour un changement d’appareil, précisez si le réservoir est dans un local étroit au sous-sol ou dans le garage.",
    metaTitle: "Chauffe-eau électrique à Saint-Eustache | Jusqu’à 3 soumissions",
    metaDescription: "Eau tiède à Saint-Eustache? Comparez jusqu’à 3 soumissions pour réparer ou remplacer votre chauffe-eau électrique et vérifiez si le diagnostic est inclus.",
    englishMetaTitle: "Electric Water Heater in Saint-Eustache | Up to 3 Quotes",
    englishMetaDescription: "Compare up to 3 quotes for electric water heater repair or replacement in Saint-Eustache. Note symptoms, warranty, scope and old-tank removal.",
    additionalInfo: [
      "Vérifiez si la visite inclut un diagnostic écrit que vous pourrez comparer entre installateurs.",
      "Demandez ce qui déclenche des frais supplémentaires, par exemple une deuxième visite ou des pièces non couvertes.",
      "Si la soumission prévoit un remplacement, demandez si des modifications de plomberie ou électriques sont incluses.",
    ],
  },
  stjerome: {
    slug: "stjerome",
    englishAdvice: "In Bellefeuille or Saint-Antoine, say whether you reach the basement through the house or an exterior entrance—carrying a tank in winter is easier when you plan the cleared path ahead of time. If the electric heater sits in an unheated room or garage, mention it and ask which setup steps the quote includes.",
    name: "Saint-Jérôme",
    displayName: "Saint-Jérôme",
    localInfo: "À Bellefeuille ou à Saint-Antoine, si l’accès au sous-sol se fait par une entrée extérieure, signalez-le avant de fixer une date. En hiver, convenez du chemin à dégager pour que le réservoir entre et sorte sans contretemps.",
    localText: "Si le chauffe-eau est dans une pièce non chauffée, dites-le lors du suivi. Demandez quels travaux sont nécessaires et lesquels sont inclus. Pour une réparation sans remplacement, précisez tout de même les conditions d’accès : elles peuvent influencer le déplacement.",
    metaTitle: "Chauffe-eau électrique à Saint-Jérôme | Jusqu’à 3 soumissions",
    metaDescription: "Comparez jusqu’à 3 soumissions pour l’installation d’un chauffe-eau électrique à Saint-Jérôme. Précisez l’accès au sous-sol pour une livraison en hiver.",
    englishMetaTitle: "Electric Water Heater in Saint-Jérôme | Up to 3 Quotes",
    englishMetaDescription: "Compare up to 3 quotes for electric water heater installation in Saint-Jérôme. Plan winter delivery to your basement in Bellefeuille or Saint-Antoine.",
    additionalInfo: [
      "Mentionnez Bellefeuille, Lafontaine ou le secteur précis de Saint-Jérôme lors du suivi.",
      "Si une soumission mentionne des frais de permis ou de recyclage, demandez ce qui est déjà inclus dans le prix affiché.",
      "Pour une première installation, indiquez où le drain et le panneau électrique se trouvent par rapport à l’emplacement prévu.",
    ],
  },
  stsauveur: {
    slug: "stsauveur",
    englishAdvice: "For a year-round home or seasonal cottage around Saint-Sauveur, Sainte-Adèle or Morin-Heights, arrange who can unlock the property and whether the water main will be on for testing. If you winterize and shut the water off, ask whether commissioning the new electric tank will need a second visit when you reopen.",
    name: "Saint-Sauveur",
    displayName: "Saint-Sauveur",
    localInfo: "Pour une résidence ou un chalet à Saint-Sauveur, Sainte-Adèle ou Morin-Heights, précisez si vous occupez l’endroit à l’année ou seulement en saison. Indiquez qui pourra accueillir l’installateur et vérifier les travaux sur place.",
    localText: "Si l’eau est coupée pendant votre absence, convenez des conditions de mise en service au suivi. Demandez si une seconde visite sera nécessaire à la réouverture et si le bac de récupération doit être raccordé au drain avant de quitter les lieux.",
    metaTitle: "Chauffe-eau électrique à Saint-Sauveur | Jusqu’à 3 soumissions",
    metaDescription: "Comparez jusqu’à 3 soumissions pour un chauffe-eau électrique à Saint-Sauveur. Planifiez la mise en service à la réouverture de votre chalet.",
    englishMetaTitle: "Electric Water Heater in Saint-Sauveur | Up to 3 Quotes",
    englishMetaDescription: "Compare up to 3 quotes for an electric water heater in Saint-Sauveur, Sainte-Adèle or Morin-Heights. Plan cottage access, commissioning and removal.",
    additionalInfo: [
      "Mentionnez Piedmont, Sainte-Adèle ou Morin-Heights si le projet s’y situe.",
      "En saison froide, signalez si l’entrée ou l’allée risque d’être difficile d’accès pour un camion.",
      "Clarifiez les visites hors saison et qui surveille une coupure d’eau ou d’électricité pendant les travaux.",
    ],
  },
  chateauguay: {
    slug: "chateauguay",
    englishAdvice: "In Châteauguay or Mercier, if you run out of hot water during back-to-back showers, a larger electric tank may help—but only if it fits the alcove. Before stepping up from 40 to 60 gallons, list what runs at the same time and ask whether plumbing or electrical work is needed. If capacity is fine but water turned lukewarm, describe that too; a repair may be possible.",
    name: "Châteauguay",
    displayName: "Châteauguay",
    localInfo: "À Châteauguay ou à Mercier, un changement de capacité mérite une vérification avant la commande. Notez les moments où vous manquez d’eau chaude, par exemple lorsque deux douches se suivent et que le lave-vaisselle ou la laveuse fonctionne.",
    localText: "Avant de passer de 40 à 60 gallons, demandez si le nouveau réservoir entre dans l’espace disponible, bac compris, et si les raccordements électriques ou de plomberie doivent être modifiés. Si la taille actuelle convient, décrivez les symptômes pour voir si une réparation est envisageable.",
    metaTitle: "Chauffe-eau électrique à Châteauguay | Jusqu’à 3 soumissions",
    metaDescription: "Chauffe-eau électrique de 40 ou 60 gallons à Châteauguay? Comparez jusqu’à 3 soumissions et vérifiez si les raccordements doivent être adaptés.",
    englishMetaTitle: "Electric Water Heater in Châteauguay | Up to 3 Quotes",
    englishMetaDescription: "Compare up to 3 quotes for an electric water heater in Châteauguay or Mercier. Match 40- or 60-gallon fit, connections, warranty and removal.",
    additionalInfo: [
      "Précisez si le projet est à Châteauguay, Mercier ou un secteur voisin du Suroît.",
      "Comparez les soumissions pour la même capacité ou la même puissance afin de juger le prix installé.",
      "Demandez si le raccordement du bac au drain et la remise en service font partie du prix de base.",
    ],
  },
  stjean: {
    slug: "stjean",
    englishAdvice: "In Saint-Luc, Iberville or elsewhere in Saint-Jean-sur-Richelieu, say whether you own the electric tank or rent it from an energy supplier. Read the rental contract before you book—removal by an installer does not always end the agreement. Ask where the old unit must be returned and confirm in writing who handles that step.",
    name: "Saint-Jean-sur-Richelieu",
    displayName: "Saint-Jean-sur-Richelieu",
    localInfo: "À Saint-Luc ou à Iberville, précisez si le réservoir à remplacer vous appartient ou s’il est loué. En cas de location, vérifiez les conditions de fin de contrat avec le fournisseur avant de planifier une visite.",
    localText: "Demandez au fournisseur où retourner l’ancien appareil, puis confirmez par écrit qui s’en charge. L’enlèvement par l’installateur ne met pas nécessairement fin au contrat de location. Pour un réservoir qui vous appartient, comparez ce que chaque soumission prévoit pour le raccordement et la mise en service.",
    metaTitle: "Chauffe-eau électrique à Saint-Jean-sur-Richelieu | Jusqu’à 3 soumissions",
    metaDescription: "À Saint-Jean-sur-Richelieu, comparez jusqu’à 3 soumissions pour remplacer votre chauffe-eau électrique. Vérifiez qui retourne le réservoir loué.",
    englishMetaTitle: "Electric Water Heater in Saint-Jean-sur-Richelieu | Up to 3 Quotes",
    englishMetaDescription: "Compare up to 3 quotes for an electric water heater in Saint-Jean-sur-Richelieu. Owned or rented tank—check return rules, scope, warranty and removal.",
    additionalInfo: [
      "Indiquez le quartier et les journées où une visite est possible lors du suivi.",
      "Si le réservoir est loué, gardez le numéro du contrat pour en discuter avec l’installateur et le fournisseur.",
      "Comparez les soumissions ligne par ligne : équipement, main-d’œuvre et travaux électriques ou de plomberie éventuels.",
    ],
  },
  repentigny: {
    slug: "repentigny",
    englishAdvice: "Planning a water heater installation in Repentigny, including Le Gardeur? Tell the installer whether the easiest way into the basement is through the house, garage or a separate entrance. Ask about the drain pan, connections and old tank removal. If your insurer set a deadline, check which date counts: the manufacturing date on the label or the installation date on the invoice.",
    name: "Repentigny",
    displayName: "Repentigny",
    localInfo: "Pour l’installation d’un chauffe-eau électrique à Repentigny, y compris dans le secteur Le Gardeur, pensez au trajet que fera le réservoir. Est-ce plus simple de passer par le garage ou par l’escalier intérieur? Précisez-le à l’installateur et vérifiez si le retrait de l’ancien appareil, le bac et les raccordements sont inclus.",
    localText: "Votre assureur vous donne une date limite pour remplacer le chauffe-eau? Demandez-lui s’il se fie à la date de fabrication sur l’étiquette ou à la date d’installation sur la facture. Elles peuvent être différentes.",
    metaTitle: "Chauffe-eau électrique à Repentigny | Jusqu’à 3 soumissions",
    metaDescription: "Installation de chauffe-eau électrique à Repentigny et Le Gardeur : comparez jusqu’à 3 soumissions gratuites, les garanties et le retrait de l’ancien réservoir.",
    englishMetaTitle: "Electric Water Heater in Repentigny | Up to 3 Quotes",
    englishMetaDescription: "Electric water heater installation in Repentigny and Le Gardeur: compare up to 3 quotes. Match scope, warranty and old-tank removal on each offer.",
    additionalInfo: [
      "Pour une réparation, gardez le numéro de modèle à portée de main pour que l’installateur puisse vérifier la disponibilité des pièces.",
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