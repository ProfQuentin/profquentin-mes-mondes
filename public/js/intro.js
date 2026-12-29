/* Intro vidéo Mes Mondes : version large sur PC, verticale sur
   téléphone (choisie selon l'écran, une seule est chargée).
   Ne se rejoue pas pendant la session, bouton Passer toujours
   visible, son coupé au départ (règle iPhone) avec bouton son. */
(function () {
  "use strict";
  var CLE = "mes-mondes-intro-vue";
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

  var telephone = window.matchMedia("(max-width: 640px) and (orientation: portrait)").matches ||
                  window.innerHeight > window.innerWidth;
  video.poster = telephone ? "img/intro-telephone-poster.jpg" : "img/intro-pc-poster.jpg";
  video.src = telephone ? "video/intro-telephone.mp4" : "video/intro-pc.mp4";
  video.muted = true;

  var termine = false;
  function finir() {
    if (termine) return;
    termine = true;
    try { sessionStorage.setItem(CLE, "1"); } catch (e) {}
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

  boutonSon.addEventListener("click", function () {
    video.muted = !video.muted;
    boutonSon.textContent = video.muted ? "🔇 Son" : "🔊 Son";
    boutonSon.setAttribute("aria-pressed", video.muted ? "false" : "true");
    if (!video.muted) video.play().catch(function () {});
  });

  var promesse = video.play();
  if (promesse && promesse.catch) {
    promesse.catch(function () {
      // Autoplay refusé : on montre le poster avec un bouton lecture.
      boutonPasser.textContent = "Entrer dans le musée ›";
    });
  }
})();
