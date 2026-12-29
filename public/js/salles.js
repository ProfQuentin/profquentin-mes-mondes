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
   6. 🌲 OUVRIR LA SALLE 04 THE FOREST quand le site de
      Quentin existera : dans son bloc ci-dessous, mets
      l'adresse du site dans url (remplace null) et passe
      bientot à false (ou retire la ligne). C'est tout :
      le panneau, le menu et la recherche suivent tout seuls.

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
