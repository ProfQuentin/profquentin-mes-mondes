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
     douceur dans le hall en suivant le pointeur, bulle comprise.
     Sur téléphone (tactile), rien ne change : comportement actuel.
     Il rentre à sa place quand la souris sort du hall ou reste
     immobile longtemps, et se met en pause quand on survole sa
     bulle pour pouvoir cliquer les réponses. */
  var sourisPC = window.matchMedia(
    "(hover: hover) and (pointer: fine) and (min-width: 641px)");
  var suivi = {
    actif: false, dx: 0, dy: 0, cibleX: 0, cibleY: 0,
    sourisX: null, sourisY: null, dernierMouvement: 0,
    pauseBulle: false, raf: null, sens: 1
  };

  function suiviPossible() {
    return sourisPC.matches && !mouvementReduit.matches && visible();
  }

  function appliquerSuivi() {
    boite.style.transform =
      "translate(" + suivi.dx.toFixed(1) + "px," + suivi.dy.toFixed(1) + "px)";
    boite.classList.toggle("suivi-souris",
      Math.abs(suivi.dx) > 2 || Math.abs(suivi.dy) > 2);
  }

  function bornerCible() {
    /* Rectangle de la boîte à sa place d'origine (sans translation). */
    var rect = boite.getBoundingClientRect();
    var baseX = rect.left - suivi.dx;
    var baseY = rect.top - suivi.dy;
    var marge = 8;
    var hautMin = 72; /* sous l'en-tête */
    suivi.cibleX = Math.max(marge - baseX,
      Math.min(window.innerWidth - marge - rect.width - baseX, suivi.cibleX));
    suivi.cibleY = Math.max(hautMin - baseY,
      Math.min(window.innerHeight - marge - rect.height - baseY, suivi.cibleY));
  }

  function boucleSuivi() {
    suivi.raf = null;
    if (!suiviPossible()) {
      suivi.cibleX = 0; suivi.cibleY = 0;
    } else if (suivi.sourisX !== null && !suivi.pauseBulle &&
               Date.now() - suivi.dernierMouvement < 6000) {
      var rectP = personnage.getBoundingClientRect();
      var centreX = rectP.left + rectP.width / 2;
      var centreY = rectP.top + rectP.height / 2;
      /* Il se tient juste sous le pointeur, tête près du curseur. */
      suivi.cibleX += (suivi.sourisX - centreX);
      suivi.cibleY += (suivi.sourisY + 90 - centreY);
      bornerCible();
    } else {
      suivi.cibleX = 0; suivi.cibleY = 0; /* retour à sa place */
    }
    var vx = suivi.cibleX - suivi.dx;
    var vy = suivi.cibleY - suivi.dy;
    suivi.dx += vx * 0.055;
    suivi.dy += vy * 0.055;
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
  var bulle = document.getElementById("mascotte-bulle");
  if (bulle) {
    bulle.addEventListener("pointerenter", function () {
      suivi.pauseBulle = true;
    });
    bulle.addEventListener("pointerleave", function () {
      suivi.pauseBulle = false;
      suivi.dernierMouvement = Date.now();
      lancerSuivi();
    });
  }
  window.addEventListener("resize", function () {
    bornerCible();
    lancerSuivi();
  });

  window.__explorateurHybride = {
    jouer: jouer,
    animations: ACTIONS.slice(),
    enCours: function () { return actionEnCours; },
    suivi: function () {
      return { dx: suivi.dx, dy: suivi.dy, sens: suivi.sens };
    }
  };

  if (!mouvementReduit.matches) {
    setTimeout(function () { jouer("accueil"); }, 750);
    programmer();
  }
})();
