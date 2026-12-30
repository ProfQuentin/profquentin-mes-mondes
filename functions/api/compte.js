/* ============================================================
   Compte Mes Mondes — pseudo + code PIN seulement.
   Pas de Discord, pas d'email. Cloudflare Pages Function + D1
   (binding « DB », voir PATCH.txt et schema.sql).
   Actions POST /api/compte {action, ...} :
     inscription {pseudo, pin, sauvegardes}
     connexion   {pseudo, pin}
     deconnexion {jeton}
     etat        {jeton}                 -> pseudo + sauvegardes
     synchro     {jeton, sauvegardes}    -> fusionne et renvoie tout
   Si la base D1 n'est pas encore branchée : 503 base-absente,
   le site bascule alors en compte local (rien ne casse).
   Le PIN n'est jamais stocké en clair : PBKDF2-SHA256 salé.
   Le jeton de session n'est stocké que haché (SHA-256).
   ============================================================ */

const CLES_AUTORISEES = new Set([
  "mes-mondes-histoire-serveur-v1",
  "chevalier-dore-histoire-v1",
  "chevalier-dore-fins-v1",
  "mes-mondes-quiz-scores-v1",
  "mes-mondes-grimoire-page",
  "mes-mondes-langue",
  "mes-mondes-donjon-meilleur-v1",
  "mes-mondes-mine-gribouille-v1",
]);
const TAILLE_MAX = 200000; // par sauvegarde, en caractères
const SESSION_JOURS = 180;

function reponse(data, statut = 200) {
  return new Response(JSON.stringify(data), {
    status: statut,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });
}
const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
const aleatoire = (n) => hex(crypto.getRandomValues(new Uint8Array(n)).buffer);

async function sha256(texte) {
  return hex(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(texte)));
}
async function hacherPin(pin, sel) {
  const cle = await crypto.subtle.importKey("raw", new TextEncoder().encode(pin), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", hash: "SHA-256", salt: new TextEncoder().encode(sel), iterations: 100000 },
    cle, 256);
  return hex(bits);
}
function egal(a, b) {
  if (!a || !b || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}
function pseudoValide(p) {
  return typeof p === "string" && /^[\p{L}\p{N} _.\-']{3,24}$/u.test(p.trim());
}
function pinValide(p) {
  return typeof p === "string" && /^\d{4,8}$/.test(p);
}
function sauvegardesPropres(obj) {
  const propres = {};
  if (!obj || typeof obj !== "object") return propres;
  for (const [cle, valeur] of Object.entries(obj)) {
    if (!CLES_AUTORISEES.has(cle) || typeof valeur !== "string") continue;
    if (valeur.length > TAILLE_MAX) continue;
    propres[cle] = valeur;
  }
  return propres;
}

async function creerSession(db, compteId) {
  const jeton = aleatoire(32);
  const expire = new Date(Date.now() + SESSION_JOURS * 864e5).toISOString();
  await db.prepare("INSERT INTO sessions (jeton_hash, compte_id, expire_le) VALUES (?1, ?2, ?3)")
    .bind(await sha256(jeton), compteId, expire).run();
  return jeton;
}
async function compteParJeton(db, jeton) {
  if (!jeton || typeof jeton !== "string") return null;
  const ligne = await db.prepare(
    "SELECT c.id, c.pseudo FROM sessions s JOIN comptes c ON c.id = s.compte_id " +
    "WHERE s.jeton_hash = ?1 AND s.expire_le > ?2")
    .bind(await sha256(jeton), new Date().toISOString()).first();
  return ligne || null;
}
async function lireSauvegardes(db, compteId) {
  const { results } = await db.prepare(
    "SELECT cle, valeur FROM sauvegardes WHERE compte_id = ?1").bind(compteId).all();
  const out = {};
  for (const r of results || []) out[r.cle] = r.valeur;
  return out;
}
async function ecrireSauvegardes(db, compteId, sauvegardes) {
  const maintenant = new Date().toISOString();
  const requetes = Object.entries(sauvegardes).map(([cle, valeur]) =>
    db.prepare(
      "INSERT INTO sauvegardes (compte_id, cle, valeur, maj_le) VALUES (?1, ?2, ?3, ?4) " +
      "ON CONFLICT(compte_id, cle) DO UPDATE SET valeur = excluded.valeur, maj_le = excluded.maj_le")
      .bind(compteId, cle, valeur, maintenant));
  if (requetes.length) await db.batch(requetes);
}

export async function onRequestPost({ request, env }) {
  if (!env || !env.DB) return reponse({ erreur: "base-absente" }, 503);
  const db = env.DB;
  let corps;
  try { corps = await request.json(); } catch { return reponse({ erreur: "requete-invalide" }, 400); }
  const action = corps.action;

  try {
    if (action === "inscription") {
      const pseudo = String(corps.pseudo || "").trim();
      if (!pseudoValide(pseudo)) return reponse({ erreur: "pseudo-invalide" }, 400);
      if (!pinValide(corps.pin)) return reponse({ erreur: "pin-invalide" }, 400);
      const existant = await db.prepare(
        "SELECT id FROM comptes WHERE pseudo = ?1 COLLATE NOCASE").bind(pseudo).first();
      if (existant) return reponse({ erreur: "pseudo-pris" }, 409);
      const sel = aleatoire(16);
      const hash = await hacherPin(corps.pin, sel);
      const ins = await db.prepare(
        "INSERT INTO comptes (pseudo, pin_hash, pin_sel, cree_le) VALUES (?1, ?2, ?3, ?4)")
        .bind(pseudo, hash, sel, new Date().toISOString()).run();
      const compteId = ins.meta.last_row_id;
      await ecrireSauvegardes(db, compteId, sauvegardesPropres(corps.sauvegardes));
      const jeton = await creerSession(db, compteId);
      return reponse({ ok: true, pseudo, jeton, sauvegardes: await lireSauvegardes(db, compteId) });
    }

    if (action === "connexion") {
      const pseudo = String(corps.pseudo || "").trim();
      if (!pseudoValide(pseudo) || !pinValide(corps.pin))
        return reponse({ erreur: "identifiants-invalides" }, 400);
      const compte = await db.prepare(
        "SELECT id, pseudo, pin_hash, pin_sel FROM comptes WHERE pseudo = ?1 COLLATE NOCASE")
        .bind(pseudo).first();
      // Même réponse si le pseudo n'existe pas ou si le PIN est faux.
      const hash = await hacherPin(corps.pin, compte ? compte.pin_sel : "sel-factice");
      if (!compte || !egal(hash, compte.pin_hash))
        return reponse({ erreur: "identifiants-invalides" }, 401);
      const jeton = await creerSession(db, compte.id);
      return reponse({ ok: true, pseudo: compte.pseudo, jeton, sauvegardes: await lireSauvegardes(db, compte.id) });
    }

    if (action === "deconnexion") {
      if (corps.jeton)
        await db.prepare("DELETE FROM sessions WHERE jeton_hash = ?1")
          .bind(await sha256(String(corps.jeton))).run();
      return reponse({ ok: true });
    }

    if (action === "etat" || action === "synchro") {
      const compte = await compteParJeton(db, corps.jeton);
      if (!compte) return reponse({ erreur: "session-invalide" }, 401);
      if (action === "synchro")
        await ecrireSauvegardes(db, compte.id, sauvegardesPropres(corps.sauvegardes));
      return reponse({ ok: true, pseudo: compte.pseudo, sauvegardes: await lireSauvegardes(db, compte.id) });
    }

    return reponse({ erreur: "action-inconnue" }, 400);
  } catch (e) {
    return reponse({ erreur: "serveur", detail: String(e && e.message || e) }, 500);
  }
}

export async function onRequestGet({ env }) {
  return reponse({ ok: true, base: !!(env && env.DB) });
}
