-- ============================================================
-- Mes Mondes — compte pseudo + PIN et sauvegardes (Cloudflare D1)
-- À coller dans la console SQL de la base D1 « mes-mondes-comptes »
-- (voir le guide pas à pas dans PATCH.txt). Sans danger si relancé.
-- ============================================================

CREATE TABLE IF NOT EXISTS comptes (
  id       INTEGER PRIMARY KEY AUTOINCREMENT,
  pseudo   TEXT NOT NULL UNIQUE COLLATE NOCASE,
  pin_hash TEXT NOT NULL,
  pin_sel  TEXT NOT NULL,
  cree_le  TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS sessions (
  jeton_hash TEXT PRIMARY KEY,
  compte_id  INTEGER NOT NULL REFERENCES comptes(id) ON DELETE CASCADE,
  expire_le  TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS sauvegardes (
  compte_id INTEGER NOT NULL REFERENCES comptes(id) ON DELETE CASCADE,
  cle       TEXT NOT NULL,
  valeur    TEXT NOT NULL,
  maj_le    TEXT NOT NULL,
  PRIMARY KEY (compte_id, cle)
);

CREATE INDEX IF NOT EXISTS idx_sessions_compte ON sessions (compte_id);
