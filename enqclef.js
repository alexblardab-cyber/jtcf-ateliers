/* ==========================================================================
   JTCF — ENQUÊTE · L'AFFAIRE DE LA CLÉ USB DISPARUE
   --------------------------------------------------------------------------
   Jeu d'enquête par équipes (façon Cluedo) : l'écran raconte, chaque équipe
   reçoit sur ses téléphones des indices SECRETS, différents des autres.
   Aucune équipe ne peut trouver seule : il faut parler, échanger, négocier.

   ► Tous les personnages sont inventés.
   ► Chaque tour a 5 indices secrets (un par équipe quand il y a 5 équipes ;
     avec moins d'équipes, certaines en reçoivent deux).
   ► Les identifiants (suspects, lieux, raisons) servent seulement dans
     « solution ». « libelles » (facultatif) change les trois questions,
     par exemple QUI ? / COMMENT ? / POURQUOI ?
   ========================================================================== */

window.JTCF_ENQUETES = window.JTCF_ENQUETES || {};

window.JTCF_ENQUETES['cle-usb'] = {
  titre: 'L\'affaire de la clé USB disparue',
  icone: '🔍',

  /* L'histoire racontée sur l'écran, diapositive par diapositive */
  histoire: [
    { emoji: '🏫', titre: 'Lundi matin, au centre de formation…',
      texte: 'Demain, c\'est le grand jour : les examens.<br>Tous les sujets sont sur <b>une seule clé USB</b>,<br>posée à 8 h sur le bureau de la salle de formation.' },
    { emoji: '😱', titre: '10 h : la clé a disparu !',
      texte: 'Plus rien sur le bureau.<br>Sans cette clé, <b>pas d\'examen demain</b>.<br>Six personnes étaient dans le centre ce matin-là…' },
    { emoji: '🕵️', titre: 'Les suspects', suspects: true },
    { emoji: '🎯', titre: 'Votre mission',
      texte: 'Trouver <b>QUI</b> a pris la clé, <b>OÙ</b> elle est cachée, et <b>POURQUOI</b>.<br><br>' +
             'Chaque équipe va recevoir des <b>indices secrets</b> sur ses téléphones.<br>' +
             'Aucune équipe ne peut trouver seule : <b>parlez, échangez, négociez !</b>' }
  ],

  suspects: [
    { id: 'kevin',    emoji: '🏃', nom: 'Kévin',          role: 'Alternant',                  desc: 'Toujours en retard, toujours essoufflé, toujours une excuse.' },
    { id: 'nadia',    emoji: '💁', nom: 'Nadia',          role: 'Secrétaire d\'accueil',       desc: 'Connaît tout le monde, sourit à tout le monde, a la clé de tous les tiroirs.' },
    { id: 'josette',  emoji: '🧹', nom: 'Josette',        role: 'Agente d\'entretien',         desc: 'Voit tout, entend tout… et range tout.' },
    { id: 'lucas',    emoji: '💻', nom: 'Lucas',          role: 'Stagiaire en informatique',  desc: 'Répare les ordinateurs. Et parfois, il les casse.' },
    { id: 'techer',   emoji: '📊', nom: 'Madame Técher',  role: 'Formatrice de comptabilité', desc: 'Ne perd jamais un centime… ni une clé USB.' },
    { id: 'directeur',emoji: '👔', nom: 'Le directeur',   role: 'Directeur du centre',        desc: 'Toujours au téléphone. Toujours pressé.' }
  ],

  lieux: [
    { id: 'formation', emoji: '📚', nom: 'La salle de formation' },
    { id: 'pause',     emoji: '☕', nom: 'La salle de pause' },
    { id: 'accueil',   emoji: '🛎️', nom: 'L\'accueil' },
    { id: 'bureau',    emoji: '🗄️', nom: 'Le bureau du directeur' },
    { id: 'photocop',  emoji: '🖨️', nom: 'Le local de la photocopieuse' },
    { id: 'parking',   emoji: '🚗', nom: 'Le parking' }
  ],

  raisons: [
    { id: 'tricher',  emoji: '📝', nom: 'Tricher à l\'examen' },
    { id: 'revendre', emoji: '💰', nom: 'La revendre' },
    { id: 'confondre',emoji: '🔀', nom: 'La confondre avec la sienne' },
    { id: 'virus',    emoji: '🦠', nom: 'La protéger d\'un virus' },
    { id: 'vengeance',emoji: '😠', nom: 'Se venger' },
    { id: 'surprise', emoji: '🎁', nom: 'Préparer une surprise' }
  ],

  /* Trois tours. « public » s'affiche sur l'écran, « secrets » partent sur
     les téléphones (un par équipe, dans l'ordre). */
  tours: [
    { titre: 'Qui était où ?',
      public: 'Kévin est arrivé à <b>9 h 45</b>, en courant, le souffle court…<br>Tout le monde l\'a vu passer devant la salle de formation.',
      secrets: [
        'Josette lavait les vitres du premier étage de 8 h à 10 h 30. Le directeur l\'a vue depuis son bureau tout ce temps.',
        'Lucas était en visio avec son tuteur de 8 h 30 à 10 h 30, caméra allumée. Le tuteur le confirme.',
        'Madame Técher était en réunion à Saint-Denis toute la matinée. Elle n\'est arrivée au centre qu\'à 13 h.',
        'À 9 h 45, Kévin a filé tout droit à la machine à café. La caméra de la salle de pause le filme devant sa tasse jusqu\'à 10 h 05.',
        'Le directeur a passé toute la matinée au téléphone dans son bureau, porte ouverte. Tout l\'étage l\'entendait parler.'
      ] },
    { titre: 'Où est la clé ?',
      public: 'La caméra de l\'entrée est formelle : <b>personne n\'est sorti du bâtiment</b> entre 8 h et midi.<br>La clé est donc encore à l\'intérieur.',
      secrets: [
        'Le bureau du directeur a été fouillé de fond en comble : tiroirs, armoire, poubelle. Rien.',
        'La photocopieuse est en panne depuis lundi. Le local est fermé à clé, et la seule clé est chez le réparateur.',
        'À 11 h, Josette a rangé et nettoyé toute la salle de pause. Elle n\'a trouvé que des miettes et une tasse orpheline.',
        'La salle de formation a été vidée pour préparer l\'examen : tables, tiroirs et armoires sont vides.',
        'À l\'accueil, un tiroir est fermé à clé… et une seule personne a la clé de ce tiroir.'
      ] },
    { titre: 'Pourquoi ?',
      public: 'Le directeur a enfin raccroché son téléphone. Il déclare :<br><b>« Celui ou celle qui a fait ça voulait faire plaisir à quelqu\'un. »</b>',
      secrets: [
        'L\'ordinateur garde la trace de chaque fichier ouvert : aucun sujet d\'examen n\'a été consulté. Personne n\'a voulu tricher.',
        'C\'est une vieille clé de 4 Go, toute rayée. Elle ne vaut pas un euro : personne ne voudrait l\'acheter.',
        'La clé porte une énorme étiquette rouge « EXAMENS ». Impossible de la confondre avec une autre.',
        'L\'antivirus du centre a été mis à jour la semaine dernière. Aucune alerte depuis.',
        'Cette semaine, quelqu\'un a demandé à tout le monde ses plus belles photos de l\'année… « pour un projet secret ».'
      ] }
  ],

  solution: { qui: 'nadia', ou: 'accueil', pourquoi: 'surprise' },

  /* La révélation, étape par étape */
  verite: {
    qui:      'C\'était <b>Nadia</b>, la secrétaire d\'accueil !',
    ou:       'La clé dormait bien au chaud dans <b>le tiroir fermé à clé de l\'accueil</b>.',
    pourquoi: 'Elle y ajoutait en secret <b>un diaporama des plus belles photos de l\'année</b>, pour la fête de fin de formation. Elle comptait la remettre avant midi… mais le téléphone de l\'accueil n\'a pas arrêté de sonner.',
    fausse:   { titre: 'ET KÉVIN ?', emoji: '🏃',
                texte: 'Et Kévin ? Il était juste… <b>en retard</b>. Comme d\'habitude. 😅<br>Tout le monde l\'a soupçonné, et il n\'y était pour rien.' },
    morale:   'On ne juge pas quelqu\'un sur les apparences.',
    apres:    'Kévin était le suspect idéal… et pourtant.<br>Avant d\'accuser, on écoute, on vérifie, on échange.'
  }
};
