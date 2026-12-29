/* L'explorateur classique : la photo détaillée de Quentin, détourée
   telle quelle, animée en CSS/JS (respiration, balancement, saut,
   danse, regarde sa carte, montre les salles, halo de lanterne,
   ombre au sol, inclinaison de profondeur au pointeur ou au doigt).
   Les gestes sont synchronisés aux dialogues de mascotte.js.
   Mouvement réduit : pose fixe, aucune animation. */
(function () {
  "use strict";

  var personnage = document.getElementById("mascotte-personnage");
  var boite = document.getElementById("mascotte");
  if (!personnage || !boite) return;

  var mouvementReduit = window.matchMedia("(prefers-reduced-motion: reduce)");
  var scene = personnage.closest(".scene");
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

  /* Inclinaison de profondeur au pointeur ou au doigt dans le hall. */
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

  /* ---------- Suivi de la souris (PC uniquement) ----------
     Sur ordinateur avec vraie souris, l'explorateur se promène
     en douceur EN BAS du hall, à distance du pointeur : jamais
     sous le curseur, jamais en hauteur sur les panneaux.
     Il ne gêne jamais l'utilisation :
     - les clics traversent toujours le personnage et la bulle
       (seuls les boutons de la bulle restent cliquables) ;
     - dès que la souris survole un élément interactif (panneau,
       bouton d'entrée, flèches, en-tête, menu, points), le
       suivi s'arrête et il rentre vite à sa place ;
     - quand un dialogue A/B est ouvert ou qu'on survole un
       bouton de la bulle, il se fige pour laisser cliquer ;
     - sans mouvement de souris pendant 2,5 s, il rentre.
     Sur téléphone (tactile), rien ne change. */
  var sourisPC = window.matchMedia(
    "(hover: hover) and (pointer: fine) and (min-width: 641px)");
  var suivi = {
    dx: 0, dy: 0, cibleX: 0, cibleY: 0,
    sourisX: null, sourisY: null, dernierMouvement: 0,
    pauseBulle: false, surInteractif: false, raf: null, sens: 1
  };
  var bulle = document.getElementById("mascotte-bulle");
  var choix = document.getElementById("mascotte-choix");

  function suiviPossible() {
    return sourisPC.matches && !mouvementReduit.matches && visible();
  }

  function dialogueOuvert() {
    return !!(choix && choix.children.length);
  }

  function appliquerSuivi() {
    boite.style.transform =
      "translate(" + suivi.dx.toFixed(1) + "px," + suivi.dy.toFixed(1) + "px)";
    boite.classList.toggle("suivi-souris",
      Math.abs(suivi.dx) > 2 || Math.abs(suivi.dy) > 2);
  }

  /* Cible absolue : promenade horizontale en bas du hall, centre
     du personnage décalé de 200 px du pointeur (jamais dessous),
     et repoussé hors de l'emprise horizontale du panneau central. */
  function calculerCible() {
    var rect = boite.getBoundingClientRect();
    var baseX = rect.left - suivi.dx;
    var largeur = rect.width;
    var marge = 8;
    var maxX = Math.max(marge, window.innerWidth - marge - largeur);
    function bornerX(x) { return Math.max(marge, Math.min(maxX, x)); }
    var decalage = suivi.sourisX <= window.innerWidth / 2 ? 200 : -200;
    var x = bornerX(suivi.sourisX + decalage - largeur / 2);
    var centre = scene ? scene.querySelector(".carte-salle.est-centre") : null;
    if (centre) {
      var r = centre.getBoundingClientRect();
      if (x < r.right + 10 && x + largeur > r.left - 10) {
        var gauche = bornerX(r.left - 10 - largeur);
        var droite = bornerX(r.right + 10);
        var sousCurseur = function (c) {
          return suivi.sourisX >= c && suivi.sourisX <= c + largeur;
        };
        var candidats = [gauche, droite].filter(function (c) {
          return c + largeur <= r.left - 10 || c >= r.right + 10;
        });
        if (!candidats.length) candidats = [gauche, droite];
        candidats.sort(function (a, b) {
          var sa = Math.abs(a - x) + (sousCurseur(a) ? 10000 : 0);
          var sb = Math.abs(b - x) + (sousCurseur(b) ? 10000 : 0);
          return sa - sb;
        });
        x = candidats[0];
      }
    }
    suivi.cibleX = x - baseX;
    suivi.cibleY = 0; /* toujours en bas du hall, à sa hauteur */
  }

  function boucleSuivi() {
    suivi.raf = null;
    var inactif = Date.now() - suivi.dernierMouvement >= 2500;
    var retour = !suiviPossible() || suivi.sourisX === null ||
                 suivi.surInteractif || inactif;
    if (suivi.pauseBulle) {
      /* Figé : on peut lire et cliquer Discuter / A / B / croix. */
      suivi.cibleX = suivi.dx; suivi.cibleY = suivi.dy;
    } else if (retour) {
      /* Prioritaire même dialogue ouvert : dès qu'on vise un
         élément cliquable, il s'efface et rentre à sa place. */
      suivi.cibleX = 0; suivi.cibleY = 0;
    } else if (dialogueOuvert()) {
      suivi.cibleX = suivi.dx; suivi.cibleY = suivi.dy;
    } else {
      calculerCible();
    }
    var vx = suivi.cibleX - suivi.dx;
    var vy = suivi.cibleY - suivi.dy;
    var facteur = retour ? 0.16 : 0.07; /* retour rapide */
    suivi.dx += vx * facteur;
    suivi.dy += vy * facteur;
    if (Math.abs(vx) > 26) {
      var sens = vx > 0 ? 1 : -1;
      if (sens !== suivi.sens) {
        suivi.sens = sens;
        personnage.style.setProperty("--exp-flip", String(sens));
      }
    }
    if (Math.abs(vx) < 0.4 && Math.abs(vy) < 0.4) {
      suivi.dx = suivi.cibleX; suivi.dy = suivi.cibleY;
    }
    appliquerSuivi();
    var enMouvement = Math.abs(suivi.cibleX - suivi.dx) > 0.4 ||
                      Math.abs(suivi.cibleY - suivi.dy) > 0.4;
    if (enMouvement || (suiviPossible() && suivi.sourisX !== null &&
        !suivi.surInteractif && !inactif)) {
      suivi.raf = requestAnimationFrame(boucleSuivi);
    }
  }

  function lancerSuivi() {
    if (!suivi.raf) suivi.raf = requestAnimationFrame(boucleSuivi);
  }

  function reinitialiserSuivi() {
    suivi.dx = 0; suivi.dy = 0; suivi.cibleX = 0; suivi.cibleY = 0;
    suivi.sourisX = null; suivi.sourisY = null;
    suivi.pauseBulle = false; suivi.surInteractif = false;
    appliquerSuivi();
  }

  var SELECTEUR_INTERACTIF =
    "a, button, input, select, textarea, .carte-salle, " +
    ".panneau-salles, .points, header, .bouton-musique, .intro";
  document.addEventListener("pointermove", function (event) {
    if (event.pointerType !== "mouse" || !sourisPC.matches ||
        mouvementReduit.matches) return;
    var cible = event.target;
    var boutonBulle = cible && cible.closest &&
      cible.closest("#mascotte-bulle button");
    /* La bulle laisse passer les clics : entre ses boutons, la
       cible est l'élément derrière. Tant que le pointeur est
       dans l'emprise de la bulle, on reste figé pour pouvoir
       atteindre Discuter / A / B / croix sans qu'elle fuie. */
    var dansBulle = false;
    if (bulle && !boite.hidden) {
      var rb = bulle.getBoundingClientRect();
      dansBulle = event.clientX >= rb.left - 12 &&
                  event.clientX <= rb.right + 12 &&
                  event.clientY >= rb.top - 12 &&
                  event.clientY <= rb.bottom + 12;
    }
    suivi.pauseBulle = !!boutonBulle || dansBulle;
    if (dansBulle && !boutonBulle) {
      suivi.dernierMouvement = Date.now();
      lancerSuivi();
      return;
    }
    if (boutonBulle) {
      suivi.dernierMouvement = Date.now();
      lancerSuivi();
      return;
    }
    var interactif = cible && cible.closest &&
      cible.closest(SELECTEUR_INTERACTIF);
    suivi.surInteractif = !!interactif;
    if (interactif) {
      /* On veut cliquer quelque chose : il s'efface et rentre. */
      lancerSuivi();
      return;
    }
    suivi.sourisX = event.clientX;
    suivi.sourisY = event.clientY;
    suivi.dernierMouvement = Date.now();
    lancerSuivi();
  }, { passive: true });
  document.documentElement.addEventListener("mouseleave", function () {
    suivi.sourisX = null; suivi.sourisY = null;
    suivi.surInteractif = false; suivi.pauseBulle = false;
    lancerSuivi();
  });
  if (bulle) {
    bulle.addEventListener("focusin", function () {
      suivi.pauseBulle = true;
      lancerSuivi();
    });
    bulle.addEventListener("focusout", function () {
      suivi.pauseBulle = false;
      suivi.dernierMouvement = Date.now();
      lancerSuivi();
    });
  }
  window.addEventListener("resize", function () {
    if (suivi.sourisX !== null) lancerSuivi();
    else reinitialiserSuivi();
  });
  if (typeof MutationObserver === "function") {
    new MutationObserver(function () {
      if (boite.hidden) reinitialiserSuivi();
    }).observe(boite, { attributes: true, attributeFilter: ["hidden"] });
  }

  window.__explorateurHybride = {
    jouer: jouer,
    animations: ACTIONS.slice(),
    enCours: function () { return actionEnCours; },
    suivi: function () {
      return { dx: suivi.dx, dy: suivi.dy, cibleX: suivi.cibleX,
               cibleY: suivi.cibleY, sens: suivi.sens,
               surInteractif: suivi.surInteractif,
               pauseBulle: suivi.pauseBulle };
    }
  };

  if (!mouvementReduit.matches) {
    setTimeout(function () { jouer("accueil"); }, 750);
    programmer();
  }
})();
