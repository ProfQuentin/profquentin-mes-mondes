/* Musique du musée : ambiance piano douce dans le hall, musique
   épique légère dans le jeu Chevalier Doré — une seule piste à la
   fois, jamais de superposition. Démarre en fondu après la vidéo
   d'intro (ou au premier tap si le navigateur bloque l'autoplay,
   règle iPhone), choix son/muet mémorisé et commun aux deux
   pistes, position conservée entre les pages de la session. */
(function () {
  "use strict";

  var CLE_CHOIX = "mes-mondes-musique";        // localStorage : "on" / "off"
  var surJeu = /jeu\.html$/.test(window.location.pathname);
  var CLE_POSITION = "mes-mondes-musique-pos" + (surJeu ? "-jeu" : "");
  var CLE_DEMARREE = "mes-mondes-musique-demarree";
  var PISTE = surJeu ? "audio/musique-chevalier.mp3" : "audio/ambiance-piano.mp3";
  var VOLUME_CIBLE = surJeu ? 0.2 : 0.32; // épique légère, bas volume
  var DUREE_FONDU = 2600;                  // fondu d'entrée / sortie (ms)

  var choix = "on";
  try { choix = localStorage.getItem(CLE_CHOIX) || "on"; } catch (e) {}
  var active = choix !== "off";

  var audio = new Audio(PISTE);
  audio.loop = true;
  audio.preload = "auto";
  audio.volume = 0;

  /* Reprendre où on en était dans la session (navigation interne) */
  var dejaDemarree = false;
  try {
    dejaDemarree = sessionStorage.getItem(CLE_DEMARREE) === "1";
    var pos = parseFloat(sessionStorage.getItem(CLE_POSITION) || "0");
    if (dejaDemarree && pos > 0) {
      audio.addEventListener("loadedmetadata", function () {
        if (audio.duration && isFinite(audio.duration)) {
          audio.currentTime = pos % audio.duration;
        }
      });
    }
  } catch (e) {}

  function memoriserPosition() {
    try {
      if (!audio.paused) {
        sessionStorage.setItem(CLE_POSITION, String(audio.currentTime));
        sessionStorage.setItem(CLE_DEMARREE, "1");
      }
    } catch (e) {}
  }
  setInterval(memoriserPosition, 2000);
  window.addEventListener("pagehide", memoriserPosition);

  /* ---------- Bouton son / muet, verre sombre assorti à l'en-tête ---------- */
  var style = document.createElement("style");
  style.textContent =
    ".bouton-musique{position:fixed;z-index:250;" +
    "left:max(14px,env(safe-area-inset-left));" +
    "bottom:max(14px,env(safe-area-inset-bottom));" +
    "width:48px;height:48px;border-radius:50%;cursor:pointer;" +
    "display:flex;align-items:center;justify-content:center;" +
    "color:#e6c98a;border:1px solid rgba(255,255,255,.25);touch-action:manipulation;" +
    "background:rgba(16,18,22,.55);" +
    "-webkit-backdrop-filter:blur(16px) saturate(1.25);" +
    "backdrop-filter:blur(16px) saturate(1.25);" +
    "box-shadow:0 10px 32px rgba(0,0,0,.35);" +
    "transition:background .2s,border-color .2s,transform .2s,opacity .2s}" +
    ".bouton-musique:hover{background:rgba(255,255,255,.14);border-color:rgba(230,201,138,.55)}" +
    ".bouton-musique:active{transform:translateY(1px)}" +
    ".bouton-musique.muet{opacity:.72}" +
    ".bouton-musique svg{display:block}";
  document.head.appendChild(style);

  var bouton = document.createElement("button");
  bouton.type = "button";
  bouton.className = "bouton-musique";
  document.body.appendChild(bouton);

  function majBouton() {
    bouton.innerHTML = active
      ? '<svg viewBox="0 0 24 24" width="21" height="21" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5H4Z" fill="currentColor" stroke="none"/><path d="M15.2 9.2a4 4 0 0 1 0 5.6M17.8 6.8a7.4 7.4 0 0 1 0 10.4"/></svg>'
      : '<svg viewBox="0 0 24 24" width="21" height="21" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5H4Z" fill="currentColor" stroke="none"/><path d="m15.5 9.5 5 5m0-5-5 5"/></svg>';
    bouton.classList.toggle("muet", !active);
    bouton.setAttribute("aria-pressed", active ? "true" : "false");
    bouton.setAttribute("aria-label",
      active ? "Couper la musique" : "Remettre la musique");
    bouton.title = active ? "Musique : couper" : "Musique : remettre";
    bouton.dataset.piste = surJeu ? "chevalier" : "piano";
  }
  majBouton();

  /* ---------- Fondu de volume ---------- */
  var fonduId = null;
  function fondreVers(cible, duree, apres) {
    if (fonduId) cancelAnimationFrame(fonduId);
    var depart = audio.volume;
    var debut = null;
    function pas(t) {
      if (!debut) debut = t;
      var p = Math.min(1, (t - debut) / duree);
      audio.volume = Math.max(0, Math.min(1, depart + (cible - depart) * p));
      if (p < 1) { fonduId = requestAnimationFrame(pas); }
      else { fonduId = null; if (apres) apres(); }
    }
    fonduId = requestAnimationFrame(pas);
  }

  var enLecture = false;
  var demarrageEnCours = false;
  function demarrer() {
    if (!active || demarrageEnCours) return;
    if (enLecture && !audio.paused) {
      fondreVers(VOLUME_CIBLE, 900);
      return;
    }
    demarrageEnCours = true;
    var promesse = audio.play();
    if (promesse && promesse.then) {
      promesse.then(function () {
        demarrageEnCours = false;
        enLecture = true;
        bouton.dataset.etat = "lecture";
        memoriserPosition();
        fondreVers(VOLUME_CIBLE, DUREE_FONDU);
      }).catch(function () {
        demarrageEnCours = false;
        enLecture = false;
        bouton.dataset.etat = "bloquee";
        /* Autoplay bloqué (iPhone, retour du jeu…) : on réessaie
           au prochain geste, sans limite — un pointerdown ne suffit
           pas toujours à Safari, le click/touchend qui suit oui. */
        armerPremierTap();
      });
    } else {
      demarrageEnCours = false;
      enLecture = true;
      fondreVers(VOLUME_CIBLE, DUREE_FONDU);
    }
  }

  function arreter() {
    fondreVers(0, 700, function () {
      audio.pause();
      enLecture = false;
      memoriserPosition();
    });
  }

  var tapArme = false;
  function armerPremierTap() {
    if (tapArme) return;
    tapArme = true;
    function auTap() {
      tapArme = false;
      document.removeEventListener("pointerdown", auTap, true);
      document.removeEventListener("touchend", auTap, true);
      document.removeEventListener("click", auTap, true);
      document.removeEventListener("keydown", auTap, true);
      demarrer();
    }
    document.addEventListener("pointerdown", auTap, true);
    document.addEventListener("touchend", auTap, true);
    document.addEventListener("click", auTap, true);
    document.addEventListener("keydown", auTap, true);
  }

  bouton.addEventListener("click", function () {
    active = !active;
    try { localStorage.setItem(CLE_CHOIX, active ? "on" : "off"); } catch (e) {}
    majBouton();
    if (active) { demarrer(); } else { arreter(); }
  });

  /* Retour dans le hall (navigation ou bfcache) : reprise en fondu */
  window.addEventListener("pageshow", function () {
    if (active && dejaDemarree) demarrer();
  });
  audio.addEventListener("pause", function () {
    if (!document.hidden && active && enLecture) {
      /* Pause inattendue (navigation, jeu…) : on tente de repartir */
      enLecture = false;
      setTimeout(demarrer, 350);
    }
  });

  /* Pause quand l'onglet passe en arrière-plan, reprise au retour */
  var repriseAuto = false;
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) {
      if (enLecture && !audio.paused) {
        repriseAuto = true;
        memoriserPosition();
        audio.pause();
      }
    } else if (repriseAuto) {
      repriseAuto = false;
      if (active) demarrer();
    }
  });

  /* ---------- Démarrage : après l'intro si elle joue ---------- */
  if (!active) {
    /* Choix mémorisé : silence, le bouton permet de remettre. */
  } else if (document.documentElement.classList.contains("intro-active")) {
    /* On attend la fin de la vidéo (fondu de sortie ou retrait). */
    var intro = document.getElementById("intro");
    var lance = false;
    function apresIntro() {
      if (lance) return;
      lance = true;
      observateur.disconnect();
      demarrer();
    }
    var observateur = new MutationObserver(function () {
      if (!document.documentElement.classList.contains("intro-active") ||
          (intro && intro.classList.contains("intro-fondu"))) {
        apresIntro();
      }
    });
    observateur.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    if (intro) observateur.observe(intro, { attributes: true, attributeFilter: ["class"] });
    setTimeout(apresIntro, 12000); // filet de sécurité
  } else if (dejaDemarree) {
    /* Navigation interne : on reprend, sinon premier tap. */
    demarrer();
  } else {
    /* Pas d'intro (mouvement réduit, page légale…) :
       essai direct, sinon premier tap. */
    demarrer();
  }
})();
