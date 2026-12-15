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
    localInfo:
      "À Laval, nos plombiers certifiés RBQ interviennent rapidement dans tous les quartiers incluant Chomedey, Vimont, Pont-Viau, Sainte-Rose, Auteuil, Duvernay et Fabreville. Nous installons des chauffe-eau Giant Expert Plus, Bradford White et Rheem avec garantie complète.",
    localText:
      "Nos équipes couvrent tout le territoire de Laval, de Sainte-Rose à Duvernay. Nous connaissons bien les spécificités des résidences lavalloises, souvent équipées de chauffe-eau 60 gallons pour les besoins familiaux.",
    metaTitle: "Remplacement Chauffe-Eau Laval | Prix & Soumission",
    metaDescription:
      "Installation experte à Laval (Chomedey, Fabreville, Ste-Rose). Plombiers familiers avec l'eau dure de la région.",
    additionalInfo: [
      "Service d'urgence disponible 7 jours sur 7 dans toute la région de Laval",
      "Nos techniciens connaissent parfaitement les normes de plomberie municipales de Laval",
      "Installation conforme aux codes du bâtiment québécois avec permis si nécessaire",
    ],
  },
  montreal: {
    slug: "montreal",
    name: "Montréal",
    displayName: "Montréal",
    region: "Île de Montréal",
    h1: "Installation de Chauffe-Eau à Montréal",
    subtitle: "Remplacement & Réparation de Chauffe-Eau sur l'Île de Montréal",
    localInfo:
      "Sur l'Île de Montréal, nos entrepreneurs certifiés couvrent tous les arrondissements incluant Ville-Marie, Plateau-Mont-Royal, Rosemont, Ahuntsic, Villeray, Mercier, Anjou, NDG, Côte-des-Neiges et plus. Installation rapide de chauffe-eau résidentiels avec garantie RBQ.",
    localText:
      "Intervention rapide partout à Montréal (Rosemont, Plateau, Ahuntsic, etc.). Nos techniciens sont habitués aux défis des vieux bâtiments et aux normes strictes de copropriété pour les installations en hauteur ou dans des espaces restreints.",
    metaTitle: "Chauffe-Eau Montréal | Installation Urgence & Plex",
    metaDescription:
      "Service rapide sur l'île de Montréal. Spécialistes des accès difficiles, condos et plex (normes RBQ strictes).",
    additionalInfo: [
      "Couverture complète de tous les arrondissements de Montréal",
      "Intervention rapide en cas d'urgence, même les soirs et fins de semaine",
      "Conformité aux règlements de la Ville de Montréal garantie",
    ],
  },
  rivesud: {
    slug: "rivesud",
    name: "Rive-Sud",
    displayName: "Rive-Sud de Montréal",
    region: "Rive-Sud de Montréal",
    h1: "Installation de Chauffe-Eau Rive-Sud",
    subtitle: "Service de Chauffe-Eau sur la Rive-Sud de Montréal",
    localInfo:
      "Sur la Rive-Sud de Montréal, nous desservons Longueuil, Brossard, Saint-Hubert, Boucherville, Saint-Bruno, La Prairie, Candiac, Chambly et Varennes. Nos plombiers certifiés installent des chauffe-eau résidentiels avec garantie dans toute la Montérégie.",
    localText:
      "Nous desservons toute la Rive-Sud rapidement. Que vous soyez à Brossard près du DIX30 ou dans le vieux Longueuil, nos camions ont les pièces nécessaires pour réparer ou remplacer votre unité le jour même.",
    metaTitle: "Chauffe-Eau Rive-Sud | Longueuil, Brossard & Environs",
    metaDescription: "Installation certifiée sur la Rive-Sud. Boucherville, Longueuil, St-Hubert. Prix compétitifs.",
    additionalInfo: [
      "Service couvrant toute la Rive-Sud incluant Longueuil, Brossard, Saint-Hubert et plus",
      "Plombiers expérimentés avec les systèmes résidentiels de la Montérégie",
      "Installation conforme aux normes municipales de chaque ville",
    ],
  },
  rivenord: {
    slug: "rivenord",
    name: "Rive-Nord",
    displayName: "Rive-Nord de Montréal",
    region: "Rive-Nord incluant Blainville et Sainte-Thérèse",
    h1: "Installation de Chauffe-Eau Rive-Nord",
    subtitle: "Remplacement de Chauffe-Eau Rive-Nord & Laurentides",
    localInfo:
      "Sur la Rive-Nord, nous intervenons à Blainville, Sainte-Thérèse, Rosemère, Boisbriand, Lorraine, Terrebonne, Mascouche et Saint-Eustache. Nos entrepreneurs certifiés installent tous types de chauffe-eau avec garantie professionnelle.",
    localText:
      "Service prioritaire pour la couronne Nord. De Blainville à Mirabel, nous installons des modèles Giant et Bradford White adaptés à la qualité de l'eau locale pour maximiser la durée de vie de votre réservoir.",
    metaTitle: "Chauffe-Eau Rive-Nord | Blainville, Mirabel, Ste-Thérèse",
    metaDescription: "Service complet Rive-Nord. Blainville, Ste-Thérèse, Boisbriand. Installation garantie.",
    additionalInfo: [
      "Couverture complète de la Rive-Nord et des Basses-Laurentides",
      "Expertise avec les systèmes de plomberie résidentielle de la région",
      "Service rapide disponible même en hiver pour urgences de gel",
    ],
  },
  longueuil: {
    slug: "longueuil",
    name: "Longueuil",
    displayName: "Longueuil",
    region: "Longueuil - Rive-Sud",
    h1: "Installation de Chauffe-Eau à Longueuil",
    subtitle: "Service de Remplacement de Chauffe-Eau à Longueuil",
    localInfo:
      "À Longueuil, nos plombiers certifiés RBQ offrent un service complet d'installation et remplacement de chauffe-eau dans tous les secteurs incluant Vieux-Longueuil, Saint-Hubert et Greenfield Park. Installation professionnelle avec garantie.",
    localText:
      "Longueuil et ses arrondissements bénéficient d'un service ultra-rapide. Nos partenaires locaux connaissent bien les systèmes de plomberie des maisons centenaires comme des constructions récentes.",
    metaTitle: "Chauffe-Eau Longueuil | Installation Rive-Sud",
    metaDescription: "Remplacement rapide à Longueuil. Vieux-Longueuil, St-Hubert, Greenfield Park. Plombiers RBQ.",
    additionalInfo: [
      "Couverture complète de tous les arrondissements de Longueuil",
      "Service d'urgence disponible 7 jours sur 7",
      "Installation conforme aux normes de la Ville de Longueuil",
    ],
  },
  brossard: {
    slug: "brossard",
    name: "Brossard",
    displayName: "Brossard",
    region: "Brossard - Rive-Sud",
    h1: "Installation de Chauffe-Eau à Brossard",
    subtitle: "Remplacement & Réparation de Chauffe-Eau à Brossard",
    localInfo:
      "À Brossard, nos entrepreneurs certifiés interviennent rapidement dans tous les quartiers pour installer des chauffe-eau résidentiels. Service professionnel avec garantie complète sur tous nos travaux.",
    localText:
      "À Brossard, nous intervenons dans tous les secteurs (L, M, N, O, P) et près du Quartier DIX30. Installation conforme aux normes strictes de copropriété pour condos et tours.",
    metaTitle: "Chauffe-Eau Brossard | Installation Quartier DIX30",
    metaDescription: "Installation rapide à Brossard. Secteur L, M, N, Quartier DIX30. Service 7 jours.",
    additionalInfo: [
      "Service rapide dans tous les secteurs de Brossard",
      "Expertise avec les résidences unifamiliales et condos",
      "Plombiers certifiés et assurés",
    ],
  },
  terrebonne: {
    slug: "terrebonne",
    name: "Terrebonne",
    displayName: "Terrebonne",
    region: "Terrebonne - Lanaudière",
    h1: "Installation de Chauffe-Eau à Terrebonne",
    subtitle: "Service de Chauffe-Eau à Terrebonne & Lachenaie",
    localInfo:
      "À Terrebonne, Lachenaie et secteurs environnants, nos plombiers certifiés RBQ offrent un service complet d'installation de chauffe-eau résidentiel. Installation rapide avec les meilleures marques disponibles.",
    localText:
      "De Terrebonne à Lachenaie, nos installateurs certifiés travaillent rapidement. Nous offrons souvent des prix de groupe pour les développements résidentiels récents de la région.",
    metaTitle: "Chauffe-Eau Terrebonne | Lachenaie & La Plaine",
    metaDescription: "Service Terrebonne et Lachenaie. Installation certifiée. Prix de groupe disponibles.",
    additionalInfo: [
      "Couverture de Terrebonne, Lachenaie et La Plaine",
      "Installation conforme aux normes municipales",
      "Service d'urgence disponible pour fuites et pannes",
    ],
  },
  blainville: {
    slug: "blainville",
    name: "Blainville",
    displayName: "Blainville",
    region: "Blainville - Rive-Nord",
    h1: "Installation de Chauffe-Eau à Blainville",
    subtitle: "Remplacement de Chauffe-Eau à Blainville",
    localInfo:
      "À Blainville et dans les Basses-Laurentides, nos entrepreneurs certifiés installent tous types de chauffe-eau résidentiels avec garantie professionnelle. Service rapide et conforme aux normes.",
    localText:
      "Blainville et ses environs sont servis par nos meilleurs techniciens. Nous respectons les codes stricts de la ville et offrons des garanties étendues sur nos installations.",
    metaTitle: "Chauffe-Eau Blainville | Installation Rive-Nord",
    metaDescription: "Plombier certifié à Blainville. Remplacement rapide. Garantie installation.",
    additionalInfo: [
      "Service dédié à Blainville et environs",
      "Plombiers expérimentés avec les résidences de la région",
      "Intervention rapide en cas d'urgence",
    ],
  },
  mirabel: {
    slug: "mirabel",
    name: "Mirabel",
    displayName: "Mirabel",
    region: "Mirabel - Basses-Laurentides",
    h1: "Installation de Chauffe-Eau à Mirabel",
    subtitle: "Service de Chauffe-Eau dans la Région de Mirabel",
    localInfo:
      "À Mirabel et dans les Basses-Laurentides, nos plombiers certifiés offrent un service complet d'installation et remplacement de chauffe-eau. Service professionnel avec garantie dans tous les secteurs.",
    localText:
      "À Mirabel, territoire vaste, nous couvrons tous les secteurs incluant Saint-Janvier et le Domaine-Vert. Nos camions sont équipés pour les installations dans les grandes propriétés.",
    metaTitle: "Chauffe-Eau Mirabel | St-Janvier & Secteur Domaine-Vert",
    metaDescription: "Installation à Mirabel (St-Janvier, Domaine-Vert). Service adapté aux grandes propriétés.",
    additionalInfo: [
      "Couverture de tous les secteurs de Mirabel",
      "Expertise avec les propriétés rurales et semi-urbaines",
      "Service adapté aux grandes propriétés",
    ],
  },
  steustache: {
    slug: "steustache",
    name: "Saint-Eustache",
    displayName: "Saint-Eustache",
    region: "Région de Saint-Eustache",
    h1: "Installation de Chauffe-Eau à Saint-Eustache",
    subtitle: "Remplacement & Réparation de Chauffe-Eau à Saint-Eustache",
    localInfo:
      "À Saint-Eustache et dans les environs immédiats, nos plombiers certifiés offrent un service complet d'installation et remplacement de chauffe-eau. Nous travaillons avec les meilleures marques disponibles au Québec avec garantie complète.",
    localText:
      "Votre chauffe-eau coule à St-Eustache? Nos partenaires locaux interviennent rapidement près de l'autoroute 640 pour sécuriser votre domicile et remplacer votre appareil.",
    metaTitle: "Plombier Chauffe-Eau St-Eustache | 2 Montagnes",
    metaDescription: "Remplacement de chauffe-eau à St-Eustache et Deux-Montagnes. Soumission gratuite.",
    additionalInfo: [
      "Service dédié à Saint-Eustache et secteurs adjacents",
      "Connaissance des particularités résidentielles de la région",
      "Intervention rapide pour urgences et remplacements planifiés",
    ],
  },
  stjerome: {
    slug: "stjerome",
    name: "Saint-Jérôme",
    displayName: "Saint-Jérôme",
    region: "Région de Saint-Jérôme",
    h1: "Installation de Chauffe-Eau à Saint-Jérôme",
    subtitle: "Service de Chauffe-Eau dans les Laurentides - Saint-Jérôme",
    localInfo:
      "À Saint-Jérôme et dans les Laurentides, nos entrepreneurs certifiés RBQ offrent un service complet d'installation de chauffe-eau résidentiel. Nous installons les marques Giant Expert Plus, Bradford White et Rheem avec garantie professionnelle.",
    localText:
      "Le spécialiste de la porte du Nord. À St-Jérôme, nous savons que l'hiver est rude; nous nous assurons que votre système d'eau chaude est isolé et performant pour éviter les pertes de chaleur.",
    metaTitle: "Chauffe-Eau St-Jérôme | Installation et Réparation",
    metaDescription: "Expert en chauffe-eau dans les Laurentides. St-Jérôme, Bellefeuille. Service 24h disponible.",
    additionalInfo: [
      "Expertise des conditions particulières des Laurentides",
      "Service adapté aux résidences unifamiliales et chalets",
      "Disponibilité pour urgences même en période hivernale",
    ],
  },
  stsauveur: {
    slug: "stsauveur",
    name: "Saint-Sauveur",
    displayName: "Saint-Sauveur",
    region: "Région de Saint-Sauveur, Sainte-Adèle et Morin-Heights",
    h1: "Installation de Chauffe-Eau à Saint-Sauveur",
    subtitle: "Remplacement de Chauffe-Eau dans les Hautes-Laurentides",
    localInfo:
      "À Saint-Sauveur, Sainte-Adèle, Morin-Heights et environs, nos plombiers certifiés installent des chauffe-eau adaptés aux conditions des Laurentides. Service pour résidences principales et secondaires avec garantie complète.",
    localText:
      "Service adapté aux résidences de villégiature et chalets. Nous offrons des bacs de rétention et des systèmes de coupure d'eau automatique, essentiels pour les propriétés de St-Sauveur souvent inoccupées.",
    metaTitle: "Chauffe-Eau St-Sauveur & Pays-d'en-Haut",
    metaDescription:
      "Service haut de gamme à St-Sauveur, Piedmont et Ste-Adèle. Résidences secondaires et principales.",
    additionalInfo: [
      "Expertise particulière pour chalets et résidences de villégiature",
      "Connaissance des défis de plomberie en altitude et climat froid",
      "Service pour fermeture/ouverture saisonnière de chalets",
    ],
  },
  chateauguay: {
    slug: "chateauguay",
    name: "Châteauguay",
    displayName: "Châteauguay",
    region: "Région de Châteauguay",
    h1: "Installation de Chauffe-Eau à Châteauguay",
    subtitle: "Service de Remplacement de Chauffe-Eau à Châteauguay",
    localInfo:
      "À Châteauguay et dans la région du Suroît, nos plombiers certifiés RBQ offrent un service complet d'installation et remplacement de chauffe-eau résidentiel. Installation conforme aux normes avec garantie professionnelle.",
    localText:
      "Desservant le grand Châteauguay et Mercier. Nos installateurs respectent scrupuleusement les codes du bâtiment locaux pour assurer une installation sécuritaire, particulièrement pour les modèles 60 gallons.",
    metaTitle: "Installation Chauffe-Eau Châteauguay | Mercier",
    metaDescription: "Plombiers certifiés à Châteauguay et Mercier. Remplacement rapide et propre.",
    additionalInfo: [
      "Service dédié à Châteauguay et environs du Suroît",
      "Plombiers expérimentés avec les résidences de la région",
      "Conformité aux normes municipales de Châteauguay garantie",
    ],
  },
  stjean: {
    slug: "stjean",
    name: "Saint-Jean-sur-Richelieu",
    displayName: "Saint-Jean-sur-Richelieu",
    region: "Région de Saint-Jean-sur-Richelieu",
    h1: "Installation de Chauffe-Eau à Saint-Jean-sur-Richelieu",
    subtitle: "Remplacement de Chauffe-Eau dans la Vallée-du-Richelieu",
    localInfo:
      "À Saint-Jean-sur-Richelieu et dans la Vallée-du-Richelieu, nos entrepreneurs certifiés installent tous types de chauffe-eau résidentiels. Service professionnel avec garantie dans toute la région de la Montérégie Est.",
    localText:
      "De Saint-Luc à Iberville, nos équipes couvrent tout le Haut-Richelieu. Profitez de nos prix de groupe sur les installations dans votre secteur.",
    metaTitle: "Chauffe-Eau St-Jean-sur-Richelieu | Iberville",
    metaDescription: "Installation professionnelle à St-Jean et Iberville. Marques Giant et Rheem disponibles.",
    additionalInfo: [
      "Couverture de Saint-Jean-sur-Richelieu et secteurs environnants",
      "Expertise avec les systèmes résidentiels de la Montérégie Est",
      "Service d'urgence disponible pour fuites et pannes",
    ],
  },
  repentigny: {
    slug: "repentigny",
    name: "Repentigny",
    displayName: "Repentigny",
    region: "Région de Repentigny et Le Gardeur",
    h1: "Installation de Chauffe-Eau à Repentigny",
    subtitle: "Service de Chauffe-Eau à Repentigny & Le Gardeur",
    localInfo:
      "À Repentigny, Le Gardeur et dans Lanaudière, nos plombiers certifiés RBQ installent des chauffe-eau résidentiels avec garantie professionnelle. Service rapide dans toute la région avec les meilleures marques disponibles.",
    localText:
      "Intervention rapide à l'Est de Montréal. À Repentigny et Le Gardeur, nous remplaçons votre chauffe-eau défectueux en moins de 24h pour que vous ne manquiez pas d'eau chaude.",
    metaTitle: "Chauffe-Eau Repentigny | Le Gardeur & Charlemagne",
    metaDescription: "Service rapide à Repentigny, Charlemagne et L'Assomption. Plombiers locaux.",
    additionalInfo: [
      "Service complet à Repentigny, Le Gardeur et environs",
      "Expertise des systèmes résidentiels de Lanaudière",
      "Conformité aux normes municipales locales",
    ],
  },
}

export const cityList = Object.values(cityData)

export function getCityData(slug: string): CityData | undefined {
  return cityData[slug]
}

export function getAllCitySlugs(): string[] {
  return Object.keys(cityData)
}
