# Mettre « ProfQuentin — Mes mondes » en ligne

Guide pas à pas, **une action à la fois**, comme pour tes autres sites.
Bonne nouvelle : ce site est 100 % statique. **Aucune base de données,
aucun SQL, aucun secret à configurer.** Juste GitHub + Cloudflare Pages.

À la fin, ton musée aura une adresse du type
`profquentin-mes-mondes.pages.dev` (si le nom est libre).

---

## Étape 1 — Créer le dépôt GitHub

1. Va sur **github.com** et connecte-toi à ton compte **ProfQuentin**.
2. Clique sur le **+** en haut à droite, puis **New repository**.
3. Dans **Repository name**, écris exactement :

   ```
   profquentin-mes-mondes
   ```

4. Laisse **Public** coché. Ne coche **rien d'autre** (pas de README,
   pas de .gitignore, pas de licence : le dossier contient déjà tout).
5. Clique sur **Create repository**. GitHub affiche une page avec des
   instructions : tu peux la laisser ouverte, on passe à GitHub Desktop.

## Étape 2 — Cloner le dépôt avec GitHub Desktop

1. Ouvre **GitHub Desktop**.
2. Menu **File → Clone repository…**
3. Dans l'onglet **GitHub.com**, choisis **ProfQuentin/profquentin-mes-mondes**.
4. Vérifie l'endroit où il sera rangé sur ton Mac (le **Local path**),
   puis clique sur **Clone**.
5. GitHub Desktop affiche le dépôt vide : c'est normal, on va le remplir.

## Étape 3 — Copier les fichiers du site

1. Ouvre le dossier **profquentin-mes-mondes-cloudflare** que John t'a donné
   (celui qui contient `public`, `wrangler.toml`, `README.md`…).
2. Sélectionne **tout son contenu** (Cmd + A) et copie-le (Cmd + C).
3. Ouvre le dossier cloné à l'étape 2 (dans GitHub Desktop :
   menu **Repository → Show in Finder**).
4. Colle (Cmd + V). Tu dois voir arriver : `public`, `wrangler.toml`,
   `README.md`, `GUIDE-MISE-EN-LIGNE.md`.
   ⚠️ On copie le **contenu** du dossier, pas le dossier lui-même :
   à la racine du dépôt, on doit voir directement `public` et `wrangler.toml`.

## Étape 4 — Commit et Push

1. Retourne dans **GitHub Desktop** : la liste des fichiers ajoutés s'affiche.
2. En bas à gauche, dans **Summary**, écris exactement :

   ```
   Mise en ligne de ProfQuentin — Mes mondes
   ```

3. Clique sur **Commit to main**.
4. Clique ensuite sur **Push origin** (en haut). Attends la fin de l'envoi.
5. Vérifie sur github.com, dans ton dépôt : tu dois voir le dossier
   `public` et le fichier `wrangler.toml`.

## Étape 5 — Créer le projet Cloudflare Pages

1. Va sur **dash.cloudflare.com** et connecte-toi.
2. Dans le menu de gauche : **Workers & Pages**.
3. Clique sur **Create**, puis choisis l'onglet **Pages**
   (l'ancien parcours Pages, comme pour Subnautica — pas Workers).
4. Clique sur **Connect to Git**, autorise GitHub si demandé, puis choisis
   le dépôt **ProfQuentin/profquentin-mes-mondes**. Clique sur
   **Begin setup**.
5. Remplis exactement :
   - **Project name** : `profquentin-mes-mondes`
   - **Production branch** : `main`
   - **Framework preset** : `None`
   - **Build command** : *(laisser vide)*
   - **Build output directory** : `public`
6. Clique sur **Save and Deploy**. Cloudflare construit le site
   (quelques dizaines de secondes, aucun SQL à faire).
7. Quand c'est terminé, Cloudflare affiche l'adresse de ton musée,
   du type `https://profquentin-mes-mondes.pages.dev`.
   Si ce nom était déjà pris, Cloudflare ajoutera un petit suffixe
   (comme pour Subnautica) : c'est cette adresse-là qu'il faudra partager.

## Étape 6 — Vérifier le musée en ligne

Sur ton téléphone **et** ton ordinateur, ouvre l'adresse du site et contrôle :

- [ ] Le nom « ProfQuentin — Mes mondes » est bien centré en haut,
      avec le bouton **⋯** à gauche et **Discord** à droite.
- [ ] Le hall occupe toute la largeur, sans bandes noires sur les côtés.
- [ ] Les flèches gauche/droite font défiler les 4 affiches en boucle
      (Minecraft à gauche, Satisfactory au centre, Subnautica à droite,
      puis l'affiche « À VENIR » de la Salle 04), sans doublon derrière.
- [ ] Le bouton **⋯** ouvre « Toutes les salles » et la recherche
      retrouve un jeu quand tu tapes son nom (essaie « mine », « sub »…).
- [ ] « Entrer dans la salle » lance directement le bon site,
      dans un nouvel onglet. L'affiche « À VENIR » ne mène nulle part
      (bouton « Bientôt »).
- [ ] Le bouton Discord copie bien ton pseudo `tintin_001`.
- [ ] Rien ne déborde sur les côtés sur téléphone.

Si tout est bon : partage l'adresse à ta communauté, ton musée est ouvert. 🎉

---

## Plus tard : ajouter un nouveau jeu

1. Prépare le logo officiel du jeu et une image de fond de salle,
   mets-les dans `public/img/`.
2. Ouvre `public/js/salles.js` : copie un bloc de salle, colle-le à la fin
   de la liste, change les textes, le numéro, la couleur et l'adresse du site.
   (Le fichier explique tout en français, en haut.)
3. Dans GitHub Desktop : **Commit** (par exemple
   `Nouvelle salle : nom du jeu`) puis **Push origin**.
4. Cloudflare redéploie tout seul en 1 à 2 minutes. Rien d'autre à faire :
   le menu, la recherche et le carrousel connaissent déjà la nouvelle salle.

## En cas de souci

- **Page blanche ou ancienne version** : attends 1 minute, puis recharge
  la page. Sur téléphone, ferme et rouvre l'onglet.
- **Cloudflare ne trouve pas le site** : vérifie que le **Build output
  directory** vaut bien `public` et que `public` est à la racine du dépôt
  GitHub (pas dans un sous-dossier).
- **Un doute, un blocage** : envoie une capture d'écran à John, on regarde
  ensemble, une action à la fois.
