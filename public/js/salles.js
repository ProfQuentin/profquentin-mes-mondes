/* ============================================================
   PROFQUENTIN — MES MONDES
   Liste des salles du musée.

   ➕ POUR AJOUTER UN NOUVEAU JEU (une nouvelle salle) :
   1. Copie un bloc { ... } ci-dessous et colle-le après le
      dernier, sans oublier la virgule entre les blocs.
   2. Change : id (sans espace ni accent), numero, nom, jeu,
      accroche, description, points, url (adresse du site),
      couleur (orange / vert / turquoise / violet / rouge),
      logo et fond (images à placer dans le dossier img/).
   3. C'est tout : le carrousel, les points, le menu des
      salles et la liste se créent tout seuls. Cliquer une
      salle ouvre directement le site (nouvel onglet).
   4. typo : classe de typographie du titre (typo-satisfactory,
      typo-minecraft, typo-subnautica, ou rien pour la typo
      élégante du musée).
   5. Pour une salle pas encore ouverte : bientot: true et
      url: null — affiche « Bientôt », aucun lien.
   6. 🌲 OUVRIR UNE SALLE « BIENTÔT » (04 The Forest,
      05 Sons Of The Forest, 06 Phasmophobia,
      07 Helldivers 2, 08 Clair Obscur: Expedition 33,
      09 The Last of Us, 10 ARC Raiders, 11 Grounded,
      12 Terraria) quand le site de Quentin existera :
      dans son bloc ci-dessous, mets l'adresse du site
      dans url (remplace null) et passe bientot à false
      (ou retire la ligne). C'est tout : le panneau, le
      menu, la recherche et le compteur suivent tout seuls.

   Ordre du tableau = ordre de rotation du carrousel.
   Au départ, la première salle est au centre, la dernière
   à gauche et la deuxième à droite.
   ============================================================ */

const SALLES = [
  {
    id: "satisfactory",
    numero: "01",
    nom: "Satisfactory",
    jeu: "Satisfactory",
    accroche: "Calculateur, carte et bestiaire",
    description:
      "L'usine de Quentin : un calculateur de production complet jusqu'à la fin du jeu, " +
      "des schémas de production à partager, la carte interactive avec tous les collectibles, " +
      "le bestiaire, les recettes alternatives et un espace collaboratif pour bâtir des usines entre amis.",
    points: [
      "Calculateur de production et schémas de plans",
      "Carte interactive et collectibles",
      "Bestiaire, recettes alternatives et succès",
      "Espace collaboratif : usines partagées entre amis",
    ],
    url: "https://satisfactory-calculateur.pages.dev",
    couleur: "orange",
    typo: "typo-satisfactory",
    logo: "img/logo-satisfactory.webp",
    logoAlt: "Logo officiel de Satisfactory",
    fond: "img/salle-satisfactory.webp",
  },
  {
    id: "subnautica",
    numero: "03",
    nom: "Subnautica",
    jeu: "Subnautica",
    accroche: "Créatures, biomes et histoire",
    description:
      "La plongée de Quentin sur 4546B, le Sector Zero et Proteus : l'histoire des trois jeux " +
      "racontée en chapitres, 85 biomes, un bestiaire de 140 créatures avec leurs images officielles, " +
      "les Léviathans, les véhicules et bases, et toutes les ressources.",
    points: [
      "L'histoire des trois jeux, en chapitres illustrés",
      "85 biomes et 140 créatures au bestiaire",
      "Léviathans, véhicules, bases et ressources",
      "Subnautica, Below Zero et Subnautica 2",
    ],
    url: "https://subnautica-43s.pages.dev",
    couleur: "turquoise",
    typo: "typo-subnautica",
    logo: "img/logo-subnautica.webp",
    logoAlt: "Logo officiel de Subnautica",
    fond: "img/salle-subnautica.webp",
  },
  {
    id: "the-forest",
    numero: "04",
    nom: "The Forest",
    jeu: "The Forest",
    accroche: "Survie en forêt — bientôt",
    description:
      "La prochaine salle du musée : The Forest, la survie en forêt sombre de Quentin. " +
      "Le panneau est accroché, le logo est dévoilé, il ne reste plus qu'à ouvrir la porte " +
      "quand son site The Forest sera prêt.",
    points: [],
    url: null,
    bientot: true,
    couleur: "foret",
    typo: "typo-forest",
    logo: "img/logo-the-forest.webp",
    logoAlt: "Logo officiel de The Forest",
    fond: "img/salle-the-forest.webp",
  },
  {
    id: "sons-of-the-forest",
    numero: "05",
    nom: "Sons Of The Forest",
    jeu: "Sons Of The Forest",
    accroche: "Survie sur l'île — bientôt",
    description:
      "La Salle 05 du musée : Sons Of The Forest, la survie sur l'île sombre de Quentin. " +
      "Le panneau est accroché, il ne reste plus qu'à ouvrir la porte quand son site sera prêt.",
    points: [],
    url: null,
    bientot: true,
    couleur: "ile",
    typo: "typo-sons",
    logo: "img/logo-sons-of-the-forest.webp",
    logoAlt: "Logo officiel de Sons Of The Forest",
    fond: "img/salle-sons-of-the-forest.webp",
  },
  {
    id: "phasmophobia",
    numero: "06",
    nom: "Phasmophobia",
    jeu: "Phasmophobia",
    accroche: "Chasse aux fantômes — bientôt",
    description:
      "La Salle 06 du musée : Phasmophobia, l'enquête paranormale de Quentin. " +
      "Le panneau est accroché, il ne reste plus qu'à ouvrir la porte quand son site sera prêt.",
    points: [],
    url: null,
    bientot: true,
    couleur: "nuit",
    typo: "typo-phasmo",
    logo: "img/logo-phasmophobia.webp",
    logoAlt: "Logo officiel de Phasmophobia",
    fond: "img/salle-phasmophobia.webp",
  },
  {
    id: "helldivers-2",
    numero: "07",
    nom: "Helldivers 2",
    jeu: "Helldivers 2",
    accroche: "Pour la Super Terre — bientôt",
    description:
      "La Salle 07 du musée : Helldivers 2, la défense de la Super Terre par Quentin. " +
      "Le panneau est accroché, il ne reste plus qu'à ouvrir la porte quand son site sera prêt.",
    points: [],
    url: null,
    bientot: true,
    couleur: "superterre",
    typo: "typo-helldivers",
    logo: "img/logo-helldivers-2.webp",
    logoAlt: "Logo officiel de Helldivers 2",
    fond: "img/salle-helldivers-2.webp",
  },
  {
    id: "expedition-33",
    numero: "08",
    nom: "Expedition 33",
    jeu: "Clair Obscur: Expedition 33",
    accroche: "L'expédition de Lumière — bientôt",
    description:
      "La Salle 08 du musée : Clair Obscur: Expedition 33, l'expédition de Quentin contre la Peintresse. " +
      "Le panneau est accroché, il ne reste plus qu'à ouvrir la porte quand son site sera prêt.",
    points: [],
    url: null,
    bientot: true,
    couleur: "lumiere",
    typo: "typo-expedition",
    logo: "img/logo-expedition-33.webp",
    logoAlt: "Logo officiel de Clair Obscur: Expedition 33",
    fond: "img/salle-expedition-33.webp",
  },
  {
    id: "the-last-of-us",
    numero: "09",
    nom: "The Last of Us",
    jeu: "The Last of Us Part I et Part II",
    accroche: "Part I et Part II — bientôt",
    description:
      "La Salle 09 du musée : The Last of Us, les voyages de Joel et Ellie racontés par Quentin, " +
      "Part I et Part II réunis dans une seule salle. Le panneau est accroché, la porte ouvrira bientôt.",
    points: [],
    url: null,
    bientot: true,
    couleur: "cordyceps",
    typo: "typo-tlou",
    logo: "img/logo-the-last-of-us.webp",
    logoAlt: "Logo officiel de The Last of Us",
    fond: "img/salle-the-last-of-us.webp",
  },
  {
    id: "arc-raiders",
    numero: "10",
    nom: "ARC Raiders",
    jeu: "ARC Raiders",
    accroche: "Extraction en surface — bientôt",
    description:
      "La Salle 10 du musée : ARC Raiders, les sorties en surface de Quentin face aux machines. " +
      "Le panneau est accroché, il ne reste plus qu'à ouvrir la porte quand son site sera prêt.",
    points: [],
    url: null,
    bientot: true,
    couleur: "arc",
    typo: "typo-arc",
    logo: "img/logo-arc-raiders.webp",
    logoAlt: "Logo officiel de ARC Raiders",
    fond: "img/salle-arc-raiders.webp",
  },
  {
    id: "grounded",
    numero: "11",
    nom: "Grounded",
    jeu: "Grounded et Grounded 2",
    accroche: "Grounded 1 et 2 — bientôt",
    description:
      "La Salle 11 du musée : Grounded et Grounded 2, la survie miniature de Quentin dans le jardin " +
      "et le parc, réunis dans une seule salle. Le panneau est accroché, la porte ouvrira bientôt.",
    points: [],
    url: null,
    bientot: true,
    couleur: "jardin",
    typo: "typo-grounded",
    logo: "img/logo-grounded.webp",
    logoAlt: "Logo officiel de Grounded 2",
    fond: "img/salle-grounded.webp",
  },
  {
    id: "terraria",
    numero: "12",
    nom: "Terraria",
    jeu: "Terraria",
    accroche: "Creuser et construire — bientôt",
    description:
      "La Salle 12 du musée : Terraria, les mondes en 2D de Quentin, de la première cabane " +
      "aux boss du Hardmode. Le panneau est accroché, il ne reste plus qu'à ouvrir la porte quand son site sera prêt.",
    points: [],
    url: null,
    bientot: true,
    couleur: "terraria",
    typo: "typo-terraria",
    logo: "img/logo-terraria.webp",
    logoAlt: "Logo officiel de Terraria",
    fond: "img/salle-terraria.webp",
  },
  {
    id: "minecraft",
    numero: "02",
    nom: "La Bibliothèque",
    jeu: "Minecraft",
    accroche: "Le guide Minecraft",
    description:
      "Le guide Minecraft de Quentin, en forme de grande bibliothèque : enchantements, potions, " +
      "bestiaire, armures et armes, parcours de survie en 52 étapes, minerais par couche, " +
      "redstone, farms, serveurs, seeds et mondes collaboratifs, en Java comme en Bedrock.",
    points: [
      "Enchantements, potions et bestiaire complet",
      "Survie en 52 étapes, de la première nuit à l'Ender Dragon",
      "Minerais par couche, redstone et farms",
      "Serveurs, seeds et espace collaboratif",
    ],
    url: "https://minecraft-bibliotheque.pages.dev",
    couleur: "vert",
    typo: "typo-minecraft",
    logo: "img/logo-minecraft.webp",
    logoAlt: "Logo officiel de Minecraft",
    fond: "img/salle-minecraft.webp",
  },
];
