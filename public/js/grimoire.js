/* Le Grimoire du Cœur — long récit du musée, lu dans la salle du Cœur.
   Pour ajouter un chapitre : copier un bloc de CHAPITRES, changer le titre,
   l'image et les paragraphes. La pagination, le sommaire et le marque-page
   se mettent à jour tout seuls. */
(function () {
  "use strict";

  var CHAPITRES = [
    {
      titre: "Avant les portes",
      image: "img/hall-pc.webp",
      legende: "Le hall, tel qu'on le découvre la première nuit.",
      paragraphes: [
        "Il fut un temps où le musée n'avait ni portes, ni salles, ni nom. Il n'y avait qu'une colline de pierre sombre, une brume qui ne se levait jamais tout à fait, et, au sommet, une arche unique plantée dans le sol comme la première dent d'une bouche immense. Les voyageurs qui passaient au loin disaient qu'en approchant, on entendait quelque chose. Pas un bruit de bête, pas un bruit de vent. Un battement. Lent, profond, régulier, comme si la colline elle-même dormait et rêvait très fort.",
        "Les premiers à monter la colline furent des gens qui avaient perdu quelque chose. Une cartographe qui avait égaré la carte de sa propre vie. Un forgeron dont les mains ne savaient plus rien fabriquer. Une enfant qui cherchait une porte dans un mur, n'importe laquelle, pourvu qu'elle s'ouvre sur autre chose. Chacun raconta la même chose en redescendant : sous l'arche, il y avait une salle. Et dans la salle, une porte. Et derrière la porte, un monde qui ressemblait exactement à ce qu'ils avaient perdu, mais en plus grand, en plus beau, en plus dangereux aussi.",
        "On ne sait pas qui posa la première pierre du hall. Certains disent que ce sont les voyageurs eux-mêmes, un par un, chacun apportant une pierre, une planche, une lampe, un souvenir, jusqu'à ce que la colline devienne un bâtiment. D'autres jurent que le musée s'est construit tout seul, la nuit, pendant que les mondes dormaient, en empruntant un peu de matière à chacun d'eux : la pierre d'une usine lointaine, le bois d'une forêt sans fin, le verre d'une mer profonde, l'or d'un donjon que personne n'a jamais retrouvé.",
        "Ce que l'on sait, c'est que le musée grandit à chaque fois que quelqu'un aime un monde assez fort pour vouloir y retourner. Chaque passion sincère devient une salle. Chaque salle garde son ciel, ses créatures, ses lois et ses dangers, séparés du hall par une porte et un sceau. Et au centre de tout cela, sous les dalles, sous les fondations, sous la mémoire même des gardiens, quelque chose bat. C'est de ce battement que parle ce grimoire. Approche la lampe, lecteur. Les pages suivantes sont anciennes, et certaines ne se lisent qu'à voix basse.",
        "Car il faut que tu comprennes une chose avant de tourner la page : ce livre n'a pas été écrit pour raconter une histoire terminée. Il a été écrit pour que l'histoire continue. Chaque fois qu'un visiteur le lit jusqu'au bout, le musée ajoute une ligne quelque part, dans une marge que personne ne voit. Peut-être que cette fois, la ligne portera ton nom."
      ]
    },
    {
      titre: "La naissance du Cœur",
      image: "img/coeur-musee.webp",
      legende: "Le Cœur, sous le hall, quand il bat régulièrement.",
      paragraphes: [
        "Quand les salles furent assez nombreuses, le musée faillit se déchirer. Les mondes, vois-tu, n'aiment pas être voisins. La forêt voulait pousser ses racines jusque dans l'usine. La mer des profondeurs cherchait à inonder la bibliothèque. Le désert d'une salle réchauffait la neige d'une autre, et les créatures des donjons grattaient aux portes en rêvant de couloirs plus grands. Le hall tremblait chaque nuit, les lampes vacillaient, et les voyageurs comprirent qu'un musée de mondes ne peut pas tenir par la seule volonté de ses visiteurs.",
        "Alors les premiers gardiens descendirent sous le hall, là où la colline de pierre sombre respirait encore. Ils y trouvèrent une cavité immense, tapissée de cristaux tièdes, et au centre, suspendue dans une lumière dorée, une forme qui n'était ni une pierre ni une flamme : un cœur de lumière, grand comme une cloche d'église, qui battait au rythme exact de tous les mondes réunis. Quand il accélérait, les salles s'éveillaient. Quand il ralentissait, elles s'endormaient. Quand il battait juste, chaque porte restait à sa place.",
        "Personne ne l'avait fabriqué. Le Cœur était né du musée lui-même, comme un organe naît d'un corps devenu trop grand pour vivre sans centre. Il avait pris un éclat de chaque monde : un peu de feu des forges, un peu d'eau des profondeurs, un peu de sève des forêts, un peu de poussière d'étoiles des salles les plus lointaines. C'est pour cela qu'il connaît tous les noms, toutes les portes, toutes les énigmes. C'est pour cela aussi qu'il peut être blessé par n'importe laquelle d'entre elles.",
        "Les gardiens posèrent alors les quatre sceaux, aux quatre points cardinaux de la cavité, pour que le battement reste régulier et que nul ne puisse s'emparer du Cœur sans briser d'abord ce qui le protège. Puis ils remontèrent, fermèrent la descente derrière une porte sans poignée, et firent serment de veiller. Le plus jeune d'entre eux, un chevalier au regard clair qui n'avait peur de rien, reçut la première garde. Il s'appelait Malachar, et à cette époque, son armure n'était pas encore noire.",
        "Pendant des années, tout alla bien. Le musée grandissait, les salles se multipliaient, les visiteurs venaient, repartaient, revenaient avec des amis. Le Cœur battait, et son battement traversait les dalles du hall comme une promesse : tant que je bats, les mondes tiennent. Tant que je bats, vous pouvez rentrer chez vous par la porte de votre choix. Tant que je bats, personne n'est prisonnier d'aucun monde. C'était une belle promesse. C'est toujours les belles promesses qui attirent ceux qui veulent les briser."
      ]
    },
    {
      titre: "Malachar, le premier gardien",
      image: "img/personnages/malachar.webp",
      legende: "Malachar, avant que son armure ne noircisse tout à fait.",
      paragraphes: [
        "Malachar fut, de l'aveu de tous, le meilleur des gardiens. Il connaissait chaque salle par son nom, chaque créature par son humeur, chaque énigme par sa réponse et par ses fausses réponses aussi, car il disait qu'une énigme se comprend mieux quand on sait pourquoi l'on s'y trompe. Les visiteurs le cherchaient dans le hall pour lui demander leur chemin, et il les guidait sans jamais se moquer de ceux qui s'étaient perdus. Il portait une armure claire, une cape sombre, et une épée qu'il ne dégainait presque jamais, parce que le musée, disait-il, se défend d'abord par l'intelligence.",
        "C'est lui qui inventa les épreuves des seuils. Avant lui, n'importe qui pouvait pousser n'importe quelle porte, et il arrivait que des visiteurs imprudents réveillent des créatures, déplacent des leviers, mélangent des potions ou lisent à voix haute des runes qu'il ne fallait pas prononcer. Malachar proposa une règle simple : chaque porte importante serait gardée par une énigme, et l'énigme ne donnerait jamais sa réponse. Celui qui trouve seul, disait-il, entre dans la salle en ami. Celui à qui l'on donne la réponse y entre en touriste, et les mondes n'aiment pas les touristes pressés.",
        "Mais à force de veiller, Malachar commença à écouter le Cœur plus que les autres. Il descendait seul dans la cavité, la nuit, et restait des heures devant la lumière dorée. Il disait que le battement lui parlait. Que le Cœur était fatigué. Que les visiteurs prenaient trop, donnaient trop peu, que les salles nouvelles arrivaient plus vite que les gardiens ne pouvaient les apprendre. Il y avait du vrai dans ce qu'il disait, et c'est bien pour cela que personne ne s'inquiéta assez tôt. Les idées dangereuses commencent presque toujours par une remarque juste.",
        "Peu à peu, sa garde devint une possession. Il fermait des salles « pour leur bien ». Il changeait les énigmes sans prévenir, rendait les réponses plus cruelles, punissait les erreurs au lieu de les laisser enseigner. Quand les autres gardiens lui firent remarquer qu'il protégeait le musée contre ses propres visiteurs, il répondit la phrase qui devait le perdre : « Ce musée serait parfait, s'il n'y avait personne pour le visiter. » Le silence qui suivit dura longtemps. Dans la cavité, très loin sous les dalles, le Cœur sauta un battement. Le premier.",
        "On raconte que ce soir-là, Malachar descendit une dernière fois comme gardien, et remonta comme autre chose. Il avait demandé au Cœur de le laisser décider seul des portes, des salles et des mondes. Le Cœur, qui ne parle qu'en énigmes, lui répondit par une question à laquelle il n'a toujours pas trouvé la réponse. Alors Malachar fit ce que font ceux qui ne supportent pas de ne pas savoir : il essaya de prendre. Les sceaux tinrent. Mais quelque chose, dans son armure claire, commença à noircir, comme une encre qui remonte lentement dans une page."
      ]
    },
    {
      titre: "La nuit sans battement",
      image: "img/personnages/voix-du-coeur.webp",
      legende: "La Voix du Cœur ne se montre que lorsque le musée a quelque chose à dire.",
      paragraphes: [
        "La nuit sans battement est la nuit dont aucun gardien ne parle volontiers, et que ce grimoire doit pourtant raconter, car tout ce qui suit en découle. Malachar avait préparé son coup pendant des mois. Il connaissait les sceaux, les rondes, les habitudes des lampes et le sommeil des créatures. Il savait aussi une chose que les autres avaient oubliée : le Cœur écoute les noms. Qui prononce le vrai nom d'une salle, au bon endroit, à la bonne heure, peut faire vaciller sa porte. Et Malachar connaissait tous les noms.",
        "À minuit passé, le hall s'éteignit d'un coup. Pas une lampe après l'autre : toutes ensemble, comme si une main immense avait fermé les yeux du musée. Les torches des salles se rallumèrent dans le désordre, les leviers changèrent de position tout seuls, les pages des livres de la bibliothèque se mélangèrent, et dans les profondeurs, les créatures lumineuses se mirent à nager en cercle, affolées, comme des étoiles qui auraient perdu leur ciel. Puis vint le pire : le silence sous les dalles. Le Cœur avait sauté un battement. Puis deux. Puis il s'était tu.",
        "On ne mesure pas ce que vaut un battement avant de l'avoir perdu. Sans lui, les portes ne savaient plus quel monde elles gardaient. Une salle de forêt s'ouvrit sur une usine en marche. Une maison hantée déversa son brouillard dans le hall. Des gobelins, des squelettes, des automates et des choses sans nom sortirent des donjons entrouverts, éblouis et furieux, et le musée tout entier devint un champ de bataille de couloirs qui ne menaient plus nulle part. Les gardiens se battirent toute la nuit, salle par salle, porte par porte, sans savoir si le matin viendrait.",
        "C'est cette nuit-là que la Voix du Cœur parla pour la première fois à voix haute. Pas en énigme gravée, pas en chant de runes : en phrase claire, entendue par tous les gardiens à la fois, chacun dans sa salle, chacun au milieu du combat. Elle dit : « Je ne peux pas battre pour un musée qui a peur. Trouvez-moi des raisons de battre. » Puis le silence revint, et avec lui, très faiblement, un battement. Un seul. Assez pour que les portes se souviennent. Assez pour que Malachar, qui tenait déjà presque le premier sceau, soit repoussé dans les salles fermées, là où les portes n'ont pas encore de visiteurs.",
        "Au matin, le musée tenait encore, mais il avait changé. Des salles entières étaient restées fermées, scellées dans le noir, en attendant des gardiens à elles. Les énigmes des seuils étaient devenues plus exigeantes, comme si le Cœur voulait s'assurer que ceux qui entrent méritent d'entrer. Et Malachar, de l'autre côté des portes closes, commença à préparer son retour, patiemment, en apprenant les noms nouveaux que le musée inventait sans lui. Les gardiens comprirent alors qu'il leur fallait quelqu'un pour écrire tout cela, avant que la mémoire ne s'efface. Il leur fallait une conservatrice."
      ]
    },
    {
      titre: "Liane et le grimoire",
      image: "img/personnages/liane.webp",
      legende: "Liane la Conservatrice, gardienne des clés et des pages.",
      paragraphes: [
        "Liane arriva au musée un matin de brouillard, avec une valise trop lourde pour elle, un trousseau de clés qu'elle ne quittait jamais, et cette façon particulière de regarder les portes : non pas comme des obstacles, mais comme des phrases dont il fallait trouver le verbe. Les gardiens, épuisés par la nuit sans battement, cherchaient quelqu'un pour tenir le registre des salles. Liane écouta leur histoire jusqu'au bout, posa trois questions que personne n'avait pensé à poser, puis demanda où se trouvait la bibliothèque. On lui montra une salle en désordre, des pages mélangées, des livres qui chuchotaient. Elle sourit. « Bien, dit-elle. On commence par là. »",
        "Elle remit de l'ordre dans la bibliothèque en une semaine, mais pas l'ordre que l'on croit. Elle ne rangea pas les livres par taille ni par couleur : elle les rangea par questions. Ceux qui répondent à « comment survivre », ceux qui répondent à « comment construire », ceux qui répondent à « qui était là avant nous ». Maître Plume, le bibliothécaire, qui veillait sur les rayonnages depuis plus longtemps que le musée n'avait de toit, la regarda faire en silence, puis lui tendit, sans un mot, la clé du rayon fermé. C'est ainsi que Liane devint conservatrice : non parce qu'on la nomma, mais parce que le musée la reconnut.",
        "C'est elle qui commença ce grimoire. Elle disait qu'un musée sans mémoire est une maison sans fondations, et que Malachar n'avait pas seulement attaqué les sceaux : il avait attaqué l'histoire, en espérant que les gardiens oublieraient pourquoi ils veillaient. Alors elle écrivit. Les noms des salles, les noms des gardiens, les énigmes et leurs fausses réponses, les nuits difficiles et les matins où le Cœur battait plus fort parce qu'un visiteur avait trouvé seul. Elle écrivit aussi ce que les autres n'osaient pas écrire : que Malachar avait été le meilleur d'entre eux, et que c'était précisément pour cela qu'il fallait s'en souvenir.",
        "On raconte que le grimoire, à force d'être tenu près du Cœur, a pris une habitude étrange : il ajoute parfois une page tout seul. Liane prétend que c'est faux, puis elle tourne la page en souriant, parce qu'elle sait très bien que certaines pages n'étaient pas là la veille. Les énigmes de la Voix du Cœur s'y gravent en vers numérotés, les noms des nouveaux gardiens y apparaissent avant même leur arrivée, et il y a, tout à la fin, une page blanche que personne n'a le droit de remplir. « Elle est pour la fin, dit Liane. Et la fin n'est pas encore écrite. C'est une très bonne nouvelle, même si elle fait un peu peur. »",
        "Si tu croises Liane dans le hall, elle te posera des questions. Ne t'y trompe pas : ce n'est pas un examen, c'est sa façon de veiller. Chaque réponse juste, chaque hésitation honnête, chaque « je ne sais pas, mais je vais chercher » fait battre le Cœur un peu plus régulièrement. Elle le sait. Elle l'écrit dans les marges, le soir, quand le musée s'endort. Peut-être que ton nom y est déjà, lecteur, à côté d'une question que tu n'as pas encore entendue."
      ]
    },
    {
      titre: "Quentin l'Explorateur",
      image: "img/personnages/quentin.webp",
      legende: "Quentin, sa carte, sa lanterne et son sens de l'orientation discutable.",
      paragraphes: [
        "Quentin n'était pas censé devenir gardien. Il était venu au musée comme on vient dans un lieu dont on a entendu parler par un ami : pour voir, pour une heure, peut-être deux. Il avait une carte qu'il tenait à l'envers, une lanterne dont il oubliait d'économiser l'huile, et cette curiosité particulière des gens qui ouvrent les portes non pas parce qu'elles sont interdites, mais parce qu'elles sont là. Le musée, qui avait vu passer des héros, des savants et des rois, le regarda entrer et se dit, paraît-il : celui-là, il va rester.",
        "Il resta, en effet. D'abord parce qu'il se perdit, ce qui, dans un musée de mondes, peut prendre des semaines. Ensuite parce qu'en se perdant, il trouva des choses que les gardiens eux-mêmes avaient oubliées : un couloir derrière la salle des machines, une inscription sous une dalle du hall, et surtout, un soir, un petit gobelin caché derrière une vitrine, qui tremblait de peur à l'idée d'être renvoyé dans son donjon. Quentin partagea son repas avec lui au lieu d'appeler la garde. Le musée nota la scène dans ses marges. Le Cœur battit, ce soir-là, avec une régularité que Liane n'avait pas entendue depuis longtemps.",
        "Car Quentin possède le don le plus rare du musée, plus rare que l'épée, plus rare que la mémoire des noms : il accueille. Chaque salle nouvelle, il la visite comme un invité poli. Chaque gardien nouveau, il l'écoute avant de le juger. Chaque créature égarée, il lui demande d'abord ce qu'elle cherche. C'est lui qui a insisté pour que les salles fermées, celles que Malachar avait scellées dans le noir, reçoivent chacune un gardien et une histoire, au lieu d'être simplement condamnées. « Une porte fermée, dit-il, c'est un monde qui attend qu'on vienne le chercher. On ne condamne pas une attente. »",
        "Bien sûr, il a ses défauts, et ce grimoire, qui doit la vérité à ses lecteurs, les consignera fidèlement. Il se perd avec une constance remarquable. Il parle aux statues. Il a essayé une fois de négocier avec une énigme, en lui proposant un biscuit contre un indice, ce qui a beaucoup fait rire Gribouille et moyennement rire Liane. Mais quand le hall s'éteint, quand les torches se rallument dans le désordre et que les créatures sortent des donjons, c'est vers Quentin que les visiteurs se tournent, parce qu'il a cette qualité des phares : il ne sait pas toujours où est le port, mais il reste allumé.",
        "Les anciens gardiens se demandaient autrefois ce que le Cœur attendait pour battre pleinement. La nuit sans battement, la Voix avait dit : « Trouvez-moi des raisons de battre. » Quentin, sans le savoir, en a apporté une grande : un musée n'est pas seulement un lieu que l'on protège, c'est un lieu que l'on partage. Chaque visiteur qu'il accueille, chaque monde qu'il fait découvrir, chaque histoire qu'il raconte dans le hall est une raison de plus. Le Cœur le sait. C'est pour cela, dit-on, que son battement s'accélère légèrement quand Quentin entre dans une salle, comme un chien qui entend les pas de son maître, ou comme une maison qui reconnaît celui qui l'aime."
      ]
    },
    {
      titre: "Aurel et Gribouille",
      image: "img/personnages/aurel.webp",
      legende: "Aurel le Chevalier Doré, bouclier au soleil levant.",
      paragraphes: [
        "Aurel arriva au musée par la porte du donjon, un soir où les créatures s'agitaient plus que de coutume. Il portait une armure dorée comme un lever de soleil, un bouclier gravé d'un soleil levant, une cape rouge sombre, et de longs cheveux blonds qui faisaient dire aux visiteurs qu'il ressemblait à une statue descendue de son socle pour voir si les couloirs étaient à la hauteur de sa réputation. Il demanda, très poliment, où se trouvait le danger. Liane, qui ne perd jamais une occasion d'éprouver les gens, lui répondit par une énigme. Aurel la résolut, puis demanda encore : « Et maintenant, où se trouve le danger ? »",
        "Le danger, ce soir-là, avait la forme d'une vague de créatures sorties d'un donjon mal refermé. Aurel se battit comme on danse : sans colère, sans précipitation, en protégeant d'abord les visiteurs, ensuite les vitrines, ensuite seulement lui-même. Son arme changeait selon les épreuves, car le musée lui prêtait ce dont il avait besoin : épée dorée, arbalète royale, lance-flammes, foudre céleste. Mais ce que les témoins racontent encore, ce n'est pas sa force. C'est qu'entre deux vagues, il s'agenouilla devant un squelette blessé qui ne pouvait plus se relever, et qu'il l'aida à regagner son donjon au lieu de l'achever. « Un gardien, dit-il, n'est pas un exterminateur. Il remet les choses à leur place. »",
        "Gribouille, lui, était déjà là, caché derrière la vitrine, avec son biscuit et sa peur. Petit gobelin repenti, ancien pillard de donjon reconverti en aide-gardien, il connaît tous les raccourcis, tous les pièges et toutes les cachettes du musée, parce qu'il les a tous utilisés autrefois pour de mauvaises raisons. C'est lui qui souffle les indices aux visiteurs bloqués, lui qui sait quelle dalle est piégée et quel levier il ne faut surtout pas toucher deux fois. Il prétend avoir renoncé au vol. Il a seulement, disons, déplacé son talent : il vole désormais des biscuits, des minutes de sieste et, parfois, la vedette.",
        "L'amitié d'Aurel et de Gribouille est devenue l'une des légendes préférées du hall. Le chevalier doré et le petit gobelin, l'épée et le biscuit, la lumière et l'ombre apprivoisée. Quand Malachar envoie ses créatures, Gribouille repère leurs chemins et Aurel tient les seuils. Quand une énigme résiste, Aurel cherche la réponse noble et Gribouille cherche la réponse maligne, et c'est souvent entre les deux que se trouve la vraie. Liane a écrit dans la marge, à côté de leurs noms : « Le musée tient parce qu'il a su faire une place aux deux. Retenir la leçon. »",
        "Car c'est là, peut-être, le secret que Malachar n'a jamais compris. Il voulait un musée parfait, pur, fermé, sans visiteurs et sans gobelins. Le Cœur, lui, bat pour un musée vivant, imparfait, bruyant parfois, où un chevalier peut apprendre d'un gobelin et où un gobelin peut devenir un héros sans cesser d'aimer les biscuits. Tant que cette leçon tiendra dans le hall, les sceaux tiendront sous les dalles. Et le jour où Aurel affrontera Malachar pour de bon, ce n'est pas seulement une épée qui se lèvera contre une autre : c'est une idée du musée contre une autre, et Gribouille, quelque part derrière une vitrine, retiendra son souffle en serrant son biscuit."
      ]
    },
    {
      titre: "Les gardiens des salles",
      image: "img/personnages/vera.webp",
      legende: "Vera la Mécanicienne, qui entend les machines comme d'autres entendent la musique.",
      paragraphes: [
        "Chaque salle du musée a fini par trouver son gardien, ou plutôt, chaque gardien a fini par être trouvé par sa salle. Vera, la mécanicienne, entend les engrenages de la Salle des Machines comme d'autres entendent une mélodie : elle sait, au bruit d'un convoyeur, si une production va s'enrayer, et elle répare les sceaux mécaniques avec la même tendresse que d'autres mettent à recoudre. Quand Malachar a tenté de dérégler les machines pour affamer le musée en lumière, c'est Vera qui a tenu la salle pendant trois nuits, une clé à molette à la main, en chantant faux pour ne pas s'endormir. Le Cœur, qui aime les rythmes réguliers, bat toujours un peu mieux quand elle est de garde.",
        "Maître Plume veille sur la Bibliothèque, ses enchantements, ses potions et ses pages qui se mélangent dès qu'on cesse de les regarder. Naya, la plongeuse, descend dans les Profondeurs où les créatures lumineuses nagent autour des épaves, et elle en remonte avec des récits que les visiteurs écoutent bouche bée dans le hall. Silas, le chasseur de fantômes, arpente la maison hantée avec son détecteur, poli avec les spectres comme avec des invités un peu encombrants. Chacun d'eux a reçu de Liane une page de ce grimoire à tenir à jour, et chacun y écrit à sa manière : Vera en schémas, Plume en notes de bas de page, Naya en cartes de courants, Silas en rapports d'une précision qui ferait pâlir un notaire.",
        "Puis les salles fermées ont commencé à s'ouvrir, une à une, et de nouveaux gardiens sont arrivés. Bram le bûcheron pour la forêt, qui parle peu mais dont la hache a déjà arrêté plus d'une créature égarée. La capitaine Ilya pour l'île, survivante au regard d'acier. Madame Vesper pour la maison des fantômes, qui sert le thé aux spectres avant de les raccompagner. Le sergent Nova, héroïne de la Super Terre, toujours prête à défendre le musée comme une planète. Céleste la peintresse, qui cache des indices dans ses tableaux. Ruth la survivante, guitare au dos. Pip le petit robot ferrailleur, qui récupère tout et revend presque rien. Madame Fourmi, minuscule chef de la sécurité du jardin. Terran le mineur, poches pleines de gemmes. Et l'Horloger, qui règle l'heure de toutes les salles pour qu'aucune ne vieillisse plus vite que les autres.",
        "Vingt personnages, dit le registre. Vingt façons de veiller. Mais ce que le registre ne dit pas, et que ce grimoire doit dire, c'est que les gardiens ne protègent pas seulement les salles contre Malachar : ils se protègent les uns les autres contre le découragement. Quand Vera doute, Plume lui prête un livre. Quand Silas rentre d'une nuit de chasse épuisé, Madame Vesper lui prépare un thé qu'elle prétend ne pas lui avoir préparé. Quand Gribouille a honte de son passé, Quentin s'assied par terre à côté de lui, sans rien dire, jusqu'à ce que la honte passe. Un musée, a écrit Liane, ce n'est pas des murs et des portes. C'est des gens qui se relaient pour que la lumière reste allumée.",
        "Et toi, lecteur, tu fais déjà partie de la relève, que tu le veuilles ou non. Chaque fois que tu entres dans une salle, que tu résous une énigme sans demander la réponse, que tu écoutes un gardien jusqu'au bout de son histoire, tu ajoutes ton battement au leur. Le Cœur ne distingue pas les grands héros des visiteurs discrets. Il compte les raisons de battre. Il y en a une de plus depuis que tu lis ces pages."
      ]
    },
    {
      titre: "Les sceaux et les fins",
      image: "img/personnages/liane.webp",
      legende: "Quatre sceaux, quatre fins, une seule page blanche.",
      paragraphes: [
        "Revenons aux quatre sceaux, posés aux quatre points cardinaux de la cavité du Cœur. Les anciens les ont gravés chacun d'un signe : le soleil, l'étoile, le losange et le cœur. Longtemps, on a cru qu'ils ne servaient qu'à protéger. Liane, en étudiant les pages anciennes, a découvert une vérité plus troublante : chaque sceau correspond à une fin possible de l'histoire du musée. Le Cœur ne sait pas encore laquelle adviendra. Il bat, il attend, et il écoute les choix de ceux qui descendent vers lui. Car les fins ne sont pas écrites d'avance : elles se préparent, geste après geste, confiance après confiance, ombre après lumière.",
        "La première fin est celle du soleil : l'Aube gardée. Le musée tient bon, Malachar est repoussé, les salles fermées s'ouvrent une à une, et la lumière revient dans le hall comme un matin après une longue nuit. C'est la fin que les gardiens espèrent à voix haute. La deuxième est celle de l'étoile : le Prix de la mémoire. Le Cœur est sauvé, mais quelqu'un doit payer, et le prix est un souvenir, peut-être le plus précieux. C'est la fin dont on ne parle qu'à voix basse, parce que chacun sait, au fond, quel souvenir il serait prêt à donner, et que cette pensée fait mal.",
        "La troisième fin est celle du losange : le Musée de verre. Malachar obtient ce qu'il voulait, un musée parfait, figé, silencieux, où chaque salle est impeccable et où plus personne ne vient. Les portes sont toutes fermées, les énigmes toutes résolues, les créatures toutes endormies pour toujours. C'est, paraît-il, d'une beauté terrible. Et c'est précisément pour cela qu'il faut la craindre : les pires fins ne ressemblent pas à des catastrophes, elles ressemblent à des solutions. Un musée sans visiteurs n'est plus un musée. C'est un tombeau bien rangé.",
        "La quatrième fin est celle du cœur : l'Aube des noms, la fin secrète. On ne la trouve pas en cherchant le pouvoir, ni même en cherchant la victoire. On la trouve en écoutant. En retenant les noms, tous les noms : ceux des gardiens, des créatures, des salles, et même celui que Malachar portait avant que son armure ne noircisse. La Voix du Cœur le répète dans ses énigmes : « On me cherche dans les salles, on me trouve dans les noms. » Ceux qui ont vécu l'Histoire interactive savent de quoi il s'agit. Les autres devront descendre, choisir, et découvrir par eux-mêmes ce que le musée garde pour ceux qui écoutent jusqu'au bout.",
        "Quatre sceaux, quatre fins, et une page blanche à la fin de ce grimoire. Liane refuse de dire à quoi elle servira. Certains pensent qu'elle accueillera le récit de la fin choisie. D'autres, qu'elle est réservée au nom du lecteur qui aura tout lu, tout visité, tout compris. D'autres encore murmurent qu'elle est là pour rappeler aux gardiens la chose la plus importante : tant que la page est blanche, rien n'est joué. Le Cœur bat. Les portes tiennent. Et Malachar, de l'autre côté des salles fermées, prépare son retour en apprenant les noms nouveaux. Il en connaît presque tous, désormais. Presque."
      ]
    },
    {
      titre: "Le mystère final",
      image: "img/personnages/voix-du-coeur.webp",
      legende: "La dernière page n'est pas encore écrite.",
      paragraphes: [
        "Il reste un mystère, lecteur, et ce grimoire te le doit, car tu as lu jusqu'ici sans demander la réponse. Le voici : personne ne sait qui a bâti le musée. Les gardiens ont cherché dans les registres, les bibliothécaires dans les rayons fermés, l'Horloger dans les rouages du temps des salles. Rien. Pas une signature, pas une date, pas un nom de fondateur. Seulement, gravée sous la première arche, à hauteur d'enfant, une phrase que la brume efface et que les lampes révèlent : « Pour tous les mondes que tu aimes, il y aura une porte. »",
        "Certains disent que le musée a été bâti par tous ceux qui l'ont aimé, un visiteur après l'autre, pierre après pierre, salle après salle, et qu'il n'y a donc pas de fondateur parce qu'il y en a des milliers. D'autres disent que le Cœur est plus vieux que le musée, qu'il battait déjà sous la colline avant la première arche, et qu'il a appelé les mondes à lui comme une lumière appelle les voyageurs. D'autres encore, et Liane sourit quand on le lui rapporte, disent que le musée est en train d'être bâti en ce moment même, par quelqu'un qui, quelque part, décide de ses salles, de ses gardiens et de ses histoires, et que chaque nouveau monde aimé devient une porte de plus dans le hall.",
        "Ce que l'on sait, c'est que le musée grandit encore. De nouvelles salles attendent derrière leurs affiches, de nouveaux gardiens préparent leurs histoires, de nouveaux jeux s'installent dans le hall, et le Cœur bat un peu plus fort à chaque ouverture. Malachar le sait aussi. C'est pour cela qu'il reviendra : non pas seulement pour prendre le Cœur, mais parce qu'il ne supporte pas l'idée d'un musée qui grandit sans lui, qui accueille sans lui, qui écrit des pages qu'il ne lira jamais. Sa plus grande peur n'est pas de perdre. C'est d'être oublié. Et c'est peut-être là, lecteur, la clé de la fin secrète : on ne vainc pas durablement quelqu'un en l'effaçant. On le vainc en lui rendant son nom.",
        "Alors voici ce que ce grimoire te demande, à toi qui tiens ces pages dans la salle du Cœur, sous le hall, là où le battement traverse les dalles. Visite les salles. Écoute les gardiens. Résous les énigmes sans tricher, ou triche une fois, puis reviens les résoudre pour de vrai. Joue aux jeux, lis les histoires, retiens les noms. Et quand tu repartiras, laisse derrière toi une raison de battre de plus : un souvenir, une amitié, une porte que tu auras ouverte à quelqu'un d'autre. Le musée ne demande rien de plus. Le Cœur ne demande rien de plus.",
        "La page suivante est blanche. Elle le restera jusqu'à ce que l'histoire en décide autrement. Peut-être qu'un matin, Liane ouvrira ce grimoire et y trouvera une ligne nouvelle, écrite d'une main inconnue, qui racontera la nuit où tout a failli s'arrêter, et le visiteur qui a trouvé la réponse tout seul. Peut-être que ce visiteur, c'est toi. Le Cœur bat, lecteur. Écoute-le encore un instant avant de refermer le livre. Il bat pour les mondes, pour les gardiens, pour les aventuriers. Et depuis que tu lis ces pages, un peu pour toi aussi."
      ]
    }
  ];

  /* ---------- Pagination ---------- */
  var pages = [];
  pages.push({ type: "couverture" });
  pages.push({ type: "sommaire" });
  CHAPITRES.forEach(function (chap, ci) {
    var courant = null;
    chap.paragraphes.forEach(function (para, pi) {
      if (!courant || (courant.texte.length + para.length > 950 && courant.texte.length > 0)) {
        courant = { type: "texte", chapitre: ci, paragraphes: [], texte: "" };
        pages.push(courant);
      }
      courant.paragraphes.push(para);
      courant.texte += para;
    });
  });
  pages.push({ type: "fin" });
  var debutChapitre = {};
  pages.forEach(function (p, i) {
    if (p.type === "texte" && debutChapitre[p.chapitre] === undefined) debutChapitre[p.chapitre] = i;
  });

  /* ---------- État ---------- */
  var CLE = "mes-mondes-grimoire-page";
  var page = 0;
  try {
    var sauvegarde = parseInt(localStorage.getItem(CLE), 10);
    if (!isNaN(sauvegarde)) page = Math.min(Math.max(sauvegarde, 0), pages.length - 1);
  } catch (e) { /* stockage indisponible : lecture sans marque-page */ }

  /* Couverture ancienne gravée : FR ou EN selon la langue choisie
     (bouton drapeau, choix mémorisé par langue.js). */
  var langueEn = false;
  try { langueEn = localStorage.getItem("mes-mondes-langue") === "en"; } catch (e) {}
  var couvertureSrc = langueEn
    ? "img/grimoire-couverture-en.webp"
    : "img/grimoire-couverture-fr.webp";
  var couvertureAlt = langueEn ? "The Grimoire of the Heart" : "Le Grimoire du Cœur";
  var couvertureSalle = document.getElementById("grimoire-couverture");
  if (couvertureSalle) {
    couvertureSalle.src = couvertureSrc;
    couvertureSalle.alt = couvertureAlt;
  }

  var fond = document.getElementById("grimoire-fond");
  var zone = document.getElementById("grimoire-page");
  var compteur = document.getElementById("grimoire-compteur");
  var barre = document.getElementById("grimoire-progression");
  var btnPrec = document.getElementById("grimoire-prec");
  var btnSuiv = document.getElementById("grimoire-suiv");
  var btnOuvrir = document.getElementById("grimoire-ouvrir");
  if (!fond || !zone || !btnOuvrir) return;

  function echapper(t) {
    return t.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  }

  function majBoutonOuvrir() {
    btnOuvrir.textContent = page > 0
      ? "Reprendre le grimoire · page " + (page + 1) + " / " + pages.length
      : "Ouvrir le grimoire";
  }

  function rendre(sens) {
    var p = pages[page];
    var html = "";
    if (p.type === "couverture") {
      html = '<div class="grimoire-couverture-page">' +
        '<img class="grimoire-couverture-img" src="' + couvertureSrc +
        '" alt="' + couvertureAlt + '" width="760" height="1013" />' +
        '<p class="grimoire-sous-titre">Histoire du musée, de ses gardiens<br>et de ce qui bat sous le hall</p>' +
        '<div class="grimoire-losange" aria-hidden="true"><i>♥</i></div>' +
        '<p class="grimoire-note">Tenu par Liane, conservatrice.<br>À lire à voix basse, près du Cœur.</p></div>';
    } else if (p.type === "sommaire") {
      html = '<h3 class="grimoire-titre-page">Sommaire</h3><ol class="grimoire-sommaire">';
      CHAPITRES.forEach(function (chap, ci) {
        html += '<li><button type="button" data-chapitre="' + ci + '">' +
          "<span>" + echapper(chap.titre) + "</span><em>p. " + (debutChapitre[ci] + 1) + "</em></button></li>";
      });
      html += "</ol>";
    } else if (p.type === "fin") {
      html = '<div class="grimoire-couverture-page">' +
        '<div class="grimoire-eventail" aria-hidden="true">✦</div>' +
        "<h3>LA PAGE BLANCHE</h3>" +
        '<p class="grimoire-sous-titre">Elle attend la fin de l\u2019histoire.<br>Le Cœur bat encore.</p>' +
        '<div class="grimoire-losange" aria-hidden="true"><i>♥</i></div>' +
        '<p class="grimoire-note">Merci d\u2019avoir lu jusqu\u2019au bout, aventurier.</p></div>';
    } else {
      var chap = CHAPITRES[p.chapitre];
      var premiere = debutChapitre[p.chapitre] === page;
      if (premiere) {
        html += '<p class="grimoire-chapitre-num">Chapitre ' + (p.chapitre + 1) + "</p>" +
          '<h3 class="grimoire-titre-page">' + echapper(chap.titre) + "</h3>" +
          '<figure class="grimoire-figure"><img src="' + chap.image + '" alt="" />' +
          "<figcaption>" + echapper(chap.legende) + "</figcaption></figure>";
      } else {
        html += '<p class="grimoire-chapitre-num">' + echapper(chap.titre) + "</p>";
      }
      p.paragraphes.forEach(function (para, i) {
        html += "<p" + (premiere && i === 0 ? ' class="grimoire-lettrine"' : "") + ">" + echapper(para) + "</p>";
      });
    }
    zone.classList.remove("tourne-avant", "tourne-arriere");
    void zone.offsetWidth;
    zone.innerHTML = html;
    zone.scrollTop = 0;
    if (sens) zone.classList.add(sens > 0 ? "tourne-avant" : "tourne-arriere");
    compteur.textContent = "Page " + (page + 1) + " / " + pages.length;
    barre.style.width = ((page + 1) / pages.length * 100) + "%";
    btnPrec.disabled = page === 0;
    btnSuiv.disabled = page === pages.length - 1;
    btnSuiv.textContent = page === pages.length - 1 ? "Fin du grimoire" : "Page suivante ›";
    try { localStorage.setItem(CLE, String(page)); } catch (e) {}
    majBoutonOuvrir();
    var boutons = zone.querySelectorAll("[data-chapitre]");
    boutons.forEach(function (b) {
      b.addEventListener("click", function () {
        aller(debutChapitre[parseInt(b.getAttribute("data-chapitre"), 10)]);
      });
    });
  }

  function aller(nouvelle) {
    nouvelle = Math.min(Math.max(nouvelle, 0), pages.length - 1);
    if (nouvelle === page) { rendre(0); return; }
    var sens = nouvelle > page ? 1 : -1;
    page = nouvelle;
    rendre(sens);
  }

  function ouvrir() {
    fond.hidden = false;
    document.body.style.overflow = "hidden";
    rendre(0);
    document.getElementById("grimoire-fermer").focus();
  }
  function fermer() {
    fond.hidden = true;
    document.body.style.overflow = "";
    majBoutonOuvrir();
    btnOuvrir.focus();
  }

  btnOuvrir.addEventListener("click", ouvrir);
  document.getElementById("grimoire-fermer").addEventListener("click", fermer);
  document.getElementById("grimoire-sommaire-btn").addEventListener("click", function () { aller(1); });
  btnPrec.addEventListener("click", function () { aller(page - 1); });
  btnSuiv.addEventListener("click", function () { aller(page + 1); });
  fond.addEventListener("click", function (e) { if (e.target === fond) fermer(); });
  document.addEventListener("keydown", function (e) {
    if (fond.hidden) return;
    if (e.key === "Escape") fermer();
    if (e.key === "ArrowRight") aller(page + 1);
    if (e.key === "ArrowLeft") aller(page - 1);
  });
  var toucheX = null;
  zone.addEventListener("touchstart", function (e) { toucheX = e.touches[0].clientX; }, { passive: true });
  zone.addEventListener("touchend", function (e) {
    if (toucheX === null) return;
    var dx = e.changedTouches[0].clientX - toucheX;
    if (dx < -55) aller(page + 1);
    if (dx > 55) aller(page - 1);
    toucheX = null;
  }, { passive: true });

  majBoutonOuvrir();
  /* Ouverture directe pour vérification : coeur.html#grimoire-12 */
  var m = /#grimoire-(\d+)/.exec(location.hash || "");
  if (m) { page = Math.min(parseInt(m[1], 10), pages.length - 1); ouvrir(); }
})();
