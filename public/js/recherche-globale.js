/* ============================================================
   Recherche globale de l'en-tête — les 12 salles et les
   20 personnages, en direct, en français et en anglais.
   Un résultat salle ouverte mène directement au site ;
   une salle « Bientôt » amène son panneau au centre du hall ;
   un personnage ouvre sa fiche dans la galerie.
   Sur téléphone, la loupe déploie la barre sous l'en-tête.
   ============================================================ */
(function () {
  "use strict";

  var barre = document.getElementById("barre-nav");
  var bloc = document.getElementById("recherche-globale");
  var champ = document.getElementById("recherche-globale-input");
  var resultats = document.getElementById("recherche-globale-resultats");
  var effacer = document.getElementById("recherche-globale-effacer");
  var boutonMobile = document.getElementById("bouton-recherche-mobile");
  if (!barre || !bloc || !champ || !resultats) return;

  /* Alias anglais (et quelques synonymes) pour que la recherche
     trouve aussi bien « library » que « bibliothèque », dans les
     deux langues. Les textes traduits du dictionnaire s'ajoutent
     via window.__traduire quand l'anglais est actif. */
  var ALIAS = {
    minecraft: "library minecraft guide",
    satisfactory: "factory usine calculateur calculator",
    subnautica: "ocean mer plongee dive",
    quentin: "explorer explorateur guide",
    aurel: "golden knight chevalier dore hero heros",
    liane: "curator conservatrice keys cles grimoire",
    gribouille: "goblin gobelin biscuit",
    malachar: "black knight chevalier noir villain mechant",
    vera: "mechanic mecanicienne machines",
    plume: "librarian bibliothecaire grimoire book livre",
    naya: "diver plongeuse depths profondeurs",
    silas: "ghost hunter chasseur fantomes haunted",
    bram: "lumberjack bucheron forest foret",
    ilya: "survivor survivante island ile captain capitaine",
    vesper: "medium ghost fantome spirits esprits",
    nova: "sergeant sergent super earth terre stars etoiles",
    celeste: "paintress painter peintresse lumiere light",
    ruth: "survivor survivante guitar guitare city cite",
    pip: "robot scrapper ferrailleur",
    fourmi: "ant fourmi garden jardin security securite",
    terran: "miner mineur mines gems gemmes",
    horloger: "clockmaker horloger time temps clock horloge",
    "voix-du-coeur": "voice of the heart voix coeur spirit esprit"
  };

  function echapper(texte) {
    return String(texte == null ? "" : texte)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function normaliser(texte) {
    return String(texte || "").toLowerCase()
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/œ/g, "oe").replace(/æ/g, "ae");
  }
  function foin(brut, id) {
    var trad = window.__traduire ? window.__traduire(brut) : "";
    return normaliser(brut + " " + trad + " " + (ALIAS[id] || ""));
  }
  function correspond(foinTexte, mots) {
    return mots.every(function (mot) { return foinTexte.indexOf(mot) !== -1; });
  }
  function score(nom, q) {
    var n = normaliser(nom);
    if (n === q) return 0;
    if (n.indexOf(q) === 0) return 1;
    if (n.indexOf(q) !== -1) return 2;
    return 3;
  }

  var salles = (typeof SALLES !== "undefined" ? SALLES : []).map(function (s, i) {
    return { type: "salle", index: i, salle: s,
      foin: foin(s.nom + " " + s.jeu + " " + s.accroche + " salle room " + s.numero, s.id) };
  }).sort(function (a, b) {
    return String(a.salle.numero).localeCompare(String(b.salle.numero), "fr", { numeric: true });
  });
  var personnages = (typeof PERSONNAGES !== "undefined" ? PERSONNAGES : []).map(function (p) {
    return { type: "personnage", perso: p,
      foin: foin(p.nom + " " + p.titre + " " + p.role + " " + p.salle, p.id) };
  });

  var actif = -1;

  function fermerResultats() {
    resultats.hidden = true;
    champ.setAttribute("aria-expanded", "false");
    actif = -1;
  }

  function itemSalle(entree) {
    var s = entree.salle;
    var ouverte = !s.bientot && !!s.url;
    var contenu =
      '<span class="rg-vignette rg-vignette-salle"><img src="' + echapper(s.fond) + '" alt="" loading="lazy">' +
        '<span class="rg-numero">' + echapper(s.numero) + "</span></span>" +
      '<span class="rg-texte"><span class="rg-nom">' + echapper(s.nom) + "</span>" +
        '<span class="rg-detail">Salle ' + echapper(s.numero) + " · " +
          (ouverte ? echapper(s.accroche) : "Bientôt") + "</span></span>" +
      '<span class="rg-fleche" aria-hidden="true">›</span>';
    return ouverte
      ? '<a class="rg-item" href="' + echapper(s.url) + '" target="_blank" rel="noopener">' + contenu + "</a>"
      : '<button class="rg-item" type="button" data-rg-salle="' + entree.index + '">' + contenu + "</button>";
  }
  function itemPersonnage(entree) {
    var p = entree.perso;
    return '<button class="rg-item" type="button" data-rg-personnage="' + echapper(p.id) + '">' +
      '<span class="rg-vignette rg-vignette-perso"><img src="' + echapper(p.portrait) + '" alt="" loading="lazy"></span>' +
      '<span class="rg-texte"><span class="rg-nom">' + echapper(p.nom) + "</span>" +
        '<span class="rg-detail">' + echapper(p.titre) + " · " + echapper(p.salle) + "</span></span>" +
      '<span class="rg-fleche" aria-hidden="true">›</span></button>';
  }

  function chercher() {
    var q = normaliser(champ.value).trim();
    effacer.hidden = !champ.value;
    if (!q) { fermerResultats(); return; }
    var mots = q.split(/\s+/);
    var sallesTrouvees = salles.filter(function (e) { return correspond(e.foin, mots); })
      .sort(function (a, b) { return score(a.salle.nom, q) - score(b.salle.nom, q); })
      .slice(0, 5);
    var persosTrouves = personnages.filter(function (e) { return correspond(e.foin, mots); })
      .sort(function (a, b) { return score(a.perso.nom, q) - score(b.perso.nom, q); })
      .slice(0, 5);

    if (!sallesTrouvees.length && !persosTrouves.length) {
      resultats.innerHTML =
        '<p class="rg-vide">Aucun résultat pour cette recherche.<br>' +
        "Essaie un nom de jeu, une salle ou un personnage du musée.</p>";
    } else {
      resultats.innerHTML =
        (sallesTrouvees.length
          ? '<p class="rg-groupe">Salles</p>' + sallesTrouvees.map(itemSalle).join("") : "") +
        (persosTrouves.length
          ? '<p class="rg-groupe">Personnages</p>' + persosTrouves.map(itemPersonnage).join("") : "");
    }
    resultats.hidden = false;
    champ.setAttribute("aria-expanded", "true");
    actif = -1;
  }

  function ouvrirSalleBientot(index) {
    fermerResultats();
    fermerMobile();
    var points = document.querySelectorAll("#points .point");
    if (points[index]) points[index].click();
    var scene = document.querySelector(".scene");
    if (scene) scene.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function ouvrirPersonnage(id) {
    fermerResultats();
    fermerMobile();
    var bouton = document.getElementById("bouton-menu-personnages");
    var panneau = document.getElementById("panneau-personnages");
    if (!bouton || !panneau) return;
    if (panneau.hidden) bouton.click();
    /* Réinitialiser recherche et filtre de la galerie pour que
       la carte du personnage soit bien présente. */
    var recherche = document.getElementById("recherche-personnages");
    if (recherche && recherche.value) {
      recherche.value = "";
      recherche.dispatchEvent(new Event("input", { bubbles: true }));
    }
    var filtreTous = panneau.querySelector('[data-filtre-personnages="tous"]');
    if (filtreTous && !filtreTous.classList.contains("est-actif")) filtreTous.click();
    var carte = panneau.querySelector('[data-personnage="' + id + '"]');
    if (carte) carte.click();
  }

  resultats.addEventListener("click", function (e) {
    var salleBtn = e.target.closest("[data-rg-salle]");
    var persoBtn = e.target.closest("[data-rg-personnage]");
    if (salleBtn) ouvrirSalleBientot(Number(salleBtn.getAttribute("data-rg-salle")));
    else if (persoBtn) ouvrirPersonnage(persoBtn.getAttribute("data-rg-personnage"));
    else if (e.target.closest("a")) { fermerResultats(); fermerMobile(); }
  });

  champ.addEventListener("input", chercher);
  champ.addEventListener("focus", function () { if (champ.value.trim()) chercher(); });
  effacer.addEventListener("click", function () {
    champ.value = "";
    effacer.hidden = true;
    fermerResultats();
    champ.focus();
  });

  document.addEventListener("click", function (e) {
    if (!bloc.contains(e.target) && e.target !== boutonMobile &&
        !(boutonMobile && boutonMobile.contains(e.target))) fermerResultats();
  });

  champ.addEventListener("keydown", function (e) {
    var items = Array.prototype.slice.call(resultats.querySelectorAll(".rg-item"));
    if (e.key === "Escape") {
      if (!resultats.hidden) fermerResultats();
      else fermerMobile();
      champ.blur();
    } else if (e.key === "ArrowDown" && items.length) {
      e.preventDefault();
      actif = Math.min(actif + 1, items.length - 1);
    } else if (e.key === "ArrowUp" && items.length) {
      e.preventDefault();
      actif = Math.max(actif - 1, 0);
    } else if (e.key === "Enter" && items.length) {
      e.preventDefault();
      items[Math.max(actif, 0)].click();
      return;
    } else {
      return;
    }
    items.forEach(function (item, i) {
      item.classList.toggle("est-actif", i === actif);
      if (i === actif) item.scrollIntoView({ block: "nearest" });
    });
  });

  /* ---------- Téléphone : la loupe déploie la barre ---------- */
  function fermerMobile() {
    barre.classList.remove("recherche-ouverte");
    if (boutonMobile) boutonMobile.setAttribute("aria-expanded", "false");
  }
  if (boutonMobile) {
    boutonMobile.addEventListener("click", function () {
      var ouverte = barre.classList.toggle("recherche-ouverte");
      boutonMobile.setAttribute("aria-expanded", ouverte ? "true" : "false");
      if (ouverte) champ.focus();
      else fermerResultats();
    });
  }
})();
