/* ============================================================
   Langue du musée — français / anglais
   Bouton octogone moitié drapeau français, moitié Union Jack,
   dans l'en-tête (ou en haut à droite dans les jeux).
   Un clic bascule FR/EN, le choix est mémorisé sur l'appareil.
   Français par défaut. En anglais, tous les textes visibles
   sont traduits via les dictionnaires js/i18n/dict-*.js
   (window.__I18N__), y compris les textes dessinés au canvas
   du jeu et les contenus ajoutés après coup (MutationObserver).
   Les sauvegardes ne sont jamais touchées.
   ============================================================ */
(function () {
  "use strict";

  var CLE = "mes-mondes-langue";
  var langue = "fr";
  try { if (localStorage.getItem(CLE) === "en") langue = "en"; } catch (e) {}
  window.__LANGUE__ = langue;

  /* Petit dictionnaire commun, présent sur toutes les pages */
  var commun = {
    "Mes Mondes": "My Worlds",
    "MES MONDES": "MY WORLDS",
    "Mes mondes": "My Worlds",
    "ProfQuentin — Mes mondes": "ProfQuentin — My Worlds",
    "ProfQuentin - Mes Mondes": "ProfQuentin - My Worlds",
    "‹ Retour au hall": "‹ Back to the hall",
    "Retour au hall": "Back to the hall",
    "Retour au musée": "Back to the museum",
    "Chevalier Doré": "The Golden Knight",
    "Le Cœur du Musée": "The Heart of the Museum",
    "Cœur du Musée": "Heart of the Museum",
    "La Bibliothèque": "The Library",
    "Bientôt": "Coming soon",
    "Jouer": "Play",
    "Jouer ›": "Play ›",
    "Menu du musée": "Museum menu",
    "Ouvrir le menu du musée": "Open the museum menu",
    "Fermer le menu": "Close the menu",
    "Mes Mondes, retour au hall": "My Worlds, back to the hall",
    "12 salles · recherche": "12 rooms · search",
    "20 personnages et leurs histoires": "20 characters and their stories",
    "La salle du Cœur et le grimoire": "The Heart room and the grimoire",
    "Chevalier Doré, Histoire, Quiz": "The Golden Knight, Story, Quiz",
    "Et la suite…": "And what's next…",
    "Les prochaines entrées viendront ici": "Future entries will go here",
    "Un musée, des mondes à visiter.": "One museum, worlds to visit.",
    "Contact Discord :": "Discord contact:",
    "Langue : français. Cliquer pour passer en anglais":
      "Language: English. Click to switch to French"
  };
  var dict = Object.assign({}, commun, window.__I18N__ || {});

  /* ---------- Automate de remplacement (plus longue clé d'abord) ---------- */
  var noeuds = [{ enfants: {}, lien: 0, sortie: null }];
  Object.keys(dict).forEach(function (cle) {
    if (!cle || cle === dict[cle]) return;
    var n = 0;
    for (var i = 0; i < cle.length; i++) {
      var c = cle[i];
      if (noeuds[n].enfants[c] == null) {
        noeuds[n].enfants[c] = noeuds.length;
        noeuds.push({ enfants: {}, lien: 0, sortie: null });
      }
      n = noeuds[n].enfants[c];
    }
    noeuds[n].sortie = { longueur: cle.length, valeur: dict[cle] };
  });
  (function construireLiens() {
    var file = [];
    Object.keys(noeuds[0].enfants).forEach(function (c) {
      var n = noeuds[0].enfants[c];
      noeuds[n].lien = 0; file.push(n);
    });
    while (file.length) {
      var r = file.shift();
      Object.keys(noeuds[r].enfants).forEach(function (c) {
        var n = noeuds[r].enfants[c], l = noeuds[r].lien;
        while (l && noeuds[l].enfants[c] == null) l = noeuds[l].lien;
        noeuds[n].lien = noeuds[l].enfants[c] != null ? noeuds[l].enfants[c] : 0;
        if (!noeuds[n].sortie && noeuds[noeuds[n].lien].sortie)
          noeuds[n].sortie = noeuds[noeuds[n].lien].sortie;
        file.push(n);
      });
    }
  })();

  var clesTriees = Object.keys(dict).sort();

  function traduire(texte) {
    if (langue !== "en" || !texte || typeof texte !== "string") return texte;
    var rogne = texte.trim();
    if (dict[rogne] != null)
      return texte.replace(rogne, dict[rogne]);
    /* Remplacement par sous-chaînes, plus longue correspondance,
       sans chevauchement, en un seul passage. */
    var correspondances = [], etat = 0, i, c;
    for (i = 0; i < texte.length; i++) {
      c = texte[i];
      while (etat && noeuds[etat].enfants[c] == null) etat = noeuds[etat].lien;
      etat = noeuds[etat].enfants[c] != null ? noeuds[etat].enfants[c] : 0;
      var s = noeuds[etat].sortie;
      if (s) correspondances.push({ debut: i - s.longueur + 1, fin: i + 1, valeur: s.valeur });
    }
    if (!correspondances.length) {
      /* Effet machine à écrire (dialogues des jeux) : le texte
         partiel est un préfixe d'une clé du dictionnaire ; on
         affiche le préfixe proportionnel de la traduction. */
      var t = texte.trim();
      if (t.length >= 12) {
        var lo = 0, hi = clesTriees.length;
        while (lo < hi) {
          var mid = (lo + hi) >> 1;
          if (clesTriees[mid] < t) lo = mid + 1; else hi = mid;
        }
        var cle = clesTriees[lo];
        if (cle && cle.length > t.length && cle.indexOf(t) === 0) {
          var trad = dict[cle];
          var n = Math.max(1, Math.round(trad.length * t.length / cle.length));
          return texte.replace(t, trad.slice(0, n));
        }
      }
      return texte;
    }
    correspondances.sort(function (a, b) {
      return a.debut - b.debut || (b.fin - b.debut) - (a.fin - a.debut);
    });
    var resultat = "", curseur = 0;
    correspondances.forEach(function (m) {
      if (m.debut < curseur) return;
      resultat += texte.slice(curseur, m.debut) + m.valeur;
      curseur = m.fin;
    });
    return resultat + texte.slice(curseur);
  }
  window.__traduire = traduire;

  /* ---------- Textes dessinés au canvas (jeu Chevalier Doré) ---------- */
  if (langue === "en" && window.CanvasRenderingContext2D) {
    ["fillText", "strokeText"].forEach(function (m) {
      var origine = CanvasRenderingContext2D.prototype[m];
      CanvasRenderingContext2D.prototype[m] = function (texte) {
        var args = Array.prototype.slice.call(arguments);
        args[0] = traduire(String(texte));
        return origine.apply(this, args);
      };
    });
    var mesurer = CanvasRenderingContext2D.prototype.measureText;
    CanvasRenderingContext2D.prototype.measureText = function (texte) {
      return mesurer.call(this, traduire(String(texte)));
    };
  }

  /* ---------- Bouton drapeau ---------- */
  function drapeauSVG() {
    var actifFR = langue === "fr";
    /* Moitié gauche : drapeau français. Moitié droite : Union Jack.
       La langue inactive est en sourdine, trait doré sous l'active. */
    return '<svg viewBox="0 0 44 44" width="44" height="44" aria-hidden="true" focusable="false">' +
      '<defs><clipPath id="langue-octogone"><polygon points="12,1.5 32,1.5 42.5,12 42.5,32 32,42.5 12,42.5 1.5,32 1.5,12"/></clipPath>' +
      '<clipPath id="langue-gauche"><rect x="0" y="0" width="22" height="44"/></clipPath>' +
      '<clipPath id="langue-droite"><rect x="22" y="0" width="22" height="44"/></clipPath></defs>' +
      '<g clip-path="url(#langue-octogone)">' +
      '<g clip-path="url(#langue-gauche)" opacity="' + (actifFR ? "1" : "0.45") + '">' +
      '<rect x="0" y="0" width="7.4" height="44" fill="#0055A4"/>' +
      '<rect x="7.4" y="0" width="7.3" height="44" fill="#ffffff"/>' +
      '<rect x="14.7" y="0" width="7.3" height="44" fill="#EF4135"/></g>' +
      '<g clip-path="url(#langue-droite)" opacity="' + (actifFR ? "0.45" : "1") + '">' +
      '<rect x="22" y="0" width="22" height="44" fill="#012169"/>' +
      '<path d="M22 0 L44 44 M44 0 L22 44" stroke="#ffffff" stroke-width="7"/>' +
      '<path d="M22 0 L44 44 M44 0 L22 44" stroke="#C8102E" stroke-width="2.6"/>' +
      '<path d="M33 0 V44 M22 22 H44" stroke="#ffffff" stroke-width="11"/>' +
      '<path d="M33 0 V44 M22 22 H44" stroke="#C8102E" stroke-width="6.4"/></g>' +
      '<rect x="21.4" y="0" width="1.2" height="44" fill="#c9a24d"/>' +
      '<rect x="' + (actifFR ? "4" : "26") + '" y="38.6" width="14" height="2.4" fill="#e9c979"/>' +
      '</g>' +
      '<polygon points="12,1.5 32,1.5 42.5,12 42.5,32 32,42.5 12,42.5 1.5,32 1.5,12" fill="none" stroke="#c9a24d" stroke-width="1.6"/>' +
      '</svg>';
  }

  function installerBouton() {
    if (document.getElementById("bouton-langue")) return;
    var style = document.createElement("style");
    style.textContent =
      "#bouton-langue{display:inline-flex;align-items:center;justify-content:center;" +
      "width:44px;height:44px;min-height:44px;padding:0;border:0;background:transparent;" +
      "cursor:pointer;touch-action:manipulation;flex:none}" +
      "#bouton-langue svg{width:44px;height:44px;display:block}" +
      "#bouton-langue:hover{filter:brightness(1.12)}" +
      "#bouton-langue:active{transform:translateY(1px)}" +
      "#bouton-langue.langue-flottant{position:fixed;z-index:1000;" +
      "top:max(10px,env(safe-area-inset-top,0px));" +
      "right:max(10px,env(safe-area-inset-right,0px));" +
      "filter:drop-shadow(0 4px 12px rgba(0,0,0,.55))}" +
      "@media (max-width:640px){#bouton-langue,#bouton-langue svg{width:42px;height:42px;min-height:42px}}" +
      "@media (max-width:430px){#bouton-langue,#bouton-langue svg{width:38px;height:38px;min-height:38px}}";
    document.head.appendChild(style);

    var bouton = document.createElement("button");
    bouton.id = "bouton-langue";
    bouton.type = "button";
    bouton.innerHTML = drapeauSVG();
    var libelle = langue === "fr"
      ? "Langue : français. Cliquer pour passer en anglais"
      : "Language: English. Click to switch to French";
    bouton.setAttribute("aria-label", libelle);
    bouton.title = libelle;
    bouton.addEventListener("click", function () {
      try { localStorage.setItem(CLE, langue === "fr" ? "en" : "fr"); } catch (e) {}
      location.reload();
    });

    var emplacement = document.getElementById("tiroir-langue-emplacement");
    var groupe = document.querySelector(".barre-nav-groupe-droite");
    if (emplacement) emplacement.appendChild(bouton);
    else if (groupe) groupe.appendChild(bouton);
    else {
      bouton.classList.add("langue-flottant");
      document.body.appendChild(bouton);
    }
  }

  /* ---------- Traduction du document ---------- */
  var attributs = ["title", "aria-label", "placeholder", "alt"];
  function traduireNoeud(racine) {
    if (!racine) return;
    if (racine.nodeType === 3) {
      var nouveau = traduire(racine.nodeValue);
      if (nouveau !== racine.nodeValue) racine.nodeValue = nouveau;
      return;
    }
    if (racine.nodeType !== 1) return;
    var balise = racine.tagName;
    if (balise === "SCRIPT" || balise === "STYLE" || balise === "TEXTAREA") return;
    attributs.forEach(function (a) {
      if (racine.hasAttribute && racine.hasAttribute(a)) {
        var v = racine.getAttribute(a), t = traduire(v);
        if (t !== v) racine.setAttribute(a, t);
      }
    });
    var marcheur = document.createTreeWalker(racine, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentNode && n.parentNode.tagName;
        return (p === "SCRIPT" || p === "STYLE" || p === "TEXTAREA")
          ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
      }
    });
    var textes = [], n;
    while ((n = marcheur.nextNode())) textes.push(n);
    textes.forEach(function (t) {
      var nouveau = traduire(t.nodeValue);
      if (nouveau !== t.nodeValue) t.nodeValue = nouveau;
    });
    racine.querySelectorAll("[title],[aria-label],[placeholder],[alt]").forEach(function (el) {
      attributs.forEach(function (a) {
        if (el.hasAttribute(a)) {
          var v = el.getAttribute(a), t = traduire(v);
          if (t !== v) el.setAttribute(a, t);
        }
      });
    });
  }

  function demarrer() {
    installerBouton();
    if (langue !== "en") return;
    document.documentElement.lang = "en";
    document.title = traduire(document.title);
    document.querySelectorAll('meta[name="description"],meta[property="og:description"],meta[property="og:title"]')
      .forEach(function (m) { m.setAttribute("content", traduire(m.getAttribute("content") || "")); });
    traduireNoeud(document.body);
    var observateur = new MutationObserver(function (mutations) {
      observateur.disconnect();
      mutations.forEach(function (m) {
        if (m.type === "characterData") traduireNoeud(m.target);
        m.addedNodes && m.addedNodes.forEach(traduireNoeud);
      });
      observateur.observe(document.body, {
        childList: true, subtree: true, characterData: true
      });
    });
    observateur.observe(document.body, {
      childList: true, subtree: true, characterData: true
    });
  }

  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", demarrer);
  else demarrer();
})();
