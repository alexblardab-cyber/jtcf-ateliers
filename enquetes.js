/* ==========================================================================
   JTCF — LA LISTE DES ENQUÊTES
   --------------------------------------------------------------------------
   Pour ajouter une enquête : créer son fichier (8 caractères maximum avant
   le point, ex. enqfrig.js) puis l'ajouter à la liste ci-dessous.
   L'ordre ici est l'ordre de la liste déroulante au lancement.
   ========================================================================== */

window.JTCF_ENQUETES = window.JTCF_ENQUETES || {};

(function () {
  var FICHIERS = [
    'enqclef.js',   // 🔍  L'affaire de la clé USB disparue
    'enqcact.js',   // 🌵  Qui a tué Monsieur Cactus ?
    'enqrire.js',   // 😂  Mort de rire en salle 2
    'enqfrig.js'    // 🧊  Le mystère du frigo
  ];

  // Les fichiers se chargent dans l'ordre ; « pret » se résout quand tout est là.
  window.JTCF_ENQUETES_PRET = new Promise(function (fini) {
    var i = 0;
    (function suivant() {
      if (i >= FICHIERS.length) return fini();
      var s = document.createElement('script');
      s.src = FICHIERS[i++];
      s.onload = s.onerror = suivant;
      document.head.appendChild(s);
    })();
  });
})();
