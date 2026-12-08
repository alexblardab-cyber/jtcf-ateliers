/* ==========================================================================
   JTCF — ENQUÊTE · QUI A TUÉ MONSIEUR CACTUS ?
   Personnages inventés. Coupable : le directeur, qui l'a noyé en voulant
   bien faire. Fausse piste : Josette et son produit ménager.
   ========================================================================== */

window.JTCF_ENQUETES = window.JTCF_ENQUETES || {};

window.JTCF_ENQUETES['cactus'] = {
  titre: 'Qui a tué Monsieur Cactus ?',
  icone: '🌵',
  libelles: ['QUI ?', 'COMMENT ?', 'POURQUOI ?'],

  histoire: [
    { emoji: '🌵', titre: 'Monsieur Cactus',
      texte: 'Depuis trois ans, il trône sur le rebord de la fenêtre de l\'accueil.<br>Il ne parle pas, il ne se plaint jamais, <b>tout le monde l\'adore</b>.<br>On lui dit même bonjour le matin.' },
    { emoji: '🥀', titre: 'Lundi matin : le drame',
      texte: 'Monsieur Cactus est retrouvé <b>tout mou, jauni, penché sur le côté</b>.<br>Il est à l\'agonie.<br>Vendredi dernier encore, il allait très bien…' },
    { emoji: '🕵️', titre: 'Les suspects', suspects: true },
    { emoji: '🎯', titre: 'Votre mission',
      texte: 'Trouver <b>QUI</b> a fait ça, <b>COMMENT</b>, et <b>POURQUOI</b>.<br><br>' +
             'Chaque équipe va recevoir des <b>indices secrets</b> sur ses téléphones.<br>' +
             'Personne ne peut trouver seul : <b>parlez, échangez, négociez !</b>' }
  ],

  suspects: [
    { id: 'kevin',    emoji: '🏃', nom: 'Kévin',          role: 'Alternant',                  desc: 'Toujours en retard, toujours essoufflé, toujours une excuse.' },
    { id: 'nadia',    emoji: '💁', nom: 'Nadia',          role: 'Secrétaire d\'accueil',       desc: 'Connaît tout le monde, sourit à tout le monde, a la clé de tous les tiroirs.' },
    { id: 'josette',  emoji: '🧹', nom: 'Josette',        role: 'Agente d\'entretien',         desc: 'Voit tout, entend tout… et range tout.' },
    { id: 'lucas',    emoji: '💻', nom: 'Lucas',          role: 'Stagiaire en informatique',  desc: 'Répare les ordinateurs. Et parfois, il les casse.' },
    { id: 'techer',   emoji: '📊', nom: 'Madame Técher',  role: 'Formatrice de comptabilité', desc: 'Ne perd jamais un centime… ni une feuille de présence.' },
    { id: 'directeur',emoji: '👔', nom: 'Le directeur',   role: 'Directeur du centre',        desc: 'Toujours au téléphone. Toujours pressé. Grand ami des plantes.' }
  ],

  lieux: [
    { id: 'noye',     emoji: '🌊', nom: 'Noyé sous l\'eau' },
    { id: 'oublie',   emoji: '🏜️', nom: 'Oublié sans eau' },
    { id: 'cafe',     emoji: '☕', nom: 'Arrosé au café' },
    { id: 'produit',  emoji: '🧴', nom: 'Aspergé de produit ménager' },
    { id: 'placard',  emoji: '🌑', nom: 'Enfermé dans un placard noir' },
    { id: 'clim',     emoji: '❄️', nom: 'Gelé sous la clim' }
  ],

  raisons: [
    { id: 'bienfaire', emoji: '💚', nom: 'Il voulait bien faire' },
    { id: 'jalousie',  emoji: '😤', nom: 'Jaloux des compliments du cactus' },
    { id: 'allergie',  emoji: '🤧', nom: 'Une allergie aux plantes' },
    { id: 'accident',  emoji: '🙈', nom: 'Un simple accident' },
    { id: 'deco',      emoji: '🎨', nom: 'Changer la décoration' },
    { id: 'vacances',  emoji: '🏖️', nom: 'Un oubli pendant les vacances' }
  ],

  tours: [
    { titre: 'Qui était là ?',
      public: 'À côté du pot, on a retrouvé <b>une bouteille de produit ménager</b>.<br>Et tout le monde sait qui range les produits ménagers…',
      secrets: [
        'Josette était en congé toute la semaine dernière. Et la bouteille de produit ménager retrouvée près du pot est vide depuis un mois : elle la garde pour la recycler.',
        'Cette semaine, Kévin n\'est venu qu\'une fois, le lundi, et il est passé par la porte de derrière. Il n\'a jamais mis les pieds à l\'accueil.',
        'Nadia était en formation à Saint-Denis toute la semaine. Pendant son absence, c\'est quelqu\'un d\'autre qui a tenu l\'accueil…',
        'Lucas est allergique aux plantes : il ne s\'approche jamais à moins de trois mètres de l\'accueil. Il passe toujours par l\'atelier informatique.',
        'Madame Técher a passé la semaine en salle 3 à corriger des copies. Elle déjeunait sur place et n\'est jamais descendue.'
      ] },
    { titre: 'Comment ?',
      public: 'Le pot de Monsieur Cactus est <b>lourd… très lourd</b>.<br>Et la terre colle aux doigts.',
      secrets: [
        'Un cactus vient d\'un pays sec : quelques semaines sans eau ne lui font rien. Monsieur Cactus a déjà survécu à tout un mois d\'août sans personne.',
        'On a fait analyser la terre : pas la moindre trace de café. Seulement de l\'eau. Beaucoup d\'eau.',
        'Aucune odeur de produit, aucune trace blanche sur les épines : Monsieur Cactus n\'a jamais été aspergé.',
        'La poussière autour du pot n\'a pas bougé : Monsieur Cactus n\'a jamais quitté son rebord de fenêtre.',
        'La clim de l\'accueil est en panne depuis septembre. Il y fait plutôt chaud, là-bas.'
      ] },
    { titre: 'Pourquoi ?',
      public: 'Sur le pot, un post-it tout neuf :<br><b>« Courage mon grand, je m\'occupe de toi 💚 »</b>',
      secrets: [
        'Le pot a été arrosé tous les matins à 8 h pile, pendant cinq jours de suite. Ce n\'est pas un accident.',
        'Celui qui s\'est occupé du cactus cette semaine n\'a jamais éternué. Aucune allergie là-dedans.',
        'Personne n\'a demandé à changer la décoration. Monsieur Cactus a même été acheté par le directeur lui-même, il y a trois ans.',
        'Personne n\'est parti en vacances : au contraire, quelqu\'un s\'est occupé de Monsieur Cactus TOUS les jours.',
        'Dans le bureau du directeur, on a trouvé un livre : « Les plantes pour les nuls ». Il n\'a jamais été ouvert.'
      ] }
  ],

  solution: { qui: 'directeur', ou: 'noye', pourquoi: 'bienfaire' },

  verite: {
    qui:      'C\'était <b>le directeur</b> !',
    ou:       'Il l\'a <b>noyé</b> : un grand verre d\'eau tous les matins, pendant cinq jours.',
    pourquoi: 'Il <b>voulait bien faire</b> ! Pendant l\'absence de Nadia, il s\'est dit qu\'une plante, ça s\'arrose tous les jours… même un cactus.',
    fausse:   { titre: 'ET JOSETTE ?', emoji: '🧹',
                texte: 'Josette était <b>en congé</b>, et sa bouteille était vide depuis un mois.<br>La suspecte idéale… qui n\'y était pour rien. 😅<br><br>Bonne nouvelle : <b>Monsieur Cactus va mieux</b>. Rempoté dans de la terre sèche, il reprend des couleurs. 🌵' },
    morale:   'Vouloir bien faire ne suffit pas : on se renseigne avant d\'agir.',
    apres:    'Le directeur a enfin ouvert « Les plantes pour les nuls ».<br>Et Josette, elle, n\'a rien à se reprocher.'
  }
};
