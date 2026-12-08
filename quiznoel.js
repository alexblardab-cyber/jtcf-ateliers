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

      { manche:1, type:'vf', emoji:'🦐',
        enonce:'Le cœur de la crevette se trouve dans sa tête.',
        reponses:VF, bonne:0,
        debat:'Qui va regarder sa crevette autrement ?',
        verdict:'Vrai !',
        explication:'Il est logé dans la partie avant, celle qu\'on enlève souvent. La crevette a donc vraiment la tête sur le cœur.' },

      { manche:1, type:'vf', emoji:'🐠',
        enonce:'Le poisson rouge a une mémoire de trois secondes.',
        reponses:VF, bonne:1,
        debat:'Qui a déjà eu un poisson rouge rancunier ?',
        verdict:'Faux !',
        explication:'Des expériences montrent qu\'il se souvient de certaines choses pendant des semaines, voire des mois. Il vous a reconnu, c\'est certain.' },

      { manche:1, type:'vf', emoji:'🐌',
        enonce:'L\'escargot possède des milliers de dents.',
        reponses:VF, bonne:0,
        debat:'Qui l\'aurait parié ?',
        verdict:'Vrai !',
        explication:'Elles sont minuscules et alignées sur une sorte de langue râpeuse. Pas besoin de dentiste, elles se renouvellent.' },

      { manche:1, type:'vf', emoji:'🐄',
        enonce:'Selon des chercheurs, les vaches stressent moins quand elles sont avec leur meilleure amie.',
        reponses:VF, bonne:0,
        debat:'Et vous, vous travaillez mieux à côté de qui ?',
        verdict:'Vrai !',
        explication:'Des études ont mesuré un rythme cardiaque plus calme quand elles sont avec une compagne préférée. Comme nous en binôme.' },

      { manche:1, type:'vf', emoji:'🦄',
        enonce:'L\'animal national officiel de l\'Écosse est la licorne.',
        reponses:VF, bonne:0,
        debat:'Qui pense que c\'est une blague ?',
        verdict:'Vrai, aussi absurde que ça paraisse !',
        explication:'La licorne figure sur les armoiries écossaises depuis des siècles. Avantage : elle ne coûte rien en croquettes.' },

      { manche:1, type:'vf', emoji:'🧊',
        enonce:'Le wombat, un petit animal d\'Australie, fait des crottes en forme de cube.',
        reponses:VF, bonne:0,
        debat:'Qui veut voir une photo ? (Non.)',
        verdict:'Vrai ! Des petits cubes bien rangés.',
        explication:'Grâce à la forme de son intestin, ses crottes ne roulent pas. Il s\'en sert pour marquer son territoire, posées sur des cailloux.' },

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

      { manche:2, type:'choix', emoji:'🏛️', secondes:20,
        enonce:'Quelle ville est le chef-lieu de La Réunion ?',
        reponses:['Saint-Pierre', 'Saint-Paul', 'Saint-Denis', 'Saint-Joseph'],
        bonne:2,
        verdict:'Saint-Denis !',
        explication:'C\'est là que siègent la préfecture et la Région. Saint-Joseph reste la capitale du curcuma, et c\'est déjà pas mal.' },

      { manche:2, type:'choix', emoji:'🗺️', secondes:25,
        enonce:'Quelle est la commune la plus étendue de La Réunion ?',
        reponses:['Saint-Paul', 'Saint-Benoît', 'Le Tampon', 'Saint-Philippe'],
        bonne:0,
        verdict:'Saint-Paul !',
        explication:'Plus de 240 km², du littoral jusqu\'aux hauts, avec une partie de Mafate. Il faut du temps pour en faire le tour.' },

      { manche:2, type:'choix', emoji:'🫘', secondes:20,
        enonce:'Quelle spécialité a fait la réputation de Cilaos ?',
        reponses:['Les lentilles', 'Le café', 'La vanille', 'Les pommes'],
        bonne:0,
        verdict:'Les lentilles !',
        explication:'Petites, savoureuses et cultivées en altitude. Avec un bon rougail saucisses, c\'est imbattable.' },

      { manche:2, type:'choix', emoji:'🦔', secondes:20,
        enonce:'À La Réunion, qu\'est-ce qu\'un tangue ?',
        reponses:['Une danse', 'Un petit mammifère couvert de piquants', 'Un piment très fort', 'Une vague de Saint-Leu'],
        bonne:1,
        verdict:'Un petit mammifère !',
        explication:'Il ressemble un peu à un hérisson et sort surtout à la saison chaude. On le croise plus souvent sur la route que dans un bureau.' },

      { manche:2, type:'choix', emoji:'🐦', secondes:20,
        enonce:'Quel oiseau blanc à longue queue est un symbole de La Réunion ?',
        reponses:['Le martin', 'Le paille-en-queue', 'Le bulbul', 'La mouette'],
        bonne:1,
        verdict:'Le paille-en-queue !',
        explication:'On le reconnaît à ses deux longues plumes de queue. On le voit planer près des falaises et des ravines.' },

      { manche:2, type:'choix', emoji:'🗣️', secondes:20,
        enonce:'À La Réunion, quelqu\'un vous dit « Mi sa vien ». Que va-t-il faire ?',
        reponses:['Il va venir', 'Il vous vend du vin', 'Il est fâché', 'Il a perdu son chien'],
        bonne:0,
        verdict:'Il va venir !',
        explication:'« Mi sa vien » veut dire « je vais venir ». Il n\'a juste pas précisé quand…' },

      { manche:2, type:'choix', emoji:'🦎', secondes:20,
        enonce:'À La Réunion, quel animal surnomme-t-on « l\'endormi » ?',
        reponses:['Le chat de la voisine', 'Le caméléon', 'Le tangue', 'Le collègue le lundi matin'],
        bonne:1,
        verdict:'Le caméléon !',
        explication:'Il avance si lentement qu\'on le croirait endormi. Le collègue du lundi matin, lui, n\'a pas encore de surnom officiel.' },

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

      { manche:3, type:'choix', emoji:'🦌', secondes:20,
        enonce:'Sans compter Rudolph, combien de rennes tirent le traîneau du Père Noël ?',
        reponses:['4', '6', '8', '12'],
        bonne:2,
        verdict:'Huit !',
        explication:'Tornade, Danseur, Furie, Fringant, Comète, Cupidon, Tonnerre et Éclair. Une vraie équipe, avec un manager au nez rouge.' },

      { manche:3, type:'choix', emoji:'🧙‍♀️', secondes:25,
        enonce:'En Italie, qui apporte des cadeaux aux enfants le 6 janvier ?',
        reponses:['La Befana, une gentille sorcière', 'Le Pape', 'Un dragon', 'Le facteur'],
        bonne:0,
        verdict:'La Befana !',
        explication:'Elle passe sur son balai et dépose des bonbons aux enfants sages… et du charbon aux autres.' },

      { manche:3, type:'choix', emoji:'⛵', secondes:25,
        enonce:'Aux Pays-Bas, comment Saint-Nicolas arrive-t-il chaque année ?',
        reponses:['En avion', 'En bateau', 'En trottinette', 'En traîneau'],
        bonne:1,
        verdict:'En bateau !',
        explication:'Selon la tradition, il arrive d\'Espagne par la mer, et des foules l\'accueillent sur les quais.' },

      { manche:3, type:'choix', emoji:'🇮🇸', secondes:25,
        enonce:'En Islande, combien de lutins farceurs viennent rendre visite aux enfants avant Noël ?',
        reponses:['3', '7', '13', '24'],
        bonne:2,
        verdict:'Treize !',
        explication:'Un par nuit pendant les treize nuits avant Noël. L\'un d\'eux a la réputation de voler les saucisses.' },

      { manche:3, type:'choix', emoji:'🪅', secondes:25,
        enonce:'Au Mexique, combien de nuits de fête, les « Posadas », précèdent Noël ?',
        reponses:['3', '9', '15', '30'],
        bonne:1,
        verdict:'Neuf !',
        explication:'Du 16 au 24 décembre, avec chants, processions et piñatas. Neuf soirées de fête : on comprend mieux l\'ambiance.' },

      { manche:3, type:'choix', emoji:'🏄', secondes:20,
        enonce:'En Australie, à quelle saison tombe Noël ?',
        reponses:['L\'hiver', 'Le printemps', 'L\'été', 'L\'automne'],
        bonne:2,
        verdict:'L\'été, comme chez nous !',
        explication:'Barbecue et plage au menu. Le Père Noël y est parfois représenté en short, sur une planche de surf.' },

      { manche:3, type:'choix', emoji:'🪵', secondes:25,
        enonce:'En Catalogne, que tapent les enfants avec un bâton à Noël pour qu\'il « fasse caca » des cadeaux ?',
        reponses:['Un âne en peluche', 'Une bûche avec un visage', 'Le sapin', 'Le tonton'],
        bonne:1,
        verdict:'Une bûche avec un visage !',
        explication:'Elle s\'appelle le « Caga Tió ». On la nourrit pendant des jours, puis on la tape en chantant… et elle « fait » des bonbons. Oui, vraiment.' },

      { manche:3, type:'choix', emoji:'🕸️', secondes:25,
        enonce:'En Ukraine, quelle décoration surprenante accroche-t-on souvent dans le sapin ?',
        reponses:['Des chaussettes sales', 'Des toiles d\'araignée', 'Des piments', 'Des factures impayées'],
        bonne:1,
        verdict:'Des toiles d\'araignée !',
        explication:'Une légende raconte qu\'une araignée a décoré le sapin d\'une famille pauvre. Ses toiles se sont changées en or et en argent au matin de Noël.' },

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

      { manche:4, type:'vf', emoji:'🌙',
        enonce:'Envoyer des mails professionnels à 23 h montre surtout qu\'on est très motivé.',
        reponses:VF, bonne:1,
        debat:'Et celui qui les reçoit, il en pense quoi ?',
        verdict:'Faux !',
        explication:'Les salariés ont un droit à la déconnexion. Programmer l\'envoi pour le lendemain matin, c\'est plus respectueux… et moins inquiétant.' },

      { manche:4, type:'choix', emoji:'📎', secondes:20,
        enonce:'Dans un mail, que signifie « PJ » ?',
        reponses:['Pyjama', 'Pièce jointe', 'Petit-déjeuner', 'Projet judiciaire'],
        bonne:1,
        verdict:'Pièce jointe !',
        explication:'Et le grand classique : écrire « voir PJ »… en oubliant de la joindre.' },

      { manche:4, type:'choix', emoji:'⚡', secondes:20,
        enonce:'Que veut dire « ASAP » dans un message ?',
        reponses:['Après Sieste, Avant Pause', 'Aussi vite que possible', 'Avec Sucre Avec Pain', 'À Samedi, Avec Plaisir'],
        bonne:1,
        verdict:'Aussi vite que possible !',
        explication:'C\'est l\'abréviation anglaise de « as soon as possible ». À utiliser avec modération, sinon tout devient urgent.' },

      { manche:4, type:'choix', emoji:'📄', secondes:20,
        enonce:'Que signifie « CDI » ?',
        reponses:['Café Débordant Interdit', 'Contrat à durée indéterminée', 'Collègue Distrait Incorrigible', 'Centre de documentation informatique'],
        bonne:1,
        verdict:'Contrat à durée indéterminée !',
        explication:'Le contrat de référence en France. Le café débordant, lui, reste interdit dans tous les contrats.' },

      { manche:4, type:'choix', emoji:'🥛',
        titreCourt:'Le yaourt disparu',
        enonce:'Votre yaourt a encore disparu du frigo de la salle de pause. Que faites-vous ?',
        reponses:[
          'J\'organise une enquête avec relevé d\'empreintes',
          'Je mets un mot sympa et je note mon nom sur mes affaires',
          'Je mange le yaourt de quelqu\'un d\'autre pour me venger',
          'Je ne dis rien et je rumine pendant trois mois'
        ],
        bonne:1, bareme:[60, 150, 0, 30],
        debat:'Qui a déjà été victime ?',
        verdict:'Un mot sympa et un nom sur la boîte.',
        explication:'Souvent, c\'est une erreur et pas un vol. Un message calme règle le problème sans abîmer l\'ambiance.' },

      { manche:4, type:'choix', emoji:'⏳',
        titreCourt:'La réunion qui déborde',
        enonce:'La réunion devait durer 30 minutes, elle en est à 1 h 15. Vous avez un autre rendez-vous. Que faites-vous ?',
        reponses:[
          'Je fais semblant d\'avoir un appel urgent',
          'Je préviens poliment que je dois partir et je demande le compte-rendu',
          'Je reste et je rate mon rendez-vous',
          'Je m\'endors discrètement'
        ],
        bonne:1, bareme:[40, 150, 60, 0],
        debat:'Partir avant la fin, c\'est impoli ?',
        verdict:'Prévenir et demander le compte-rendu.',
        explication:'C\'est honnête, ça respecte vos engagements, et vous ne perdez pas l\'information.' },

      { manche:4, type:'choix', emoji:'🗒️', secondes:25,
        enonce:'Le Post-it est né d\'une erreur. Que cherchait-on à fabriquer au départ ?',
        reponses:['Une colle super forte', 'Un chewing-gum', 'Du papier peint', 'Un pansement'],
        bonne:0,
        verdict:'Une colle super forte !',
        explication:'Le chercheur a obtenu… une colle qui colle à peine. Raté total, devenu des années plus tard un succès mondial. Comme quoi, une erreur peut finir sur tous les bureaux.' },

      { manche:4, type:'choix', emoji:'🔇', secondes:20,
        enonce:'En visio, vous parlez depuis deux minutes… micro coupé. Quelle phrase allez-vous entendre ?',
        reponses:['« Tu es en muet ! »', '« Quelle belle voix ! »', '« Merci pour ce silence »', '« Tu peux répéter en créole ? »'],
        bonne:0,
        verdict:'« Tu es en muet ! »',
        explication:'La phrase la plus prononcée en visio depuis 2020. Juste devant « On m\'entend, là ? ».' },

      { manche:4, type:'choix', emoji:'📧', secondes:20,
        enonce:'Dans un mail, que veut dire « CC » ?',
        reponses:['Coucou collègue', 'Copie carbone', 'Café crème', 'Ça commence…'],
        bonne:1,
        verdict:'Copie carbone !',
        explication:'Un souvenir de l\'époque du papier carbone. On met en copie les personnes à informer… pas toute l\'entreprise, merci.' },

      { manche:4, type:'choix', emoji:'🧠', secondes:25,
        enonce:'D\'après des chercheurs, combien de temps faut-il en moyenne pour se remettre vraiment au travail après avoir été interrompu ?',
        reponses:['30 secondes', '2 minutes', 'Environ 23 minutes', 'Trois jours'],
        bonne:2,
        verdict:'Environ 23 minutes !',
        explication:'Une étude américaine l\'a mesuré. Donc le collègue qui passe « juste pour une petite question », il vous coûte une demi-heure.' },

      { manche:4, type:'choix', emoji:'🕖', secondes:20,
        enonce:'Vendredi, 18 h 59, un collègue vous répond juste « Bien reçu 👍 ». Que veut-il vraiment dire ?',
        reponses:['« Je m\'en occupe tout de suite »', '« J\'en parlerai lundi »', '« Je t\'adore »', '« Je suis déjà en week-end »'],
        bonne:1,
        verdict:'« J\'en parlerai lundi » !',
        explication:'Traduction officielle du pouce levé du vendredi soir. Et lundi, c\'est vous qui relancez.' },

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
        explication:'Le célèbre oiseau de l\'île Maurice a disparu à la fin du XVIIe siècle. Il est devenu le symbole des espèces à protéger.' },

      { manche:5, type:'mystere', emoji:'🔍',
        enonce:'Qui suis-je ?',
        indices:[
          'Je fais beaucoup de bruit pour pas grand-chose.',
          'Je me bloque toujours au pire moment.',
          'On me nourrit avec des feuilles A4.'
        ],
        reponses:['Le photocopieur', 'Le chef', 'Le distributeur de boissons', 'Le stagiaire'],
        bonne:0,
        verdict:'Le photocopieur !',
        explication:'Bourrage papier en salle 2. Encore.' },

      { manche:5, type:'mystere', emoji:'🔍',
        enonce:'Qui suis-je ?',
        indices:[
          'On me mange presque tous les jours à La Réunion.',
          'J\'arrive avec du riz et des grains.',
          'Je peux être au poulet, au porc ou aux crevettes.'
        ],
        reponses:['Le rougail', 'Le cari', 'Le civet', 'Le gratin'],
        bonne:1,
        verdict:'Le cari !',
        explication:'Le plat roi de l\'île. Chaque famille a sa recette, et chacune est la meilleure.' },

      { manche:5, type:'mystere', emoji:'🔍',
        enonce:'Qui suis-je ?',
        indices:[
          'Sans moi, beaucoup de gens ne se réveillent pas vraiment.',
          'Je suis le lieu de toutes les discussions au bureau.',
          'Je fais « pschhh » et je sens bon.'
        ],
        reponses:['La photocopieuse', 'La machine à café', 'La climatisation', 'Le micro-ondes'],
        bonne:1,
        verdict:'La machine à café !',
        explication:'Le vrai centre névralgique de toute entreprise. Les meilleures idées y naissent.' },

      { manche:5, type:'mystere', emoji:'🔍',
        enonce:'Qui suis-je ?',
        indices:[
          'Je vis dans l\'océan depuis des millions d\'années.',
          'Je reviens pondre sur la plage où je suis née.',
          'À Saint-Leu, un centre de soins porte mon nom.'
        ],
        reponses:['Le requin', 'La baleine', 'La tortue marine', 'Le dauphin'],
        bonne:2,
        verdict:'La tortue marine !',
        explication:'Kélonia, à Saint-Leu, soigne et étudie les tortues de l\'océan Indien.' },

      { manche:5, type:'mystere', emoji:'🔍',
        enonce:'Qui suis-je ?',
        indices:[
          'Je reviens chaque semaine.',
          'Tout le monde dit qu\'il ne m\'aime pas.',
          'Je viens juste après le dimanche.'
        ],
        reponses:['Le vendredi', 'Le lundi', 'Le jour férié', 'Le mercredi'],
        bonne:1,
        verdict:'Le lundi !',
        explication:'Le jour le plus détesté de la semaine. Pourtant, c\'est lui qui nous réunit aujourd\'hui.' },

      { manche:5, type:'mystere', emoji:'🔍',
        enonce:'Qui suis-je ?',
        indices:[
          'On me décore une fois par an.',
          'On dépose des cadeaux à mes pieds.',
          'Après les fêtes, on m\'oublie dans un coin.'
        ],
        reponses:['Le sapin de Noël', 'Le Père Noël', 'Le paillasson', 'Le directeur'],
        bonne:0,
        verdict:'Le sapin de Noël !',
        explication:'Qu\'il soit vrai ou en plastique, il reste la star de décembre.' },
      { manche:5, type:'mystere', emoji:'🔍',
        enonce:'Qui suis-je ?',
        indices:[
          'Je pars à deux dans la machine à laver.',
          'J\'en ressors toute seule.',
          'Personne n\'a jamais su où était passée ma jumelle.'
        ],
        reponses:['Une chaussette', 'Un slip', 'Une petite cuillère', 'Un parapluie'],
        bonne:0,
        verdict:'La chaussette !',
        explication:'Le plus grand mystère de l\'humanité. Quelque part, il existe un pays rempli de chaussettes seules.' },

      { manche:5, type:'mystere', emoji:'🔍',
        enonce:'Qui suis-je ?',
        indices:[
          'Je sonne tous les matins et tout le monde veut me faire taire.',
          'On me repousse de cinq minutes… puis encore cinq.',
          'Aujourd\'hui, je vis souvent dans votre téléphone.'
        ],
        reponses:['Le coq', 'Le réveil', 'Le patron', 'La voisine'],
        bonne:1,
        verdict:'Le réveil !',
        explication:'Le seul objet qu\'on insulte tous les matins… et qu\'on remet en marche tous les soirs.' }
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
    1: { titre: 'Incroyable mais vrai ?', sous: 'Douze affirmations étonnantes.<br>Vrai… ou faux ?' },
    2: { titre: 'La Réunion lé la !',      sous: 'Êtes-vous vraiment incollables sur notre île ?' },
    3: { titre: 'Noël autour du monde',    sous: 'Les traditions les plus surprenantes de la planète.' },
    4: { titre: 'Le bureau en folie',      sous: 'La vie de bureau… version humour.' },
    5: { titre: 'Qui suis-je ?',           sous: 'Trois indices pour deviner.<br>Plus vous trouvez tôt, plus ça rapporte.' + '<br>Dernière manche avant le podium !' },
  }

  );

})();
