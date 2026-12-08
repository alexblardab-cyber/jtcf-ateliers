/* ==========================================================================
   JTCF — ENQUÊTE · MORT DE RIRE EN SALLE 2
   Personnages inventés. Coupable : Madame Técher, la plus sérieuse, qui a
   caché une blague dans le diaporama pour détendre la classe avant l'examen.
   Fausse piste : Kévin, le roi des blagues.
   ========================================================================== */

window.JTCF_ENQUETES = window.JTCF_ENQUETES || {};

window.JTCF_ENQUETES['fou-rire'] = {
  titre: 'Mort de rire en salle 2',
  icone: '😂',
  libelles: ['QUI ?', 'OÙ ?', 'POURQUOI ?'],

  histoire: [
    { emoji: '🏫', titre: 'Jeudi, 9 h, salle 2',
      texte: 'Monsieur Bernard, le formateur remplaçant, fait réviser la classe.<br>Dans une heure, c\'est <b>l\'examen</b>.<br>L\'ambiance est tendue. Personne ne parle.' },
    { emoji: '😱', titre: 'Soudain…',
      texte: 'Monsieur Bernard pousse un drôle de cri… et <b>s\'effondre par terre</b>.<br>Immobile. Les yeux fermés. Il tremble.<br>Panique générale dans la salle !' },
    { emoji: '😂', titre: 'Il est… MORT DE RIRE !',
      texte: 'Fausse alerte : Monsieur Bernard est <b>plié de rire</b>.<br>Il n\'arrive plus à parler, il pleure de rire.<br>Quelqu\'un a caché <b>une blague</b> quelque part dans la salle…' },
    { emoji: '🕵️', titre: 'Les suspects', suspects: true },
    { emoji: '🎯', titre: 'Votre mission',
      texte: 'Trouver <b>QUI</b> a écrit la blague, <b>OÙ</b> elle était cachée, et <b>POURQUOI</b>.<br><br>' +
             'Chaque équipe va recevoir des <b>indices secrets</b> sur ses téléphones.<br>' +
             'Personne ne peut trouver seul : <b>parlez, échangez, négociez !</b>' }
  ],

  suspects: [
    { id: 'kevin',    emoji: '🏃', nom: 'Kévin',          role: 'Alternant',                  desc: 'Toujours en retard… et toujours une blague à raconter.' },
    { id: 'nadia',    emoji: '💁', nom: 'Nadia',          role: 'Secrétaire d\'accueil',       desc: 'Connaît tout le monde, sourit à tout le monde.' },
    { id: 'josette',  emoji: '🧹', nom: 'Josette',        role: 'Agente d\'entretien',         desc: 'Voit tout, entend tout… et range tout.' },
    { id: 'lucas',    emoji: '💻', nom: 'Lucas',          role: 'Stagiaire en informatique',  desc: 'Répare les ordinateurs. Et parfois, il les casse.' },
    { id: 'techer',   emoji: '📊', nom: 'Madame Técher',  role: 'Formatrice de comptabilité', desc: 'La plus sérieuse du centre. On ne l\'a jamais vue rire.' },
    { id: 'directeur',emoji: '👔', nom: 'Le directeur',   role: 'Directeur du centre',        desc: 'Toujours au téléphone. Toujours pressé.' }
  ],

  lieux: [
    { id: 'copie',      emoji: '📄', nom: 'Dans une copie d\'examen' },
    { id: 'postit',     emoji: '🗒️', nom: 'Sur un post-it sous la table' },
    { id: 'mail',       emoji: '📧', nom: 'Dans un mail' },
    { id: 'gobelet',    emoji: '🥤', nom: 'Sur son gobelet' },
    { id: 'diaporama',  emoji: '📽️', nom: 'Dans le diaporama du cours' },
    { id: 'emargement', emoji: '📋', nom: 'Sur la feuille d\'émargement' }
  ],

  raisons: [
    { id: 'detendre',     emoji: '😌', nom: 'Détendre la classe avant l\'examen' },
    { id: 'anniversaire', emoji: '🎂', nom: 'Fêter son anniversaire' },
    { id: 'deconcentrer', emoji: '😈', nom: 'Déconcentrer tout le monde' },
    { id: 'remercier',    emoji: '🎁', nom: 'Remercier Monsieur Bernard' },
    { id: 'erreur',       emoji: '🙃', nom: 'Une erreur : c\'était pour un copain' },
    { id: 'video',        emoji: '📸', nom: 'Faire une vidéo pour les réseaux' }
  ],

  tours: [
    { titre: 'Qui a écrit la blague ?',
      public: 'Kévin, <b>le roi des blagues</b>, était assis au premier rang.<br>Et il riait… très, très fort.',
      secrets: [
        'Kévin est arrivé en retard (évidemment). Quand il est entré, la blague était déjà là, et Monsieur Bernard déjà par terre.',
        'Nadia était à l\'accueil toute la matinée, au téléphone avec un client très bavard. Elle n\'a pas quitté son siège.',
        'Josette a nettoyé la salle 2 la veille à 18 h. Tout était normal, et elle n\'y est pas revenue depuis.',
        'Lucas a passé la matinée à réparer l\'imprimante du premier étage. On l\'entendait râler jusqu\'au parking.',
        'Le directeur était en rendez-vous à l\'extérieur jusqu\'à midi. Il a tout appris par téléphone.'
      ] },
    { titre: 'Où était la blague ?',
      public: 'Monsieur Bernard, enfin calmé, raconte :<br><b>« J\'ai éclaté de rire en regardant devant moi… »</b>',
      secrets: [
        'Les copies d\'examen étaient encore sous enveloppe scellée. Personne ne les avait ouvertes.',
        'Les tables de la salle 2 ont été changées hier. Il n\'y a aucun post-it dessous, on a vérifié.',
        'Monsieur Bernard n\'a pas encore de mot de passe : il n\'a jamais ouvert la messagerie.',
        'Monsieur Bernard ne boit que du thé, dans un gobelet en carton tout blanc. Rien d\'écrit dessus.',
        'La feuille d\'émargement a été signée normalement. Rien dessus, à part les signatures.'
      ] },
    { titre: 'Pourquoi ?',
      public: 'La blague disait :<br><b>« Pas de panique pour l\'examen : même Excel se trompe… quand c\'est nous qui tapons les chiffres ! »</b>',
      secrets: [
        'L\'anniversaire de Monsieur Bernard, c\'est en juillet. Rien à fêter aujourd\'hui.',
        'La blague est apparue pendant la révision, une heure AVANT l\'examen. Elle ne pouvait gêner personne pendant l\'épreuve.',
        'Monsieur Bernard n\'est au centre que depuis hier. Personne n\'avait encore eu le temps de le remercier.',
        'La blague commence par « Chers stagiaires ». Elle était bien faite pour la classe, pas pour un copain.',
        'Aucun téléphone ne filmait : ils étaient tous rangés dans les casiers, comme avant chaque examen.'
      ] }
  ],

  solution: { qui: 'techer', ou: 'diaporama', pourquoi: 'detendre' },

  verite: {
    qui:      'C\'était <b>Madame Técher</b>, la formatrice de comptabilité !',
    ou:       'La blague était cachée <b>dans le diaporama de révision</b>, entre deux tableaux de chiffres.',
    pourquoi: 'Elle voulait <b>détendre la classe avant l\'examen</b> : un bon fou rire fait baisser le stress. Elle n\'avait juste pas prévu que Monsieur Bernard rirait au point de tomber de sa chaise !',
    fausse:   { titre: 'ET KÉVIN ?', emoji: '🏃',
                texte: 'Le roi des blagues était… <b>en retard</b>. Pour une fois, ce n\'était pas lui.<br>Il est même un peu vexé de ne pas y avoir pensé le premier. 😅<br><br>Monsieur Bernard va très bien : il a juste <b>mal aux abdos</b>.' },
    morale:   'Il ne faut pas se fier aux étiquettes : la plus sérieuse avait le plus d\'humour !',
    apres:    'Et un fou rire partagé, c\'est aussi une belle façon de se soutenir avant un examen.<br>Toute la classe a réussi l\'épreuve.'
  }
};
