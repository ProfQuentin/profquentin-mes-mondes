/* L'explorateur hybride : la photo détaillée fournie par Quentin,
   détourée telle quelle, animée en CSS/JS avec un léger effet
   de profondeur. Aucun modèle 3D en blocs : la ressemblance
   à l'image d'origine est préservée à 100 %. */
(function () {
  "use strict";

  var personnage = document.getElementById("mascotte-personnage");
  var boite = document.getElementById("mascotte");
  if (!personnage || !boite) return;

  var mouvementReduit = window.matchMedia("(prefers-reduced-motion: reduce)");
  var scene = personnage.closest(".scene");
  var ACTIONS = ["accueil", "saut", "danse", "carte", "montre", "balancement"];
  var DUREES = {
    accueil: 1500,
    saut: 1050,
    danse: 2400,
    carte: 2100,
    montre: 1900,
    balancement: 2200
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
    void personnage.offsetWidth; // relance proprement l'animation CSS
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

  // Synchronisation avec les dialogues de mascotte.js.
  document.addEventListener("mascotte:ambiance", function () {
    jouerAleatoire(["carte", "montre", "balancement"]);
  });
  document.addEventListener("mascotte:dialogue", function () {
    jouer("accueil");
  });
  document.addEventListener("mascotte:reponse", function () {
    jouerAleatoire(["saut", "danse"]);
  });

  // Tap/clic sur le personnage : geste vivant, le dialogue reste
  // déclenché par mascotte.js sur le même bouton.
  personnage.addEventListener("click", function () {
    jouerAleatoire(["accueil", "saut"]);
  });

  // Inclinaison de profondeur au pointeur ou au doigt dans le hall.
  var raf = null;
  function incliner(event) {
    if (mouvementReduit.matches || !scene) return;
    if (raf) cancelAnimationFrame(raf);
    raf = requestAnimationFrame(function () {
      var rect = scene.getBoundingClientRect();
      var x = ((event.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      var y = ((event.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1;
      x = Math.max(-1, Math.min(1, x));
      y = Math.max(-1, Math.min(1, y));
      personnage.style.setProperty("--exp-ry", (x * 7).toFixed(2) + "deg");
      personnage.style.setProperty("--exp-rx", (-y * 4).toFixed(2) + "deg");
      personnage.style.setProperty("--exp-x", (x * 5).toFixed(2) + "px");
    });
  }
  function recentrer() {
    personnage.style.setProperty("--exp-ry", "0deg");
    personnage.style.setProperty("--exp-rx", "0deg");
    personnage.style.setProperty("--exp-x", "0px");
  }
  if (scene) {
    scene.addEventListener("pointermove", incliner, { passive: true });
    scene.addEventListener("pointerleave", recentrer);
    scene.addEventListener("pointercancel", recentrer);
  }

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) {
      clearTimeout(minuteurBoucle);
      nettoyer();
      recentrer();
    } else {
      programmer();
    }
  });

  if (typeof mouvementReduit.addEventListener === "function") {
    mouvementReduit.addEventListener("change", function () {
      nettoyer();
      recentrer();
      programmer();
    });
  }

  // Petit crochet de test, sans effet pour les visiteurs.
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
