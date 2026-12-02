/* v30 : choisit l'écran de l'app avant de charger le code : Caisse (mode de paiement au bar « argent ») ou Caisse Soirée (« cases », « jetons »).
   Mode : copie sur l'appareil (caisse:<client>/<app>:modeBar), mise à jour par config.json ; sans réglage, ancienne app « soirée » → Caisse Soirée. */
(function () {
  var C = window.CAISSE_CLIENT || {}, A = window.CAISSE_APP || {}, m = '';
  try { m = localStorage.getItem('caisse:' + C.id + '/' + A.id + ':modeBar') || ''; } catch (e) {}
  if (['argent', 'cases', 'jetons'].indexOf(m) < 0) m = A.type === 'soiree' ? 'cases' : 'argent';
  var k = m === 'argent' ? 'caisse' : 'soiree', base = document.currentScript.src.replace(/start\.js.*$/, '');
  window.APP_ID = k;
  if (k === 'soiree') { document.documentElement.setAttribute('data-theme', 'dark'); var tc = document.querySelector('meta[name="theme-color"]'); if (tc) tc.setAttribute('content', '#0B0F14'); }
  document.write('<link rel="stylesheet" href="' + base + k + '.css"><script src="' + base + k + '.js"><\/script>');
})();
