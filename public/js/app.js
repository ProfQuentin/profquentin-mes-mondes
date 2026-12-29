/* ============================================================
   ProfQuentin — Mes mondes : logique du musée.
   Les salles viennent de js/salles.js (tableau SALLES).
   Entrer dans une salle ouvre directement le vrai site,
   dans un nouvel onglet. Aucun compte, aucune donnée envoyée.
   ============================================================ */

(function () {
  "use strict";

  var PSEUDO_DISCORD = "tintin_001";
  var scene = document.getElementById("carrousel-scene");
  var pointsEl = document.getElementById("points");
  var grille = document.getElementById("grille-salles");
  var toast = document.getElementById("toast");

  var indexActuel = 0; // première salle au centre, dernière à gauche, deuxième à droite
  var cartes = [];
  var points = [];
  var clicSupprimeJusqua = 0; // garde anti-clic après balayage

  function echapper(texte) {
    return String(texte).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function normaliser(texte) {
    return String(texte).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }

  function estOuverte(salle) { return !salle.bientot && !!salle.url; }

  /* ---------- Carrousel ---------- */

  function creerCartes() {
    SALLES.forEach(function (salle, i) {
      var ouverte = estOuverte(salle);
      var carte = document.createElement("article");
      carte.className = "carte-salle" + (ouverte ? "" : " est-bientot");
      carte.dataset.couleur = salle.couleur;
      carte.setAttribute("aria-roledescription", "salle");
      carte.setAttribute("aria-label",
        "Salle " + salle.numero + " : " + salle.nom + " — " + salle.accroche +
        (ouverte ? "" : " (bientôt)"));
      carte.innerHTML =
        '<img class="carte-fond" src="' + echapper(salle.fond) + '" alt="" ' + (i === 0 ? "" : 'loading="lazy"') + ">" +
        '<div class="carte-voile"></div>' +
        '<div class="carte-contenu">' +
          '<span class="plaque">SALLE ' + echapper(salle.numero) + "</span>" +
          (salle.logo
            ? '<img class="carte-logo" src="' + echapper(salle.logo) + '" alt="' + echapper(salle.logoAlt) + '">'
            : '<p class="carte-a-venir" aria-hidden="true">BIENTÔT</p>') +
          '<h2 class="carte-nom ' + echapper(salle.typo || "") + '">' + echapper(salle.nom) + "</h2>" +
          '<p class="carte-accroche">' + echapper(salle.accroche) + "</p>" +
          (ouverte
            ? '<a class="carte-bouton" href="' + echapper(salle.url) + '" target="_blank" rel="noopener">' +
              "Entrer dans la salle " + echapper(salle.numero) + ' <span aria-hidden="true">›</span></a>'
            : '<span class="carte-bouton est-bientot" aria-disabled="true">Bientôt</span>') +
        "</div>";
      carte.addEventListener("click", function (evenement) {
        // Garde anti-clic : un balayage ne doit pas ouvrir le site.
        if (Date.now() < clicSupprimeJusqua) {
          evenement.preventDefault();
          return;
        }
        if (i !== indexActuel) {
          evenement.preventDefault();
          allerA(i);
        } else if (ouverte && !evenement.target.closest("a")) {
          // Clic sur le panneau central : on entre directement sur le site.
          window.open(salle.url, "_blank", "noopener");
        }
        // Salle « Bientôt » au centre : non cliquable, rien ne se passe.
      });
      scene.appendChild(carte);
      cartes.push(carte);

      var point = document.createElement("button");
      point.type = "button";
      point.className = "point";
      point.setAttribute("role", "tab");
      point.setAttribute("aria-label", "Aller à la salle " + salle.numero + " : " + salle.nom);
      point.addEventListener("click", function () { allerA(i); });
      pointsEl.appendChild(point);
      points.push(point);
    });
  }

  /* Position relative d'une salle par rapport au centre, en boucle :
     0 = centre, -1 = à gauche, +1 = à droite, au-delà = cachée. */
  function positionRelative(i) {
    var n = SALLES.length;
    var rel = ((i - indexActuel) % n + n) % n;
    if (rel > n / 2) rel -= n;
    return rel;
  }

  function afficherCarrousel() {
    var mobile = window.innerWidth <= 640;
    var pas = mobile ? 82 : 119; // écart en % de la largeur du panneau
    cartes.forEach(function (carte, i) {
      var rel = positionRelative(i);
      var centre = rel === 0;
      carte.classList.toggle("est-centre", centre);
      carte.setAttribute("aria-hidden", centre ? "false" : "true");
      var bouton = carte.querySelector("a.carte-bouton");
      if (bouton) bouton.tabIndex = centre ? 0 : -1;
      if (Math.abs(rel) > 1) {
        carte.style.transform = "translateX(" + rel * pas + "%) scale(0.72)";
        carte.style.opacity = "0";
        carte.style.pointerEvents = "none";
        carte.style.zIndex = "1";
      } else {
        carte.style.transform =
          "translateX(" + rel * pas + "%)" +
          " scale(" + (centre ? 1 : 0.86) + ")" +
          " rotateY(" + rel * -14 + "deg)";
        carte.style.opacity = centre ? "1" : "0.96";
        carte.style.filter = centre ? "none" : "brightness(0.84) saturate(0.95)";
        carte.style.pointerEvents = "auto";
        carte.style.zIndex = centre ? "20" : "10";
      }
    });
    points.forEach(function (point, i) {
      point.setAttribute("aria-selected", i === indexActuel ? "true" : "false");
    });
  }

  function allerA(i) {
    var n = SALLES.length;
    indexActuel = ((i % n) + n) % n; // boucle infinie dans les deux sens
    afficherCarrousel();
  }
  function suivante() { allerA(indexActuel + 1); }
  function precedente() { allerA(indexActuel - 1); }

  document.getElementById("fleche-suivante").addEventListener("click", suivante);
  document.getElementById("fleche-precedente").addEventListener("click", precedente);
  window.addEventListener("resize", afficherCarrousel);

  // Clavier : flèches gauche / droite (hors panneau ouvert)
  document.addEventListener("keydown", function (evenement) {
    if (!panneauOuvert) {
      if (evenement.key === "ArrowRight") suivante();
      if (evenement.key === "ArrowLeft") precedente();
    }
  });

  // Balayage tactile / souris sur la scène
  var debutX = null;
  var balayageFait = false;
  function balayer(delta) {
    balayageFait = true;
    clicSupprimeJusqua = Date.now() + 400;
    if (delta < 0) suivante(); else precedente();
  }
  scene.addEventListener("pointerdown", function (e) {
    debutX = e.clientX;
    balayageFait = false;
  });
  // Avec touch-action: manipulation (anti double-tap zoom), le
  // navigateur peut reprendre le geste horizontal et annuler le
  // pointeur avant le pointerup : on déclenche donc le balayage
  // dès que le seuil est franchi pendant le déplacement.
  scene.addEventListener("pointermove", function (e) {
    if (debutX === null || balayageFait) return;
    var delta = e.clientX - debutX;
    if (Math.abs(delta) > 48) balayer(delta);
  });
  scene.addEventListener("pointerup", function (e) {
    if (debutX === null) return;
    var delta = e.clientX - debutX;
    debutX = null;
    if (balayageFait) {
      // Le clic qui suit le balayage ne doit rien ouvrir.
      clicSupprimeJusqua = Date.now() + 400;
    } else if (Math.abs(delta) > 48) {
      balayer(delta);
    }
  });
  scene.addEventListener("pointercancel", function () { debutX = null; });
  // Même balayage en événements tactiles : avec
  // touch-action: manipulation, le navigateur annule le pointeur
  // dès qu'il reprend le geste horizontal, mais les touchmove
  // continuent d'arriver, donc le swipe reste détecté.
  var debutTactileX = null;
  var debutTactileY = null;
  scene.addEventListener("touchstart", function (e) {
    if (e.touches.length !== 1) { debutTactileX = null; return; }
    debutTactileX = e.touches[0].clientX;
    debutTactileY = e.touches[0].clientY;
    balayageFait = false;
  }, { passive: true });
  scene.addEventListener("touchmove", function (e) {
    if (debutTactileX === null || balayageFait || e.touches.length !== 1) return;
    var deltaX = e.touches[0].clientX - debutTactileX;
    var deltaY = e.touches[0].clientY - debutTactileY;
    // Geste surtout horizontal : c'est un balayage de salles,
    // pas un défilement de page.
    if (Math.abs(deltaX) > 48 && Math.abs(deltaX) > Math.abs(deltaY)) {
      balayer(deltaX);
    }
  }, { passive: true });
  scene.addEventListener("touchend", function () {
    debutTactileX = null;
    if (balayageFait) clicSupprimeJusqua = Date.now() + 400;
  }, { passive: true });
  scene.addEventListener("touchcancel", function () { debutTactileX = null; }, { passive: true });

  /* ---------- Liste classique des salles (triée par numéro) ---------- */

  function sallesTriees() {
    return SALLES.slice().sort(function (a, b) {
      return String(a.numero).localeCompare(String(b.numero), "fr", { numeric: true });
    });
  }

  function creerGrille() {
    grille.innerHTML = sallesTriees().map(function (salle) {
      var ouverte = estOuverte(salle);
      return (
        '<article class="mini-carte" data-couleur="' + echapper(salle.couleur) + '">' +
          '<span class="plaque">SALLE ' + echapper(salle.numero) + "</span>" +
          '<h3 class="' + echapper(salle.typo || "") + '">' + echapper(salle.nom) + "</h3>" +
          "<p><strong>" + echapper(salle.accroche) + "</strong></p>" +
          "<p>" + echapper(salle.description) + "</p>" +
          '<div class="mini-actions">' +
            (ouverte
              ? '<a class="bouton bouton-plein" href="' + echapper(salle.url) + '" target="_blank" rel="noopener">Entrer sur le site ↗</a>'
              : '<span class="bouton est-bientot" aria-disabled="true">Bientôt</span>') +
          "</div>" +
        "</article>"
      );
    }).join("");
  }

  /* ---------- Panneau « Toutes les salles » + recherche ---------- */

  var boutonMenu = document.getElementById("bouton-menu-salles");
  var panneau = document.getElementById("panneau-salles");
  var panneauFond = document.getElementById("panneau-fond");
  var panneauListe = document.getElementById("panneau-liste");
  var panneauVide = document.getElementById("panneau-vide");
  var panneauCompte = document.getElementById("panneau-compte");
  var champRecherche = document.getElementById("recherche-salles");
  var panneauOuvert = false;
  var dernierFocus = null;

  var COULEURS = { orange: "#d97a36", vert: "#4d8a52", turquoise: "#2e8aa6", violet: "#8a6bb8", rouge: "#c0554a", foret: "#7a9a3d", ile: "#b83a2a", nuit: "#5a6b8a", superterre: "#e8b91a" };

  function remplirPanneau(filtre) {
    var q = normaliser(filtre || "").trim();
    var resultats = sallesTriees().filter(function (salle) {
      if (!q) return true;
      var foin = normaliser(salle.nom + " " + salle.jeu + " " + salle.accroche + " salle " + salle.numero);
      return q.split(/\s+/).every(function (mot) { return foin.indexOf(mot) !== -1; });
    });

    panneauListe.innerHTML = resultats.map(function (salle) {
      var ouverte = estOuverte(salle);
      var contenu =
        '<span class="pastille" style="--c:' + (COULEURS[salle.couleur] || COULEURS.orange) + '">' + echapper(salle.numero) + "</span>" +
        "<span>" +
          '<span class="panneau-nom ' + echapper(salle.typo || "") + '">' + echapper(salle.nom) + "</span>" +
          '<span class="panneau-detail">Salle ' + echapper(salle.numero) + " · " +
            (ouverte ? echapper(salle.accroche) : "Bientôt") + "</span>" +
        "</span>" +
        '<span class="panneau-fleche" aria-hidden="true">' + (ouverte ? "›" : "·") + "</span>";
      return ouverte
        ? '<a class="panneau-item" href="' + echapper(salle.url) + '" target="_blank" rel="noopener">' + contenu + "</a>"
        : '<span class="panneau-item est-bientot" aria-disabled="true">' + contenu + "</span>";
    }).join("");

    panneauVide.hidden = resultats.length > 0;
    if (resultats.length === SALLES.length) {
      var ouvertes = SALLES.filter(estOuverte).length;
      var bientot = SALLES.length - ouvertes;
      panneauCompte.textContent =
        ouvertes + (ouvertes > 1 ? " salles à visiter" : " salle à visiter") +
        (bientot ? " · " + bientot + " bientôt" : "");
    } else {
      panneauCompte.textContent =
        resultats.length + (resultats.length > 1 ? " salles trouvées" : " salle trouvée");
    }
  }

  function ouvrirPanneau() {
    panneauOuvert = true;
    dernierFocus = document.activeElement;
    panneau.hidden = false;
    panneauFond.hidden = false;
    boutonMenu.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
    remplirPanneau(champRecherche.value);
    if (window.matchMedia("(pointer: fine)").matches) {
      champRecherche.focus();
      champRecherche.select();
    } else {
      document.getElementById("panneau-fermer").focus();
    }
  }

  function fermerPanneau() {
    panneauOuvert = false;
    panneau.hidden = true;
    panneauFond.hidden = true;
    boutonMenu.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
    if (dernierFocus) dernierFocus.focus();
  }

  boutonMenu.addEventListener("click", function () {
    if (panneauOuvert) fermerPanneau(); else ouvrirPanneau();
  });
  document.getElementById("panneau-fermer").addEventListener("click", fermerPanneau);
  panneauFond.addEventListener("click", fermerPanneau);
  champRecherche.addEventListener("input", function () { remplirPanneau(champRecherche.value); });
  panneauListe.addEventListener("click", function (e) {
    if (e.target.closest("a")) fermerPanneau();
  });
  document.addEventListener("keydown", function (evenement) {
    if (panneauOuvert && evenement.key === "Escape") fermerPanneau();
    if (panneauOuvert && evenement.key === "Tab") {
      var focusables = panneau.querySelectorAll("button, input, a[href]");
      if (focusables.length) {
        var premierEl = focusables[0], dernierEl = focusables[focusables.length - 1];
        if (evenement.shiftKey && document.activeElement === premierEl) { evenement.preventDefault(); dernierEl.focus(); }
        else if (!evenement.shiftKey && document.activeElement === dernierEl) { evenement.preventDefault(); premierEl.focus(); }
      }
    }
    // Entrée dans la recherche : ouvrir directement le premier résultat ouvert
    if (panneauOuvert && evenement.key === "Enter" && document.activeElement === champRecherche) {
      var premier = panneauListe.querySelector("a");
      if (premier) {
        fermerPanneau();
        window.open(premier.getAttribute("href"), "_blank", "noopener");
      }
    }
  });

  /* ---------- Copie du pseudo Discord ---------- */

  var toastMinuteur = null;
  function montrerToast(message) {
    toast.textContent = message;
    toast.classList.add("visible");
    clearTimeout(toastMinuteur);
    toastMinuteur = setTimeout(function () { toast.classList.remove("visible"); }, 3200);
  }

  document.querySelectorAll("[data-copier-discord]").forEach(function (bouton) {
    bouton.addEventListener("click", function () {
      function reussi() { montrerToast("Pseudo Discord copié : " + PSEUDO_DISCORD); }
      function echec() { montrerToast("Le pseudo Discord de Quentin : " + PSEUDO_DISCORD); }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(PSEUDO_DISCORD).then(reussi, echec);
      } else {
        echec();
      }
    });
  });

  /* ---------- Démarrage ---------- */
  creerCartes();
  creerGrille();
  remplirPanneau("");
  afficherCarrousel();
})();
