/* ============================================================
   Compte Mes Mondes — pseudo + code PIN seulement.
   Sauvegardes liées au compte : histoire (progression + fins),
   scores du quiz, meilleur score du donjon, marque-page du
   grimoire et langue. Fusion sans perte avec le localStorage
   existant : fins réunies, scores réunis, maximums gardés.
   Si la base D1 n'est pas encore branchée (ou hors ligne),
   repli local : le compte vit dans ce navigateur, rien ne casse,
   et la synchro prendra le relais quand la base répondra.
   ============================================================ */
(function () {
  "use strict";

  var CLES = [
    "mes-mondes-histoire-serveur-v1",
    "chevalier-dore-histoire-v1",
    "chevalier-dore-fins-v1",
    "mes-mondes-quiz-scores-v1",
    "mes-mondes-grimoire-page",
    "mes-mondes-langue",
    "mes-mondes-donjon-meilleur-v1",
    "mes-mondes-mine-gribouille-v1"
  ];
  var CLE_SESSION = "mes-mondes-compte-session-v1";
  var CLE_LOCAUX = "mes-mondes-comptes-locaux-v1";
  var setItemOrigine = Storage.prototype.setItem;

  function lireBrut(cle) {
    try { return localStorage.getItem(cle); } catch (e) { return null; }
  }
  function ecrireBrut(cle, valeur) {
    try { setItemOrigine.call(localStorage, cle, valeur); } catch (e) {}
  }
  function parse(brut, defaut) {
    if (brut == null) return defaut;
    try { var v = JSON.parse(brut); return v == null ? defaut : v; }
    catch (e) { return defaut; }
  }
  function session() { return parse(lireBrut(CLE_SESSION), null); }
  function poserSession(s) {
    if (s) ecrireBrut(CLE_SESSION, JSON.stringify(s));
    else { try { localStorage.removeItem(CLE_SESSION); } catch (e) {} }
    majEtiquettes();
  }

  /* ---------- Collecte / application / fusion ---------- */
  function collecter() {
    var out = {};
    CLES.forEach(function (cle) {
      var v = lireBrut(cle);
      if (v != null) out[cle] = v;
    });
    return out;
  }
  function appliquer(sauvegardes) {
    if (!sauvegardes) return;
    CLES.forEach(function (cle) {
      if (typeof sauvegardes[cle] === "string") ecrireBrut(cle, sauvegardes[cle]);
    });
  }
  function union(a, b) {
    var out = [];
    (a || []).concat(b || []).forEach(function (x) {
      if (out.indexOf(x) < 0) out.push(x);
    });
    return out;
  }
  function fusionner(local, distant) {
    local = local || {}; distant = distant || {};
    var out = {};
    CLES.forEach(function (cle) {
      var l = local[cle], d = distant[cle];
      if (l == null) { if (d != null) out[cle] = d; return; }
      if (d == null) { out[cle] = l; return; }
      if (l === d) { out[cle] = l; return; }
      if (cle === "mes-mondes-histoire-serveur-v1") {
        var a = parse(l, {}), b = parse(d, {});
        var recent = String(a.updatedAt || "") >= String(b.updatedAt || "") ? a : b;
        out[cle] = JSON.stringify({
          progress: recent.progress || a.progress || b.progress || null,
          endings: union(a.endings, b.endings),
          updatedAt: recent.updatedAt || null
        });
      } else if (cle === "chevalier-dore-fins-v1") {
        out[cle] = JSON.stringify(union(parse(l, []), parse(d, [])));
      } else if (cle === "mes-mondes-quiz-scores-v1") {
        var vus = {}, scores = [];
        parse(l, []).concat(parse(d, [])).forEach(function (s) {
          var sig = [s.mode, s.score, s.correct, s.total, s.created_at].join("|");
          if (!vus[sig]) { vus[sig] = 1; scores.push(s); }
        });
        scores.sort(function (x, y) {
          return String(x.created_at || "") < String(y.created_at || "") ? -1 : 1;
        });
        out[cle] = JSON.stringify(scores.slice(-200));
      } else if (cle === "mes-mondes-grimoire-page" || cle === "mes-mondes-donjon-meilleur-v1") {
        out[cle] = String(Math.max(parseInt(l, 10) || 0, parseInt(d, 10) || 0));
      } else if (cle === "mes-mondes-mine-gribouille-v1") {
        /* Mine de Gribouille : fusion sans perte — exemplaires au
           maximum par pierre, compteurs au maximum, souvenirs et
           articles réunis, le reste vient de la partie la plus avancée. */
        var ma = parse(l, {}), mb = parse(d, {});
        var avance = (ma.totalOpened || 0) >= (mb.totalOpened || 0) ? ma : mb;
        var fusionMine = {};
        for (var km in avance) fusionMine[km] = avance[km];
        fusionMine.counts = {};
        [ma.counts || {}, mb.counts || {}].forEach(function (c) {
          for (var id in c) fusionMine.counts[id] = Math.max(fusionMine.counts[id] || 0, c[id] || 0);
        });
        ["totalOpened","totalCailloux","eclats","caillouxStock","biscuitsGiven","tradesCount","lien"]
          .forEach(function (champ) {
            fusionMine[champ] = Math.max(ma[champ] || 0, mb[champ] || 0);
          });
        fusionMine.memoriesRead = union(ma.memoriesRead, mb.memoriesRead);
        fusionMine.ownedItems = union(ma.ownedItems, mb.ownedItems);
        fusionMine.introSeen = !!(ma.introSeen || mb.introSeen);
        fusionMine.lanternsOn = !!(ma.lanternsOn || mb.lanternsOn);
        out[cle] = JSON.stringify(fusionMine);
      } else if (cle === "mes-mondes-langue") {
        out[cle] = l; /* la langue de cet appareil gagne */
      } else {
        out[cle] = l.length >= d.length ? l : d;
      }
    });
    return out;
  }

  /* ---------- API + repli local ---------- */
  function api(action, corps) {
    corps = corps || {}; corps.action = action;
    return fetch("/api/compte", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(corps)
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (data) {
        data.__statut = r.status;
        return data;
      });
    });
  }
  function sha256(texte) {
    return crypto.subtle.digest("SHA-256", new TextEncoder().encode(texte))
      .then(function (buf) {
        return Array.prototype.map.call(new Uint8Array(buf), function (b) {
          return b.toString(16).padStart(2, "0");
        }).join("");
      });
  }
  function compteLocal(pseudo, pin, inscription) {
    var registre = parse(lireBrut(CLE_LOCAUX), {});
    var cle = pseudo.toLowerCase();
    if (inscription) {
      if (registre[cle]) return Promise.resolve({ erreur: "pseudo-pris" });
      var sel = Math.random().toString(36).slice(2) + Date.now().toString(36);
      return sha256(sel + ":" + pin).then(function (hash) {
        registre[cle] = { pseudo: pseudo, sel: sel, hash: hash };
        ecrireBrut(CLE_LOCAUX, JSON.stringify(registre));
        poserSession({ pseudo: pseudo, local: true });
        return { ok: true, pseudo: pseudo, local: true };
      });
    }
    var compte = registre[cle];
    if (!compte) return Promise.resolve({ erreur: "identifiants-invalides" });
    return sha256(compte.sel + ":" + pin).then(function (hash) {
      if (hash !== compte.hash) return { erreur: "identifiants-invalides" };
      poserSession({ pseudo: compte.pseudo, local: true });
      return { ok: true, pseudo: compte.pseudo, local: true };
    });
  }
  function valider(pseudo, pin) {
    if (!/^[\p{L}\p{N} _.\-']{3,24}$/u.test(pseudo)) return "pseudo-invalide";
    if (!/^\d{4,8}$/.test(pin)) return "pin-invalide";
    return null;
  }
  function authentifier(pseudo, pin, inscription) {
    pseudo = String(pseudo || "").trim(); pin = String(pin || "");
    var erreur = valider(pseudo, pin);
    if (erreur) return Promise.resolve({ erreur: erreur });
    var corps = { pseudo: pseudo, pin: pin };
    if (inscription) corps.sauvegardes = collecter();
    return api(inscription ? "inscription" : "connexion", corps)
      .then(function (data) {
        if (data.__statut === 503 || data.__statut === 404)
          return compteLocal(pseudo, pin, inscription);
        if (!data.ok) return data;
        var fusion = fusionner(collecter(), data.sauvegardes);
        appliquer(fusion);
        poserSession({ pseudo: data.pseudo, jeton: data.jeton });
        return api("synchro", { jeton: data.jeton, sauvegardes: fusion })
          .then(function () { return { ok: true, pseudo: data.pseudo }; })
          .catch(function () { return { ok: true, pseudo: data.pseudo }; });
      })
      .catch(function () { return compteLocal(pseudo, pin, inscription); });
  }
  function synchroniser() {
    var s = session();
    if (!s || !s.jeton) return Promise.resolve({ local: true });
    return api("etat", { jeton: s.jeton }).then(function (data) {
      if (data.__statut === 401) { poserSession(null); return { erreur: "session-invalide" }; }
      if (!data.ok) return { local: true };
      var fusion = fusionner(collecter(), data.sauvegardes);
      appliquer(fusion);
      majEtiquettes();
      return api("synchro", { jeton: s.jeton, sauvegardes: fusion })
        .then(function () { return { ok: true }; })
        .catch(function () { return { ok: true }; });
    }).catch(function () { return { local: true }; });
  }
  function pousser() {
    var s = session();
    if (!s || !s.jeton) return;
    try {
      fetch("/api/compte", {
        method: "POST", keepalive: true,
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ action: "synchro", jeton: s.jeton, sauvegardes: collecter() })
      }).catch(function () {});
    } catch (e) {}
  }
  var minuteur = null;
  Storage.prototype.setItem = function (cle, valeur) {
    setItemOrigine.call(this, cle, valeur);
    if (CLES.indexOf(cle) >= 0 && session() && session().jeton) {
      clearTimeout(minuteur);
      minuteur = setTimeout(pousser, 1500);
    }
  };
  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "hidden") pousser();
  });

  /* ---------- Étiquettes (tiroir, bibliothèque) ---------- */
  function resume() {
    var histoire = parse(lireBrut("mes-mondes-histoire-serveur-v1"), {});
    var fins = union(histoire.endings, parse(lireBrut("chevalier-dore-fins-v1"), []));
    var scores = parse(lireBrut("mes-mondes-quiz-scores-v1"), []);
    var meilleurQuiz = scores.reduce(function (m, s) {
      return Math.max(m, s.score || 0);
    }, 0);
    return {
      progression: !!(histoire.progress),
      fins: fins.length,
      quiz: meilleurQuiz,
      donjon: parseInt(lireBrut("mes-mondes-donjon-meilleur-v1"), 10) || 0,
      grimoire: parseInt(lireBrut("mes-mondes-grimoire-page"), 10) || 0,
      mine: Object.keys(parse(lireBrut("mes-mondes-mine-gribouille-v1"), {}).counts || {})
        .filter(function (id) {
          return (parse(lireBrut("mes-mondes-mine-gribouille-v1"), {}).counts || {})[id] > 0;
        }).length,
      langue: lireBrut("mes-mondes-langue") === "en" ? "en" : "fr"
    };
  }
  function majEtiquettes() {
    var s = session();
    var sous = document.getElementById("tiroir-compte-sous");
    if (sous) sous.textContent = s
      ? s.pseudo + " · sauvegardes liées"
      : "Pseudo + PIN · sauvegardes";
    var compteur = document.querySelector("[data-fins-compteur]");
    if (compteur) compteur.textContent = "Jouable · fins " + resume().fins + "/4";
  }

  /* ---------- Page Mon compte ---------- */
  var MESSAGES = {
    "pseudo-invalide": "Choisis un pseudo de 3 à 24 caractères (lettres, chiffres, espaces).",
    "pin-invalide": "Le code PIN doit contenir de 4 à 8 chiffres.",
    "pseudo-pris": "Ce pseudo est déjà pris, essaie-en un autre.",
    "identifiants-invalides": "Pseudo ou code PIN incorrect.",
    "session-invalide": "Ta session a expiré, reconnecte-toi.",
    "serveur": "Le musée a un petit souci, réessaie dans un instant."
  };
  function initPageCompte() {
    var form = document.getElementById("compte-formulaire");
    if (!form) return;
    var pseudoEl = document.getElementById("compte-pseudo");
    var pinEl = document.getElementById("compte-pin");
    var message = document.getElementById("compte-message");
    var zoneConnecte = document.getElementById("compte-connecte");
    var zoneInvite = document.getElementById("compte-invite");

    function afficher() {
      var s = session(), r = resume();
      zoneInvite.hidden = !!s;
      zoneConnecte.hidden = !s;
      if (s) {
        document.getElementById("compte-bonjour").textContent = "Bonjour, " + s.pseudo;
        document.getElementById("compte-mode").textContent = s.local
          ? "Compte local sur cet appareil, en attendant le branchement de la base du musée."
          : "Compte du musée : tes sauvegardes te suivent sur téléphone et PC.";
        document.getElementById("sauv-histoire").textContent = r.progression
          ? "Partie en cours · fins " + r.fins + "/4"
          : "Pas encore commencée · fins " + r.fins + "/4";
        document.getElementById("sauv-quiz").textContent = r.quiz
          ? "Meilleur score : " + r.quiz : "Aucune manche jouée";
        document.getElementById("sauv-donjon").textContent = r.donjon
          ? "Meilleur score : " + r.donjon : "Aucune partie jouée";
        document.getElementById("sauv-mine").textContent = r.mine
          ? "Collection : " + r.mine + "/220 pierres" : "Pas encore descendu dans la mine";
        document.getElementById("sauv-grimoire").textContent = r.grimoire
          ? "Marque-page : page " + (r.grimoire + 1) : "Pas encore ouvert";
        document.getElementById("sauv-langue").textContent =
          r.langue === "en" ? "English" : "Français";
      }
      majEtiquettes();
    }
    function traiter(inscription) {
      message.textContent = "";
      authentifier(pseudoEl.value, pinEl.value, inscription).then(function (data) {
        if (data.ok) { pinEl.value = ""; afficher(); }
        else message.textContent = MESSAGES[data.erreur] || MESSAGES.serveur;
      });
    }
    form.addEventListener("submit", function (e) {
      e.preventDefault(); traiter(false);
    });
    document.getElementById("compte-creer").addEventListener("click", function () {
      traiter(true);
    });
    document.getElementById("compte-deconnexion").addEventListener("click", function () {
      var s = session();
      if (s && s.jeton) api("deconnexion", { jeton: s.jeton }).catch(function () {});
      poserSession(null);
      afficher();
    });
    document.getElementById("compte-synchro").addEventListener("click", function () {
      synchroniser().then(afficher);
    });
    afficher();
    synchroniser().then(afficher);
  }

  window.MesMondesCompte = {
    session: session, collecter: collecter, fusionner: fusionner,
    appliquer: appliquer, synchroniser: synchroniser, resume: resume,
    inscription: function (p, pin) { return authentifier(p, pin, true); },
    connexion: function (p, pin) { return authentifier(p, pin, false); }
  };

  function demarrer() {
    majEtiquettes();
    initPageCompte();
    if (session() && session().jeton) synchroniser();
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", demarrer);
  else demarrer();
})();
