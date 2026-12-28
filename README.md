# ProfQuentin — Mes mondes

Le musée personnel de Quentin : un site-vitrine qui réunit tous ses sites de
jeux vidéo, présentés comme des salles d'un musée à explorer. Ce n'est pas un
jeu : c'est un site. Le premier écran est une seule scène de hall pleine
largeur (arches, verrière, dinosaure, vitrine rétro, borne d'arcade) avec un
carrousel d'affiches : flèches, points, balayage du doigt. Entrer dans une
salle ouvre directement le vrai site, dans un nouvel onglet. Le bouton
« ⋯ Salles » ouvre le panneau « Toutes les salles » avec recherche, pensé
pour 50 jeux. Une 4e affiche « À VENIR » (Salle 04) attend le prochain jeu.

Site **100 % statique** : aucun compte, aucune base de données, aucun SQL,
aucune API. Hébergement prévu : GitHub + Cloudflare Pages, comme les autres
sites de Quentin. Pour la mise en ligne pas à pas, voir
[`GUIDE-MISE-EN-LIGNE.md`](GUIDE-MISE-EN-LIGNE.md).

## Structure

```
profquentin-mes-mondes-cloudflare/
├── wrangler.toml            ← configuration Cloudflare Pages (ne pas renommer)
├── README.md                ← ce fichier
├── GUIDE-MISE-EN-LIGNE.md   ← guide pas à pas pour Quentin
└── public/                  ← le site lui-même (dossier publié par Cloudflare)
    ├── index.html           ← le hall du musée (scène pleine largeur + liste des salles)
    ├── conditions.html      ← conditions d'utilisation
    ├── confidentialite.html ← politique de confidentialité
    ├── sources.html         ← sources et crédits (logos, studios…)
    ├── 404.html             ← page « salle introuvable »
    ├── robots.txt
    ├── site.webmanifest     ← icône / nom si on ajoute le site à l'écran d'accueil
    ├── css/style.css        ← tous les styles (PC + téléphone)
    ├── js/salles.js         ← ⭐ LA LISTE DES SALLES (c'est ici qu'on ajoute un jeu)
    ├── js/app.js            ← carrousel, recherche, entrée directe vers les sites
    ├── img/                 ← logos officiels, fonds de hall vides (PC + téléphone), fonds de salles, favicon
    └── fonts/               ← typos des titres (Saira Condensed, Silkscreen, Days One)
```

## Ajouter un nouveau jeu (une nouvelle salle)

Tout se passe dans **`public/js/salles.js`** :

1. Copie un bloc `{ ... }` existant et colle-le après le dernier,
   sans oublier la virgule entre les blocs.
2. Change les champs : `id` (sans espace ni accent, ex. `"dofus"`),
   `numero` (ex. `"04"`), `nom` (nom du site), `jeu`, `accroche`,
   `description`, `points` (la liste de ce qu'on trouve sur le site),
   `url` (adresse du site), `couleur` (`orange`, `vert`, `turquoise`,
   `violet` ou `rouge`), `typo` (classe de typographie du titre), `logo`
   et `fond` (images à placer dans `public/img/`).
   Pour ouvrir la Salle 04 « À venir » : remplace son bloc par celui du
   nouveau jeu (ou mets `bientot: false`, son `url`, son logo et son nom).
3. Enregistre, pousse sur GitHub : le carrousel, les points indicateurs,
   le panneau « Toutes les salles », la recherche et la grille de la
   nouvelle salle sont créés automatiquement.

Le menu du haut ne contient aucun nom de jeu (juste le nom du site centré,
le bouton « ⋯ » et Discord) : il reste donc valable même avec 50 salles,
la recherche du panneau fait le reste.

## Tester en local

Depuis le dossier `public/`, lancer un petit serveur, par exemple :

```bash
python3 -m http.server 8000
```

puis ouvrir <http://localhost:8000>. (Ouvrir `index.html` en double-cliquant
fonctionne aussi, mais un serveur local est plus fidèle au site en ligne.)

## Crédits et mentions

Site de fan, non affilié à Coffee Stain Studios (Satisfactory),
Mojang / Microsoft (Minecraft) ni Unknown Worlds (Subnautica).
Les logos officiels des jeux sont reproduits à titre d'identification et
appartiennent à leurs studios. Les visuels d'ambiance du musée ont été créés
pour ce site. Détails dans `public/sources.html`.
Contact : Discord `tintin_001`.
