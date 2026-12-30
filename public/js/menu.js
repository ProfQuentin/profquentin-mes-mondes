/* ============================================================
   Tiroir du musée — menu déroulant n°3 choisi par Quentin.
   En-tête allégé : titre centré + un seul octogone burger.
   Le tiroir plein hauteur glisse depuis la droite et regroupe
   salles, personnages, Cœur, mini-jeux et langue FR/EN.
   Les entrées Salles / Personnages / mini-jeux portent les
   mêmes identifiants qu'avant : app.js et personnages.js
   ouvrent leurs panneaux sans modification. Pour ajouter une
   entrée, copier un bloc .tiroir-entree dans index.html.
   ============================================================ */
(function () {
  "use strict";

  var bouton = document.getElementById("bouton-menu-tiroir");
  var tiroir = document.getElementById("tiroir-menu");
  var fond = document.getElementById("tiroir-fond");
  var fermerBtn = document.getElementById("tiroir-fermer");
  if (!bouton || !tiroir || !fond) return;

  var ouvert = false;
  var minuteur = null;

  function ouvrir() {
    if (ouvert) return;
    ouvert = true;
    clearTimeout(minuteur);
    fond.hidden = false;
    tiroir.hidden = false;
    /* Laisser le navigateur peindre l'état fermé avant de glisser */
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        fond.classList.add("visible");
        tiroir.classList.add("ouvert");
      });
    });
    bouton.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
    fermerBtn.focus();
  }

  function fermer(rendreFocus) {
    if (!ouvert) return;
    ouvert = false;
    fond.classList.remove("visible");
    tiroir.classList.remove("ouvert");
    bouton.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
    minuteur = setTimeout(function () {
      tiroir.hidden = true;
      fond.hidden = true;
    }, 340);
    if (rendreFocus !== false) bouton.focus();
  }

  bouton.addEventListener("click", function () {
    if (ouvert) fermer(); else ouvrir();
  });
  fermerBtn.addEventListener("click", function () { fermer(); });
  fond.addEventListener("click", function () { fermer(); });

  /* Entrées qui ouvrent un panneau (salles, personnages, jeux) :
     on referme le tiroir et on rend le focus au bouton burger
     AVANT que app.js / personnages.js ne mémorisent le focus,
     pour que la fermeture du panneau revienne sur le burger.
     Phase de capture : ce gestionnaire passe en premier. */
  ["bouton-menu-salles", "bouton-menu-personnages", "bouton-menu-jeux"]
    .forEach(function (id) {
      var entree = document.getElementById(id);
      if (!entree) return;
      entree.addEventListener("click", function () {
        fermer(false);
        bouton.focus();
      }, true);
    });

  /* Choix de langue FR / EN : le bouton drapeau (js/langue.js,
     installé dans l'emplacement du tiroir) fait la bascule. */
  var langueActuelle = "fr";
  try {
    if (localStorage.getItem("mes-mondes-langue") === "en") langueActuelle = "en";
  } catch (e) {}
  tiroir.querySelectorAll("[data-langue-choix]").forEach(function (chip) {
    var actif = chip.getAttribute("data-langue-choix") === langueActuelle;
    chip.classList.toggle("est-actif", actif);
    chip.setAttribute("aria-pressed", actif ? "true" : "false");
    chip.addEventListener("click", function () {
      if (chip.getAttribute("data-langue-choix") === langueActuelle) return;
      var drapeau = document.getElementById("bouton-langue");
      if (drapeau) drapeau.click();
    });
  });

  document.addEventListener("keydown", function (evenement) {
    if (!ouvert) return;
    if (evenement.key === "Escape") fermer();
    if (evenement.key === "Tab") {
      var focusables = tiroir.querySelectorAll("button, a[href]");
      var visibles = Array.prototype.filter.call(focusables, function (el) {
        return el.offsetParent !== null;
      });
      if (visibles.length) {
        var premier = visibles[0], dernier = visibles[visibles.length - 1];
        if (evenement.shiftKey && document.activeElement === premier) {
          evenement.preventDefault(); dernier.focus();
        } else if (!evenement.shiftKey && document.activeElement === dernier) {
          evenement.preventDefault(); premier.focus();
        }
      }
    }
  });
})();
