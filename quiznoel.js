/* ==========================================================================
   JTCF — ATELIER · LE GRAND QUIZ DE FIN D'ANNÉE
   --------------------------------------------------------------------------
   Quiz de culture générale humoristique pour la dernière semaine de
   formation. Cinq manches, cinq catégories.
   ========================================================================== */

(function () {
  'use strict';
  var VF = JTCF_QUIZ.VF;     // ['VRAI', 'FAUX']

  JTCF_QUIZ.enregistrer('fin-annee',

  /* ---- L'atelier ------------------------------------------------------- */
  {
    titre: 'Le Grand Quiz de Fin d\'Année',
    icone: '🎄',
    couleur: '#B8322A',
    questions: [

      /* ── MANCHE 1 · INCROYABLE MAIS VRAI ? ───────────────────────────── */
      { manche:1, type:'vf', emoji:'🐙',
        enonce:'La pieuvre possède trois cœurs.',
        reponses:VF, bonne:0,
        debat:'Qui a déjà vu une pieuvre amoureuse ?',
        verdict:'Vrai, et même du sang bleu !',
        explication:'Deux cœurs servent aux branchies, le troisième au reste du corps. Elle a donc trois fois plus de raisons d\'avoir le cœur brisé.' },

      { manche:1, type:'vf', emoji:'🌕',
        enonce:'On peut voir la Grande Muraille de Chine depuis la Lune, à l\'œil nu.',
        reponses:VF, bonne:1,
        debat:'Qui y croyait depuis l\'école ?',
        verdict:'Faux, désolé !',
        explication:'Elle est très longue, mais beaucoup trop étroite. Depuis la Lune, même la Terre entière ressemble à une bille.' },

      { manche:1, type:'vf', emoji:'🍌',
        enonce:'Pour un botaniste, la banane est une baie… mais pas la fraise.',
        reponses:VF, bonne:0,
        debat:'Qui fait confiance aux botanistes ?',
        verdict:'Vrai, aussi bizarre que ça paraisse.',
        explication:'Les petits grains sur la fraise sont ses vrais fruits. La banane, elle, coche toutes les cases de la baie.' },

      { manche:1, type:'vf', emoji:'🎅',
        enonce:'C\'est une marque de soda qui a inventé le costume rouge du Père Noël.',
        reponses:VF, bonne:1,
        debat:'Qui avait entendu cette histoire ?',
        verdict:'Faux ! Une légende tenace.',
        explication:'Le Père Noël était déjà dessiné en rouge bien avant les publicités des années 1930. La marque a seulement rendu l\'image célèbre.' },

      { manche:1, type:'vf', emoji:'🍯',
        enonce:'Bien conservé, le miel ne se périme pratiquement jamais.',
        reponses:VF, bonne:0,
        debat:'Qui a un vieux pot au fond du placard ?',
        verdict:'Vrai !',
        explication:'On a retrouvé du miel encore comestible dans des tombes égyptiennes vieilles de milliers d\'années. Votre pot de 2019 va très bien.' },

      { manche:1, type:'vf', emoji:'🦩',
        enonce:'Les flamants roses naissent tout gris.',
        reponses:VF, bonne:0,
        debat:'Alors, d\'où vient le rose ?',
        verdict:'Vrai !',
        explication:'Ils deviennent roses grâce aux petites crevettes et aux algues qu\'ils mangent. Vous êtes ce que vous mangez.' },

      /* ── MANCHE 2 · LA RÉUNION LÉ LA ! ───────────────────────────────── */
      { manche:2, type:'choix', emoji:'⛰️', secondes:25,
        enonce:'Quel est le point culminant de La Réunion ?',
        reponses:['Le Piton de la Fournaise', 'Le Piton des Neiges', 'Le Grand Bénare', 'Le Maïdo'],
        bonne:1,
        verdict:'Le Piton des Neiges !',
        explication:'3 070 mètres : c\'est le plus haut sommet de l\'océan Indien. Prévoir un pull, même en décembre.' },

      { manche:2, type:'choix', emoji:'🥾', secondes:25,
        enonce:'Quel cirque n\'est accessible ni en voiture, ni en bus ?',
        reponses:['Cilaos', 'Salazie', 'Mafate', 'Le cirque de mon bureau le lundi matin'],
        bonne:2,
        verdict:'Mafate !',
        explication:'On y entre à pied ou en hélicoptère. Le bureau du lundi matin, lui, reste accessible… malheureusement.' },

      { manche:2, type:'choix', emoji:'🔢', secondes:20,
        enonce:'Quel est le numéro de département de La Réunion ?',
        reponses:['971', '972', '974', '976'],
        bonne:2,
        verdict:'974, évidemment !',
        explication:'971 c\'est la Guadeloupe, 972 la Martinique, 976 Mayotte. Le 974 reste le meilleur, c\'est connu.' },

      { manche:2, type:'choix', emoji:'🕊️', secondes:25,
        enonce:'Que célèbre-t-on à La Réunion le 20 décembre ?',
        reponses:['La fin de l\'année scolaire', 'L\'abolition de l\'esclavage', 'L\'arrivée des premiers habitants', 'La fête du letchi'],
        bonne:1,
        verdict:'L\'abolition de l\'esclavage.',
        explication:'Le 20 décembre 1848, l\'abolition a été proclamée à La Réunion. C\'est le Fèt Kaf, un jour férié et un moment de mémoire important pour toute l\'île.' },

      { manche:2, type:'choix', emoji:'🍒', secondes:20,
        enonce:'Quel fruit envahit les bords de route à La Réunion pour les fêtes ?',
        reponses:['La mangue', 'Le letchi', 'L\'ananas Victoria', 'Le fruit de la passion'],
        bonne:1,
        verdict:'Le letchi !',
        explication:'Décembre, c\'est la pleine saison. On en mange tellement qu\'on oublie parfois le dessert.' },

      /* ── MANCHE 3 · NOËL AUTOUR DU MONDE ─────────────────────────────── */
      { manche:3, type:'choix', emoji:'🍗', secondes:25,
        enonce:'Dans quel pays beaucoup de familles commandent du poulet frit dans un fast-food pour Noël ?',
        reponses:['États-Unis', 'Japon', 'Brésil', 'Canada'],
        bonne:1,
        verdict:'Au Japon !',
        explication:'Une publicité des années 1970 a lancé la mode, et elle n\'est jamais passée. Il faut parfois réserver son seau de poulet des semaines à l\'avance.' },

      { manche:3, type:'choix', emoji:'🧹', secondes:25,
        enonce:'En Norvège, que cache-t-on le soir de Noël ?',
        reponses:['Les cadeaux', 'Les balais', 'Les chaussettes', 'La télécommande'],
        bonne:1,
        verdict:'Les balais !',
        explication:'Selon la tradition, les sorcières sortent cette nuit-là et pourraient les voler pour s\'envoler. La télécommande, elle, est cachée toute l\'année.' },

      { manche:3, type:'choix', emoji:'🎄', secondes:25,
        enonce:'De quel pays vient la tradition du sapin de Noël décoré ?',
        reponses:['Allemagne', 'Italie', 'Finlande', 'Pôle Nord'],
        bonne:0,
        verdict:'D\'Allemagne !',
        explication:'La tradition s\'est développée en Allemagne et en Alsace, puis s\'est répandue partout. Même sous 30 degrés à La Réunion.' },

      { manche:3, type:'choix', emoji:'🦌', secondes:20,
        enonce:'Comment s\'appelle le renne au nez rouge du Père Noël ?',
        reponses:['Rudolph', 'Robert', 'Rodrigue', 'Raymond'],
        bonne:0,
        verdict:'Rudolph !',
        explication:'Robert, Rodrigue et Raymond ont postulé, mais leur nez n\'éclairait pas assez.' },

      /* ── MANCHE 4 · LE BUREAU EN FOLIE ───────────────────────────────── */
      { manche:4, type:'choix', emoji:'🔑', secondes:25,
        enonce:'D\'après les classements annuels, quel est le mot de passe le plus utilisé au monde ?',
        reponses:['motdepasse', '123456', 'azerty', 'soleil974'],
        bonne:1,
        verdict:'123456 !',
        explication:'Il se casse en moins d\'une seconde. Si c\'est le vôtre, vous savez ce qu\'il vous reste à faire ce soir.' },

      { manche:4, type:'choix', emoji:'📧',
        titreCourt:'Le mail de trop',
        enonce:'Vous envoyez par erreur « Réponse à tous » à toute l\'entreprise. Que faites-vous ?',
        reponses:[
          'Je déménage sans laisser d\'adresse',
          'J\'envoie un court message d\'excuse, sans en faire trop',
          'Je renvoie trois fois pour vérifier que ça marche',
          'Je fais comme si c\'était voulu'
        ],
        bonne:1, bareme:[20, 150, 0, 60],
        debat:'Qui a déjà vécu ce moment de solitude ?',
        verdict:'Un mot d\'excuse, et on passe à autre chose.',
        explication:'Tout le monde l\'a déjà fait. Une excuse courte montre qu\'on assume, sans transformer l\'erreur en feuilleton.' },

      { manche:4, type:'choix', emoji:'✍️', secondes:25,
        enonce:'Dans un mail professionnel, quelle formule de fin est la plus adaptée pour un premier contact ?',
        reponses:['Bisous', 'Cordialement', 'Bon ben voilà', 'À plus dans le bus'],
        bonne:1,
        verdict:'Cordialement !',
        explication:'Simple, poli, passe-partout. « Bisous », on le garde pour la famille… et encore.' },

      { manche:4, type:'choix', emoji:'☕', secondes:25,
        enonce:'Quelle est la principale cause de disparition des tasses dans un bureau ?',
        reponses:['Un voleur organisé', 'Les tasses partent en vacances', 'Elles s\'empilent sur les bureaux des collègues', 'Le photocopieur les mange'],
        bonne:2,
        verdict:'Les bureaux des collègues !',
        explication:'Aucune étude scientifique, mais une certitude : allez vérifier le bureau d\'à côté. Et rangez votre tasse.' },

      { manche:4, type:'vf', emoji:'🖨️',
        enonce:'Le photocopieur tombe toujours en panne quand on est pressé.',
        reponses:VF, bonne:0,
        debat:'Qui a des preuves ?',
        verdict:'Vrai. Tout le monde le sait.',
        explication:'Ce n\'est pas démontré scientifiquement, mais aucun assistant de direction n\'a jamais prouvé le contraire.' },

      /* ── MANCHE 5 · QUI SUIS-JE ? ────────────────────────────────────── */
      { manche:5, type:'mystere', emoji:'🔍',
        enonce:'Qui suis-je ?',
        indices:[
          'Je ne travaille qu\'une nuit par an.',
          'Je descends par des cheminées… même là où il n\'y en a pas.',
          'Je suis toujours habillé chaudement, même sous 30 degrés.'
        ],
        reponses:['Un ramoneur', 'Le Père Noël', 'Un livreur de colis', 'Le directeur en décembre'],
        bonne:1,
        verdict:'Le Père Noël !',
        explication:'Le seul salarié qui fait toute son année en une nuit. Respect.' },

      { manche:5, type:'mystere', emoji:'🔍',
        enonce:'Qui suis-je ?',
        indices:[
          'J\'ai trois côtés.',
          'Je suis croustillant à l\'extérieur.',
          'On me trouve dans tous les pique-niques réunionnais.'
        ],
        reponses:['Le bonbon piment', 'Le bouchon', 'Le samoussa', 'Le pâté créole'],
        bonne:2,
        verdict:'Le samoussa !',
        explication:'Trois côtés, zéro reste. Le roi incontesté de l\'apéro péi.' },

      { manche:5, type:'mystere', emoji:'🔍',
        enonce:'Qui suis-je ?',
        indices:[
          'Je me réveille plusieurs fois par an.',
          'Quand je m\'agite, tout le monde vient me regarder.',
          'Je fais grandir l\'île petit à petit.'
        ],
        reponses:['Le Piton de la Fournaise', 'Un apprenti le lundi', 'Le Piton des Neiges', 'Le soleil'],
        bonne:0,
        verdict:'Le Piton de la Fournaise !',
        explication:'C\'est l\'un des volcans les plus actifs du monde. L\'apprenti du lundi, lui, ne se réveille qu\'une fois… et difficilement.' },

      { manche:5, type:'mystere', emoji:'🔍',
        enonce:'Qui suis-je ?',
        indices:[
          'J\'ai disparu depuis plus de 300 ans.',
          'Je ne savais pas voler.',
          'Je vivais sur l\'île voisine, à Maurice.'
        ],
        reponses:['Le tangue', 'Le dodo', 'Le paille-en-queue', 'Le mammouth'],
        bonne:1,
        verdict:'Le dodo !',
        explication:'Le célèbre oiseau de l\'île Maurice a disparu à la fin du XVIIe siècle. Il est devenu le symbole des espèces à protéger.' }
    ],

    /* L'écran de fin projeté après le podium */
    final: {
      titre: 'Bonnes fêtes à toutes et à tous !',
      regles: [
        ['🎓', 'Bravo pour cette année', 'Vous avez beaucoup appris, en salle comme en entreprise.'],
        ['🔋', 'Reposez-vous bien', 'Profitez des fêtes pour recharger les batteries.'],
        ['🤝', 'Gardez le lien', 'L\'équipe JTCF reste disponible si vous en avez besoin.'],
        ['🚀', 'À l\'année prochaine', 'On reprend ensemble avec de nouveaux objectifs.']
      ],
      mot: 'Toute l\'équipe JT Conseil Formation vous souhaite de très belles fêtes de fin d\'année.'
    }
  }
  ,
  /* ---- Ses manches ----------------------------------------------------- */
  {
    1: { titre: 'Incroyable mais vrai ?', sous: 'Six affirmations étonnantes.<br>Vrai… ou faux ?' },
    2: { titre: 'La Réunion lé la !',      sous: 'Êtes-vous vraiment incollables sur notre île ?' },
    3: { titre: 'Noël autour du monde',    sous: 'Les traditions les plus surprenantes de la planète.' },
    4: { titre: 'Le bureau en folie',      sous: 'La vie de bureau… version humour.' },
    5: { titre: 'Qui suis-je ?',           sous: 'Trois indices pour deviner.<br>Plus vous trouvez tôt, plus ça rapporte.' }
  }

  );

})();
