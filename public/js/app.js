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
    var pas = mobile ? 88 : 124; // écart en % de la largeur du panneau (panneaux agrandis)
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
          " scale(" + (centre ? 1 : 0.88) + ")" +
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
    if (!panneauOuvert && !jeuxOuvert) {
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
      var brut = salle.nom + " " + salle.jeu + " " + salle.accroche + " salle " + salle.numero;
      var foin = normaliser(brut + " " + (window.__traduire ? window.__traduire(brut) : "") + " room " + salle.numero);
      return q.split(/\s+/).every(function (mot) { return foin.indexOf(mot) !== -1; });
    });

    /* Salle spéciale : le Cœur du Musée, toujours en tête du menu
       (visible sans recherche, ou si on cherche « cœur »). */
    var coeurVisible = !q || "coeur du musee salle speciale heart of the museum special room".indexOf(q) !== -1 || q.indexOf("coeur") !== -1 || q.indexOf("heart") !== -1;
    var entreeCoeur = coeurVisible
      ? '<a class="panneau-item panneau-item-coeur" href="coeur.html">' +
          '<span class="pastille" style="--c:#d9a441"><span>♥</span></span>' +
          "<span>" +
            '<span class="panneau-nom">Le Cœur du Musée</span>' +
            '<span class="panneau-detail">Salle spéciale · Ce qui bat sous le hall</span>' +
          "</span>" +
          '<span class="panneau-fleche" aria-hidden="true">›</span></a>'
      : "";
    panneauListe.innerHTML = entreeCoeur + resultats.map(function (salle) {
      var ouverte = estOuverte(salle);
      var contenu =
        '<span class="pastille" style="--c:' + (COULEURS[salle.couleur] || COULEURS.orange) + '"><span>' + echapper(salle.numero) + "</span></span>" +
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
    if (jeuxOuvert) fermerJeux(false);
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

  function fermerPanneau(rendreFocus) {
    panneauOuvert = false;
    panneau.hidden = true;
    panneauFond.hidden = true;
    boutonMenu.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
    if (rendreFocus !== false && dernierFocus) dernierFocus.focus();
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

  /* ---------- Panneau « Mes mini-jeux » (manette de l'en-tête) ----------
     La liste vient de js/mini-jeux.js (tableau MINI_JEUX) :
     c'est là qu'on ajoute un jeu, rien à toucher ici. */

  var boutonJeux = document.getElementById("bouton-menu-jeux");
  var panneauJeux = document.getElementById("panneau-jeux");
  var panneauJeuxFond = document.getElementById("panneau-jeux-fond");
  var panneauJeuxListe = document.getElementById("panneau-jeux-liste");
  var jeuxOuvert = false;
  var focusAvantJeux = null;

  var ICONES_JEUX = {
    manette:
      '<svg viewBox="0 0 40 26" width="28" height="19" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M11.5 4.5h17a7 7 0 0 1 6.9 8.1l-.9 4.6a4.6 4.6 0 0 1-7.8 2.4l-1.9-2.1H15.2l-1.9 2.1a4.6 4.6 0 0 1-7.8-2.4l-.9-4.6A7 7 0 0 1 11.5 4.5Z"/>' +
      '<path d="M11 9.8v5.4M8.3 12.5h5.4"/>' +
      '<circle cx="28.6" cy="9.9" r="1.2" fill="currentColor" stroke="none"/>' +
      '<circle cx="31.6" cy="12.9" r="1.2" fill="currentColor" stroke="none"/>' +
      '<circle cx="25.6" cy="12.9" r="1.2" fill="currentColor" stroke="none"/></svg>',
    livre:
      '<svg viewBox="0 0 28 28" width="24" height="24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M14 6.5C11.5 4.6 8 4 4.5 4.8v17.4c3.5-.8 7-.2 9.5 1.7 2.5-1.9 6-2.5 9.5-1.7V4.8C20 4 16.5 4.6 14 6.5Z"/>' +
      '<path d="M14 6.5v17.4"/></svg>',
    pioche:
      '<svg viewBox="0 0 28 28" width="24" height="24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M4 9C8 4.5 14 2.8 20.5 4.2 15.8 5.6 12 8.6 9.8 13"/>' +
      '<path d="M24 9c-4-4.5-10-6.2-16.5-4.8C12.2 5.6 16 8.6 18.2 13"/>' +
      '<path d="M14 9.5 8.5 24M14 9.5l-1.2 3"/></svg>',
    musique:
      '<svg viewBox="0 0 28 28" width="24" height="24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M11 21.5V7l11-2.2v13.7"/>' +
      '<circle cx="8" cy="21.5" r="3.1"/><circle cx="19" cy="18.5" r="3.1"/></svg>'
  };

  function remplirJeux() {
    var jeux = (typeof MINI_JEUX !== "undefined" && MINI_JEUX) || [];
    panneauJeuxListe.innerHTML = jeux.map(function (jeu) {
      var jouable = !jeu.bientot && !!jeu.url;
      var contenu =
        '<span class="panneau-jeux-medaillon">' +
          (ICONES_JEUX[jeu.icone] || ICONES_JEUX.manette) + "</span>" +
        "<span>" +
          '<span class="panneau-jeux-nom">' + echapper(jeu.nom) + "</span>" +
          '<span class="panneau-jeux-detail">' + echapper(jeu.description) + "</span>" +
        "</span>" +
        (jouable
          ? '<span class="panneau-jeux-action">Jouer ›</span>'
          : '<span class="panneau-jeux-badge">Bientôt</span>');
      return jouable
        ? '<a class="panneau-jeux-item" href="' + echapper(jeu.url) + '">' + contenu + "</a>"
        : '<span class="panneau-jeux-item est-bientot" aria-disabled="true">' + contenu + "</span>";
    }).join("");
  }

  function ouvrirJeux() {
    if (panneauOuvert) fermerPanneau(false);
    jeuxOuvert = true;
    focusAvantJeux = document.activeElement;
    remplirJeux();
    panneauJeux.hidden = false;
    panneauJeuxFond.hidden = false;
    boutonJeux.setAttribute("aria-expanded", "true");
    document.getElementById("panneau-jeux-fermer").focus();
  }

  function fermerJeux(rendreFocus) {
    jeuxOuvert = false;
    panneauJeux.hidden = true;
    panneauJeuxFond.hidden = true;
    boutonJeux.setAttribute("aria-expanded", "false");
    if (rendreFocus !== false && focusAvantJeux) focusAvantJeux.focus();
  }

  boutonJeux.addEventListener("click", function () {
    if (jeuxOuvert) fermerJeux(); else ouvrirJeux();
  });
  document.getElementById("panneau-jeux-fermer").addEventListener("click", function () { fermerJeux(); });
  panneauJeuxFond.addEventListener("click", function () { fermerJeux(); });
  panneauJeuxListe.addEventListener("click", function (e) {
    if (e.target.closest("a")) fermerJeux(false);
  });
  document.addEventListener("keydown", function (evenement) {
    if (!jeuxOuvert) return;
    if (evenement.key === "Escape") fermerJeux();
    if (evenement.key === "Tab") {
      var focusables = panneauJeux.querySelectorAll("button, a[href]");
      if (focusables.length) {
        var premierEl = focusables[0], dernierEl = focusables[focusables.length - 1];
        if (evenement.shiftKey && document.activeElement === premierEl) { evenement.preventDefault(); dernierEl.focus(); }
        else if (!evenement.shiftKey && document.activeElement === dernierEl) { evenement.preventDefault(); premierEl.focus(); }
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
