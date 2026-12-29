/* L'explorateur en vidéo : l'animation fidèle à la photo de Quentin,
   en boucle muette dans une arche laiton. Repli sur sa photo si la
   vidéo est bloquée, et image fixe si mouvement réduit. Les gestes
   CSS restent synchronisés aux dialogues de mascotte.js. */
(function () {
  "use strict";

  var mouvementReduit = window.matchMedia("(prefers-reduced-motion: reduce)");
  function mouvementReduitRef() { return mouvementReduit.matches; }
  var personnage = document.getElementById("mascotte-personnage");
  var boite = document.getElementById("mascotte");
  var video = document.getElementById("mascotte-video");
  var webp = document.getElementById("mascotte-webp");
  /* WebM alpha : Chrome/Firefox/Edge. Safari/iPhone : WebP animé alpha.
     Sinon la photo détourée animée reste le repli. */
  var estSafari = /Safari/.test(navigator.userAgent) &&
    !/Chrome|Chromium|CriOS|FxiOS|EdgiOS/.test(navigator.userAgent);
  var webmAlphaOk = !!(video && video.canPlayType &&
    video.canPlayType('video/webm; codecs="vp9"') && !estSafari);
  var utiliserWebp = !webmAlphaOk && !!webp && !mouvementReduitRef();
  if (!personnage || !boite) return;

  var mouvementReduit = window.matchMedia("(prefers-reduced-motion: reduce)");
  function mouvementReduitRef() { return mouvementReduit.matches; }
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

  /* ---------- Vidéo en boucle ---------- */
  var videoEnLecture = false;

  function essayerLecture() {
    if (mouvementReduit.matches || !visible()) return;
    if (utiliserWebp) {
      if (!webp.getAttribute("src")) {
        webp.addEventListener("load", function () {
          personnage.classList.add("webp-lue"); videoEnLecture = true;
        }, { once: true });
        webp.addEventListener("error", function () { utiliserWebp = false; }, { once: true });
        webp.src = "img/explorateur-transparent.webp";
      } else {
        personnage.classList.add("webp-lue"); videoEnLecture = true;
      }
      return;
    }
    if (!video || !webmAlphaOk) return;
    var promesse = video.play();
    if (promesse && typeof promesse.catch === "function") {
      promesse.catch(function () {
        // Autoplay bloqué : la photo reste affichée, on réessaiera
        // au premier geste du visiteur.
        personnage.classList.remove("video-lue");
      });
    }
  }

  function pauseVideo() {
    if (video && !video.paused) video.pause();
    if (utiliserWebp) { personnage.classList.remove("webp-lue"); videoEnLecture = false; }
  }

  if (video) {
    video.muted = true;
    video.addEventListener("playing", function () {
      videoEnLecture = true;
      personnage.classList.add("video-lue");
    });
    video.addEventListener("pause", function () { videoEnLecture = false; });
    video.addEventListener("error", function () {
      personnage.classList.remove("video-lue");
    }, true);
    // Fondu doux au raccord de boucle (la vidéo a déjà un fondu
    // d'entrée/sortie encodé, ceci l'adoucit encore).
    video.addEventListener("timeupdate", function () {
      if (!video.duration) return;
      var reste = video.duration - video.currentTime;
      var opacite = Math.min(1, video.currentTime / 0.6, reste / 0.6);
      video.style.opacity = personnage.classList.contains("video-lue")
        ? String(Math.max(0.15, opacite)) : "";
    });
    if (mouvementReduit.matches) {
      video.removeAttribute("autoplay");
      video.preload = "none";
    } else {
      // Démarrage différé : le hall et l'intro passent d'abord.
      setTimeout(essayerLecture, 900);
    }
    // Réessai au premier geste si l'autoplay a été refusé.
    ["pointerdown", "touchend", "click"].forEach(function (type) {
      document.addEventListener(type, function () {
        if (!videoEnLecture && visible()) essayerLecture();
      }, { passive: true });
    });
    // Pause quand l'explorateur est réduit, reprise quand il revient.
    if (typeof MutationObserver === "function") {
      new MutationObserver(function () {
        if (boite.hidden) pauseVideo(); else essayerLecture();
      }).observe(boite, { attributes: true, attributeFilter: ["hidden"] });
    }
  }

  /* ---------- Gestes du cadre, synchronisés aux dialogues ---------- */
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
    essayerLecture();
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
      pauseVideo();
    } else {
      programmer();
      essayerLecture();
    }
  });

  if (typeof mouvementReduit.addEventListener === "function") {
    mouvementReduit.addEventListener("change", function () {
      nettoyer();
      recentrer();
      if (mouvementReduit.matches) {
        pauseVideo();
        personnage.classList.remove("video-lue");
      } else {
        essayerLecture();
      }
      programmer();
    });
  }

  window.__explorateurHybride = {
    jouer: jouer,
    animations: ACTIONS.slice(),
    enCours: function () { return actionEnCours; },
    videoEnLecture: function () { return videoEnLecture; }
  };

  if (!mouvementReduit.matches) {
    setTimeout(function () { jouer("accueil"); }, 750);
    programmer();
  }
})();
