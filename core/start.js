/* v30/v31 : choisit l'écran de l'app avant de charger le code : la Caisse, ou l'ancien écran Soirée pour une ancienne app soirée pas encore convertie.
   Mode : copie sur l'appareil (caisse:<client>/<app>:modeBar), mise à jour par config.json ; sans réglage, ancienne app « soirée » → Caisse Soirée. */
(function () {
  var C = window.CAISSE_CLIENT || {}, A = window.CAISSE_APP || {}, KP = 'caisse:' + C.id + '/' + A.id + ':', k = '', m = '';
  try { k = localStorage.getItem(KP + 'ecran') || ''; m = localStorage.getItem(KP + 'modeBar') || ''; } catch (e) {}
  k = 'caisse'; // v34 : un seul écran (les anciennes apps soirée sont converties par leur Admin)
  var base = document.currentScript.src.replace(/start\.js.*$/, '');
  window.APP_ID = k;
  if (k === 'soiree') { document.documentElement.setAttribute('data-theme', 'dark'); var tc = document.querySelector('meta[name="theme-color"]'); if (tc) tc.setAttribute('content', '#0B0F14'); }
  document.write('<link rel="stylesheet" href="' + base + k + '.css"><script src="' + base + k + '.js"><\/script>');
})();
