/* ==========================================================================
   JTCF — ENQUÊTE · LE MYSTÈRE DU FRIGO
   Personnages inventés. « Coupable » : Josette, qui appliquait l'affiche du
   frigo (« tout repas sans nom sera retiré le soir ») et mettait les plats
   à l'abri au congélateur. Fausse piste : Lucas et ses miettes.
   ========================================================================== */

window.JTCF_ENQUETES = window.JTCF_ENQUETES || {};

window.JTCF_ENQUETES['frigo'] = {
  titre: 'Le mystère du frigo',
  icone: '🧊',
  libelles: ['QUI ?', 'OÙ ?', 'POURQUOI ?'],

  histoire: [
    { emoji: '🧊', titre: 'Le frigo de la salle de pause',
      texte: 'Tous les matins, chacun y dépose son repas.<br>Un cari, un rougail, un samoussa, un yaourt…<br>C\'est le cœur du centre.' },
    { emoji: '😱', titre: 'Depuis deux semaines…',
      texte: '<b>Des repas disparaissent !</b><br>Le cari de l\'un, le rougail de l\'autre… et même <b>le yaourt du directeur</b>, trois fois.<br>La salle de pause est en colère.' },
    { emoji: '🕵️', titre: 'Les suspects', suspects: true },
    { emoji: '🎯', titre: 'Votre mission',
      texte: 'Trouver <b>QUI</b> fait disparaître les repas, <b>OÙ</b> ils sont cachés, et <b>POURQUOI</b>.<br><br>' +
             'Chaque équipe va recevoir des <b>indices secrets</b> sur ses téléphones.<br>' +
             'Personne ne peut trouver seul : <b>parlez, échangez, négociez !</b>' }
  ],

  suspects: [
    { id: 'kevin',    emoji: '🏃', nom: 'Kévin',          role: 'Alternant',                  desc: 'Toujours en retard, toujours essoufflé, toujours une excuse.' },
    { id: 'nadia',    emoji: '💁', nom: 'Nadia',          role: 'Secrétaire d\'accueil',       desc: 'Connaît tout le monde, sourit à tout le monde.' },
    { id: 'josette',  emoji: '🧹', nom: 'Josette',        role: 'Agente d\'entretien',         desc: 'Voit tout, entend tout… et range tout. Elle travaille le soir.' },
    { id: 'lucas',    emoji: '💻', nom: 'Lucas',          role: 'Stagiaire en informatique',  desc: 'Toujours affamé. On l\'a vu avec des miettes sur son pull.' },
    { id: 'techer',   emoji: '📊', nom: 'Madame Técher',  role: 'Formatrice de comptabilité', desc: 'Compte tout. Même les yaourts.' },
    { id: 'directeur',emoji: '👔', nom: 'Le directeur',   role: 'Directeur du centre',        desc: 'Toujours au téléphone. Toujours pressé. Victime de trois vols de yaourt.' }
  ],

  lieux: [
    { id: 'congel',   emoji: '❄️', nom: 'Le congélateur du local technique' },
    { id: 'bureau',   emoji: '🗄️', nom: 'Le bureau du directeur' },
    { id: 'coffre',   emoji: '🚗', nom: 'Le coffre d\'une voiture' },
    { id: 'sac',      emoji: '🎒', nom: 'Un sac à dos' },
    { id: 'armoire',  emoji: '🗃️', nom: 'L\'armoire de la salle 3' },
    { id: 'haie',     emoji: '🌳', nom: 'Derrière la haie du parking' }
  ],

  raisons: [
    { id: 'reglement', emoji: '📏', nom: 'Appliquer le règlement du frigo' },
    { id: 'faim',      emoji: '🍲', nom: 'Avoir trop faim' },
    { id: 'chat',      emoji: '🐈', nom: 'Nourrir un chat errant' },
    { id: 'blague',    emoji: '😈', nom: 'Faire une blague' },
    { id: 'revendre',  emoji: '💸', nom: 'Revendre les plats' },
    { id: 'gouter',    emoji: '🧪', nom: 'Goûter toutes les recettes' }
  ],

  tours: [
    { titre: 'Qui ?',
      public: 'Lucas a été vu <b>avec des miettes de samoussa sur son pull</b>.<br>Et il a toujours faim…',
      secrets: [
        'Les miettes de Lucas ? Il achète ses samoussas à la boutique d\'en face. La vendeuse s\'en souvient : il en prend six tous les jours.',
        'Les repas disparaissent toujours le soir, après 17 h. Kévin, lui, part à 16 h 30 pile pour attraper son bus.',
        'Nadia ferme l\'accueil à 17 h et part aussitôt. La caméra de l\'entrée la voit sortir chaque soir à 17 h 02.',
        'Madame Técher ne vient au centre que le mardi et le jeudi. Or les repas disparaissent aussi le lundi, le mercredi et le vendredi.',
        'Le directeur part tous les soirs à 17 h pour aller chercher ses enfants. Et c\'est lui qui s\'est fait voler trois yaourts !'
      ] },
    { titre: 'Où sont les repas ?',
      public: 'Le compteur électrique le prouve : <b>chaque soir vers 18 h</b>, un appareil se met à tourner au rez-de-chaussée.',
      secrets: [
        'Le bureau du directeur est fermé à clé tous les soirs, et lui seul a la clé.',
        'Après 17 h, personne n\'est passé par le parking : la barrière garde la trace de chaque passage.',
        'Un samoussa, passe encore. Mais un cari entier dans un sac à dos ? Ça coulerait partout. Aucune tache, nulle part.',
        'L\'armoire de la salle 3 est pleine à craquer de classeurs. Impossible d\'y glisser même un yaourt.',
        'Derrière la haie du parking, on a trouvé… un chat. Bien nourri par les voisins. Mais aucun repas.'
      ] },
    { titre: 'Pourquoi ?',
      public: 'Les repas disparus ont tous <b>un point commun</b> :<br>aucun ne portait le nom de son propriétaire.',
      secrets: [
        'Josette apporte chaque jour un énorme cari fait maison. Elle ne manque de rien, et elle partage même avec les collègues.',
        'Le chat du parking déteste le cari, et les voisins le nourrissent déjà très bien.',
        'Personne n\'a ri, personne n\'a filmé, personne ne s\'est vanté : ce n\'était pas une blague.',
        'Aucun plat n\'a été vendu : ils sont tous là, entiers, bien froids.',
        'Pas une seule bouchée ne manque. Personne n\'a goûté quoi que ce soit.'
      ] }
  ],

  solution: { qui: 'josette', ou: 'congel', pourquoi: 'reglement' },

  verite: {
    qui:      'C\'était <b>Josette</b>, l\'agente d\'entretien !',
    ou:       'Chaque soir, elle rangeait les plats dans <b>le congélateur du local technique</b>.',
    pourquoi: 'Elle <b>appliquait le règlement</b> collé sur le frigo : « Tout repas sans nom sera retiré le soir ». Mais au lieu de les jeter, elle les mettait à l\'abri… en attendant que quelqu\'un les réclame. Personne ne lui a jamais rien demandé !',
    fausse:   { titre: 'ET LUCAS ?', emoji: '💻',
                texte: 'Ses miettes venaient de <b>la boutique d\'en face</b>.<br>Six samoussas par jour : ça ne se vole pas, ça se mérite. 😅' },
    morale:   'Un nom sur sa boîte, un mot à la bonne personne : parler évite bien des soupçons.',
    apres:    'Tous les plats ont été rendus à leurs propriétaires… avec un feutre pour écrire leur nom.<br>Et le directeur a retrouvé ses trois yaourts.'
  }
};
