/* ============================================================
   ProfQuentin — Mes mondes : les personnages du musée.
   C'est CE fichier qu'on modifie pour ajouter un personnage à
   la galerie (le médaillon « personnages » de l'en-tête).

   Pour ajouter un personnage : copie un bloc { ... }, change
   les textes, mets son portrait dans img/personnages/ et
   indique le chemin dans "portrait". La galerie, la recherche
   et les filtres se mettent à jour tout seuls.
   ============================================================ */

var PERSONNAGES = [
  {
    id: "quentin",
    nom: "Quentin",
    titre: "L'Explorateur",
    role: "Guide et gardien du musée",
    categorie: "gardiens",
    salle: "Le Hall d'Entrée — et toutes les salles",
    portrait: "img/personnages/quentin.webp",
    couleur: "#c9a25e",
    accroche: "Carte à la main, lanterne allumée, il connaît chaque salle par cœur.",
    histoire: [
      "Quentin est l'âme du Musée des Mondes. C'est lui qui a rassemblé, salle après salle, les mondes des jeux qu'il aime : une usine qui ne dort jamais, une bibliothèque de blocs, des profondeurs turquoise, des forêts où il ne fait pas bon traîner la nuit… Chaque porte du hall est un monde entier, et Quentin les a tous visités, carte à la main.",
      "Le jour, il accueille les visiteurs dans le hall, raconte des anecdotes et indique le chemin. La nuit, quand les créatures des salles s'échappent et que les sceaux faiblissent, il devient le gardien du Cœur du Musée : cette lumière qui bat sous le hall et maintient tous les mondes fermés. C'est lui qui a fait venir Aurel, le Chevalier Doré, la nuit où Malachar a éteint le hall."
    ],
    caractere: "Curieux, chaleureux et un peu blagueur. Il ne protège pas le musée comme un coffre-fort, mais comme un endroit qu'on partage : pour lui, un monde ne vaut que s'il peut être visité, aimé et rêvé par d'autres.",
    phrase: "On ne les garde pas fermées, Malachar. On les protège, pour que chacun puisse les visiter, les aimer, y rêver. C'est ça, un musée.",
    detail: "Sa lanterne ne s'éteint jamais complètement : même dans le noir du hall, elle garde une petite flamme, juste assez pour retrouver les leviers."
  },
  {
    id: "aurel",
    nom: "Aurel",
    titre: "Le Chevalier Doré",
    role: "Le héros que tu incarnes",
    categorie: "gardiens",
    salle: "Le donjon, sous le musée",
    portrait: "img/personnages/aurel.webp",
    couleur: "#e8b91a",
    accroche: "Armure dorée, cape rouge, bouclier au soleil : le gardien venu de l'extérieur.",
    histoire: [
      "Aurel n'est pas né dans le musée. Chevalier errant à l'armure dorée, il a été appelé par Quentin la nuit où les sceaux ont commencé à faiblir. Il s'attendait à garder une porte ; il a découvert un hall plein de mondes, une conservatrice armée d'un grimoire, un gobelin qui négocie en biscuits et un chevalier noir revenu d'il y a cent ans.",
      "Depuis, Aurel est le bras armé des gardiens. Son arme tire toute seule vers l'ennemi le plus proche : à lui de se déplacer, d'esquiver et de tenir la ligne. Il a rallumé le hall dans le noir, déduit les énigmes des plaques gravées, protégé Vera pendant qu'elle réparait le sceau de cuivre, et affronté Malachar devant le Cœur du Musée — deux fois."
    ],
    caractere: "Brave, direct et loyal. Il ne comprend pas toujours les énigmes du musée, mais il ne recule jamais. Les autres gardiens sont devenus sa famille, même s'il prétend le contraire.",
    phrase: "Autant de nuits qu'il le faudra. Ce musée a des gardiens, maintenant.",
    detail: "Le soleil gravé sur son bouclier n'est pas qu'un blason : dans les salles obscures, il luit doucement, comme s'il se souvenait de la lumière du jour."
  },
  {
    id: "liane",
    nom: "Liane",
    titre: "La Conservatrice",
    role: "Gardienne des clés, des archives et des reliques",
    categorie: "gardiens",
    salle: "Les archives, près du Cœur du Musée",
    portrait: "img/personnages/liane.webp",
    couleur: "#c97b8a",
    accroche: "Elle sait ce que chaque salle contient, ce qui s'en est échappé, et où ça doit retourner.",
    histoire: [
      "Liane veille sur le musée depuis plus longtemps que quiconque ose le lui demander. Clés des salles, archives, reliques, fragments de sceau : tout passe par ses mains et par son grimoire. C'est elle qui a entendu les griffes derrière les portes, la nuit où tout a commencé, et qui a reconnu la voix de Malachar avant tout le monde.",
      "Quand les pages du Grimoire des Sceaux ont été arrachées, quand les torches de la Bibliothèque se sont éteintes, quand il a fallu guider le rayon des miroirs jusqu'au sceau du Cœur, c'est Liane qui savait quoi faire. Elle ne combat pas — elle sait. Et dans ce musée, savoir est souvent ce qui sauve la nuit."
    ],
    caractere: "Calme, précise et redoutablement organisée. Elle parle aux énigmes comme à de vieilles connaissances et ne perd jamais son sang-froid, même quand le hall s'éteint.",
    phrase: "Les sceaux sont restaurés, toutes les salles refermées. Le musée peut dormir tranquille.",
    detail: "Son trousseau compte une clé de plus que le nombre de salles connues. Elle refuse de dire quelle porte elle ouvre."
  },
  {
    id: "gribouille",
    nom: "Gribouille",
    titre: "Le gobelin repenti",
    role: "Éclaireur officiel (officieux)",
    categorie: "allies",
    salle: "Les passages secrets, entre les salles",
    portrait: "img/personnages/gribouille.webp",
    couleur: "#7a9a3d",
    accroche: "Ancien pilleur de donjon, reconverti en éclaireur. Se paie en biscuits.",
    histoire: [
      "Gribouille a commencé sa carrière du mauvais côté des portes : pilleur de donjon, fouilleur de coffres, spécialiste des fuites discrètes. C'est en suivant Malachar de loin — pour voir s'il y avait quelque chose à voler — qu'il a compris que le Chevalier Noir ne voulait pas seulement le Cœur : il lui fallait d'abord les fragments du sceau, un par salle.",
      "Il a choisi de prévenir Quentin plutôt que de se servir. Depuis, il est l'éclaireur du musée : il connaît les passages secrets, les mauvaises habitudes des gobelins et l'emplacement exact de chaque coffre de provisions. Il supervise les combats de loin. Très loin. Mais ses informations ont sauvé le musée plus d'une fois."
    ],
    caractere: "Malicieux, trouillard assumé et négociateur redoutable. Son courage a un prix, payable en biscuits — trois si y'a des ogres.",
    phrase: "Eh ! Eh ! Ne tirez pas, je suis du bon côté maintenant ! Gribouille, éclaireur officiel. Enfin… officieux.",
    detail: "Il demande officiellement le titre d'Éclaireur en Chef. Et un biscuit. Dans cet ordre, ou l'inverse."
  },
  {
    id: "malachar",
    nom: "Malachar",
    titre: "Le Chevalier Noir",
    role: "Premier gardien, déchu il y a cent ans",
    categorie: "antagoniste",
    salle: "La Galerie des Mondes Fermés",
    portrait: "img/personnages/malachar.webp",
    couleur: "#b83a2a",
    accroche: "Il a protégé le musée autrefois. Il veut maintenant le posséder.",
    histoire: [
      "Il y a cent ans, Malachar était le premier gardien du musée. Le plus fort, le plus fier. Mais à force d'écouter les mondes dormir derrière les portes, il a voulu les ouvrir tous à la fois et régner sur ce qu'il devait protéger. Le musée l'a enfermé dehors. Depuis, il attend devant les portes, et sa patience s'est changée en colère.",
      "La nuit du retour, il a éteint le hall, réveillé les créatures des salles et cherché les fragments du sceau pour s'emparer du Cœur du Musée. Repoussé par Aurel et les gardiens, il a brisé les sceaux des salles fermées — la Forêt, la Maison hantée, la Cité rouillée, le Jardin géant — avant l'affrontement final devant le Cœur. Même vaincu, sa dernière parole n'était pas une menace : peut-être que les portes fermées, c'est mieux ainsi."
    ],
    caractere: "Majestueux, amer et terriblement seul. Il ne se voit pas comme un voleur, mais comme un gardien trahi venu reprendre ce qui lui appartient.",
    phrase: "Cent ans que j'attends devant ces portes. Cent ans à écouter les mondes dormir.",
    detail: "Son armure noire porte, sous la suie, le même soleil que le bouclier d'Aurel — gravé à l'envers."
  },
  {
    id: "vera",
    nom: "Vera",
    titre: "La Mécanicienne",
    role: "Gardienne de la Salle des Machines",
    categorie: "gardiens",
    salle: "La Salle des Machines et la Cité rouillée",
    portrait: "img/personnages/vera.webp",
    couleur: "#2e8aa6",
    accroche: "Clé à molette géante, lunettes de soudeur : si ça tourne, elle s'en occupe.",
    histoire: [
      "Vera règne sur les machines du musée : engrenages, convoyeurs, sceaux de cuivre et tout ce qui ronronne, fuit ou menace d'exploser. Quand Malachar a tordu le sceau de cuivre comme une vulgaire fourchette, c'est elle qui l'a réparé, les deux mains dans le mécanisme, pendant qu'Aurel tenait la salle contre les créatures.",
      "Elle garde aussi la Cité rouillée, cette salle de bandes de danger et de dalles piégées où il faut mémoriser le chemin. Pour Vera, un musée n'est pas qu'une affaire de portes et de grimoires : c'est une machine immense, et quelqu'un doit bien la faire tourner."
    ],
    caractere: "Franchise totale, humour d'atelier et sang-froid de soudeuse. Elle parle à ses machines comme à des collègues — et elles lui répondent en ronronnant.",
    phrase: "Si ça tourne, ça fuit ou ça explose, c'est mon rayon.",
    detail: "Le plus beau silence du musée, selon elle, c'est celui des machines qui ronronnent après une nuit de bataille."
  },
  {
    id: "plume",
    nom: "Maître Plume",
    titre: "Le Bibliothécaire",
    role: "Gardien du Grimoire des Sceaux",
    categorie: "gardiens",
    salle: "La Bibliothèque",
    portrait: "img/personnages/plume.webp",
    couleur: "#4d8a52",
    accroche: "Bibliothécaire depuis quelques siècles — il a arrêté de compter.",
    histoire: [
      "Maître Plume garde la Bibliothèque et son trésor : le Grimoire des Sceaux, le livre où sont écrits les verrous de toutes les salles. Quand Malachar en a arraché les pages et éteint les quatre torches, c'est lui qui a guidé Aurel dans l'énigme des vers gravés — sans jamais donner la réponse, évidemment. C'est le principe d'une énigme.",
      "C'est dans une page retrouvée du Grimoire que les gardiens ont appris la vérité sur Malachar : il n'avait pas été chassé du musée, il avait essayé d'ouvrir toutes les salles à la fois. Maître Plume connaît chaque potion, chaque recette et chaque énigme laissée par les anciens gardiens. Et après la grande nuit, il a promis d'écrire l'histoire dans le Grimoire, chapitre par chapitre, gardien par gardien."
    ],
    caractere: "Érudit, malicieux et pédagogue né. Il répond aux questions par d'autres questions, mais toujours avec bienveillance — et un désordre assumé.",
    phrase: "C'est le principe d'une énigme, mon garçon ! Lis les vers, déduis, et allume dans l'ordre.",
    detail: "Ne faites pas attention au désordre de la Bibliothèque : chaque pile de livres est, paraît-il, un système de classement très précis."
  },
  {
    id: "naya",
    nom: "Naya",
    titre: "La Plongeuse",
    role: "Gardienne des Profondeurs",
    categorie: "gardiens",
    salle: "Les Profondeurs et le Jardin géant",
    portrait: "img/personnages/naya.webp",
    couleur: "#3a7ca5",
    accroche: "Casque de scaphandre sous le bras, elle nage là où les autres retiennent leur souffle.",
    histoire: [
      "Naya garde les salles où l'on respire autrement : les Profondeurs, royaume de coraux, de bulles et de créatures lumineuses, et le Jardin géant, où l'herbe fait trois mètres et les gouttes de rosée des piscines. C'est dans les Profondeurs que dormait le dernier fragment du sceau, celui que Malachar convoitait pour laisser le Cœur à découvert.",
      "Quand le souffle de Malachar a dispersé les six graines du Grand Arbre dans le Jardin, Naya a guidé les gardiens entre les herbes immenses et leurs créatures énormes. Elle connaît les courants, les chants des profondeurs et les berceuses que l'eau murmure quand le musée s'endort."
    ],
    caractere: "Sereine, joyeuse et intrépide. Là où les autres voient un danger, elle voit un endroit où plonger. Sa lanterne bleue éclaire même les eaux les plus noires.",
    phrase: "Les Profondeurs chantent déjà une berceuse.",
    detail: "Elle adore le Jardin géant autant que les Profondeurs : dans les deux, on nage — dans l'eau ou dans l'herbe."
  },
  {
    id: "silas",
    nom: "Silas",
    titre: "Le Chasseur de fantômes",
    role: "Gardien de la Maison hantée",
    categorie: "gardiens",
    salle: "La Maison hantée",
    portrait: "img/personnages/silas.webp",
    couleur: "#5a6b8a",
    accroche: "Détecteur d'esprits, torche vintage et poche de sel : il calme les fantômes avant qu'on les voie.",
    histoire: [
      "Silas garde la Maison hantée depuis des années. Tapis, cadres de travers, portes qui grincent : c'est son territoire, et ses esprits le connaissent. Quand Malachar a brisé le sceau de la Maison et réveillé ses fantômes, ils se sont cachés — invisibles, même pour un chevalier doré.",
      "Avec son détecteur, Silas a appris à Aurel à chasser ce qu'on ne voit pas : plus le signal est fort, plus le fantôme est proche, et il faut marcher dessus pour le capturer dans le sceau. Trois fantômes plus tard, la Maison était calme. Silas a enfin pu dormir — ce qui, chez lui, est un événement."
    ],
    caractere: "Flegmatique, pince-sans-rire et impossible à effrayer. Il plaisante sur les fantômes derrière ton dos. Enfin, presque.",
    phrase: "Ne bouge pas, chevalier… Il y en a un juste derrière toi. Non, je plaisante. Enfin, presque.",
    detail: "Il a toujours du sel dans la poche, une torche vintage à la main, et un avis très tranché sur les maisons qui grincent toutes seules."
  },
  {
    id: "bram",
    nom: "Bram",
    titre: "Le Bûcheron",
    role: "Gardien de la Salle de la Forêt",
    categorie: "gardiens",
    salle: "La Forêt",
    portrait: "img/personnages/bram.webp",
    couleur: "#3f6b3a",
    accroche: "Taiseux, hache sur l'épaule, il connaît chaque arbre du musée par son prénom.",
    histoire: [
      "Bram garde la Salle de la Forêt, celle où les arbres poussent entre les arches et où la brume ne se lève jamais tout à fait. Il y est entré un jour pour couper du bois de chauffage ; il n'en est jamais vraiment ressorti. Les arbres l'ont adopté, les créatures de la salle le respectent, et même les statues de pierre tournent la tête quand il passe.",
      "Quand Malachar a brisé les sceaux des salles fermées, la Forêt s'est réveillée en colère. Bram a guidé les gardiens entre les troncs, montré les empreintes que personne d'autre ne voyait et tenu la clairière pendant que les statues retrouvaient leur orientation. Depuis, il taille chaque année une petite encoche dans le plus vieil arbre : une par nuit où le musée a tenu bon."
    ],
    caractere: "Silencieux, patient et d'une loyauté d'écorce. Il parle peu, mais quand il dit « par là », on le suit sans discuter.",
    phrase: "La forêt ne se traverse pas. Elle se demande, poliment.",
    detail: "Sa lampe frontale éclaire toujours un peu plus loin que celle des autres. Il prétend que c'est la forêt qui l'aide."
  },
  {
    id: "ilya",
    nom: "Capitaine Ilya",
    titre: "La Survivante de l'île",
    role: "Gardienne de la Salle de l'Île",
    categorie: "gardiens",
    salle: "L'Île — Sons Of The Forest",
    portrait: "img/personnages/ilya.webp",
    couleur: "#2e7d74",
    accroche: "Carte brûlée, boussole cassée, et pourtant elle ne se perd jamais.",
    histoire: [
      "Ilya a survécu à tout ce que son île pouvait inventer : tempêtes, grottes sans fond, nuits trop longues et choses qui rôdent entre les arbres. Quand Quentin a ouvert la Salle de l'Île dans le musée, c'est elle qui en est sortie la première, sac sur le dos, pour vérifier si le hall était un piège ou un refuge.",
      "Elle garde désormais la salle comme un camp de base : provisions comptées, chemins balisés, sorties de secours connues par cœur. Sa carte est brûlée sur les bords et sa boussole indique obstinément le nord d'un autre monde, mais Ilya s'en moque : elle navigue à l'instinct, et son instinct ne l'a jamais trahie."
    ],
    caractere: "Directe, débrouillarde et impossible à décourager. Elle transforme chaque catastrophe en liste de choses à faire.",
    phrase: "Un plan, un feu, un chemin de retour. Le reste, on improvisera.",
    detail: "Elle garde toujours une ration de secours dans son sac, « pour le gardien qui aura oublié la sienne ». C'est souvent Gribouille."
  },
  {
    id: "vesper",
    nom: "Madame Vesper",
    titre: "La Médium",
    role: "Gardienne des esprits de la Maison hantée",
    categorie: "gardiens",
    salle: "La Maison hantée — Phasmophobia",
    portrait: "img/personnages/vesper.webp",
    couleur: "#6b4a8a",
    accroche: "Elle parle aux fantômes comme à des invités : avec politesse, et un peu d'autorité.",
    histoire: [
      "Madame Vesper est arrivée au musée un soir d'orage, sans invitation, en annonçant que « quelqu'un, dans la Maison hantée, demandait à lui parler ». Depuis, elle partage la garde de la salle avec Silas : lui chasse les fantômes au détecteur, elle négocie avec eux autour d'une tasse de thé qu'ils ne boivent jamais.",
      "Elle connaît le nom de chaque esprit du musée, ses regrets, ses habitudes et la raison pour laquelle il refuse de partir. Quand les sceaux ont faibli, c'est elle qui a convaincu les plus anciens fantômes de ne pas suivre Malachar. Un esprit bien élevé, dit-elle, ne casse pas la maison qui l'héberge."
    ],
    caractere: "Élégante, mystérieuse et d'un calme absolu. Elle sourit toujours une seconde avant que quelque chose d'étrange se produise.",
    phrase: "On ne chasse pas un fantôme, mon cher. On le raccompagne à la porte.",
    detail: "Sa lanterne contient une petite flamme bleue qui grandit quand un esprit s'approche. Elle l'appelle « la sonnette »."
  },
  {
    id: "nova",
    nom: "Sergent Nova",
    titre: "Héroïne de la Super Terre",
    role: "Gardienne de la Salle des Étoiles",
    categorie: "gardiens",
    salle: "La Salle des Étoiles — Helldivers 2",
    portrait: "img/personnages/nova.webp",
    couleur: "#c9a227",
    accroche: "Armure noir et or, cape rouge : la démocratie du musée est bien gardée.",
    histoire: [
      "Nova a défendu des planètes entières avant de découvrir qu'un musée pouvait, lui aussi, avoir besoin d'une garnison. Quentin lui a montré le hall, les salles, le Cœur qui bat sous les dalles — et elle a immédiatement demandé où signer. Depuis, la Salle des Étoiles est son poste, et malheur à la créature qui y entre sans autorisation.",
      "Elle entraîne les autres gardiens comme une escouade : plans de défense, signaux lumineux, replis coordonnés. Aurel apprécie sa rigueur, Gribouille beaucoup moins ses réveils à l'aube. Mais la nuit où Malachar a brisé les sceaux, tout le monde a été content que Nova ait préparé un plan pour chaque salle. Y compris un plan pour la salle des balais."
    ],
    caractere: "Vaillante, enthousiaste et d'une loyauté totale. Elle croit au musée comme à une cause, et ça se voit à son salut.",
    phrase: "Pour le musée, pour les mondes, pour la Super Terre !",
    detail: "Elle a gravé les noms de tous les gardiens à l'intérieur de son casque. Même celui de Gribouille. Surtout celui de Gribouille, « pour le moral »."
  },
  {
    id: "celeste",
    nom: "Céleste",
    titre: "La Peintresse",
    role: "Gardienne de la Galerie de Lumière",
    categorie: "gardiens",
    salle: "La Galerie de Lumière — Expedition 33",
    portrait: "img/personnages/celeste.webp",
    couleur: "#d98a4a",
    accroche: "Elle repeint les salles du musée et cache des indices dans ses tableaux.",
    histoire: [
      "Céleste garde la Galerie de Lumière, la salle où les murs sont des toiles et où chaque tableau est une fenêtre sur un monde qui s'efface. Elle y peint sans relâche : tant qu'un monde est peint, dit-elle, il ne peut pas complètement disparaître. Ses pinceaux ont sauvé plus de salles que bien des épées.",
      "C'est elle qui restaure les affiches des salles, ravive les dorures du hall et glisse, dans ses fresques, des indices pour les énigmes des anciens gardiens. Quentin prétend qu'on peut lire l'histoire du musée entière en suivant ses tableaux dans l'ordre. Céleste sourit : c'est exactement pour ça qu'elle les a peints."
    ],
    caractere: "Douce, rêveuse et précise comme un trait de pinceau. Elle voit des couleurs là où les autres voient des murs.",
    phrase: "Chaque monde mérite d'être regardé une dernière fois, en pleine lumière.",
    detail: "Un de ses tableaux, au fond de la galerie, change légèrement chaque nuit. Elle refuse de dire ce qu'il représente."
  },
  {
    id: "ruth",
    nom: "Ruth",
    titre: "La Survivante",
    role: "Gardienne de la Cité envahie",
    categorie: "gardiens",
    salle: "La Cité envahie — The Last of Us",
    portrait: "img/personnages/ruth.webp",
    couleur: "#8a5a3a",
    accroche: "Guitare dans le dos, lanterne à la main : elle traverse les ruines en chantant doucement.",
    histoire: [
      "Ruth vient d'un monde où les villes ont été reprises par les plantes et où l'on apprend très tôt à marcher sans faire de bruit. Quand elle a découvert le musée, elle a d'abord cru à un piège : trop de lumière, trop de calme. Puis Quentin lui a offert une chaise, un thé, et le temps de s'y habituer.",
      "Elle garde la Cité envahie, cette salle de rues brisées et de lierre, et veille à ce que ses spores restent derrière la porte. Le soir, elle joue de la guitare dans le hall pour les gardiens de nuit. Même les créatures des salles se taisent pour écouter — c'est, paraît-il, le seul moment où la Maison hantée ne grince pas."
    ],
    caractere: "Calme, protectrice et d'une patience immense. Elle a survécu au pire ; elle a choisi de rester douce.",
    phrase: "On avance. Un pas, puis un autre. C'est comme ça qu'on traverse tout.",
    detail: "Sa guitare a une corde remplacée par un fil d'or du musée. Le son, dit-elle, est plus chaud depuis."
  },
  {
    id: "pip",
    nom: "Pip",
    titre: "Le Ferrailleur",
    role: "Marchand et récupérateur officiel du musée",
    categorie: "allies",
    salle: "La Salle des Machines — ARC Raiders",
    portrait: "img/personnages/pip.webp",
    couleur: "#4a8a8a",
    accroche: "Petit robot, grand œil, sac plein d'engrenages : tout se récupère, tout se négocie.",
    histoire: [
      "Pip est né dans un tas de ferraille, quelque part entre la Salle des Machines et une salle que personne n'a encore ouverte. Vera l'a remonté pièce par pièce, et depuis, il parcourt le musée en récupérant tout ce qui traîne : vis perdues, clés oubliées, fragments de sceau égarés. Rien ne se perd, avec Pip. Tout se retrouve — contre une petite pièce brillante.",
      "Son grand œil voit dans le noir, à travers la brume, et même, prétend-il, à travers les mensonges de Gribouille. Pendant la grande nuit, c'est lui qui a retrouvé, un par un, les boulons du sceau de cuivre que Malachar avait éparpillés. Vera dit qu'il est son meilleur outil. Pip préfère « associé »."
    ],
    caractere: "Curieux, marchand dans l'âme et d'une honnêteté mécanique : il rend toujours la monnaie, même en biscuits.",
    phrase: "Bip ! Ça, ça vaut trois pièces. Ou un biscuit. Pip accepte les biscuits.",
    detail: "Il collectionne les objets « sans valeur » : boutons, cailloux brillants, tickets de vestiaire. C'est, dit-il, son trésor."
  },
  {
    id: "fourmi",
    nom: "Madame Fourmi",
    titre: "Cheffe de la sécurité du Jardin",
    role: "Gardienne du Jardin géant",
    categorie: "gardiens",
    salle: "Le Jardin géant — Grounded",
    portrait: "img/personnages/fourmi.webp",
    couleur: "#a63a2e",
    accroche: "Minuscule, impeccable, redoutable : la sécurité du Jardin ne plaisante pas.",
    histoire: [
      "Dans le Jardin géant, où l'herbe fait trois mètres et les gouttes de rosée des piscines, Madame Fourmi commande la garde des insectes. Uniforme rouge et or, clé de laiton, sifflet prêt : rien n'entre dans le Jardin sans son autorisation, pas même un chevalier doré de deux mètres.",
      "Quand les graines du Grand Arbre ont été dispersées, c'est son réseau de patrouilles qui les a localisées, une par une, entre les brins d'herbe. Naya la respecte énormément ; Gribouille la craint un peu, depuis qu'elle l'a verbalisé pour « stationnement non autorisé sur une feuille ». Elle a raison, en plus."
    ],
    caractere: "Digne, organisée et d'une autorité naturelle. Sa taille est petite, son sens du devoir immense.",
    phrase: "La sécurité n'attend pas. Et elle ne négocie pas avec les biscuits.",
    detail: "Elle tient un registre miniature de toutes les entrées et sorties du Jardin, écrit d'une écriture parfaite, à la loupe."
  },
  {
    id: "terran",
    nom: "Terran",
    titre: "Le Mineur",
    role: "Gardien des Profondeurs de pierre",
    categorie: "gardiens",
    salle: "Les Mines — Terraria",
    portrait: "img/personnages/terran.webp",
    couleur: "#3a9a8a",
    accroche: "Pioche dorée et poches pleines de gemmes : il creuse, donc il trouve.",
    histoire: [
      "Terran a creusé sous le musée plus profond que quiconque, et il y a trouvé des choses merveilleuses : des cavernes de cristal, une rivière souterraine qui chante, et les fondations mêmes du Cœur du Musée, en pierre ancienne gravée de runes. C'est lui qui a prévenu Liane que les sceaux reposaient sur quelque chose de très, très vieux.",
      "Il garde les Mines, la salle où l'on creuse et où l'on construit, et approvisionne le musée en gemmes, en métaux et en histoires de tunnels. Vera lui doit la moitié de ses pièces de rechange ; Céleste, ses pigments les plus rares. Terran ne demande en échange qu'une chose : qu'on lui laisse creuser « juste un petit couloir de plus »."
    ],
    caractere: "Joyeux, généreux et incapable de rester en surface trop longtemps. Il rit fort, même à cent mètres sous terre.",
    phrase: "Si c'est fermé, on creuse à côté. Si c'est profond, on creuse plus bas !",
    detail: "Chaque gemme de ses poches a un nom. Il les présente aux visiteurs, une par une, avec leur histoire."
  },
  {
    id: "horloger",
    nom: "L'Horloger",
    titre: "Maître des heures du musée",
    role: "Personnel du musée — il règle le temps des salles",
    categorie: "allies",
    salle: "La tour de l'horloge, au-dessus du hall",
    portrait: "img/personnages/horloger.webp",
    couleur: "#8a6b3a",
    accroche: "Chaque salle a son heure. Lui seul sait les faire sonner ensemble.",
    histoire: [
      "Personne ne sait depuis quand l'Horloger vit dans la tour au-dessus du hall. Ce qu'on sait, c'est que chaque salle du musée bat à son propre rythme : la Forêt à l'aube, la Maison hantée à minuit, les Profondeurs à l'heure des marées. L'Horloger règle ces temps-là comme d'autres règlent des montres, avec sa grande clé dorée et une patience infinie.",
      "La nuit où Malachar a éteint le hall, toutes les horloges du musée se sont arrêtées à la même seconde. L'Horloger les a relancées une par une, en commençant par la plus petite. « Un musée qui ne sait plus l'heure, dit-il, finit par oublier dans quel ordre ouvrir ses portes. » Depuis, les gardiens montent le voir avant chaque grande nuit."
    ],
    caractere: "Sage, précis et malicieux. Il répond aux questions sur le temps par des questions sur la patience.",
    phrase: "Le temps du musée n'avance pas. Il tourne, comme une clé, et chaque tour ouvre une porte.",
    detail: "Il porte toujours trois montres : une pour le hall, une pour les salles, et une qui ne donne l'heure de nulle part. « Celle-là, c'est pour plus tard. »"
  },
  {
    id: "voix-du-coeur",
    nom: "La Voix du Cœur",
    titre: "L'esprit du musée",
    role: "Elle veille sous le hall, là où bat le Cœur",
    categorie: "allies",
    salle: "Le Cœur du Musée, sous le hall",
    portrait: "img/personnages/voix-du-coeur.webp",
    couleur: "#d9a441",
    accroche: "On ne la voit presque jamais. On l'entend, quand le musée a quelque chose à dire.",
    histoire: [
      "La Voix du Cœur n'est ni une gardienne ni une visiteuse : elle est le musée lui-même, ou du moins ce qui, dans le musée, rêve. Elle vit près du Cœur, cette lumière qui bat sous le hall et maintient tous les mondes fermés. Les anciens gardiens l'entendaient dans les murs ; Quentin l'a entendue une fois, la nuit du retour de Malachar, murmurer le chemin des leviers.",
      "Elle ne parle qu'en énigmes, et seulement quand c'est nécessaire : un vers gravé sur une plaque, un chant de runes, une berceuse dans les Profondeurs. Liane pense qu'elle teste les gardiens. Maître Plume pense qu'elle les enseigne. La Voix, elle, ne confirme rien — mais le Cœur bat un peu plus fort quand un visiteur trouve la réponse tout seul."
    ],
    caractere: "Énigmatique, bienveillante et ancienne comme les pierres du hall. Sa douceur est réelle ; ses réponses, jamais directes.",
    phrase: "Je me lève quand le musée s'endort, et je veille sur toutes les portes…",
    detail: "Ceux qui l'ont aperçue décrivent une silhouette dorée, une lanterne en forme de cœur, et le sentiment d'être, soudain, chez soi."
  }
];

/* ---------- Galerie « Les personnages du musée » ---------- */
(function () {
  "use strict";

  var bouton = document.getElementById("bouton-menu-personnages");
  var panneau = document.getElementById("panneau-personnages");
  var fond = document.getElementById("panneau-personnages-fond");
  if (!bouton || !panneau || !fond) return;

  var grille = document.getElementById("personnages-grille");
  var fiche = document.getElementById("personnage-fiche");
  var recherche = document.getElementById("recherche-personnages");
  var compte = document.getElementById("personnages-compte");
  var vide = document.getElementById("personnages-vide");
  var filtres = panneau.querySelectorAll("[data-filtre-personnages]");

  var ouvert = false;
  var filtreActif = "tous";
  var focusAvant = null;
  var dernierBoutonCarte = null;

  function echapper(texte) {
    return String(texte == null ? "" : texte)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function normaliser(texte) {
    return String(texte || "").toLowerCase()
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }

  function personnagesFiltres() {
    var q = normaliser(recherche.value).trim();
    return PERSONNAGES.filter(function (p) {
      if (filtreActif !== "tous" && p.categorie !== filtreActif) return false;
      if (!q) return true;
      var brut = p.nom + " " + p.titre + " " + p.role + " " + p.salle + " " + p.accroche;
      var foin = normaliser(brut + " " + (window.__traduire ? window.__traduire(brut) : ""));
      return q.split(/\s+/).every(function (mot) { return foin.indexOf(mot) !== -1; });
    });
  }

  function remplirGrille() {
    var liste = personnagesFiltres();
    grille.innerHTML = liste.map(function (p) {
      return '<button class="personnage-carte" type="button" data-personnage="' + echapper(p.id) + '"' +
        ' style="--perso-couleur:' + echapper(p.couleur) + '"' +
        ' aria-label="Lire la fiche de ' + echapper(p.nom) + ", " + echapper(p.titre) + '">' +
        '<span class="personnage-portrait"><img src="' + echapper(p.portrait) + '" alt="" loading="lazy"></span>' +
        '<span class="personnage-carte-nom">' + echapper(p.nom) + "</span>" +
        '<span class="personnage-carte-titre">' + echapper(p.titre) + "</span>" +
        '<span class="personnage-carte-salle">' + echapper(p.salle) + "</span>" +
        '<span class="personnage-carte-lire">Lire son histoire ›</span>' +
        "</button>";
    }).join("");
    vide.hidden = liste.length > 0;
    compte.textContent = liste.length === PERSONNAGES.length
      ? PERSONNAGES.length + " personnages à découvrir"
      : liste.length + (liste.length > 1 ? " personnages trouvés" : " personnage trouvé");
  }

  function afficherFiche(p) {
    fiche.innerHTML =
      '<button class="personnage-retour" type="button" id="personnage-retour">‹ Tous les personnages</button>' +
      '<div class="personnage-fiche-corps" style="--perso-couleur:' + echapper(p.couleur) + '">' +
        '<div class="personnage-fiche-portrait"><img src="' + echapper(p.portrait) + '" alt="Portrait de ' + echapper(p.nom) + '"></div>' +
        '<div class="personnage-fiche-texte">' +
          '<p class="personnage-fiche-salle">' + echapper(p.salle) + "</p>" +
          "<h3>" + echapper(p.nom) + ' <span>' + echapper(p.titre) + "</span></h3>" +
          '<p class="personnage-fiche-role">' + echapper(p.role) + "</p>" +
          '<p class="personnage-fiche-accroche">' + echapper(p.accroche) + "</p>" +
          "<h4>Son histoire</h4>" +
          p.histoire.map(function (par) { return "<p>" + echapper(par) + "</p>"; }).join("") +
          "<h4>Son caractère</h4><p>" + echapper(p.caractere) + "</p>" +
          '<blockquote class="personnage-phrase">« ' + echapper(p.phrase) + " »</blockquote>" +
          '<p class="personnage-detail"><strong>Le petit détail :</strong> ' + echapper(p.detail) + "</p>" +
        "</div>" +
      "</div>";
    grille.hidden = true;
    document.getElementById("personnages-outils").hidden = true;
    fiche.hidden = false;
    panneau.querySelector(".panneau-personnages-defile").scrollTop = 0;
    document.getElementById("personnage-retour").focus();
    document.getElementById("personnage-retour").addEventListener("click", retourGrille);
  }

  function retourGrille() {
    fiche.hidden = true;
    fiche.innerHTML = "";
    grille.hidden = false;
    document.getElementById("personnages-outils").hidden = false;
    if (dernierBoutonCarte) dernierBoutonCarte.focus();
  }

  function ouvrir() {
    /* Fermer proprement les autres panneaux s'ils sont ouverts */
    var panneauSalles = document.getElementById("panneau-salles");
    var panneauJeux = document.getElementById("panneau-jeux");
    if (panneauSalles && !panneauSalles.hidden) document.getElementById("panneau-fermer").click();
    if (panneauJeux && !panneauJeux.hidden) document.getElementById("panneau-jeux-fermer").click();

    ouvert = true;
    focusAvant = document.activeElement;
    retourGrilleSansFocus();
    remplirGrille();
    panneau.hidden = false;
    fond.hidden = false;
    bouton.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
    document.getElementById("panneau-personnages-fermer").focus();
  }

  function retourGrilleSansFocus() {
    fiche.hidden = true;
    fiche.innerHTML = "";
    grille.hidden = false;
    document.getElementById("personnages-outils").hidden = false;
  }

  function fermer(rendreFocus) {
    ouvert = false;
    panneau.hidden = true;
    fond.hidden = true;
    bouton.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
    if (rendreFocus !== false && focusAvant) focusAvant.focus();
  }

  bouton.addEventListener("click", function () {
    if (ouvert) fermer(); else ouvrir();
  });
  document.getElementById("panneau-personnages-fermer").addEventListener("click", function () { fermer(); });
  fond.addEventListener("click", function () { fermer(); });
  recherche.addEventListener("input", remplirGrille);

  filtres.forEach(function (chip) {
    chip.addEventListener("click", function () {
      filtreActif = chip.getAttribute("data-filtre-personnages");
      filtres.forEach(function (c) {
        var actif = c === chip;
        c.classList.toggle("est-actif", actif);
        c.setAttribute("aria-pressed", actif ? "true" : "false");
      });
      remplirGrille();
    });
  });

  grille.addEventListener("click", function (e) {
    var carte = e.target.closest("[data-personnage]");
    if (!carte) return;
    dernierBoutonCarte = carte;
    var p = PERSONNAGES.filter(function (x) { return x.id === carte.getAttribute("data-personnage"); })[0];
    if (p) afficherFiche(p);
  });

  document.addEventListener("keydown", function (evenement) {
    if (!ouvert) return;
    if (evenement.key === "Escape") {
      if (!fiche.hidden) retourGrille(); else fermer();
    }
    if (evenement.key === "Tab") {
      var focusables = panneau.querySelectorAll("button, input, a[href]");
      var visibles = Array.prototype.filter.call(focusables, function (el) {
        return el.offsetParent !== null;
      });
      if (visibles.length) {
        var premier = visibles[0], dernier = visibles[visibles.length - 1];
        if (evenement.shiftKey && document.activeElement === premier) {
          evenement.preventDefault(); dernier.focus();
        } else if (!evenement.shiftKey && document.activeElement === dernier) {
          evenement.preventDefault(); premier.focus();
        }
      }
    }
  });
})();
