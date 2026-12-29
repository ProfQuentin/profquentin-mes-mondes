/* L'explorateur classique : la photo détaillée de Quentin, détourée
   telle quelle, animée en CSS/JS (respiration, balancement, saut,
   danse, regarde sa carte, montre les salles, halo de lanterne,
   ombre au sol). Il reste fixe à sa place, en bas à droite du
   hall, sur PC comme sur téléphone : aucun suivi de la souris.
   Les gestes sont synchronisés aux dialogues de mascotte.js.
   Mouvement réduit : pose fixe, aucune animation. */
(function () {
  "use strict";

  var personnage = document.getElementById("mascotte-personnage");
  var boite = document.getElementById("mascotte");
  if (!personnage || !boite) return;

  var mouvementReduit = window.matchMedia("(prefers-reduced-motion: reduce)");
  var ACTIONS = ["accueil", "saut", "danse", "carte", "montre", "balancement"];
  var DUREES = {
    accueil: 1500, saut: 1050, danse: 2400,
    carte: 2100, montre: 1900, balancement: 2200
  };
  var derniereAction = "";
  var minuteurAction = null;
  var minuteurBoucle = null;
  var actionEnCours = "";

  function visible() {
    return !boite.hidden && !document.hidden;
  }

  function nettoyer() {
    ACTIONS.forEach(function (nom) {
      personnage.classList.remove("anim-" + nom);
    });
    actionEnCours = "";
    personnage.removeAttribute("data-animation");
  }

  function jouer(nom) {
    if (mouvementReduit.matches || !visible() || ACTIONS.indexOf(nom) === -1) return false;
    clearTimeout(minuteurAction);
    nettoyer();
    void personnage.offsetWidth;
    actionEnCours = nom;
    derniereAction = nom;
    personnage.dataset.animation = nom;
    personnage.classList.add("anim-" + nom);
    minuteurAction = setTimeout(nettoyer, DUREES[nom] + 80);
    return true;
  }

  function jouerAleatoire(candidates) {
    var choix = (candidates || ACTIONS).filter(function (nom) {
      return nom !== derniereAction;
    });
    if (!choix.length) choix = candidates || ACTIONS;
    return jouer(choix[Math.floor(Math.random() * choix.length)]);
  }

  function programmer() {
    clearTimeout(minuteurBoucle);
    if (mouvementReduit.matches) return;
    minuteurBoucle = setTimeout(function () {
      if (visible() && !actionEnCours) jouerAleatoire();
      programmer();
    }, 6200 + Math.random() * 3200);
  }

  document.addEventListener("mascotte:ambiance", function () {
    jouerAleatoire(["carte", "montre", "balancement"]);
  });
  document.addEventListener("mascotte:dialogue", function () {
    jouer("accueil");
  });
  document.addEventListener("mascotte:reponse", function () {
    jouerAleatoire(["saut", "danse"]);
  });
  personnage.addEventListener("click", function () {
    jouerAleatoire(["accueil", "saut"]);
  });

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) {
      clearTimeout(minuteurBoucle);
      nettoyer();
    } else {
      programmer();
    }
  });

  if (typeof mouvementReduit.addEventListener === "function") {
    mouvementReduit.addEventListener("change", function () {
      nettoyer();
      programmer();
    });
  }

  window.__explorateurHybride = {
    jouer: jouer,
    animations: ACTIONS.slice(),
    enCours: function () { return actionEnCours; }
  };

  if (!mouvementReduit.matches) {
    setTimeout(function () { jouer("accueil"); }, 750);
    programmer();
  }
})();
