/* L'explorateur du musée : il parle tout seul (phrases d'ambiance)
   et parfois lance un vrai dialogue avec réponses A / B.
   Il ne bloque jamais la navigation : fermable, réductible,
   et il laisse les flèches et les panneaux tranquilles. */
(function () {
  "use strict";

  var AMBIANCE = [
    "Bienvenue dans le musée de Quentin ! Moi, c'est l'explorateur de service.",
    "Chaque salle abrite un site créé autour d'un jeu que Quentin adore.",
    "Tu peux faire défiler les salles avec les flèches, ou balayer du doigt.",
    "L'icône des arches, en haut à gauche, trouve n'importe quelle salle, même quand il y en aura cinquante.",
    "L'icône des deux bustes, en haut à gauche, présente tous les personnages du musée et leurs histoires.",
    "Salle 01 : Satisfactory. Attention, les usines de Quentin sont immenses.",
    "Salle 02 : La Bibliothèque, le guide Minecraft. Le livre enchanté brille pour de vrai.",
    "Salle 03 : Subnautica. Retiens ton souffle, on plonge.",
    "Salle 04 : The Forest ! La porte est encore fermée, mais sens-tu l'odeur des pins ?",
    "Trois nouvelles salles se préparent : Sons Of The Forest, Phasmophobia et Helldivers 2. Le musée grandit !",
    "Cinq nouvelles ailes en préparation : Expedition 33, The Last of Us, ARC Raiders, Grounded et Terraria. Douze salles, voyageur !",
    "J'ai cartographié tout le musée. Enfin, presque. Il grandit tout le temps.",
    "Mon sac contient une carte, une lanterne, et beaucoup trop de snacks.",
    "Astuce : clique sur le panneau du centre pour entrer directement sur le site.",
    "Quentin a choisi l'éventail doré pour les menus. Classe, non ?",
    "Le globe doré en haut, c'est le logo du musée. Je le polis tous les matins.",
    "Tu savais qu'il y a un jeu caché dans le musée ? Le Chevalier Doré t'attend.",
    "Si tu te perds, suis la lumière de ma lanterne.",
    "Ici, pas de compte, pas de mot de passe : juste des mondes à visiter.",
    "Je note tout dans mon carnet. Surtout les scores au Chevalier Doré.",
    "Le dinosaure du hall ? Il ne mord plus. Enfin, je crois.",
    "Prends ton temps, le musée ne ferme jamais.",
    "Un jour, il y aura cinquante salles. Je vais devoir acheter de plus grandes chaussures.",
    "La verrière du hall laisse entrer une lumière magnifique le soir.",
    "Quentin construit, je commente. Chacun son métier.",
    "Si une salle te plaît, mets le site en favori, ça fait toujours plaisir.",
    "Mon patch sur l'épaule ? C'est la carte de tous les mondes de Quentin."
  ];

  var DIALOGUES = [
    { q: "Salut voyageur ! Première visite au musée ?",
      a: ["Oui, fais-moi visiter !", "Non, je connais par cœur."],
      r: ["Parfait ! Commence par la Salle 01, et laisse-toi porter par les flèches.",
          "Un habitué ! Alors tu sais déjà que la Salle 04 cache quelque chose…"] },
    { q: "Tu préfères construire des usines ou plonger dans l'océan ?",
      a: ["Les usines, évidemment.", "L'océan, sans hésiter."],
      r: ["Direction la Salle 01, Satisfactory. Pense à optimiser tes tapis roulants !",
          "Salle 03, Subnautica. Je te prête mon masque, l'eau est fraîche."] },
    { q: "Minecraft en survie ou en créatif ?",
      a: ["Survie, le vrai défi.", "Créatif, je construis des palais."],
      r: ["La Bibliothèque en Salle 02 a un guide de survie en 52 étapes. De quoi tenir des nuits entières.",
          "Alors les crafts et les farms de La Bibliothèque vont te régaler."] },
    { q: "Tu as vu les nouvelles salles ? Sons Of The Forest, Phasmophobia, Helldivers 2… laquelle t'attire ?",
      a: ["Phasmophobia, j'adore frissonner.", "Helldivers 2, pour la Super Terre !"],
      r: ["Salle 06 alors. Je te prête ma lanterne, les fantômes détestent la lumière.",
          "Salle 07 ! Quentin prépare le site, la démocratie guidée arrive bientôt."] },
    { q: "Tu as vu la Salle 04 ? C'est The Forest qui s'y prépare ! Tu connais ?",
      a: ["Oui, la survie en forêt !", "Non, c'est quoi ?"],
      r: ["Alors prépare ta hache : Quentin construit son site, la salle ouvre bientôt.",
          "Un crash, une forêt sombre, et il faut survivre. La salle de Quentin arrive bientôt !"] },
    { q: "On m'a dit que tu étais fort aux jeux de donjon. Vrai ?",
      a: ["Je suis le Chevalier Doré.", "Je meurs à la vague 3."],
      r: ["Alors prouve-le : la manette en haut à droite ouvre mes mini-jeux !",
          "Courage ! Choisis bien tes récompenses toutes les 5 vagues, ça change tout."] },
    { q: "Question sérieuse : le musée, tu le trouves comment ?",
      a: ["Magnifique, bravo Quentin !", "Il manque une salle pour moi."],
      r: ["Je transmets ! Il a passé des nuits entières dessus.",
          "Patience… avec cinquante salles prévues, il y aura de la place pour tout le monde."] },
    { q: "Tu veux un conseil d'explorateur ?",
      a: ["Vas-y, je t'écoute.", "Non merci, je fonce."],
      r: ["Visite chaque salle, puis reviens me voir : j'aurai une nouvelle histoire.",
          "L'esprit d'aventure ! Les flèches sont tes amies."] },
    { q: "Si tu devais vivre dans un de ces mondes, lequel ?",
      a: ["Satisfactory, vive l'industrie.", "Subnautica, vive le grand bleu."],
      r: ["Tu auras besoin de beaucoup de café et de tapis roulants. Bon courage !",
          "Je te conseille une base près des coraux. Et évite les Léviathans."] },
    { q: "Et Minecraft, tu y joues plutôt seul ou avec des amis ?",
      a: ["En solo, tranquille.", "Toujours en équipe !"],
      r: ["La Bibliothèque a des mondes collaboratifs, si un jour tu changes d'avis.",
          "Parfait : mondes collaboratifs et serveurs t'attendent en Salle 02."] },
    { q: "Tu crois que je devrais agrandir le musée ?",
      a: ["Oui, encore plus de salles !", "Il est parfait comme ça."],
      r: ["Quentin est d'accord avec toi. La Salle 04 n'est que le début.",
          "Merci ! Mais entre nous, Quentin prépare déjà la suite…"] },
    { q: "Petit quiz : combien de salles sont ouvertes aujourd'hui ?",
      a: ["Trois !", "Quatre !"],
      r: ["Exact ! Satisfactory, La Bibliothèque et Subnautica. La quatrième arrive.",
          "Presque ! La Salle 04, The Forest, ouvre bientôt. Promis."] },
    { q: "Tu veux que je te montre le menu des salles ?",
      a: ["Oui, où est-il ?", "Je sais déjà."],
      r: ["En haut à gauche, l'icône des arches. Tu peux même chercher un jeu.",
          "Un vrai explorateur. Je te laisse la carte, alors."] },
    { q: "La nuit, le musée fait des bruits bizarres. Tu restes quand même ?",
      a: ["Je n'ai pas peur.", "Je reviens demain matin."],
      r: ["Brave ! C'est juste le dinosaure qui ronfle. Probablement.",
          "Sage décision. Le musée est encore plus beau au lever du soleil."] },
    { q: "Ton style de jeu, c'est plutôt…",
      a: ["Calculer et optimiser.", "Explorer et découvrir."],
      r: ["Le calculateur Satisfactory de la Salle 01 est fait pour toi.",
          "Les biomes de Subnautica et les seeds Minecraft vont t'occuper longtemps."] },
    { q: "On parie que tu ne tiens pas 10 vagues au Chevalier Doré ?",
      a: ["Pari tenu !", "Le boss me fait peur."],
      r: ["La manette en haut à droite ouvre les mini-jeux. Que la meilleure armure gagne !",
          "Le Chevalier Noir arrive à la vague 10. Garde tes capacités pour lui."] },
    { q: "Si Quentin créait un site sur ton jeu préféré, ce serait lequel ?",
      a: ["Un jeu que j'adore.", "Surprise totale."],
      r: ["Dis-le-lui sur Discord : tintin_001. Il écoute ses visiteurs !",
          "La Salle 04 pourrait bien être cette surprise…"] },
    { q: "Tu préfères la lanterne ou la carte ?",
      a: ["La lanterne, pour la lumière.", "La carte, pour ne pas me perdre."],
      r: ["Bon choix. Dans Subnautica, la lumière sauve des vies.",
          "Sage. Ici, la carte, c'est le menu Salles en haut à gauche."] },
    { q: "Dernière question : tu reviendras me voir ?",
      a: ["Bien sûr !", "Si la Salle 04 ouvre."],
      r: ["Je t'attendrai près du globe doré, avec de nouvelles histoires.",
          "Alors à très bientôt, voyageur. Elle arrive…"] }
  ];

  var boite = document.getElementById("mascotte");
  if (!boite) return;
  var bulle = document.getElementById("mascotte-bulle");
  var texte = document.getElementById("mascotte-texte");
  var choixEl = document.getElementById("mascotte-choix");
  var boutonFermer = document.getElementById("mascotte-fermer");
  var boutonParler = document.getElementById("mascotte-parler");
  var boutonRouvrir = document.getElementById("mascotte-rouvrir");
  var personnage = document.getElementById("mascotte-personnage");

  var derniereAmbiance = -1;
  var dernierDialogue = -1;
  var enDialogue = false;
  var minuteur = null;
  var ferme = true; // fermé de base : seul le médaillon gravé est visible

  function tirer(tableau, dernier) {
    var i;
    do { i = Math.floor(Math.random() * tableau.length); }
    while (tableau.length > 1 && i === dernier);
    return i;
  }

  function dire(message) {
    texte.textContent = message;
    bulle.classList.remove("mascotte-pop");
    void bulle.offsetWidth; // relance l'animation
    bulle.classList.add("mascotte-pop");
  }

  function phraseAmbiance() {
    if (enDialogue || ferme) return;
    document.dispatchEvent(new CustomEvent("mascotte:ambiance"));
    derniereAmbiance = tirer(AMBIANCE, derniereAmbiance);
    dire(AMBIANCE[derniereAmbiance]);
    choixEl.innerHTML = "";
    boutonParler.hidden = false;
  }

  function lancerDialogue() {
    if (ferme) return;
    document.dispatchEvent(new CustomEvent("mascotte:dialogue"));
    enDialogue = true;
    clearTimeout(minuteur);
    dernierDialogue = tirer(DIALOGUES, dernierDialogue);
    var d = DIALOGUES[dernierDialogue];
    dire(d.q);
    boutonParler.hidden = true;
    choixEl.innerHTML = "";
    d.a.forEach(function (reponse, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "mascotte-reponse";
      b.textContent = (i === 0 ? "A · " : "B · ") + reponse;
      b.addEventListener("click", function () {
        document.dispatchEvent(new CustomEvent("mascotte:reponse"));
        dire(d.r[i]);
        choixEl.innerHTML = "";
        var merci = document.createElement("button");
        merci.type = "button";
        merci.className = "mascotte-reponse";
        merci.textContent = "Merci, explorateur !";
        merci.addEventListener("click", function () {
          enDialogue = false;
          phraseAmbiance();
          programmer();
        });
        choixEl.appendChild(merci);
      });
      choixEl.appendChild(b);
    });
  }

  function programmer() {
    clearTimeout(minuteur);
    minuteur = setTimeout(function () {
      // Une fois sur trois, un vrai dialogue ; sinon, ambiance.
      if (Math.random() < 0.34) lancerDialogue();
      else { phraseAmbiance(); programmer(); }
    }, 16000);
  }

  boutonParler.addEventListener("click", lancerDialogue);
  personnage.addEventListener("click", lancerDialogue);
  boutonFermer.addEventListener("click", function () {
    ferme = true;
    enDialogue = false;
    clearTimeout(minuteur);
    boite.hidden = true;
    boutonRouvrir.hidden = false;
    boutonRouvrir.setAttribute("aria-expanded", "false");
  });
  boutonRouvrir.addEventListener("click", function () {
    ferme = false;
    boite.hidden = false;
    boutonRouvrir.hidden = true;
    boutonRouvrir.setAttribute("aria-expanded", "true");
    phraseAmbiance();
    programmer();
  });

  // Fermé de base à chaque ouverture du site : l'explorateur
  // n'apparaît qu'au clic sur son médaillon gravé.

})();
