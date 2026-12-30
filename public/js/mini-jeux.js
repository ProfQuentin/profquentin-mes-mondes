/* ============================================================
   ProfQuentin — Mes mondes : les mini-jeux du musée.
   C'est CE fichier qu'on modifie pour ajouter un mini-jeu au
   menu « Mes mini-jeux » (la manette en haut à droite).

   Pour ajouter un jeu : copie un bloc { ... } ci-dessous,
   change le nom, la description et l'icône, mets l'adresse
   du jeu dans "url" et "bientot: false". C'est tout : le
   menu se met à jour tout seul, sur PC et sur téléphone.

   - nom         : le titre affiché dans le menu.
   - description : une petite phrase sous le titre.
   - url         : l'adresse du jeu (ex. "jeu.html"), ou ""
                   tant que le jeu n'existe pas encore.
   - bientot     : true = affiché en « Bientôt », non cliquable ;
                   false = jouable, le clic lance le jeu.
   - icone       : "manette", "livre", "musique" ou "pioche".
   ============================================================ */

var MINI_JEUX = [
  {
    nom: "Chevalier Doré",
    description: "Le jeu du musée : donjon, vagues d'ennemis et boss.",
    url: "jeu.html",
    bientot: false,
    icone: "manette"
  },
  {
    nom: "Histoire interactive",
    description: "Roman visuel : dialogues, choix et quatre fins au musée.",
    url: "histoire-interactive/",
    bientot: false,
    icone: "livre"
  },
  {
    nom: "La Mine de Gribouille",
    description: "Travaille dans la mine avec Gribouille et collectionne 220 pierres précieuses.",
    url: "mine-gribouille/",
    bientot: false,
    icone: "pioche"
  },
  {
    nom: "Le Quiz de la Conservatrice",
    description: "Questionnaire et blind test animés par Liane.",
    url: "quiz-conservatrice/",
    bientot: false,
    icone: "musique"
  }
];
