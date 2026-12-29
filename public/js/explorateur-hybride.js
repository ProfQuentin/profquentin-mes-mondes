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
     Sur ordinateur avec vraie souris, l'explorateur se déplace en
     douceur dans le hall en suivant le pointeur. La bulle est
     empilée au-dessus de lui (voir style.css, PC uniquement) :
     l'ensemble forme un seul bloc étroit, toujours attaché et
     entièrement à l'écran.
     La cible est calculée en absolu à chaque image (jamais en
     accumulant des écarts, ce qui faisait partir le personnage
     au centre en énorme plan), puis repoussée hors des zones à
     ne pas couvrir : panneau central (bouton d'entrée compris)
     et flèches du carrousel. Il se tient donc sur les côtés du
     hall, à hauteur du pointeur, à taille constante.
     Sur téléphone (tactile), rien ne change : comportement actuel.
     Il rentre à sa place quand la souris sort du hall ou reste
     immobile longtemps, et se fige quand on survole sa bulle
     pour pouvoir cliquer les réponses. */
  var sourisPC = window.matchMedia(
    "(hover: hover) and (pointer: fine) and (min-width: 641px)");
  var suivi = {
    dx: 0, dy: 0, cibleX: 0, cibleY: 0,
    sourisX: null, sourisY: null, dernierMouvement: 0,
    pauseBulle: false, raf: null, sens: 1
  };
  var bulle = document.getElementById("mascotte-bulle");

  function suiviPossible() {
    return sourisPC.matches && !mouvementReduit.matches && visible();
  }

  function appliquerSuivi() {
    /* Translation seule : aucune échelle, taille constante. */
    boite.style.transform =
      "translate(" + suivi.dx.toFixed(1) + "px," + suivi.dy.toFixed(1) + "px)";
    boite.classList.toggle("suivi-souris",
      Math.abs(suivi.dx) > 2 || Math.abs(suivi.dy) > 2);
  }

  function zonesProtegees() {
    var zones = [];
    var centre = scene ? scene.querySelector(".carte-salle.est-centre") : null;
    [centre,
     document.getElementById("fleche-precedente"),
     document.getElementById("fleche-suivante")].forEach(function (el) {
      if (!el) return;
      var r = el.getBoundingClientRect();
      if (r.width && r.height) {
        zones.push({ gauche: r.left - 8, haut: r.top - 8,
                     droite: r.right + 8, bas: r.bottom + 8 });
      }
    });
    return zones;
  }

  function chevauchement(x, y, largeur, hauteur, zone) {
    var lx = Math.min(x + largeur, zone.droite) - Math.max(x, zone.gauche);
    var ly = Math.min(y + hauteur, zone.bas) - Math.max(y, zone.haut);
    return (lx > 0 && ly > 0) ? lx * ly : 0;
  }

  /* Cible absolue : coin haut-gauche souhaité pour la boîte,
     borné à l'écran et repoussé hors des zones protégées en
     choisissant la position libre la plus proche du pointeur. */
  function calculerCible() {
    var rect = boite.getBoundingClientRect();
    var baseX = rect.left - suivi.dx;
    var baseY = rect.top - suivi.dy;
    var largeur = rect.width, hauteur = rect.height;
    var marge = 8, hautMin = 78; /* sous l'en-tête */
    var maxX = Math.max(marge, window.innerWidth - marge - largeur);
    var maxY = Math.max(hautMin, window.innerHeight - marge - hauteur);
    function borner(x, y) {
      return { x: Math.max(marge, Math.min(maxX, x)),
               y: Math.max(hautMin, Math.min(maxY, y)) };
    }
    /* Tête du personnage près du pointeur : la bulle est au-dessus. */
    var hauteurBulle = bulle ? bulle.getBoundingClientRect().height : 0;
    var souhaite = borner(suivi.sourisX - largeur / 2,
                          suivi.sourisY - hauteurBulle - 26);
    var zones = zonesProtegees();
    var candidats = [souhaite];
    zones.forEach(function (zone) {
      candidats.push(borner(zone.gauche - largeur, souhaite.y));
      candidats.push(borner(zone.droite, souhaite.y));
      candidats.push(borner(souhaite.x, zone.haut - hauteur));
      candidats.push(borner(souhaite.x, zone.bas));
    });
    var meilleur = souhaite, meilleurScore = Infinity;
    candidats.forEach(function (c) {
      var score = Math.hypot(c.x - souhaite.x, c.y - souhaite.y);
      zones.forEach(function (zone) {
        score += chevauchement(c.x, c.y, largeur, hauteur, zone) * 10;
      });
      /* À égalité (pointeur au centre), rester du côté du pointeur. */
      var centreCandidat = c.x + largeur / 2;
      if ((suivi.sourisX >= window.innerWidth / 2) !==
          (centreCandidat >= window.innerWidth / 2)) score += 24;
      if (score < meilleurScore) { meilleurScore = score; meilleur = c; }
    });
    suivi.cibleX = meilleur.x - baseX;
    suivi.cibleY = meilleur.y - baseY;
  }

  function boucleSuivi() {
    suivi.raf = null;
    if (!suiviPossible() || suivi.sourisX === null ||
        Date.now() - suivi.dernierMouvement >= 6000) {
      suivi.cibleX = 0; suivi.cibleY = 0; /* retour à sa place */
    } else if (suivi.pauseBulle) {
      /* Figé sous la bulle survolée : on peut cliquer les réponses. */
      suivi.cibleX = suivi.dx; suivi.cibleY = suivi.dy;
    } else {
      calculerCible();
    }
    var vx = suivi.cibleX - suivi.dx;
    var vy = suivi.cibleY - suivi.dy;
    suivi.dx += vx * 0.07;
    suivi.dy += vy * 0.07;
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
        Date.now() - suivi.dernierMouvement < 6500)) {
      suivi.raf = requestAnimationFrame(boucleSuivi);
    }
  }

  function lancerSuivi() {
    if (!suivi.raf) suivi.raf = requestAnimationFrame(boucleSuivi);
  }

  function reinitialiserSuivi() {
    suivi.dx = 0; suivi.dy = 0; suivi.cibleX = 0; suivi.cibleY = 0;
    suivi.sourisX = null; suivi.sourisY = null; suivi.pauseBulle = false;
    appliquerSuivi();
  }

  if (scene) {
    scene.addEventListener("pointermove", function (event) {
      if (event.pointerType !== "mouse" || !sourisPC.matches ||
          mouvementReduit.matches) return;
      suivi.sourisX = event.clientX;
      suivi.sourisY = event.clientY;
      suivi.dernierMouvement = Date.now();
      lancerSuivi();
    }, { passive: true });
    scene.addEventListener("pointerleave", function () {
      suivi.sourisX = null; suivi.sourisY = null;
      lancerSuivi();
    });
  }
  if (bulle) {
    bulle.addEventListener("pointerenter", function () {
      suivi.pauseBulle = true;
      lancerSuivi();
    });
    bulle.addEventListener("pointerleave", function () {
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
               cibleY: suivi.cibleY, sens: suivi.sens };
    }
  };

  if (!mouvementReduit.matches) {
    setTimeout(function () { jouer("accueil"); }, 750);
    programmer();
  }
})();
