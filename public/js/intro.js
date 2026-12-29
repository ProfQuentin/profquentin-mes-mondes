/* Intro vidéo Mes Mondes : version large sur PC, verticale sur
   téléphone (choisie selon l'écran, une seule est chargée).
   Ne se rejoue pas pendant la session, bouton Passer toujours
   visible. Son ACTIVÉ par défaut : lecture démarrée avec son
   quand le navigateur l'autorise (PC). Si l'autoplay avec son
   est bloqué (Safari iPhone), l'intro démarre en muet avec une
   invitation « Toucher pour le son » : le premier tap active
   le son sans relancer la vidéo. Le choix son coupé de
   l'utilisateur (bouton Son de l'intro ou musique coupée) est
   mémorisé et respecté. */
(function () {
  "use strict";
  var CLE = "mes-mondes-intro-vue";
  var CLE_SON_INTRO = "mes-mondes-intro-son"; // localStorage : "on" / "off"
  var CLE_MUSIQUE = "mes-mondes-musique";     // choix musique de musique.js
  var overlay = document.getElementById("intro");
  if (!overlay) return;
  var video = document.getElementById("intro-video");
  var boutonPasser = document.getElementById("intro-passer");
  var boutonSon = document.getElementById("intro-son");

  var dejaVue = false;
  try { dejaVue = sessionStorage.getItem(CLE) === "1"; } catch (e) {}
  var mouvementReduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (dejaVue || mouvementReduit) {
    overlay.remove();
    document.documentElement.classList.remove("intro-active");
    return;
  }

  /* Son voulu ? Oui par défaut, sauf si l'utilisateur l'avait coupé
     (bouton Son de l'intro, ou musique d'ambiance coupée). */
  var sonVoulu = true;
  try {
    if (localStorage.getItem(CLE_SON_INTRO) === "off" ||
        localStorage.getItem(CLE_MUSIQUE) === "off") {
      sonVoulu = false;
    }
  } catch (e) {}

  var telephone = window.matchMedia("(max-width: 640px) and (orientation: portrait)").matches ||
                  window.innerHeight > window.innerWidth;
  video.poster = telephone ? "img/intro-telephone-poster.jpg" : "img/intro-pc-poster.jpg";
  video.src = telephone ? "video/intro-telephone.mp4" : "video/intro-pc.mp4";
  video.volume = 1;

  var termine = false;
  var sonBloque = false; // autoplay avec son refusé par le navigateur

  /* Le bouton reflète toujours l'état réel du son. */
  function majBoutonSon() {
    if (!video.muted) {
      boutonSon.textContent = "🔊 Son";
      boutonSon.setAttribute("aria-pressed", "true");
      boutonSon.setAttribute("aria-label", "Couper le son de la vidéo d'ouverture");
    } else if (sonBloque) {
      boutonSon.textContent = "🔇 Toucher pour le son";
      boutonSon.setAttribute("aria-pressed", "false");
      boutonSon.setAttribute("aria-label", "Activer le son de la vidéo d'ouverture");
    } else {
      boutonSon.textContent = "🔇 Son";
      boutonSon.setAttribute("aria-pressed", "false");
      boutonSon.setAttribute("aria-label", "Remettre le son de la vidéo d'ouverture");
    }
    boutonSon.dataset.etat = video.muted ? (sonBloque ? "bloque" : "muet") : "son";
  }

  function finir() {
    if (termine) return;
    termine = true;
    try { sessionStorage.setItem(CLE, "1"); } catch (e) {}
    /* On coupe le son de l'intro dès le fondu de sortie : la
       musique piano (musique.js) démarre à ce moment-là et les
       deux sons ne doivent jamais se superposer. */
    video.pause();
    overlay.classList.add("intro-fondu");
    setTimeout(function () {
      overlay.remove();
      document.documentElement.classList.remove("intro-active");
    }, 650);
  }

  boutonPasser.addEventListener("click", finir);
  video.addEventListener("ended", finir);
  video.addEventListener("error", finir);
  setTimeout(finir, 10000); // filet de sécurité si la vidéo coince

  function activerSon() {
    sonBloque = false;
    video.muted = false;
    majBoutonSon();
    var promesse = video.play();
    if (promesse && promesse.catch) promesse.catch(function () {});
  }

  boutonSon.addEventListener("click", function (evenement) {
    evenement.stopPropagation();
    if (video.muted) {
      sonVoulu = true;
      try { localStorage.setItem(CLE_SON_INTRO, "on"); } catch (e) {}
      activerSon();
    } else {
      sonVoulu = false;
      sonBloque = false;
      video.muted = true;
      try { localStorage.setItem(CLE_SON_INTRO, "off"); } catch (e) {}
      majBoutonSon();
    }
  });

  /* Autoplay avec son bloqué : le premier tap n'importe où sur
     l'intro (sauf Passer) active le son, sans relancer la vidéo.
     Si l'utilisateur a coupé le son lui-même, on ne le rallume pas. */
  overlay.addEventListener("pointerdown", function (evenement) {
    if (termine || !sonBloque || !sonVoulu) return;
    if (evenement.target === boutonPasser) return;
    activerSon();
  });

  /* Démarrage : avec son si voulu, sinon en muet. */
  video.muted = !sonVoulu;
  majBoutonSon();
  var promesse = video.play();
  if (promesse && promesse.catch) {
    promesse.catch(function () {
      if (termine) return;
      if (sonVoulu && !video.muted) {
        /* Autoplay avec son refusé (Safari iPhone…) : on démarre
           en muet tout de suite — l'intro reste fluide — et le
           bouton invite à toucher pour le son. */
        sonBloque = true;
        video.muted = true;
        majBoutonSon();
        var repli = video.play();
        if (repli && repli.catch) {
          repli.catch(function () {
            if (!termine) boutonPasser.textContent = "Entrer dans le musée ›";
          });
        }
      } else {
        // Autoplay refusé même en muet : poster + bouton d'entrée.
        boutonPasser.textContent = "Entrer dans le musée ›";
      }
    });
  }
})();
