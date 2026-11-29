import re, sys, os, shutil
HERE = os.path.dirname(os.path.abspath(__file__)) + '/'
SRC = os.path.normpath(HERE + '../src') + '/'
OUT = os.path.normpath(HERE + '../out/app') + '/'  # dépôt scraper147/app → https://scraper147.github.io/app/
VERSION = 22  # version du produit « caisse » : APP_VERSION des apps, caches des service workers, ?v= des fichiers
CLIENTS = [{'id': 'demo', 'nom': 'Démo', 'type': 'simple', 'chemin': 'demo', 'racine': '../', 'donnees': 'local', 'canal': 'stable'}, {'id': 'demo-soiree', 'nom': 'Démo soirée', 'type': 'soiree', 'chemin': 'demo-soiree', 'racine': '../', 'donnees': 'local', 'canal': 'stable'}]  # un dossier par ami : https://scraper147.github.io/caisse/<id>/
shim = open(HERE + 'shim.js', encoding='utf-8').read()

def rep(s, old, new, count=1, regex=False):
    if regex:
        s2, n = re.subn(old, new, s)
    else:
        n = s.count(old)
        s2 = s.replace(old, new)
    if n == 0 or (count and n != count):
        sys.exit('REPLACE FAILED (%d found, %s expected): %r' % (n, count, old[:90]))
    return s2

def func_span(s, name):
    i = s.index('\nfunction ' + name + '(') + 1
    j = s.index('\n}\n', i) + 3
    return i, j

def replace_func(s, name, new):
    i, j = func_span(s, name)
    return s[:i] + new.strip('\n') + '\n' + s[j:]

# ---------- Logos neutres ----------
def svg_url(svg):
    import base64
    return 'data:image/svg+xml;base64,' + base64.b64encode(svg.encode()).decode()
ICON = '<g fill="none" stroke="{c}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"><rect x="14" y="40" width="72" height="44" rx="8"/><path d="M26 40V22h48v18"/><path d="M34 30h32"/><path d="M28 58h12M48 58h12M28 70h12M48 70h12"/><path d="M68 58h6v12h-6z"/></g>'
LOGO_FULL = svg_url('<svg xmlns="http://www.w3.org/2000/svg" width="900" height="220" viewBox="0 0 900 220"><rect width="900" height="220" fill="#fff"/><g transform="translate(40,10) scale(2)">' + ICON.format(c='#000') + '</g><text x="270" y="128" font-family="Arial,Helvetica,sans-serif" font-size="84" font-weight="700" fill="#000">Caisse Démo</text><text x="274" y="178" font-family="Arial,Helvetica,sans-serif" font-size="34" fill="#000">Votre commerce</text></svg>')
LOGO_TEXT = svg_url('<svg xmlns="http://www.w3.org/2000/svg" width="420" height="100" viewBox="0 0 420 100"><g transform="translate(0,0)">' + ICON.format(c='#2F5D8A') + '</g><text x="104" y="66" font-family="Arial,Helvetica,sans-serif" font-size="44" font-weight="700" fill="#2F5D8A">Caisse Démo</text></svg>')
LOGO_ADMIN = svg_url('<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect width="100" height="100" rx="20" fill="#2F5D8A"/>' + ICON.format(c='#fff') + '</svg>')

# =============== CAISSE ===============
c = open(SRC + 'sapin_index.html', encoding='utf-8').read()
c = rep(c, '<meta name="theme-color" content="#3F7A26">', '<meta name="theme-color" content="#2F5D8A">')
c = rep(c, '<title>Caisse Sapins Agri-Garden</title>', '<title>Caisse Démo</title>')
c = rep(c, re.escape(c[c.index(':root{--green:'):c.index('\n', c.index(':root{--green:'))]),
        ':root{--green:#2F5D8A;--green-d:#1F4266;--accent:#6FA8DC;--tint:#E8F0F8;--ground:#F5F7FA;--line:#D8DEE6;--line2:#C3CCD8;--soft:#EDF1F6;--text:#1F2933;--muted:#5B6573;--faint:#6B7480;--red:#A33A2B;--amber:#A35A00;--surface:#fff;--on-green:#fff;--warn-bg:#FBEDE3;--warn-text:#7A3D00;color-scheme:light}', regex=True)
i = c.index(':root[data-theme="dark"]{--green:'); j = c.index('\n', i)
c = c[:i] + ':root[data-theme="dark"]{--green:#7FB2E5;--green-d:#B3D3F2;--accent:#9FB8D0;--tint:#1A2733;--ground:#0B0F14;--surface:#131A22;--line:#24303C;--line2:#334252;--soft:#1A232D;--text:#E3E9F0;--muted:#A0ABB8;--faint:#8894A2;--red:#E8836F;--amber:#E3A653;--on-green:#0E141B;--warn-bg:#3A2619;--warn-text:#F2BC8C;color-scheme:dark}' + c[j:]
# logos
c = re.sub(r"var LOGO_FULL = 'data:[^']*';", "var LOGO_FULL = '" + LOGO_FULL + "';", c, count=1)
c = re.sub(r"var LOGO_TEXT = 'data:[^']*';", "var LOGO_TEXT = '" + LOGO_TEXT + "';", c, count=1)
c = rep(c, 'alt="Agri-Garden by Xavier Vaerman"', 'alt="Caisse Démo"')
c = rep(c, 'alt="Agri-Garden"', 'alt="Caisse Démo"', count=2)
# clés de stockage propres à la démo (le site peut être partagé avec d'autres apps)
c = rep(c, "var STORE_KEY = 'agrigarden-caisse';", "var STORE_KEY = 'demo-caisse';")
c = rep(c, "var CAT_KEY = 'agrigarden-caisse-catalogue';", "var CAT_KEY = 'demo-caisse-catalogue';")
assert 'agrigarden-caisse' not in c.replace("'agrigarden-caisse/", ''), [m.start() for m in re.finditer('agrigarden-caisse', c)]
# GitHub -> serveur local de démo
c = rep(c, "var GH_REPO = 'scraper147/ventes';", "var GH_REPO = DEMO_SALES_REPO;")
c = re.sub(r'var CLE_CHIFFREE = \{[^\n]*\};', 'var CLE_CHIFFREE = { demo: true }; // démo : pas de jeton, les envois vont au serveur local', c, count=1)
c = rep(c, 'if (!GH.envois) GH.envois = {};', 'if (!GH.envois) GH.envois = {};\nif (!GH.token) GH.token = \'demo\';')
c = rep(c, '<script>\n', '<script>\n' + shim + '\n', count=0)  # premier script
# ticket
i = c.index('var TICKET = {'); j = c.index('};', i) + 2
c = c[:i] + """var TICKET = {
  activite: 'Votre commerce',
  adresse: ['Rue de l’Exemple 1', '1000 Bruxelles'],
  telephone: '0400 00 00 00', // imprimé seul, sans libellé
  email: 'contact@exemple.be',
  tva: 'BE 0000.000.000',
  site: '',               // pas de site : ligne non imprimée
  merci: 'Merci et à bientôt !',
  mention: 'Ce ticket n’est pas une facture.'
}""" + c[j:] if False else c[:i] + """var TICKET = {
  activite: 'Votre commerce',
  adresse: ['Rue de l’Exemple 1', '1000 Bruxelles'],
  telephone: '0400 00 00 00', // imprimé seul, sans libellé
  email: 'contact@exemple.be',
  tva: 'BE 0000.000.000',
  site: '',               // pas de site : ligne non imprimée
  merci: 'Merci et à bientôt !',
  mention: 'Ce ticket n’est pas une facture.'
};""" + c[j:]
c = re.sub(r"APP_VERSION = 'v\d+'", "APP_VERSION = 'v" + str(VERSION) + "'", c, count=1)
c = re.sub(r"var PR_IP_DEFAUT = '[^']*';", "var PR_IP_DEFAUT = ''; // démo : pas d'imprimante par défaut", c, count=1)
# Fonctionnalités activables (FEAT, voir shim.js)
c = rep(c, "var RACCOURCI_ID = 'a1'; // Croix en bois", "var RACCOURCI_ID = ''; // réglé dans Admin › Paramètres › Fonctionnalités (raccourciId)")
c = rep(c, "  if (CATALOGUE && RACCOURCI_ID) visibleCats()", "  var RACCOURCI_ID = FEAT('raccourci') ? featCfg().raccourciId : '';\n  if (CATALOGUE && RACCOURCI_ID) visibleCats()")
c = rep(c, 'function isDeliveryLabel(t) {', "function isDeliveryLabel(t) { if (!FEAT('livraison')) return false;")
c = rep(c, 'function deliveryProduct() {', "function deliveryProduct() { if (!FEAT('livraison')) return null;")
c = rep(c, 'function up5(x) {', "function up5(x) { if (!FEAT('arrondi')) return Math.round(x * 100) / 100;")
c = rep(c, 'function prConfigured() { return !!PR.ip; }', "function prConfigured() { return FEAT('imprimante') && !!PR.ip; }")
c = rep(c, "function drawerOpen(motif, venteId) {\n  if (!prConfigured())", "function drawerOpen(motif, venteId) {\n  if (!prConfigured() || !FEAT('tiroir'))")
c = rep(c, "function payDrawerOpen() { if (prConfigured() && ", "function payDrawerOpen() { if (prConfigured() && FEAT('tiroir') && ")
c = rep(c, "if ((!c || !c.fond) && !S.fondLater[today()]) A.fondOpen();", "if (FEAT('fond') && (!c || !c.fond) && !S.fondLater[today()]) A.fondOpen();")
c = rep(c, "function vRest(st, pid) {", "function vRest(st, pid) { if (!FEAT('restantTuiles')) return '';")
c = rep(c, "async function stkcRefresh(manual) {", "async function stkcRefresh(manual) { if (!FEAT('stockTablette') && !FEAT('restantTuiles')) return;")
c = rep(c, "async function autoSync() {", "async function autoSync() { if (!FEAT('envoiAuto')) return;")
c = rep(c, "prefixe: k.prefixe !== false, produits: prods", "prefixe: FEAT('prefixe') && k.prefixe !== false, produits: prods")
c = rep(c, "  if (!pdv.length) throw new Error('Aucun point de vente actif.');\n", "  if (!pdv.length) throw new Error('Aucun point de vente actif.');\n  if (!FEAT('multiPdv')) pdv = pdv.slice(0, 1);\n")
c = rep(c, """'<section style="display:flex;flex-direction:column;gap:12px">' +\n      '<h2 style="margin:0;font-size:19px;font-weight:800">Imprimante""", """'<section data-feat="imprimante" style="display:flex;flex-direction:column;gap:12px">' +\n      '<h2 style="margin:0;font-size:19px;font-weight:800">Imprimante""")
c = rep(c, "  app.innerHTML = html;\n", "  app.innerHTML = html;\n  featPrune(app);\n")
# v37 : remises par réglage (au lieu de REMISES), code patron de démo 1234, livraison et facture
c = rep(c, "(REMISES ? '<button class=\"info\" data-a=\"lineDisc\"", "(FEAT('remiseLigne') ? '<button class=\"info\" data-a=\"lineDisc\"")
c = rep(c, "(REMISES ? '</button>' : '</div>')", "(FEAT('remiseLigne') ? '</button>' : '</div>')")
c = rep(c, "(REMISES ? '<button class=\"small\" data-a=\"ticketDisc\"", "(FEAT('remiseTicket') ? '<button class=\"small\" data-a=\"ticketDisc\"")
assert 'REMISES ?' not in c, 'REMISES restant'
c = re.sub(r"var REMISE_CODE_SHA = '[0-9a-f]+';", "var REMISE_CODE_SHA = '2c181bcaafc0b2945b26b125ec66928c87a4d35c5a087ed1bd6c337dbfac87dc'; // démo : code 1234", c, count=1)
c = c.replace('à attacher au sapin', 'à joindre à la marchandise').replace('ex. Sapin abîmé', 'ex. Article abîmé')
c = rep(c, "function render() {", """/* Boutons des fonctionnalités coupées : retirés après chaque affichage */
var FEAT_ACTIONS = {
  openFree: 'articleLibre', openFreeMenu: function () { return FEAT('articleLibre') && !!shortcutProduct(); },
  lineDisc: 'remiseLigne', ticketDisc: 'remiseTicket', askCancel: 'annulation', download: 'export',
  reprint: 'imprimante', tkPrev: 'imprimante', tkPrint: 'imprimante', ticketYes: 'imprimante', drawerAsk: 'tiroir', prDrawerTest: 'tiroir',
  cxOpen: 'fond', fondOpen: 'fond', cxMvOpen: 'mouvements', cptOpen: 'decompte',
  stkShow: 'stockTablette', stkOpen: 'stockTablette', rcOpen: 'reception', rcAsk: 'reception', ghSend: 'envoiAuto', facOpen: 'facture', discAsk: 'codePatron', toggleTheme: function () { return false; },
  mode: function (v) { return v === 'bc' ? FEAT('bancontact') : v === 'mix' ? FEAT('mixte') : true; }
};
function featPrune(root) {
  root.querySelectorAll('[data-a]').forEach(function (el) {
    var r = FEAT_ACTIONS[el.getAttribute('data-a')]; if (!r) return;
    if (!(typeof r === 'function' ? r(el.getAttribute('data-v')) : FEAT(r))) el.remove();
  });
  root.querySelectorAll('[data-feat]').forEach(function (el) { if (!FEAT(el.getAttribute('data-feat'))) el.remove(); });
}
/* Réglage changé dans l'Admin (autre onglet) : catalogue relu (points de vente, préfixes) et écran redessiné */
window.addEventListener('storage', function (e) {
  if (e.key !== FEAT_KEY && e.key !== null) return;
  try { var cc = normalizeCatalogue(JSON.parse(localStorage.getItem(CAT_KEY))); if (cc) { CATALOGUE = cc; if (S.placeId && !findPlace(S.placeId)) { S.placeId = null; persist(); } } } catch (er) {}
  render();
});
/* Réglage des fonctionnalités publié par l'Admin (config.json à côté de catalogue.json) : copie gardée sur la tablette */
function cfgApply() {
  try { var cc = normalizeCatalogue(JSON.parse(localStorage.getItem(CAT_KEY))); if (cc) { CATALOGUE = cc; if (S.cat && !CATALOGUE.categories.some(function (k) { return k.id === S.cat; })) S.cat = CATALOGUE.categories.length ? CATALOGUE.categories[0].id : null; if (S.placeId && !findPlace(S.placeId)) { S.placeId = null; persist(); } } } catch (er) {}
  render();
}
function cfgCheck(manual) {
  if (navigator.onLine === false) return;
  fetch('config.json?t=' + Date.now(), { cache: 'no-store' })
    .then(function (r) { if (r.status === 404) return null; if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
    .then(function (j) {
      var cur = featCfg();
      if (!j || j.format !== CONFIG_FMT) { if (!j && cur.version) { featSave({ f: {}, raccourciId: '' }); cfgApply(); } return; }
      if (+j.version === cur.version) return;
      featSave({ f: j.fonctionnalites || {}, raccourciId: j.raccourciId || '', version: +j.version, majLe: j.majLe });
      cfgApply(); toast('Réglages mis à jour (version ' + j.version + ')');
    }).catch(function () {});
}
setInterval(function () { if (document.visibilityState !== 'hidden') cfgCheck(false); }, 30000);
document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') cfgCheck(false); });
setTimeout(function () { cfgCheck(false); }, 400);
function render() {""")
# catalogue vide accepté (seulement l'article libre)
c = rep(c, "  if (!cats.length) throw new Error('Aucun produit actif.');\n", '')
c = rep(c, 'CATALOGUE = cat; S.cat = cat.categories[0].id;', 'CATALOGUE = cat; S.cat = cat.categories.length ? cat.categories[0].id : null;')
c = rep(c, "cat: CATALOGUE ? CATALOGUE.categories[0].id : null,", "cat: CATALOGUE && CATALOGUE.categories.length ? CATALOGUE.categories[0].id : null,")
c = rep(c, "S.cat = CATALOGUE.categories[0].id;", "S.cat = CATALOGUE.categories.length ? CATALOGUE.categories[0].id : null;")
c = rep(c, "function loadSiteCatalogue(manual) {\n", "function loadSiteCatalogue(manual) {\n  if (manual) cfgCheck(true);\n")
c = rep(c, "Aucun article actif. ' + 'Le catalogue doit être complété dans l\\u2019app Admin.'",
        "Aucun article dans le catalogue. Ajoutez-les dans l\\u2019app Admin (Gestion d\\u2019événement › Catalogue), ou utilisez « + Article libre ».'")
# textes
c = rep(c, "'Sur GitHub · '", "'Vers l\\u2019Admin · '")
c = c.replace('Caisse Sapins Agri-Garden', 'Caisse Démo').replace('Caisse Sapins', 'Caisse').replace('Gestion sapin', 'Gestion d’événement')
c = c.replace("'Agri-Garden", "'Caisse Démo")
# ---------- Profils (caisse) : choix au lancement, « Changer de profil » dans le menu ----------
c = rep(c, "var A = {\n", "var A = {\n  profilChange: function () { S.menu = false; profilChange(); },\n")
c = rep(c, "    (prConfigured() ? tile('drawerAsk', MI.drawer, 'Ouvrir le tiroir', 'Sans vente (motif demandé)') : '');",
        "    (prConfigured() ? tile('drawerAsk', MI.drawer, 'Ouvrir le tiroir', 'Sans vente (motif demandé)') : '') +\n    (profilsOn() ? tile('profilChange', MI.refresh, 'Changer de profil', 'Profil : ' + esc(profilNom())) : '');")
c = rep(c, "function cfgApply() {\n", "function cfgApply() {\n  profilCheck();\n")
c = rep(c, "setTimeout(function () { cfgCheck(false); }, 400);", "setTimeout(function () { cfgCheck(false); }, 400);\nsetTimeout(profilCheck, 0);")
open(HERE + 'caisse.html', 'w', encoding='utf-8').write(c)

# =============== ADMIN ===============
a = open(SRC + 'admin_index.html', encoding='utf-8').read()
a = rep(a, '<meta name="theme-color" content="#0E150D">', '<meta name="theme-color" content="#111A26">')
a = rep(a, '<title>Admin Agri-Garden</title>', '<title>Admin · Caisse Démo</title>')
a = rep(a, '<link rel="preconnect" href="https://fonts.googleapis.com">\n<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n<link href="https://fonts.googleapis.com/css2?family=Josefin+Sans:wght@400;600;700&display=swap" rel="stylesheet">\n', '')
i = a.index(':root{\n'); j = a.index('*{box-sizing:border-box}', i)
a = a[:i] + """:root{
  --bg:#F3F5F8;--surface:#FFFFFF;--ink:#1A2230;--muted:#586273;--faint:#737D8C;--line:#DCE1E8;--soft:#ECF0F5;
  --green:#2A4A6E;--green-d:#1A3150;--gold:#3A8DB0;--gold-soft:#E2EFF5;--red:#A33A2B;--red-soft:#F8E6E1;
  --band:#111A26;--band-ink:#EEF2F7;--band-muted:#A9B4C2;--band-line:#2A3646;
  --s1:#3A8DB0;--s2:#5E7FB8;--s3:#8A6FB0;--s4:#9DBBD6;
  --display:system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;
  --text:system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;
  color-scheme:light;
}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){
  --bg:#0B0F14;--surface:#131A22;--ink:#E3E9F0;--muted:#A0ABB8;--faint:#8894A2;--line:#24303C;--soft:#1A232D;
  --green:#7FB2E5;--green-d:#B3D3F2;--gold:#6FB7D6;--gold-soft:#16303C;--red:#E8836F;--red-soft:#3A2619;
  --band:#06090D;--band-line:#1E2833;--s1:#6FB7D6;--s2:#7F9FD6;--s3:#A88FD0;--s4:#4A6580;color-scheme:dark}}
:root[data-theme="dark"]{
  --bg:#0B0F14;--surface:#131A22;--ink:#E3E9F0;--muted:#A0ABB8;--faint:#8894A2;--line:#24303C;--soft:#1A232D;
  --green:#7FB2E5;--green-d:#B3D3F2;--gold:#6FB7D6;--gold-soft:#16303C;--red:#E8836F;--red-soft:#3A2619;
  --band:#06090D;--band-line:#1E2833;--s1:#6FB7D6;--s2:#7F9FD6;--s3:#A88FD0;--s4:#4A6580;color-scheme:dark}
""" + a[j:]
a = re.sub(r"var LOGO = 'data:[^']*';", "var LOGO = '" + LOGO_ADMIN + "';", a, count=1)
# clés de stockage propres à la démo
a = a.replace("'admin-", "'demo-admin-")
assert "'admin-" not in a
# dépôts -> serveur local
a = a.replace("'scraper147/sapin'", 'DEMO_CAT_REPO').replace("'scraper147/ventes'", 'DEMO_SALES_REPO')
a = a.replace("'scraper147/", "'demo/")
a = re.sub(r'var CLE_CHIFFREE = \{[^\n]*\};', 'var CLE_CHIFFREE = null; // démo : pas de clé, accès local', a, count=1)
a = a.replace('<script>\n', '<script>\n' + shim + "\ntry { if (!localStorage.getItem('demo-admin-gh-token')) { localStorage.setItem('demo-admin-gh-token', 'demo'); localStorage.setItem('demo-admin-gh-tokens', '[\"demo\"]'); } } catch (e) {}\n", 1)
a = rep(a, "if (repo.id === DEMO_CAT_REPO) return { format: repo.format, formatVersion: 1, version: 1, date: '2026-10-13', exemple: true,",
        "if (repo.id === DEMO_CAT_REPO) return { format: repo.format, formatVersion: 1, version: 0, date: todayIso(), exemple: true,\n    pointsDeVente: [{ id: 'pdv1', nom: 'Point de vente 1', actif: true }], categories: [] };\n  if (false) return { format: repo.format, formatVersion: 1, version: 1, date: '2026-10-13', exemple: true,")
# menu : Accueil · Gestion d'événement · Paramètres
i = a.index('var MODULES = ['); j = a.index('];', i) + 2
a = a[:i] + """var MODULES = [
  { id: 'sapin', nom: 'Gestion d’événement', court: 'Gestion d’événement', ready: true, ctx: 'sapin', render: function () { renderSub(); },
    desc: 'Catalogue (points de vente, articles par catégorie), stock, caisse, bilan et historique des ventes.' },
  { id: 'parametres', nom: 'Paramètres', court: 'Paramètres', ready: true, render: function () { renderSub(); },
    desc: 'Données de démonstration : charger un exemple ou tout effacer.' }
];""" + a[j:]
a = rep(a, "var OLD_HASH = { bilan: ['bar', 'bilan'], catalogue: ['bar', 'catalogue'], stock: ['chloro', 'stock'] };",
        "var OLD_HASH = { evenement: ['sapin', 'catalogue'] };")
a = rep(a, "var MOD = 'accueil';", "var MOD = 'accueil';\nBIL_CUR_INIT = 'sapin';") if False else a
a = rep(a, """<img src="' + LOGO + '" alt="Agri-Garden"><div class="name"><b>Admin</b><span>Agri-Garden by Xa</span></div>""",
        """<img src="' + LOGO + '" alt="Caisse Démo"><div class="name"><b>Admin</b><span>Caisse Démo</span></div>""")
a = replace_func(a, 'renderHome', r"""
function renderHome() {
  var db = demoDb(), cat = (db[DEMO_CAT_REPO] || {})['catalogue.json'], nv = Object.keys(db[DEMO_SALES_REPO] || {}).filter(function (k) { return /^sapin\/\d{4}-\d{2}-\d{2}_/.test(k); }).length;
  document.getElementById('mod').innerHTML =
    '<div class="band"><div class="home-hero"><h2>' + (SOIREE ? 'Administration de la soirée' : 'Administration de la caisse') + '</h2><p>' + (CLIENT.donnees === 'github' ? 'Les données sont enregistrées dans le dépôt privé du commerce et partagées avec toutes ses tablettes.' : 'Version de démonstration : les données restent dans ce navigateur et sont partagées avec l’app ' + (SOIREE ? 'Caisse Soirée' : 'Caisse') + ' ouverte sur le même appareil.') + '</p></div></div>' +
    '<div class="mods">' + MODULES.map(function (m) {
      return '<button class="mod" data-a="go" data-v="' + m.id + '"><span class="ic">' + ICONS[m.id] + '</span><h3>' + esc(m.nom) + '</h3><p>' + esc(m.desc) + '</p>' +
        '<span class="st num">' + (m.id === 'sapin' ? (CLIENT.donnees === 'github' ? 'Catalogue, stock, caisse, bilan' : (cat ? 'Catalogue publié' : 'Catalogue pas encore publié') + ' · ' + nv + ' fichier' + (nv > 1 ? 's' : '') + ' de ventes') : m.id === 'chloro' ? 'Entrées, cartes à cases, préventes' : featCount()) + '</span></button>';
    }).join('') + '</div>' + vApps() + vToast();
}
""")
a = rep(a, """var APPS = [
  { nom: 'Caisse Bar', url: 'https://demo.github.io/bar/', desc: 'Ventes au bar' },
  { nom: 'Caisse Soirée', url: 'https://demo.github.io/soiree/', desc: 'Entrées, tickets et boissons' },
  { nom: 'Caisse Sapins', url: 'https://demo.github.io/sapin/', desc: 'Vente des sapins' }
];""".replace("https://demo.github.io", "https://scraper147.github.io"), """var APPS = [
  { nom: 'Caisse', url: '../caisse/', desc: 'App de vente (tablette ou téléphone)' }
];""")
a = rep(a, '<h3>Applications des caisses</h3>', '<h3>Application de vente</h3>')
a = replace_func(a, 'renderParametres', r"""
function renderParametres() {
  var P = SUB.parametres || 'apparence';
  var db = demoDb(), n = 0; Object.keys(db).forEach(function (r) { n += Object.keys(db[r]).length; });
  var used = 0; try { for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (k.indexOf('demo-') === 0) used += k.length + (localStorage.getItem(k) || '').length; } } catch (e) {}
  document.getElementById('mod').innerHTML = '<div style="height:18px"></div><main>' + vFeatures() +
    (CLIENT.donnees === 'github' ? vConnexion() : '<section><h3>Données de démonstration</h3><p class="lead">Tout est rangé dans ce navigateur (aucun compte, aucun serveur). L’app Caisse ouverte sur ce même appareil voit le catalogue publié ici, et ses ventes arrivent dans le Bilan, le Stock et l’Historique.</p>' +
    '<p class="hint">' + n + ' fichier' + (n > 1 ? 's' : '') + ' sur le serveur de démonstration · ' + Math.round(used / 1024) + ' Ko utilisés.</p>' +
    (PAR.demoAsk ? '<div class="alert">' + (PAR.demoAsk === 'seed' ? 'Remplacer toutes les données par l’exemple ?' : 'Effacer toutes les données de démonstration (catalogue, ventes, stock, caisse) ?') + '</div>' : '') +
    '<div class="cbtns">' + (PAR.demoAsk ? '<button class="btn' + (PAR.demoAsk === 'reset' ? ' danger' : '') + '" data-p="demoGo">Oui, ' + (PAR.demoAsk === 'seed' ? 'charger l’exemple' : 'tout effacer') + '</button><button class="btn" data-p="demoNo">Annuler</button>'
      : '<button class="btn" data-p="demoSeed">Charger un exemple</button><button class="btn danger" data-p="demoReset">Tout effacer</button>') + '</div>' +
    '<p class="hint">' + (SOIREE ? 'L’exemple contient un catalogue de soirée (entrées, cases, boissons), un comptage de stock et une liste de préventes.' : 'L’exemple contient un catalogue (2 points de vente, 3 catégories), un stock avec livraisons et transfert, et deux jours de ventes et de caisse.') + ' Rechargez l’app Caisse après le chargement.</p></section>' +
    '<section><h3>Fonctionnement réel</h3><p class="lead">Dans la version réelle, le catalogue, les ventes, le stock et la caisse sont enregistrés sur un dépôt en ligne privé, avec un accès protégé par une phrase de passe. Plusieurs tablettes et l’Admin travaillent alors ensemble à distance.</p></section>')) +
    '</main>' + vToast();
}
""")
a = rep(a, 'function parClick(el) {\n', """function featCount() { var n = 0, on = 0; FEATURES.forEach(function (g) { g.items.forEach(function (it) { n++; if (FEAT(it.id)) on++; }); }); return on + ' fonctionnalités actives sur ' + n; }
/* Paramètres › Fonctionnalités : une carte par groupe, un interrupteur par fonctionnalité */
function vFeatures() {
  var cfg = featCfg(), prods = [];
  /* catalogue publié : serveur local (démo) ou dépôt GitHub de l'app (chargé à la demande, comme pour l'Apparence) */
  thLoadCats(); thCatList().forEach(function (k) { (k.produits || []).forEach(function (p) { if (k.actif !== false && p.actif !== false) prods.push({ id: p.id, t: k.nom + ' · ' + p.libelle }); }); });
  return '<section><h3>Fonctionnalités</h3><p class="lead">Choisissez ce que la caisse et l’Admin proposent. Chaque changement est <strong>publié</strong> dans le fichier de réglage <span class="mono">config.json</span>, à côté du catalogue : toutes les caisses le lisent à l’ouverture, toutes les 30 secondes, au retour sur l’app et via ⋮ › Vérifier le catalogue. Une option grisée dépend d’une autre, qui est coupée.</p>' +
    (featProfiles().length ? '<p class="hint">Ce réglage est celui du profil <strong>« Par défaut »</strong>. Les autres profils se règlent dans Paramètres › Profils.</p>' : '') + '<p class="hint">' + featPubStatus() + '</p><p class="hint">' + featCount() + ' · <button class="btn sm" data-p="featAll">Tout activer</button> <button class="btn sm" data-p="featDefault">Réglages par défaut</button></p>' +
    '<div class="featgrid">' + FEATURES.map(function (g) {
      return '<div class="featg"><h4>' + esc(g.nom) + '</h4>' + g.items.filter(function (it) { return it.id !== 'soiree'; }).map(function (it) {
        var own = featOwnIn(cfg.f, it.id), dep = it.req && !featOn(cfg.f, it.req), eff = featOn(cfg.f, it.id);
        var extra = it.id === 'raccourci' && own ? '<select id="featRac" class="featsel"><option value="">— choisir l’article —</option>' + prods.map(function (p) { return '<option value="' + esc(p.id) + '"' + (cfg.raccourciId === p.id ? ' selected' : '') + '>' + esc(p.t) + '</option>'; }).join('') + '</select>' + (prods.length ? '' : '<span class="faint"> (publiez d’abord un catalogue)</span>') : '';
        return '<label class="featit' + (dep ? ' dep' : '') + '"><input type="checkbox" data-p="feat" data-v="' + it.id + '"' + (own ? ' checked' : '') + (dep ? ' disabled' : '') + '><span><b>' + esc(it.nom) + '</b>' +
          (it.desc ? '<small>' + esc(it.desc) + '</small>' : '') + (dep ? '<small class="warnt">Nécessite « ' + esc(FEAT_DEF[it.req].nom) + ' »</small>' : own && !eff && it.id === 'raccourci' ? '<small class="warnt">Choisissez l’article.</small>' : '') + '</span></label>' + (extra ? '<div style="padding:0 0 8px 30px">' + extra + '</div>' : '');
      }).join('') + '</div>';
    }).join('') + '</div></section>';
}
document.addEventListener('change', function (e) {
  if (e.target && e.target.id === 'featRac') { var c = featCfg(); c.raccourciId = e.target.value; featChanged(c); }
});
/* Publication du réglage : config.json dans le dépôt de la caisse (à côté de catalogue.json), version + 1, avec le sha.
   Le réglage reste sur l'appareil (pending) tant que la publication n'a pas réussi. */
var FEAT_PUB = { busy: false, timer: null };
function featSnap(c) { return JSON.stringify([c.f, c.raccourciId || '', c.remiseCodeSha || '', !!c.profilsActifs, c.profils || []]); }
function featChanged(c) { c.pending = true; c.err = null; featSave(c); render(); clearTimeout(FEAT_PUB.timer); FEAT_PUB.timer = setTimeout(featPublish, 600); }
function featPublish() {
  if (FEAT_PUB.busy) { clearTimeout(FEAT_PUB.timer); FEAT_PUB.timer = setTimeout(featPublish, 800); return; }
  var c = featCfg(); if (!c.pending) return;
  FEAT_PUB.busy = true; render();
  var url = '/repos/' + DEMO_CAT_REPO + '/contents/config.json', snap = featSnap(c);
  ghFetch(url, {}, getToken()).then(function (j) { return { sha: j.sha, json: JSON.parse(b64utf8(j.content)) }; }, function (e) { if (e.status === 404) return { sha: null, json: null }; throw e; })
    .then(function (r) {
      var v = Math.max(r.json && +r.json.version || 0, c.version || 0) + 1, file = featFile(c, v), body = { message: 'Réglage des fonctionnalités v' + v + ' (Admin)', content: utf8b64(JSON.stringify(file, null, 1)) };
      if (r.sha) body.sha = r.sha;
      return ghFetch(url, { method: 'PUT', body: JSON.stringify(body) }, getToken()).then(function () { return file; });
    })
    .then(function (file) {
      FEAT_PUB.busy = false; var n = featCfg(); n.version = file.version; n.publieLe = file.majLe; n.err = null;
      if (featSnap(n) === snap) n.pending = false; else featPublish.again = true; // modifié pendant l'envoi
      featSave(n); render(); if (featPublish.again) { featPublish.again = false; featPublish(); }
    }, function (e) { FEAT_PUB.busy = false; var n = featCfg(); n.err = e && e.status === 0 ? 'Pas de réseau' : 'Erreur ' + (e && e.status || ''); featSave(n); render(); });
}
/* Au démarrage : reprendre un réglage publié depuis un autre appareil (plus récent), ou finir une publication en attente */
function featSync() {
  var c = featCfg(); if (c.pending) { featPublish(); return; }
  ghFetch('/repos/' + DEMO_CAT_REPO + '/contents/config.json', {}, getToken()).then(function (j) {
    var f = JSON.parse(b64utf8(j.content)), cur = featCfg();
    if (f.format === CONFIG_FMT && !cur.pending && +f.version > (cur.version || 0)) { featSave({ f: f.fonctionnalites || {}, raccourciId: f.raccourciId || '', version: +f.version, publieLe: f.majLe }); render(); }
  }, function () {});
}
window.addEventListener('online', function () { if (featCfg().pending) featPublish(); });
setTimeout(featSync, 300);
function featPubStatus() {
  var c = featCfg();
  if (FEAT_PUB.busy) return '<span class="faint">Publication…</span>';
  if (c.pending) return '<span class="warnt">Pas encore publié' + (c.err ? ' (' + esc(c.err) + ')' : '') + '</span> <button class="btn sm" data-p="featPub">Publier maintenant</button>';
  if (c.version) return '<span class="okt">Publié pour les caisses · version ' + c.version + (c.publieLe ? ' du ' + new Date(c.publieLe).toLocaleString('fr-BE', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }) : '') + '</span>';
  return '<span class="faint">Réglages par défaut (rien de publié)</span>';
}
function vSecuriteHead() {
  return CLIENT.donnees === 'github' ? '' : '<section><h3>Accès</h3><p class="lead">Mode démonstration : aucune clé ni jeton, les données restent dans ce navigateur. Pour enregistrer les données dans un dépôt GitHub privé (plusieurs tablettes), préparez une clé d’accès et envoyez-la à la personne qui gère votre compte.</p><div class="cbtns"><a class="btn" href="' + RACINE + 'cle.html" target="_blank" rel="noopener">Préparer une clé d’accès</a></div></section>');
}
function vConnexion() {
  var acc = caisseAcces();
  return '<section><h3>Connexion</h3><p class="lead">Les données de ce commerce (catalogue, réglages, apparence, ventes, stock, caisse, commandes, factures) sont enregistrées dans son dépôt GitHub privé.</p>' +
    '<p class="hint">Dépôt : <span class="mono">' + esc(acc ? acc.depot : '—') + '</span>' + (acc && acc.le ? ' · appareil déverrouillé le ' + new Date(acc.le).toLocaleDateString('fr-BE') : '') + '</p>' +
    '<div class="cbtns"><button class="btn danger" data-p="caisseLock">Verrouiller cet appareil</button><a class="btn" href="' + RACINE + 'cle.html" target="_blank" rel="noopener">Préparer une nouvelle clé</a></div><p class="hint">Verrouiller retire l’accès de cet appareil ; la phrase de passe sera redemandée. Nouvelle clé : quand le jeton expire ou si la phrase de passe a fuité (envoyez-la à la personne qui gère votre compte).</p></section>';
}
/* ---------- Paramètres › Profils : plusieurs réglages de fonctionnalités, choisis au lancement de chaque caisse ---------- */
var PRF = { d: null, del: null };
function prfId(nom) { var b = (slug(nom || '') || 'profil').slice(0, 30), id = b, i = 2, ps = featCfg().profils || []; while (id === 'defaut' || ps.some(function (p) { return p.id === id && (!PRF.d || PRF.d.id !== id); })) id = b + '-' + (i++); return id; }
function vFeatGrid(f) {
  return '<div class="featgrid">' + FEATURES.map(function (g) {
    return '<div class="featg"><h4>' + esc(g.nom) + '</h4>' + g.items.map(function (it) {
      var own = featOwnIn(f, it.id), dep = it.req && !featOn(f, it.req);
      return '<label class="featit' + (dep ? ' dep' : '') + '"><input type="checkbox" data-p="prfFeat" data-v="' + it.id + '"' + (own ? ' checked' : '') + (dep ? ' disabled' : '') + '><span><b>' + esc(it.nom) + '</b>' + (it.desc ? '<small>' + esc(it.desc) + '</small>' : '') + (dep ? '<small class="warnt">Nécessite « ' + esc(FEAT_DEF[it.req].nom) + ' »</small>' : '') + '</span></label>';
    }).join('') + '</div>';
  }).join('') + '</div>';
}
function prfCount(f) { var n = 0, on = 0; FEATURES.forEach(function (g) { g.items.forEach(function (it) { n++; if (featOn(f, it.id)) on++; }); }); return on + ' / ' + n + ' fonctionnalités'; }
function vProfils() {
  var c = featCfg(), on = !!c.profilsActifs, ps = c.profils || [];
  var head = '<section><h3>Profils</h3><p class="lead">Un profil est un réglage des fonctionnalités (par exemple « Bar » sans remises, « Responsable » avec tout). Au lancement, chaque ' + (SOIREE ? 'Caisse Soirée' : 'caisse') + ' demande quel profil utiliser et s’en souvient ; on en change par le menu ⋮ › Changer de profil. Un profil peut avoir un mot de passe.</p>' +
    '<p class="hint">' + featPubStatus() + '</p>' +
    '<label class="tog" style="margin-top:8px"><input type="checkbox" data-p="prfOn"' + (on ? ' checked' : '') + '> Utiliser plusieurs profils</label>' +
    (on ? '' : '<p class="hint">Option coupée : un seul profil, « Par défaut » (Paramètres › Fonctionnalités).</p>') + '</section>';
  if (!on) return head;
  if (PRF.d) {
    var d = PRF.d;
    return head + '<section><h3>' + (d.isNew ? 'Nouveau profil' : 'Modifier le profil') + '</h3>' +
      '<div class="aprow"><div><label class="fl">Nom du profil</label><input type="text" id="prfNom" value="' + esc(d.nom) + '" placeholder="Ex. Bar, Responsable, Bénévole"></div>' +
      '<div><label class="fl">Mot de passe ' + (d.mdpSha ? '(défini)' : '(aucun)') + '</label><input type="password" id="prfMdp" autocomplete="new-password" value="' + esc(d.mdp || '') + '" placeholder="' + (d.mdpSha ? 'Laisser vide pour le garder' : 'Facultatif') + '"></div></div>' +
      (d.mdpSha ? '<label class="tog"><input type="checkbox" id="prfMdpDel"' + (d.mdpDel ? ' checked' : '') + '> Retirer le mot de passe (le profil s’ouvrira directement)</label>' : '<p class="hint">Sans mot de passe, le profil s’ouvre directement.</p>') +
      '<h4 class="aph">Fonctionnalités de ce profil</h4><p class="hint">' + prfCount(d.f) + ' · <button class="btn sm" data-p="prfFromDef">Copier le profil « Par défaut »</button> <button class="btn sm" data-p="prfStd">Réglages standard</button></p>' + vFeatGrid(d.f) +
      '<div class="cbtns" style="margin-top:14px"><button class="btn" data-p="prfSave">Enregistrer le profil</button><button class="btn" data-p="prfCancel">Annuler</button></div>' +
      '<p class="hint">Le mot de passe freine un usage non voulu ; ce n’est pas une protection forte (seule son empreinte est publiée).</p></section>';
  }
  return head + '<section><div class="aprow" style="justify-content:space-between;align-items:center"><h3 style="margin:0">Profils de l’app (' + (ps.length + 1) + ')</h3><button class="btn" data-p="prfNew">+ Nouveau profil</button></div>' +
    '<div class="featgrid">' +
      '<div class="featg"><h4>Par défaut</h4><p class="hint">' + prfCount(c.f) + ' · sans mot de passe</p><div class="cbtns"><button class="btn sm" data-p="prfDefGo">Modifier (Fonctionnalités)</button></div></div>' +
      ps.map(function (p) {
        return '<div class="featg"><h4>' + esc(p.nom) + (p.mdpSha ? ' 🔒' : '') + '</h4><p class="hint">' + prfCount(p.f) + ' · ' + (p.mdpSha ? 'avec mot de passe' : 'sans mot de passe') + '</p>' +
          (PRF.del === p.id ? '<div class="alert">Supprimer le profil « ' + esc(p.nom) + ' » ? Les caisses qui l’utilisent redemanderont un profil.</div><div class="cbtns"><button class="btn danger" data-p="prfDelGo" data-v="' + esc(p.id) + '">Oui, supprimer</button><button class="btn" data-p="prfDelNo">Annuler</button></div>'
            : '<div class="cbtns"><button class="btn sm" data-p="prfEdit" data-v="' + esc(p.id) + '">Modifier</button><button class="btn sm danger" data-p="prfDel" data-v="' + esc(p.id) + '">Supprimer</button></div>') + '</div>';
      }).join('') + '</div></section>';
}
function prfClick(act, el) {
  var c = featCfg(), v = el.getAttribute('data-v');
  if (act === 'prfOn') { c.profilsActifs = !!el.checked; if (!c.profils) c.profils = []; PRF.d = null; featChanged(c); return true; }
  if (act === 'prfNew') { PRF.d = { isNew: true, id: '', nom: '', f: featFull(c.f), mdpSha: '' }; render(); return true; }
  if (act === 'prfEdit') { var p = (c.profils || []).filter(function (x) { return x.id === v; })[0]; if (p) PRF.d = { id: p.id, nom: p.nom, f: featFull(p.f), mdpSha: p.mdpSha || '' }; render(); return true; }
  if (act === 'prfCancel') { PRF.d = null; render(); return true; }
  if (act === 'prfFeat') { if (PRF.d) { prfKeep(); PRF.d.f[v] = !!el.checked; render(); } return true; }
  if (act === 'prfFromDef') { if (PRF.d) { prfKeep(); PRF.d.f = featFull(c.f); render(); } return true; }
  if (act === 'prfStd') { if (PRF.d) { prfKeep(); PRF.d.f = featFull({}); render(); } return true; }
  if (act === 'prfDefGo') { location.hash = '#parametres/fonctionnalites'; return true; }
  if (act === 'prfDel') { PRF.del = v; render(); return true; }
  if (act === 'prfDelNo') { PRF.del = null; render(); return true; }
  if (act === 'prfDelGo') { c.profils = (c.profils || []).filter(function (x) { return x.id !== v; }); PRF.del = null; featChanged(c); toast('Profil supprimé'); return true; }
  if (act === 'prfSave') {
    prfKeep(); var d = PRF.d; if (!d) return true;
    if (!d.nom.trim()) { toast('Donnez un nom au profil'); return true; }
    if (/^par d[ée]faut$/i.test(d.nom.trim()) || (c.profils || []).some(function (x) { return x.id !== d.id && x.nom.trim().toLowerCase() === d.nom.trim().toLowerCase(); })) { toast('Ce nom de profil existe déjà'); return true; }
    var id = d.id || prfId(d.nom), mdp = d.mdp || '', del = d.mdpDel;
    (mdp ? profilSha(id, mdp) : Promise.resolve(del ? '' : d.mdpSha || '')).then(function (sha) {
      var cc = featCfg(), list = (cc.profils || []).slice(), np = { id: id, nom: d.nom.trim(), f: featFull(d.f), mdpSha: sha }, i = list.map(function (x) { return x.id; }).indexOf(id);
      if (i >= 0) list[i] = np; else list.push(np); cc.profils = list; PRF.d = null; featChanged(cc); toast('Profil « ' + np.nom + ' » enregistré');
    });
    return true;
  }
  return false;
}
/* valeurs tapées gardées quand l'écran est redessiné */
document.addEventListener('input', function (e) { var t = e.target; if (PRF.d && t && (t.id === 'prfNom' || t.id === 'prfMdp')) prfKeep(); });
document.addEventListener('change', function (e) { if (PRF.d && e.target && e.target.id === 'prfMdpDel') prfKeep(); });
function prfKeep() { var d = PRF.d; if (!d) return; var n = document.getElementById('prfNom'), m = document.getElementById('prfMdp'), x = document.getElementById('prfMdpDel'); if (n) d.nom = n.value; if (m) d.mdp = m.value; if (x) d.mdpDel = x.checked; }
function demoParClick(act, el) {
  if (prfClick(act, el)) return true;
  if (act === 'caisseLock') { caisseLock(); return true; }
  if (act === 'feat') { var c = featCfg(); c.f[el.getAttribute('data-v')] = !!el.checked; featChanged(c); return true; }
  if (act === 'featAll') { var c2 = featCfg(); FEATURES.forEach(function (g) { g.items.forEach(function (it) { c2.f[it.id] = true; }); }); featChanged(c2); return true; }
  if (act === 'featDefault') { var c3 = featCfg(); c3.f = {}; featChanged(c3); return true; }
  if (act === 'featPub') { featPublish(); return true; }
  if (act === 'demoSeed') { PAR.demoAsk = 'seed'; render(); return true; }
  if (act === 'demoReset') { PAR.demoAsk = 'reset'; render(); return true; }
  if (act === 'demoNo') { PAR.demoAsk = null; render(); return true; }
  if (act === 'demoGo') { var s = PAR.demoAsk === 'seed'; if (s) demoSeed(); else demoReset(); try { localStorage.setItem('demo-admin-gh-token', 'demo'); localStorage.setItem('demo-admin-gh-tokens', '["demo"]'); } catch (e) {} location.hash = s ? '#sapin/bilan' : '#accueil'; location.reload(); return true; }
  return false;
}
function parClick(el) {
  if (demoParClick(el.getAttribute('data-p'), el)) return;
""")
# textes visibles : vocabulaire neutre
a = rep(a, "'Impossible de joindre GitHub. Vérifiez la connexion internet de l’appareil. Dans la maquette claude.ai, GitHub est bloqué : cela fonctionnera une fois l’app hébergée sur GitHub Pages.'", "'Pas de réseau : impossible de joindre le serveur. Vérifiez la connexion internet de l’appareil.'")
a = rep(a, "'Ce dépôt n’a pas encore de catalogue.json. Un catalogue d’exemple est chargé : publiez-le pour créer le fichier.'", "'Aucun catalogue publié pour l’instant. Ajoutez les catégories et les articles, puis publiez : la caisse les recevra.'")
a = rep(a, '>Recharger depuis GitHub</button>', '>Recharger</button>')
for o, n in [('Caisse Sapins', 'Caisse'), ('Gestion sapin', 'Gestion d’événement'), ('Stock des sapins', 'Stock'), ('stock des sapins', 'stock'),
             ('Bilan des sapins', 'Bilan des ventes'), ('Catalogue des sapins', 'Catalogue'), ('les sapins sont stockés', 'les articles sont stockés'),
             (' sur GitHub', ' sur le serveur'), ('depuis GitHub', 'depuis le serveur'), ('Charger depuis le dépôt des ventes', 'Charger les ventes du serveur'),
             ('Charger depuis le dépôt', 'Charger depuis le serveur'), ('+ Depuis le dépôt', '+ Depuis le serveur'), ('dans le dépôt pour l’instant', 'sur le serveur pour l’instant'),
             ('Dossiers du dépôt', 'Dossiers du serveur'), ('depuis le dépôt', 'depuis le serveur')]:
    a = a.replace(o, n)
i = a.index("  sapin: '<svg"); j = a.index("\n", i)
a = a[:i] + """  sapin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/><path d="M8 14h2M12 14h2M16 14h0M8 17h2M12 17h2"/></svg>',""" + a[j:]
a = rep(a, "function bghTabName(t) { if (t === 'soiree') return 'Soirée';", "function bghTabName(t) { if (t === 'sapin') return 'Ventes'; if (t === 'soiree') return 'Soirée';")
# ---------- Fonctionnalités activables (Admin) ----------
a = a.replace('Ex. sapin bien fourni, sonner deux fois', 'Ex. sonner deux fois')
for o, n in [('Catalogue Chlorophylle Night', 'Catalogue de la soirée'), ('Bilan Chlorophylle Night', 'Bilan de la soirée'), ('Chlorophylle Night (exemple)', 'Soirée (exemple)'), ('Ex. Chlorophylle Night 2026', 'Ex. Soirée de Noël 2026'), ('chlorophylle_….json', 'soiree_….json')]:
    a = a.replace(o, n)
a = a.replace('Chlorophylle Night', 'Soirée')
a = rep(a, '</style>\n</head>', '.featgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:14px;margin-top:14px}.featg{border:1px solid var(--line);border-radius:12px;padding:12px 14px;background:var(--surface)}.featg h4{margin:0 0 6px;font-size:15px}.featit{display:flex;gap:10px;align-items:flex-start;padding:8px 0;border-top:1px solid var(--soft);cursor:pointer}.featit:first-of-type{border-top:0}.featit input{width:20px;height:20px;margin-top:2px;flex-shrink:0;accent-color:var(--green)}.featit span{display:flex;flex-direction:column;gap:2px;min-width:0}.featit small{color:var(--muted);font-size:13px;line-height:1.35}.featit.dep{opacity:.55;cursor:default}.featit .warnt,.hint .warnt{color:var(--red)}.hint .okt{color:var(--green);font-weight:600}.featsel{margin-top:6px;max-width:100%;padding:6px 8px;border:1px solid var(--line);border-radius:8px;background:var(--surface);color:var(--ink);font:inherit;font-size:14px}\n</style>\n</head>')
a = rep(a, """    desc: 'Catalogue (points de vente, articles par catégorie), stock, caisse, bilan et historique des ventes.' },""",
        """    desc: 'Catalogue (points de vente, articles par catégorie), stock, caisse, bilan et historique des ventes.' },
  { id: 'chloro', nom: 'Gestion de la soirée', court: 'Gestion de la soirée', ready: true, ctx: 'soiree', render: function () { renderSub(); },
    desc: 'Caisse Soirée : catalogue (entrées, prix de la case, boissons en cases), stock de l’événement et bilan de la soirée.' },""")
a = rep(a, "var OLD_HASH = {", """SUBS.parametres = [{ id: 'apparence', nom: 'Apparence de l’app', render: function () { renderParametres(); } }, { id: 'ticket', nom: 'Apparence du ticket', render: function () { renderParametres(); } }, { id: 'fonctionnalites', nom: 'Fonctionnalités', render: function () { renderParametres(); } }, { id: 'profils', nom: 'Profils', render: function () { renderParametres(); } }, { id: 'securite', nom: 'Sécurité', render: function () { renderParametres(); } }];
SUB.parametres = 'apparence';
SUBS.chloro = [{ id: 'catalogue', nom: 'Catalogue', render: function () { renderCatalogue(); } }, { id: 'stock', nom: 'Stock', render: function () { renderStock(); } }, { id: 'bilan', nom: 'Bilan', render: function () { renderBilan(); } }];
var SUBS_PAR_ALL = SUBS.parametres.slice();
(function () { var i = SUBS.sapin.map(function (x) { return x.id; }).indexOf('stock') + 1; SUBS.sapin.splice(i, 0, { id: 'stockevt', nom: 'Comptage du stock', render: function () { renderStock(); } }); })();
var SUBS_SAPIN_ALL = SUBS.sapin.slice(), MODULES_ALL = MODULES.slice();
/* Menus selon Admin › Paramètres › Fonctionnalités */
function featApply() {
  var want = { catalogue: 1, stock: FEAT('stock'), stockevt: FEAT('stockEvenement'), caisse: FEAT('fond'), commandes: FEAT('commandes'), factures: FEAT('facture'), livraisons: FEAT('gestionLivraisons'), bilan: 1, hist: FEAT('historiqueAdmin') };
  SUBS.sapin = SUBS_SAPIN_ALL.filter(function (x) { return want[x.id]; });
  if (!SUBS.sapin.some(function (x) { return x.id === SUB.sapin; })) SUB.sapin = 'catalogue';
  /* caisse simple : Gestion d’événement ; caisse complexe (soirée) : Gestion de la soirée (catalogue, stock, bilan de la Caisse Soirée) */
  MODULES = MODULES_ALL.filter(function (m) { return SOIREE ? m.id !== 'sapin' : m.id !== 'chloro'; });
  SUBS.parametres = SUBS_PAR_ALL.filter(function (x) { return !SOIREE || x.id !== 'ticket'; });
  if (!SUBS.parametres.some(function (x) { return x.id === SUB.parametres; })) SUB.parametres = 'apparence';
  if (MOD !== 'accueil' && !modById(MOD)) MOD = 'accueil';
}
function featPruneAdmin(root) {
  root.querySelectorAll('[data-a="theme"]').forEach(function (el) { el.remove(); }); // clair / sombre : Paramètres › Apparence de l’app
  function rm(sel, f) { if (!FEAT(f)) root.querySelectorAll(sel).forEach(function (el) { el.remove(); }); }
  rm('[data-cx="form"][data-v="retrait"],[data-cx="form"][data-v="apport"]', 'mouvements');
  rm('[data-cx="form"][data-v="comptage"]', 'decompte');
  rm('[data-c="pdvAdd"]', 'multiPdv');
  if (!FEAT('prefixe')) root.querySelectorAll('[data-cf="c.prefixe"]').forEach(function (el) { (el.closest('label') || el).remove(); });
}
var OLD_HASH = {""")
a = rep(a, "(function () { var h = hashPart(location.hash);", "featApply();\n(function () { var h = hashPart(location.hash);")
a = rep(a, "function render() {\n  var y = window.scrollY || 0,", "function render() {\n  featApply();\n  var y = window.scrollY || 0,")
a = rep(a, "  _render();\n  app.style.minHeight = '';", "  _render();\n  featPruneAdmin(app);\n  app.style.minHeight = '';")
a = rep(a, "vCaisse(CR) + vLivraisons(S) + vTiroir(CR)", "(F.caisse !== 'sapin' || FEAT('fond') ? vCaisse(CR) : '') + (F.caisse !== 'sapin' || FEAT('livraison') ? vLivraisons(S) : '') + (F.caisse !== 'sapin' || FEAT('tiroir') ? vTiroir(CR) : '')")
a = rep(a, "function vApps() {\n", "function vApps() {\n  APPS = SOIREE ? [{ nom: 'Caisse Soirée', url: '../soiree/', desc: 'Entrées, cartes à cases, boissons, préventes' }] : [{ nom: 'Caisse', url: '../caisse/', desc: 'App de vente (tablette ou téléphone)' }];\n")
a = rep(a, "out.push({ id: k.slice(16), doc: doc,", "out.push({ id: k.slice((KP + 'admin-stock-ops:').length), doc: doc,")  # préfixe des clés (KP) : longueur variable
open(HERE + 'admin.html', 'w', encoding='utf-8').write(a)
print('ok', len(c), len(a))

# =============== CAISSE SOIRÉE (option « Soirée à tickets ») ===============
so = open(SRC + 'soiree_index.html', encoding='utf-8').read()
so = rep(so, '<meta name="theme-color" content="#070907">', '<meta name="theme-color" content="#0B0F14">')
so = rep(so, '<title>Caisse Chlorophylle Night</title>', '<title>Caisse Soirée · Démo</title>')
i = so.index(':root{--bg:#070907'); j = so.index('color-scheme:dark}', i) + len('color-scheme:dark}')
so = so[:i] + """:root{--bg:#0B0F14;--surface:#131A22;--surface2:#1A2330;--soft:#1E2833;--line:#26313E;--line2:#3A4757;--text:#EEF2F7;--muted:#A6B0BD;--faint:#7F8A97;
--gold:#6FA8DC;--gold-l:#9CC4EA;--leaf:#6FC3A0;--mint:#E0B262;--red:#EE8571;--amber:#E7AE5C;--on-acc:#0B0F14;--warn-bg:#3A2619;--warn-text:#F2BC8C;
--acc:var(--gold);color-scheme:dark}""" + so[j:]
LOGO_SO_FULL = svg_url('<svg xmlns="http://www.w3.org/2000/svg" width="900" height="220" viewBox="0 0 900 220"><g transform="translate(40,10) scale(2)">' + ICON.format(c='#6FA8DC') + '</g><text x="270" y="128" font-family="Arial,Helvetica,sans-serif" font-size="84" font-weight="700" fill="#EEF2F7">Soirée démo</text><text x="274" y="178" font-family="Arial,Helvetica,sans-serif" font-size="34" fill="#A6B0BD">Entrées · cases · boissons</text></svg>')
LOGO_SO_S = svg_url('<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect width="100" height="100" rx="20" fill="#1A2330"/>' + ICON.format(c='#6FA8DC') + '</svg>')
so = re.sub(r"var LOGO_FULL = 'data:[^']*';", "var LOGO_FULL = '" + LOGO_SO_FULL + "';", so, count=1)
so = re.sub(r"var LOGO_S = 'data:[^']*';", "var LOGO_S = '" + LOGO_SO_S + "';", so, count=1)
so = re.sub(r"var DEFAULT_CAT = \{[^\n]*\};", "var DEFAULT_CAT = JSON.parse(JSON.stringify(DEMO_SOIREE_CAT)); // catalogue intégré de démonstration", so, count=1)
so = rep(so, "var STORE_KEY = 'chlorophylle-caisse';", "var STORE_KEY = 'demo-soiree';")
so = rep(so, "var GH_REPO = 'scraper147/ventes';", "var GH_REPO = DEMO_SALES_REPO;")
so = re.sub(r'var CLE_CHIFFREE = \{[^\n]*\};', 'var CLE_CHIFFREE = { demo: true }; // démo : envoi vers le serveur local', so, count=1)
so = rep(so, "function saveGh() {", "if (!GH.token) GH.token = 'demo';\nfunction saveGh() {")
so = rep(so, "return 'chlorophylle_' + night", "return 'soiree_' + night")
so = rep(so, 'alt="Chlorophylle Night by ’Xa"', 'alt="Soirée démo"')
so = so.replace('Chlorophylle Night', 'Soirée démo').replace('#14211a 0%', '#15202c 0%').replace('rgba(205,166,107,', 'rgba(111,168,220,').replace('>Envoi GitHub<', '>Envoi des ventes<')
so = re.sub(r"APP_VERSION = 'v\d+'", "APP_VERSION = 'v" + str(VERSION) + "'", so, count=1)
so = rep(so, '<script>\n', '<script>\n' + shim + '\n', count=0)
so = rep(so, "'</span><span class=\"d\">' + CAISSES[c].desc + '</span><span class=\"k\">'", "'</span><span class=\"k\">'")  # accueil : sans le texte de présentation des trois parties
# Mode GitHub : pas de vente avec le catalogue intégré (prix d'exemple) tant que le catalogue publié n'a pas été chargé
so = rep(so, "  open: function (c) { S.caisse = c;", "  catRetry: function () { loadSiteCatalogue(true); },\n  open: function (c) { if (catBlocked()) { toast('Vente bloquée : catalogue de la soirée pas encore chargé'); loadSiteCatalogue(false); return; } S.caisse = c;")
so = rep(so, "function loadSiteCatalogue(manual) {", """function catBlocked() { return CLIENT.donnees === 'github' && CATALOGUE.integre; }
function vCatBlock() {
  if (!catBlocked()) return '';
  return '<div class="catblock"><b>Vente bloquée sur cette tablette</b><span>' + (S.catLoading ? 'Chargement du catalogue de la soirée…' : S.catErr === 'absent' ? 'Aucun catalogue de soirée n\\u2019est publié : publiez-le dans l\\u2019Admin (Gestion de la soirée \\u203a Catalogue).' : 'Le catalogue de la soirée n\\u2019a pas encore pu être chargé : connectez la tablette à internet.') +
    ' Tant qu\\u2019il n\\u2019est pas chargé, la caisse ne vend pas (pour ne pas utiliser les prix d\\u2019exemple).</span>' + (S.catLoading ? '' : '<button class="btn" data-a="catRetry">Réessayer</button>') + '</div>';
}
function loadSiteCatalogue(manual) {""")
so = rep(so, "      S.catLoading = false;\n      var cat;", "      S.catLoading = false; S.catErr = null;\n      var cat;")
so = rep(so, "    .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })\n    .then(function (raw) {\n      S.catLoading = false; S.catErr = null;",
         "    .then(function (r) { if (!r.ok) { var er = new Error('HTTP ' + r.status); er.status = r.status; throw er; } return r.json(); })\n    .then(function (raw) {\n      S.catLoading = false; S.catErr = null;")
so = rep(so, "    .catch(function () { S.catLoading = false; if (manual) toast('Pas de réseau : impossible de vérifier le catalogue'); render(); });",
         "    .catch(function (e) { S.catLoading = false; S.catErr = e && e.status === 404 ? 'absent' : 'reseau'; if (manual) toast(S.catErr === 'absent' ? 'Aucun catalogue publié' : 'Pas de réseau : impossible de vérifier le catalogue'); render(); });")
so = rep(so, "    vAutoBar() +\n    '<div class=\"ctiles\">'", "    vAutoBar() + vCatBlock() +\n    '<div class=\"ctiles' + (catBlocked() ? ' off' : '') + '\">'")
so = so.replace('</style>', '.catblock{max-width:720px;width:100%;box-sizing:border-box;display:flex;flex-direction:column;gap:8px;align-items:flex-start;padding:14px 16px;border-radius:14px;background:var(--warn-bg);color:var(--warn-text);border:1px solid var(--warn-text)}.catblock b{font-size:17px}.catblock .btn{margin-top:4px}.ctiles.off{opacity:.4;pointer-events:none}\n</style>', 1)
# ---------- Fonctionnalités et profils (Caisse Soirée) ----------
so = rep(so, "var A = {\n", "var A = {\n  profilChange: function () { S.menu = false; profilChange(); },\n")
so = rep(so, "  open: function (c) { if (catBlocked())", "  open: function (c) { if (!FEAT(c)) { toast('Partie désactivée pour ce profil'); return; } if (catBlocked())")
so = rep(so, "      tile('goHome', I.home, 'Accueil', 'Choisir une autre caisse') + '</div>' +",
         "      (profilsOn() ? tile('profilChange', I.refresh, 'Changer de profil', 'Profil : ' + esc(profilNom())) : '') +\n      tile('goHome', I.home, 'Accueil', 'Choisir une autre caisse') + '</div>' +")
so = rep(so, "async function autoSync() {", "async function autoSync() { if (!FEAT('envoiAuto')) return;")
so = rep(so, "      '<button class=\"btn-link\" data-a=\"device\">Nom de l’appareil</button>' +", "      (profilsOn() ? '<button class=\"btn-link\" data-a=\"profilChange\">Profil : ' + esc(profilNom()) + '</button>' : '') +\n      '<button class=\"btn-link\" data-a=\"device\">Nom de l’appareil</button>' +")
so = rep(so, "  app.innerHTML = html;\n", "  app.innerHTML = html;\n  if (soirPrune(app)) return;\n")
so = rep(so, "function render() {", """/* Fonctionnalités du profil : parties, préventes, paiements, annulation, export (boutons retirés après chaque affichage) */
var SOIR_ACTIONS = { scan: 'preventes', scanManual: 'preventes', askCancel: 'annulation', download: 'export', csv: 'export', mode: function (v) { return v === 'bc' ? FEAT('bancontact') : v === 'mix' ? FEAT('mixte') : true; } };
function soirPrune(root) {
  if (S.screen === 'pos' && S.caisse && !FEAT(S.caisse)) { S.screen = 'home'; S.caisse = null; persist(); render(); return true; }
  root.querySelectorAll('[data-a="open"][data-v]').forEach(function (el) { if (!FEAT(el.getAttribute('data-v'))) el.remove(); });
  root.querySelectorAll('[data-a]').forEach(function (el) { var r = SOIR_ACTIONS[el.getAttribute('data-a')]; if (r && !(typeof r === 'function' ? r(el.getAttribute('data-v')) : FEAT(r))) el.remove(); });
  return false;
}
setTimeout(function () { featFetch(function () { profilCheck(); render(); }); }, 600);
setInterval(function () { if (document.visibilityState !== 'hidden') featFetch(function () { profilCheck(); render(); }); }, 30000);
document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') featFetch(function () { profilCheck(); render(); }); });
setTimeout(profilCheck, 0);
function render() {""")
open(HERE + 'soiree.html', 'w', encoding='utf-8').write(so)

# Clair ou sombre : décidé par l'Apparence (theme.json › mode), plus de bouton lune / soleil sur les appareils
c = rep(c, "try { applyTheme(localStorage.getItem(THEME_KEY)); } catch (e) { applyTheme('light'); }",
        "try { applyTheme(themeGet().mode === 'sombre' ? 'dark' : 'light'); } catch (e) { applyTheme('light'); }")
c = rep(c, "function cfgApply() {\n", "function cfgApply() {\n  try { applyTheme(themeGet().mode === 'sombre' ? 'dark' : 'light'); } catch (e) {}\n")
a = rep(a, "try { var th = localStorage.getItem(THEME_KEY); if (th) document.documentElement.setAttribute('data-theme', th); } catch (e) {}",
        "try { document.documentElement.setAttribute('data-theme', themeGet().mode === 'sombre' ? 'dark' : 'light'); } catch (e) {}")
a = rep(a, "function featApply() {\n", "function featApply() {\n  try { document.documentElement.setAttribute('data-theme', themeGet().mode === 'sombre' ? 'dark' : 'light'); } catch (e) {}\n")
# Remise ticket sécurisée : code réglé dans Admin › Paramètres › Sécurité (config.json), textes sans « patron »
c = rep(c, "sha256Hex('agri-garden-remise:' + S.codeVal).then(function (h) {", "sha256Hex('caisse-remise:' + S.codeVal).then(function (h) {")
c = rep(c, "if (h === REMISE_CODE_SHA) {", "if (h === remiseCodeSha()) {")
c = rep(c, "'Code patron demandé'", "'Code demandé'")
c = rep(c, "'<div class=\"sub\">Code patron (4 chiffres)</div>'", "'<div class=\"sub\">Code de remise (4 chiffres)</div>'")
c = rep(c, "Le patron établira la facture plus tard avec ces données.", "La facture sera établie plus tard avec ces données.")
c = c.replace('seul le patron fait des remises', 'remises réservées aux responsables').replace('protégée par un code patron à 4 chiffres', 'protégée par un code à 4 chiffres').replace('Remise ticket : code patron, puis', 'Remise ticket : code, puis')
c = rep(c, "featSave({ f: j.fonctionnalites || {}, raccourciId: j.raccourciId || '', version: +j.version, majLe: j.majLe });", "featSave(featFromFile(j));")
a = rep(a, "featSave({ f: f.fonctionnalites || {}, raccourciId: f.raccourciId || '', version: +f.version, publieLe: f.majLe }); render(); }", "var nf = featFromFile(f); nf.publieLe = f.majLe; delete nf.majLe; featSave(nf); render(); }")
a = rep(a, "function vSecuriteHead() {\n  return CLIENT.donnees === 'github' ? '' : ", r"""function vRemiseCode() {
  var c = featCfg(), perso = !!c.remiseCodeSha;
  return '<section><h3>Code de remise</h3><p class="lead">Code à 4 chiffres demandé sur la caisse pour accorder une remise sur le ticket (menu ⋮ › Remise ticket). Seule son empreinte est publiée, jamais le code lui-même.</p>' +
    '<p class="hint">' + (perso ? '<span class="okt">Code personnalisé' + (c.remiseCodeLe ? ', changé le ' + new Date(c.remiseCodeLe).toLocaleDateString('fr-BE') : '') + '</span>' : '<span class="warnt">Code par défaut (1234) : changez-le avant d’utiliser la caisse.</span>') +
    (FEAT('codePatron') ? '' : ' · la fonctionnalité « Remise ticket sécurisée » est coupée (Paramètres › Fonctionnalités).') + '</p>' +
    '<div class="aprow"><div><label class="fl">Nouveau code</label><input type="password" inputmode="numeric" maxlength="4" autocomplete="off" id="rc1" placeholder="4 chiffres"></div><div><label class="fl">Retaper le code</label><input type="password" inputmode="numeric" maxlength="4" autocomplete="off" id="rc2"></div></div>' +
    '<div class="cbtns" style="margin-top:12px"><button class="btn" data-p="rcSave">Enregistrer le code</button>' + (perso ? '<button class="btn danger" data-p="rcReset">Revenir au code par défaut</button>' : '') + '</div>' +
    '<p class="hint">Les caisses reçoivent le nouveau code à leur prochaine relecture des réglages (au plus tard 30 secondes, ou ⋮ › Vérifier le catalogue). Ce code freine le personnel, ce n’est pas une protection forte.</p></section>';
}
function vSecuriteHead() {
  return (SOIREE ? '' : vRemiseCode()) + (CLIENT.donnees === 'github' ? '' : """)
a = rep(a, "  if (act === 'caisseLock') { caisseLock(); return true; }", r"""  if (act === 'caisseLock') { caisseLock(); return true; }
  if (act === 'rcSave') {
    var r1 = (document.getElementById('rc1') || {}).value || '', r2 = (document.getElementById('rc2') || {}).value || '';
    if (!/^\d{4}$/.test(r1)) { toast('Le code doit avoir 4 chiffres'); return true; }
    if (r1 !== r2) { toast('Les deux codes ne sont pas identiques'); return true; }
    crypto.subtle.digest('SHA-256', new TextEncoder().encode('caisse-remise:' + r1)).then(function (b) {
      var h = Array.prototype.map.call(new Uint8Array(b), function (x) { return ('0' + x.toString(16)).slice(-2); }).join(''), cc = featCfg();
      cc.remiseCodeSha = h; cc.remiseCodeLe = new Date().toISOString(); featChanged(cc); toast('Code de remise enregistré');
    });
    return true;
  }
  if (act === 'rcReset') { var cr = featCfg(); cr.remiseCodeSha = ''; cr.remiseCodeLe = ''; featChanged(cr); toast('Code par défaut (1234)'); return true; }""")
# v38 / v50 : commandes au stand (caisse), commandes dans le stock et les livraisons (Admin) ; pas de sous-total « sapins »
c = rep(c, "function vCmdTab() {\n  if (!ghConfigured()) return '';", "function vCmdTab() {\n  if (!ghConfigured() || !FEAT('commandesCaisse')) return '';")
c = rep(c, "async function cmdRefresh(force) {", "async function cmdRefresh(force) { if (!FEAT('commandesCaisse')) return;")
c = rep(c, "function render() {\n  var act = document.activeElement", "function render() {\n  if (S.tab === 'cmd' && !FEAT('commandesCaisse')) S.tab = 'caisse';\n  var act = document.activeElement")
a = rep(a, "cq = coQty(coDocFor(cy), doc.depot.id);", "cq = FEAT('commandesStock') ? coQty(coDocFor(cy), doc.depot.id) : { q: {}, per: {}, names: {}, n: 0, pcs: 0 };")
a = rep(a, "  if (LV.year) { var cd = coDocFor(LV.year);", "  if (LV.year && FEAT('commandes')) { var cd = coDocFor(LV.year);")
a = rep(a, "var subDone = false; function isAcc(g)", "var subDone = true; /* caisse : pas de sous-total « sapins » */ function isAcc(g)")
a = rep(a, "(F.caisse === 'sapin' ? 'Sapins et accessoires' : 'Articles')", "'Articles'")
a = rep(a, "nom: 'Sapins ' + new Date().getFullYear()", "nom: 'Saison ' + new Date().getFullYear()")
# =============== APPARENCE (theme.json) ===============
# Caisse : logos, nom, coordonnées du ticket, relecture de theme.json avec config.json
c = rep(c, "img.src = LOGO_FULL;", "img.src = themeLogo('print');")
c = rep(c, """'<img src="' + LOGO_FULL + '" alt="Caisse Démo" """, """'<img src="' + themeLogo('full') + '" alt="' + esc(themeGet().nom) + '" """)
c = rep(c, """<img src="' + LOGO_TEXT + '" alt="Caisse Démo">""", """<img src="' + themeLogo('text') + '" alt="' + esc(themeGet().nom) + '">""", count=2)
i = c.index('var TICKET = {'); j = c.index('};', i) + 2
c = c[:i] + "var TICKET = {}; themeTicket(TICKET); // coordonnées du commerce : Admin › Paramètres › Apparence (theme.json)" + c[j:]
c = rep(c, "function cfgCheck(manual) {\n  if (navigator.onLine === false) return;", "function cfgCheck(manual) {\n  if (navigator.onLine === false) return;\n  themeCheck(function () { render(); if (manual) toast('Apparence mise à jour'); });")
# Soirée
so = rep(so, """src="' + LOGO_FULL + '" alt="Soirée démo">""", """src="' + themeLogo('dark') + '" alt="' + esc(themeGet().nom) + '">""")
so = rep(so, """'<img src="' + LOGO_S + '" alt="Soirée démo \\u2013 retour""", """'<img src="' + themeLogo('square') + '" alt="Accueil \\u2013 retour""")
so = rep(so, """<img src="' + LOGO_S + '" alt="Soirée démo" data-a="goHome\"""", """<img src="' + themeLogo('square') + '" alt="Accueil" data-a="goHome\"""")
so = rep(so, "function render() {", """setTimeout(function () { themeCheck(function () { render(); }); }, 500);
setInterval(function () { if (document.visibilityState !== 'hidden') themeCheck(function () { render(); }); }, 30000);
document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') themeCheck(function () { render(); }); });
function render() {""")
# Admin : en-tête
a = rep(a, """<img src="' + LOGO + '" alt="Caisse Démo"><div class="name"><b>Admin</b><span>Caisse Démo</span></div>""",
        """<img src="' + (CLIENT.logoClient || themeLogo('square')) + '" alt=""><div class="name"><b>Admin</b><span>' + esc(themeGet().nom) + '</span></div>""")
a = rep(a, "<main>' + vFeatures() +", "<main>' + (P === 'apparence' ? vApparence('app') : P === 'ticket' ? vApparence('ticket') : P === 'fonctionnalites' ? vFeatures() : P === 'profils' ? vProfils() : vSecuriteHead() +")
a = rep(a, "function featCount() {", r"""/* ---------- Paramètres › Apparence : theme.json publié à côté de catalogue.json, lu par toutes les caisses ---------- */
var TH_PUB = { busy: false, timer: null };
function thDraft() { var o = themeCopy(); return JSON.parse(JSON.stringify(o.t || {})); }
function thSet(path, v) {
  var o = themeCopy(), t = JSON.parse(JSON.stringify(o.t || {})), k = path.split('.');
  if (k[0] === 'ticket' && (k[1] === 'adr1' || k[1] === 'adr2')) { t.ticket = t.ticket || {}; var ad = (t.ticket.adresse || []).slice(); ad[k[1] === 'adr1' ? 0 : 1] = v; t.ticket.adresse = [ad[0] || '', ad[1] || '']; }
  else { var cur = t; for (var i = 0; i < k.length - 1; i++) { if (!cur[k[i]] || typeof cur[k[i]] !== 'object') cur[k[i]] = {}; cur = cur[k[i]]; } if (v === '' || v == null) delete cur[k[k.length - 1]]; else cur[k[k.length - 1]] = v; }
  if (['couleur', 'accent', 'fond', 'barre', 'tuile', 'police', 'policeTitres', 'forme', 'ombre'].indexOf(k[0]) >= 0) delete t.modele;
  themeSaveCopy({ t: t, version: o.version, publieLe: o.publieLe, pending: true, err: null }); themeApply(); thRefresh(); clearTimeout(TH_PUB.timer); TH_PUB.timer = setTimeout(thPublish, 1200); }
function thModele(id) {
  var m = TH_MODELES.filter(function (x) { return x.id === id; })[0]; if (!m) return; var o = themeCopy(), t = JSON.parse(JSON.stringify(o.t || {}));
  ['couleur', 'accent', 'fond', 'barre', 'tuile', 'police', 'policeTitres', 'forme', 'ombre'].forEach(function (k) { if (m[k] === '' ) delete t[k]; else t[k] = m[k]; }); t.modele = m.id;
  themeSaveCopy({ t: t, version: o.version, publieLe: o.publieLe, pending: true, err: null }); themeApply(); render(); clearTimeout(TH_PUB.timer); TH_PUB.timer = setTimeout(thPublish, 800);
}
function thRefresh() { var p = document.getElementById('apPrev'); if (p) p.innerHTML = vApPreview(); var st = document.getElementById('apStatus'); if (st) st.innerHTML = thStatus(); var br = document.querySelector('.shell .brand'); if (br) { var im = br.querySelector('img'); if (im) im.src = CLIENT.logoClient || themeLogo('square'); var sp = br.querySelector('.name span'); if (sp) sp.textContent = themeGet().nom; } }
function thPublish() {
  if (TH_PUB.busy) { clearTimeout(TH_PUB.timer); TH_PUB.timer = setTimeout(thPublish, 800); return; }
  var o = themeCopy(); if (!o.pending) return;
  TH_PUB.busy = true; thRefresh();
  var url = '/repos/' + DEMO_CAT_REPO + '/contents/theme.json', snap = JSON.stringify(o.t || {});
  ghFetch(url, {}, getToken()).then(function (j) { return { sha: j.sha, json: JSON.parse(b64utf8(j.content)) }; }, function (e) { if (e.status === 404) return { sha: null, json: null }; throw e; })
    .then(function (r) {
      var v = Math.max(r.json && +r.json.version || 0, o.version || 0) + 1, file = themeFile(o.t || {}, v), body = { message: 'Apparence v' + v + ' (Admin)', content: utf8b64(JSON.stringify(file, null, 1)) };
      if (r.sha) body.sha = r.sha;
      return ghFetch(url, { method: 'PUT', body: JSON.stringify(body) }, getToken()).then(function () { return file; });
    })
    .then(function (file) {
      TH_PUB.busy = false; var n = themeCopy(), again = JSON.stringify(n.t || {}) !== snap;
      themeSaveCopy({ t: n.t, version: file.version, publieLe: file.majLe, pending: again, err: null }); thRefresh(); if (again) thPublish();
    }, function (e) { TH_PUB.busy = false; var n = themeCopy(); n.err = e && e.status === 0 ? 'Pas de réseau' : 'Erreur ' + (e && e.status || ''); themeSaveCopy(n); thRefresh(); });
}
function thSync() {
  var o = themeCopy(); if (o.pending) { thPublish(); return; }
  ghFetch('/repos/' + DEMO_CAT_REPO + '/contents/theme.json', {}, getToken()).then(function (j) {
    var f = JSON.parse(b64utf8(j.content)), cur = themeCopy();
    if (f.format === THEME_FMT && !cur.pending && +f.version > (cur.version || 0)) { themeSaveCopy({ t: f.apparence || {}, version: +f.version, publieLe: f.majLe }); themeApply(); render(); }
  }, function () {});
}
window.addEventListener('online', function () { if (themeCopy().pending) thPublish(); });
setTimeout(thSync, 350);
function thStatus() {
  var o = themeCopy();
  if (TH_PUB.busy) return '<span class="faint">Publication…</span>';
  if (o.pending) return '<span class="warnt">Pas encore publié' + (o.err ? ' (' + esc(o.err) + ')' : '') + '</span> <button class="btn sm" data-p="thPub">Publier maintenant</button>';
  if (o.version) return '<span class="okt">Publié pour les caisses · version ' + o.version + (o.publieLe ? ' du ' + new Date(o.publieLe).toLocaleString('fr-BE', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }) : '') + '</span>';
  return '<span class="faint">Apparence par défaut (rien de publié)</span>';
}
function vApPreview(part) {
  part = part || (SUB.parametres === 'ticket' ? 'ticket' : 'app');
  var t = themeGet(), tk = t.ticket;
  if (part === 'app' && SOIREE) {
    var so = themeSoiree(), bgs = so.fond, sf = thMix(bgs, '#ffffff', .06), F2 = TH_FONTS[t.police].css, FT2 = TH_FONTS[t.policeTitres].css;
    return '<div class="apapp" style="font-family:' + F2 + ';background:' + bgs + (t.fondImage ? ';background-image:linear-gradient(rgba(0,0,0,' + t.voile / 100 + '),rgba(0,0,0,' + t.voile / 100 + ')),url(' + t.fondImage + ');background-size:cover' : '') + ';color:#EEF2F7;display:flex;flex-direction:column;gap:10px;align-items:center">' +
      '<img src="' + themeLogo('dark') + '" alt="" style="max-height:44px;max-width:80%;object-fit:contain">' +
      [['Entrées', so.entrees, '0 entrée ce soir'], ['Tickets', so.tickets, '0 case vendue'], ['Boissons', so.boissons, '0 commande']].map(function (x) { return '<div style="width:100%;box-sizing:border-box;background:' + sf + ';border:1px solid ' + thMix(bgs, '#ffffff', .15) + ';border-left:5px solid ' + x[1] + ';border-radius:12px;padding:10px 12px"><b style="font-family:' + FT2 + ';font-size:16px">' + x[0] + '</b><div style="color:' + x[1] + ';font-weight:700;font-size:13px">' + x[2] + '</div></div>'; }).join('') +
      '<span class="apb" style="display:block;width:100%;box-sizing:border-box;text-align:center;background:' + so.boissons + ';color:' + thInk(so.boissons) + '">Encaisser (Boissons)</span></div>';
  }
  if (part === 'app') {
    var F = TH_FONTS[t.police].css, FT = TH_FONTS[t.policeTitres].css, rad = t.forme === 'carre' ? '3px' : t.forme === 'pastille' ? '999px' : '10px', trad = t.forme === 'carre' ? '3px' : t.forme === 'pastille' ? '20px' : '12px';
    var dk = t.mode === 'sombre', sh = t.ombre ? 'box-shadow:0 4px 14px rgba(0,0,0,.12);' : '', bar = t.barre || (dk ? '#131A22' : '#ffffff'), fond = dk ? (t.sombre.fond || '#0B0F14') : (t.fond || '#F5F7FA'), tuile = dk ? thMix(fond, '#ffffff', .06) : (t.tuile || '#ffffff');
    var cats = (thCatList()[0] || { id: '', nom: 'Boissons', produits: [{ id: '', libelle: 'Article', prix: 2.5 }] }), cc = themeCatStyle(cats.id) || t.couleur, pr = (cats.produits || [])[0] || { libelle: 'Article', prix: 2.5 }, ph = pr.id ? thPhotoGet(pr.id) : '';
    return '<div class="apapp" style="font-family:' + F + ';background:' + fond + (t.fondImage ? ';background-image:linear-gradient(rgba(255,255,255,' + t.voile / 100 + '),rgba(255,255,255,' + t.voile / 100 + ')),url(' + t.fondImage + ');background-size:cover' : '') + '">' +
      '<div class="apbar" style="background:' + bar + ';border-color:' + t.couleur + '"><img src="' + themeLogo('text') + '" alt=""></div>' +
      '<div class="apbtns"><span class="apb" style="background:' + cc + ';color:' + thInk(cc) + ';border-radius:' + rad + ';font-family:' + FT + '">' + esc(themeCatEmoji(cats.id) + cats.nom) + '</span><span class="apb ghost" style="border-color:' + t.couleur + ';color:' + t.couleur + ';border-radius:' + rad + '">Historique</span></div>' +
      '<div class="aptile" style="color:' + thInk(tuile) + ';background:' + tuile + ';border-radius:' + trad + ';' + sh + 'border-top:5px solid ' + cc + '">' + (ph ? '<img src="' + ph + '" alt="">' : '') + '<b style="font-family:' + FT + '">' + esc(pr.libelle) + '</b><span style="color:' + t.couleur + '">' + (Number(pr.prix) || 0).toFixed(2).replace('.', ',') + ' €</span></div>' +
      '<span class="apb" style="display:block;text-align:center;background:' + t.couleur + ';color:' + thInk(t.couleur) + ';border-radius:' + rad + ';margin-top:12px;font-family:' + FT + '">Encaisser</span></div>';
  }
  var W = tk.papier === '58' ? 32 : 48, sep = Array(W + 1).join(tk.separateur), al = tk.entete === 'gauche' ? 'left' : 'center', AF = tk.afficher, lw = { petit: 45, moyen: 66, grand: 88 }[tk.logoTaille];
  function row(a, b, cls) { return '<div class="aptk-row' + (cls ? ' ' + cls : '') + '"><span>' + esc(a) + '</span><span>' + esc(b) + '</span></div>'; }
  var lines = [tk.activite].concat(tk.adresse, [tk.telephone, tk.email, tk.tva ? 'TVA ' + tk.tva : '', tk.site]).filter(Boolean);
  return '<div class="aptk" style="max-width:' + (W === 32 ? 220 : 310) + 'px">' +
    '<div style="text-align:' + al + '">' + (tk.logoTaille !== 'aucun' ? '<img src="' + themeLogo('ticket') + '" alt="" style="width:' + lw + '%;filter:grayscale(1) contrast(1.6)">' : '') +
    (tk.logoTaille === 'aucun' || tk.nomGrand ? '<div class="aptk-big">' + esc(t.nom) + '</div>' : '') + lines.map(function (l) { return '<div>' + esc(l) + '</div>'; }).join('') +
    (tk.messageEntete ? '<div style="margin-top:6px"><b>' + esc(tk.messageEntete) + '</b></div>' : '') + '</div><br>' +
    (AF.numero || AF.date ? row(AF.numero ? 'Ticket n° 0042' : '', AF.date ? new Date().toLocaleDateString('fr-BE') + ' 14:32' : '') : '') + (AF.pdv ? '<div style="text-align:left">Point de vente : Stand</div>' : '') +
    '<div class="aptk-sep">' + Array(W + 1).join('=') + '</div>' + row('Article A', '5,00') + row('2 x Article B', '7,00') + '<div class="aptk-sep">' + sep + '</div>' +
    row('TOTAL', '12,00 EUR', 'aptk-tot') + (tk.tauxTVA > 0 ? row('dont TVA ' + String(tk.tauxTVA).replace('.', ',') + ' %', (12 - 12 / (1 + tk.tauxTVA / 100)).toFixed(2).replace('.', ',')) : '') + (AF.nbArticles ? '<div style="text-align:left">3 articles</div>' : '') +
    '<div class="aptk-sep">' + sep + '</div>' + (AF.paiement ? row('Cash', '12,00') : '') + (AF.rendu ? row('Reçu', '20,00') + row('Rendu', '8,00') : '') + '<br>' +
    (themeSaisonActive(tk) || (tk.saison && SUB.parametres === 'ticket') ? '<div><b>' + esc(tk.saison) + '</b>' + (themeSaisonActive(tk) ? '' : ' <span class="faint">(hors période)</span>') + '</div>' : '') +
    (tk.merci ? '<div><b>' + esc(tk.merci) + '</b></div>' : '') + (tk.qr ? '<div><span class="aptk-qr">QR</span></div>' + (tk.qrTexte ? '<div>' + esc(tk.qrTexte) + '</div>' : '') : '') +
    (tk.mention ? '<div class="faint">' + esc(tk.mention) + '</div>' : '') + '</div>';
}
/* Catégories et articles du catalogue publié (couleurs, emojis, photos) */
function thCatList() {
  try { var cj = JSON.parse((demoDb()[DEMO_CAT_REPO] || {})['catalogue.json'].text); if (cj && cj.categories) return cj.categories.filter(function (k) { return k.actif !== false; }); } catch (e) {}
  return (typeof CAT !== 'undefined' && CAT && CAT.repo === DEMO_CAT_REPO && CAT.data && CAT.data.categories) ? CAT.data.categories : (TH_CATS || []);
}
var TH_CATS = null;
function thLoadCats() { if (CLIENT.donnees !== 'github' || TH_CATS) return; TH_CATS = []; ghGetCatalogue(DEMO_CAT_REPO, getToken()).then(function (r) { TH_CATS = r.json && r.json.categories ? r.json.categories : []; if (MOD === 'parametres') render(); }, function () {}); }
var TH_EMO = null, TH_EMOJIS = [
  ['Boissons', '☕ 🍵 🧃 🥤 🧋 🍺 🍻 🍷 🥂 🍾 🍸 🍹 🥃 🧉 💧 🥛'],
  ['Nourriture', '🍔 🍟 🌭 🍕 🥪 🌮 🥙 🥗 🍝 🍜 🍲 🍛 🍗 🍖 🥩 🧀 🥚 🥐 🥖 🍞 🥨 🧇 🥞 🍳'],
  ['Sucré et fruits', '🍦 🍨 🍧 🍰 🎂 🧁 🍩 🍪 🍫 🍬 🍭 🍮 🍯 🍓 🍎 🍐 🍊 🍋 🍌 🍇 🍉 🍒 🥝 🍍'],
  ['Fêtes et événements', '🎄 🎅 🤶 🎁 🎉 🎊 🎈 🎃 👻 🕯️ ⭐ ❄️ ☃️ 🔥 🎟️ 🎫 🎶 🎵 🎤 🎸 🏆 🥇'],
  ['Boutique', '👕 👚 👗 👖 🧥 🧣 🧤 👟 🧢 👜 🎒 🧸 🪀 📚 ✏️ 🖼️ 🧴 🧼 🕶️ ⌚ 💍'],
  ['Nature et jardin', '🌲 🎋 🌳 🌴 🪴 🌵 💐 🌹 🌷 🌻 🌼 🍀 🍁 🍄 🪵 🌿'],
  ['Services', '🚚 📦 🛒 🛠️ 🔧 🧹 ✂️ 💇 🚗 🅿️ 🏷️ 💳 🧾 📅 ⏰ ♻️ ℹ️'],
  ['Symboles', '✅ ⭐ ❤️ 🧡 💛 💚 💙 💜 🖤 🤍 🟢 🔴 🟡 🔵 🟣 ⚫ 🔶 🔷 ➕ 💯']
];
function vEmoGrid(cid, cur) {
  return '<div class="apemogrid">' + TH_EMOJIS.map(function (g) { return '<div class="apemog"><small>' + esc(g[0]) + '</small><div>' + g[1].split(' ').map(function (e) { return '<button class="' + (e === cur ? 'on' : '') + '" data-p="emoPick" data-cat="' + esc(cid) + '" data-v="' + e + '">' + e + '</button>'; }).join('') + '</div></div>'; }).join('') +
    '<div class="row" style="gap:8px;margin-top:8px"><button class="btn sm" data-p="emoPick" data-cat="' + esc(cid) + '" data-v="">Aucune icône</button><button class="btn sm" data-p="emoOpen" data-v="">Fermer</button></div></div>';
}
function vApparence(part) {
  var t = themeGet(), d = themeCopy().t || {}, tk = (d.ticket || {}), ad = tk.adresse || [], TT = t.ticket;
  function fld(lab, path, val, ph, type, extra) { return '<label class="fl">' + lab + '</label><input type="' + (type || 'text') + '" data-ap="' + path + '" value="' + esc(val == null ? '' : val) + '" placeholder="' + esc(ph || '') + '"' + (extra || '') + '>'; }
  function sel(lab, path, val, opts) { return '<label class="fl">' + lab + '</label><select data-ap="' + path + '">' + opts.map(function (o) { return '<option value="' + o[0] + '"' + (o[0] === val ? ' selected' : '') + '>' + esc(o[1]) + '</option>'; }).join('') + '</select>'; }
  function chk(lab, path, on) { return '<label class="tog"><input type="checkbox" data-ap="' + path + '"' + (on ? ' checked' : '') + '>' + esc(lab) + '</label>'; }
  function clr(lab, path, val, def) { return '<div><label class="fl">' + lab + '</label><div class="aprow" style="gap:6px;flex-wrap:nowrap"><input type="color" data-ap="' + path + '" value="' + (val || def) + '">' + (val ? '<button class="btn sm" data-p="thClr" data-v="' + path + '" title="Revenir à l’automatique">auto</button>' : '<span class="faint">auto</span>') + '</div></div>'; }
  function img(lab, id, has, del, hint) { return '<label class="fl">' + lab + '</label><div class="aprow"><input type="file" id="' + id + '" accept="image/*">' + (has ? '<button class="btn sm danger" data-p="' + del + '">Retirer</button>' : '') + '</div>' + (hint ? '<p class="hint">' + hint + '</p>' : ''); }
  function h(x) { return '<h4 class="aph">' + x + '</h4>'; }
  var fonts = Object.keys(TH_FONTS).map(function (k) { return [k, TH_FONTS[k].nom]; }), form;
  if (part === 'ticket') {
    form = h('Logo et en-tête') + img('Logo du ticket', 'apLogoTk', !!TT.logo, 'thLogoTkDel', 'Sans logo propre : celui de l’app, imprimé en noir et blanc. Préférez un logo noir sur fond blanc, bien contrasté.') +
      '<div class="aprow"><div>' + sel('Taille du logo', 'ticket.logoTaille', TT.logoTaille, [['aucun', 'Pas de logo'], ['petit', 'Petit'], ['moyen', 'Moyen'], ['grand', 'Grand']]) + '</div><div>' + sel('En-tête', 'ticket.entete', TT.entete, [['centre', 'Centré'], ['gauche', 'À gauche']]) + '</div></div>' +
      chk('Nom du commerce en grand sous le logo', 'ticket.nomGrand', TT.nomGrand) +
      h('Coordonnées') + fld('Activité (sous le logo)', 'ticket.activite', tk.activite, 'Ex. Boulangerie, Food truck…') +
      fld('Adresse, ligne 1', 'ticket.adr1', ad[0], 'Rue…') + fld('Adresse, ligne 2', 'ticket.adr2', ad[1], 'Code postal et commune') +
      '<div class="aprow"><div>' + fld('Téléphone', 'ticket.telephone', tk.telephone) + '</div><div>' + fld('E-mail', 'ticket.email', tk.email) + '</div></div>' +
      '<div class="aprow"><div>' + fld('N° de TVA', 'ticket.tva', tk.tva, 'BE 0000.000.000') + '</div><div>' + fld('Site', 'ticket.site', tk.site) + '</div></div>' +
      h('Contenu') + '<div class="apchk">' + chk('N° de ticket', 'ticket.afficher.numero', TT.afficher.numero) + chk('Date et heure', 'ticket.afficher.date', TT.afficher.date) + chk('Point de vente', 'ticket.afficher.pdv', TT.afficher.pdv) +
      chk('Nombre d’articles', 'ticket.afficher.nbArticles', TT.afficher.nbArticles) + chk('Mode de paiement', 'ticket.afficher.paiement', TT.afficher.paiement) + chk('Montant reçu et rendu', 'ticket.afficher.rendu', TT.afficher.rendu) + '</div>' +
      '<div class="aprow"><div>' + fld('TVA incluse (%)', 'ticket.tauxTVA', tk.tauxTVA || '', '0 = ne pas afficher', 'number', ' min="0" max="30" step="0.5"') + '</div><div>' + sel('Séparateurs', 'ticket.separateur', TT.separateur, [['-', '- - - tirets'], ['.', '. . . points'], ['=', '= = = doubles'], ['*', '* * * étoiles'], ['~', '~ ~ ~ vagues']]) + '</div></div>' +
      h('Messages') + fld('Message d’en-tête', 'ticket.messageEntete', tk.messageEntete, 'Ex. Bienvenue chez nous !') +
      fld('Message de fin', 'ticket.merci', tk.merci != null ? tk.merci : THEME_DEF.ticket.merci) +
      fld('Message saisonnier', 'ticket.saison', tk.saison, 'Ex. Joyeuses fêtes !') +
      '<div class="aprow"><div>' + fld('Du (JJ/MM)', 'ticket.saisonDu', tk.saisonDu, '01/12') + '</div><div>' + fld('Au (JJ/MM)', 'ticket.saisonAu', tk.saisonAu, '31/12') + '</div></div>' +
      fld('Mention', 'ticket.mention', tk.mention != null ? tk.mention : THEME_DEF.ticket.mention) +
      h('QR code') + fld('Lien du QR code', 'ticket.qr', tk.qr, 'Ex. https://g.page/r/… (avis Google), site, Facebook') + fld('Texte sous le QR code', 'ticket.qrTexte', tk.qrTexte, 'Ex. Donnez-nous votre avis !') +
      h('Imprimante') + sel('Largeur du papier', 'ticket.papier', TT.papier, [['80', '80 mm (48 caractères)'], ['58', '58 mm (32 caractères)']]) +
      '<p class="hint">Le QR code est dessiné par l’imprimante (aperçu : un carré « QR »). Le logo et la largeur sont repris par la caisse à sa prochaine relecture de l’apparence.</p>';
  } else {
    var cats = thCatList(), ctr = [];
    if (t.fond && thContrast(t.fond, '#1C2219') < 4.5) ctr.push('le fond est trop foncé pour le texte');
    if (thContrast(t.couleur, '#ffffff') < 3 && thContrast(t.couleur, '#111111') < 3) ctr.push('la couleur principale contraste peu');
    if (t.tuile && t.fond && thContrast(t.tuile, t.fond) < 1.05) ctr.push('tuiles et fond presque identiques');
    form = h('Style') + '<div class="apmode">' + [['clair', '☀︎ Clair', 'Fond clair, texte foncé'], ['sombre', '☾ Sombre', 'Fond sombre, texte clair']].map(function (m) { return '<button class="apmod' + (t.mode === m[0] ? ' on' : '') + '" data-p="thMode" data-v="' + m[0] + '"><b>' + m[1] + '</b><small>' + m[2] + '</small></button>'; }).join('') + '</div><p class="hint">S’applique à l’Admin et à la Caisse de tous les appareils (la Caisse Soirée reste sombre).</p>' +
      h('Modèles') + '<div class="apmods">' + TH_MODELES.map(function (m) {
        return '<button class="apmod' + (t.modele === m.id ? ' on' : '') + '" data-p="thModele" data-v="' + m.id + '" style="font-family:' + TH_FONTS[m.policeTitres].css + '"><span class="sw" style="background:' + (m.barre === '#FFFFFF' ? m.couleur : m.barre) + '"></span><span class="sw" style="background:' + m.couleur + '"></span><span class="sw" style="background:' + m.accent + '"></span><b>' + esc(m.nom) + '</b></button>'; }).join('') + '</div><p class="hint">Un modèle règle couleurs, polices et formes ; le style (clair ou sombre), le logo, le nom, le ticket, les catégories et les photos sont gardés.</p>' +
      h('Identité') + fld('Nom du commerce', 'nom', d.nom, 'Caisse') + img('Logo', 'apLogo', !!t.logo, 'thLogoDel', 'Sans logo : une icône et le nom du commerce. Image redimensionnée sur l’appareil (800 × 300 au plus).') +
      h(SOIREE ? 'Icône de l’onglet de la Caisse Soirée' : 'Icône de l’onglet de la caisse') + '<div class="apmode" style="grid-template-columns:repeat(auto-fill,minmax(120px,1fr))">' + [['defaut', 'Par défaut', '../' + RACINE.replace(/^\.\.\//, '') + 'core/icons/' + (SOIREE ? 'soiree' : 'caisse') + '-192.png'], ['logo', 'Logo de l’app', t.logo || themeLogo('square')]].concat(CLIENT.logoClient ? [['client', 'Logo du client', CLIENT.logoClient]] : []).concat([['image', 'Image au choix', t.ongletImage]]).map(function (o) {
        return '<button class="apmod apong' + (t.onglet === o[0] ? ' on' : '') + '" data-p="thOnglet" data-v="' + o[0] + '">' + (o[2] ? '<img src="' + o[2] + '" alt="">' : '<span class="apph0" style="width:32px;height:32px;font-size:18px">+</span>') + '<b>' + esc(o[1]) + '</b></button>'; }).join('') + '</div>' +
      (t.onglet === 'image' ? img('Image de l’onglet (carrée de préférence)', 'apOnglet', !!t.ongletImage, 'thOngletDel', '') : '') +
      '<p class="hint">Petite image affichée dans l’onglet du navigateur et dans la liste des onglets de la tablette (aussi pour la Caisse Soirée). L’Admin affiche le logo du client, réglé dans le SuperAdmin.</p>' +
      (SOIREE ? h('Couleurs de la Caisse Soirée') + '<div class="aprow">' + clr('Entrées', 'soiree.entrees', t.soiree.entrees, themeSoiree().entrees) + clr('Tickets', 'soiree.tickets', t.soiree.tickets, themeSoiree().tickets) + clr('Boissons', 'soiree.boissons', t.soiree.boissons, themeSoiree().boissons) + clr('Fond', 'soiree.fond', t.soiree.fond, '#0B0F14') + '</div><p class="hint">Chaque partie garde sa couleur : tuile de l’accueil, boutons, panier et encaissement. La Caisse Soirée reste sombre.</p>' : '') +
      h(SOIREE ? 'Couleurs de l’Admin' : 'Couleurs') + '<div class="aprow">' + clr('Principale', 'couleur', d.couleur, t.couleur) + clr('Accent', 'accent', d.accent, t.accent) + clr('Fond', 'fond', t.fond, '#F5F7FA') + clr('Barre du haut', 'barre', t.barre, '#FFFFFF') + clr('Tuiles', 'tuile', t.tuile, '#FFFFFF') + '</div>' +
      (ctr.length ? '<p class="hint warnt">Lisibilité : ' + ctr.join(' ; ') + '.</p>' : '<p class="hint okt">Contrastes lisibles.</p>') +
      h('Polices') + '<div class="aprow"><div>' + sel('Titres', 'policeTitres', t.policeTitres, fonts) + '</div><div>' + sel('Texte', 'police', t.police, fonts) + '</div></div><p class="hint">Polices de l’appareil (aucun téléchargement, fonctionne hors ligne) : le rendu peut varier un peu d’une tablette à l’autre.</p>' +
      h('Formes') + '<div class="aprow"><div>' + sel('Boutons et tuiles', 'forme', t.forme, [['arrondi', 'Arrondis'], ['carre', 'Carrés'], ['pastille', 'Pastilles']]) + '</div><div>' + sel('Densité', 'densite', t.densite, [['normale', 'Normale'], ['compacte', 'Compacte']]) + '</div></div>' + chk('Ombres sous les tuiles et cartes', 'ombre', t.ombre) +
      h('Fond d’écran') + img((SOIREE ? 'Image (page d’accueil de la Caisse Soirée)' : 'Image (page d’accueil de la caisse)'), 'apFond', !!t.fondImage, 'thFondDel', '') + (t.fondImage ? '<label class="fl">Voile pour la lisibilité : ' + t.voile + ' %</label><input type="range" min="0" max="85" step="5" data-ap="voile" value="' + t.voile + '">' : '') +
      (t.mode === 'sombre' ? h('Couleurs du thème sombre') + '<div class="aprow">' + clr('Couleur principale', 'sombre.couleur', t.sombre.couleur, thMix(t.couleur, '#ffffff', .45)) + clr('Fond', 'sombre.fond', t.sombre.fond, '#0B0F14') + '</div>' : '') +
      (SOIREE ? '' : h('Catégories') + (cats.length ? '<p class="hint">Couleur (onglet et liseré des tuiles) et icône affichée devant le nom de la catégorie sur la caisse.</p><div class="apcats">' + cats.map(function (k) { var c = t.categories[k.id] || {};
        return '<div class="apcat"><input type="color" data-ap="categories.' + esc(k.id) + '.couleur" value="' + (c.couleur || t.couleur) + '">' + '<button class="apemo' + (c.emoji ? '' : ' vide') + '" data-p="emoOpen" data-v="' + esc(k.id) + '" title="Icône de la catégorie">' + (c.emoji ? esc(c.emoji) : 'Icône') + '</button><span>' + esc(k.nom) + '</span>' + (c.couleur ? '<button class="btn sm" data-p="thClr" data-v="categories.' + esc(k.id) + '.couleur">auto</button>' : '') + '</div>' + (TH_EMO === k.id ? vEmoGrid(k.id, c.emoji) : ''); }).join('') + '</div>' : '<p class="hint">Publiez d’abord un catalogue.</p>') +
      h('Photos des articles') + (cats.length ? '<div class="apphotos">' + cats.map(function (k) { return (k.produits || []).filter(function (p) { return p.actif !== false && !/^(frais-de-)?livraison$/i.test(slug(p.libelle || '')); }).map(function (p) { var ph = thPhotoGet(p.id);
        return '<div class="apph">' + (ph ? '<img src="' + ph + '" alt="">' : '<span class="apph0">+</span>') + '<small>' + esc(p.libelle) + '</small><label class="btn sm">' + (ph ? 'Changer' : 'Photo') + '<input type="file" accept="image/*" data-photo="' + esc(p.id) + '" hidden></label>' + (ph ? '<button class="btn sm danger" data-p="thPhotoDel" data-v="' + esc(p.id) + '">Retirer</button>' : '') + '</div>'; }).join(''); }).join('') + '</div><p class="hint" id="phStatus">' + phStatus() + '</p>' : '<p class="hint">Publiez d’abord un catalogue.</p>'));
  }
  if (part !== 'ticket') thLoadCats();
  return '<section><h3>' + (part === 'ticket' ? 'Apparence du ticket' : 'Apparence de l’app') + '</h3><p class="lead">' + (part === 'ticket' ? 'Logo, coordonnées, contenu et messages du ticket de caisse.' : (SOIREE ? 'Nom, logo, couleurs des trois parties, polices et fond de la Caisse Soirée et de l’Admin.' : 'Nom, couleurs, polices, formes, fond, catégories et photos de l’Admin et de la Caisse.')) + ' Publié dans <span class="mono">theme.json</span>, à côté du catalogue.</p>' +
    '<p class="hint" id="apStatus">' + thStatus() + '</p>' +
    '<div class="apgrid"><div class="apform">' + form + '</div><div class="apprev"><div class="fl">Aperçu</div><div id="apPrev">' + vApPreview(part) + '</div></div></div></section>';
}
document.addEventListener('input', function (e) { var el = e.target; if (el && el.hasAttribute && el.hasAttribute('data-ap')) { var v = el.type === 'checkbox' ? el.checked : el.type === 'number' || el.type === 'range' ? (el.value === '' ? '' : +el.value) : el.value; thSet(el.getAttribute('data-ap'), v); if (el.type === 'range' && el.previousElementSibling) el.previousElementSibling.textContent = 'Voile pour la lisibilité : ' + el.value + ' %'; } });
/* Images : redimensionnées sur l'appareil */
function thImage(file, maxW, maxH, cover, done) {
  var fr = new FileReader(); fr.onload = function () {
    var im = new Image(); im.onload = function () {
      var cv = document.createElement('canvas'), cx = cv.getContext('2d');
      if (cover) { cv.width = maxW; cv.height = maxH; var r = Math.max(maxW / im.width, maxH / im.height), w = im.width * r, h = im.height * r; cx.fillStyle = '#fff'; cx.fillRect(0, 0, maxW, maxH); cx.drawImage(im, (maxW - w) / 2, (maxH - h) / 2, w, h); done(cv.toDataURL('image/jpeg', 0.72)); return; }
      var r2 = Math.min(1, maxW / im.width, maxH / im.height); cv.width = Math.round(im.width * r2); cv.height = Math.round(im.height * r2); cx.drawImage(im, 0, 0, cv.width, cv.height);
      var url = cv.toDataURL('image/png'); if (url.length > 250000) { cx.globalCompositeOperation = 'destination-over'; cx.fillStyle = '#fff'; cx.fillRect(0, 0, cv.width, cv.height); url = cv.toDataURL('image/jpeg', 0.8); } done(url);
    }; im.onerror = function () { toast('Image illisible'); }; im.src = fr.result;
  }; fr.readAsDataURL(file);
}
document.addEventListener('change', function (e) {
  var el = e.target; if (!el || !el.files || !el.files[0]) return;
  if (el.id === 'apLogo') thImage(el.files[0], 800, 300, false, function (u) { thSet('logo', u); render(); });
  else if (el.id === 'apLogoTk') thImage(el.files[0], 800, 300, false, function (u) { thSet('ticket.logo', u); render(); });
  else if (el.id === 'apOnglet') thImage(el.files[0], 128, 128, false, function (u) { thSet('ongletImage', u); render(); });
  else if (el.id === 'apFond') thImage(el.files[0], 1600, 1000, false, function (u) { thSet('fondImage', u); render(); });
  else if (el.hasAttribute('data-photo')) { var pid = el.getAttribute('data-photo'); thImage(el.files[0], 240, 240, true, function (u) { thPhotoSet(pid, u); render(); }); }
});
/* Photos : photos.json publié à part, puis photosVersion dans theme.json (les caisses ne relisent les photos que si elle change) */
var PH_PUB = { busy: false, timer: null };
function thPhotoGet(pid) { return ((photosCopy().photos) || {})[pid] || ''; }
function thPhotoSet(pid, url) { var o = photosCopy(), ph = Object.assign({}, o.photos || {}); if (url) ph[pid] = url; else delete ph[pid]; photosSaveCopy({ photos: ph, version: o.version || 0, pending: true }); clearTimeout(PH_PUB.timer); PH_PUB.timer = setTimeout(phPublish, 800); }
function phStatus() { var o = photosCopy(), n = Object.keys(o.photos || {}).length; return n + ' photo' + (n > 1 ? 's' : '') + ' · ' + (PH_PUB.busy ? 'publication…' : o.pending ? '<span class="warnt">pas encore publiées</span> <button class="btn sm" data-p="phPub">Publier</button>' : o.version ? '<span class="okt">publiées (version ' + o.version + ')</span>' : 'aucune publiée'); }
function phPublish() {
  var o = photosCopy(); if (!o.pending || PH_PUB.busy) return; PH_PUB.busy = true; var st = document.getElementById('phStatus'); if (st) st.innerHTML = phStatus();
  var url = '/repos/' + DEMO_CAT_REPO + '/contents/photos.json', snap = JSON.stringify(o.photos || {});
  ghFetch(url, {}, getToken()).then(function (j) { return { sha: j.sha, v: (JSON.parse(b64utf8(j.content)) || {}).version || 0 }; }, function (e) { if (e.status === 404) return { sha: null, v: 0 }; throw e; })
    .then(function (r) { var v = Math.max(r.v, o.version || 0) + 1, body = { message: 'Photos des articles v' + v + ' (Admin)', content: utf8b64(JSON.stringify({ format: 'caisse/photos', formatVersion: 1, version: v, photos: o.photos || {} })) }; if (r.sha) body.sha = r.sha;
      return ghFetch(url, { method: 'PUT', body: JSON.stringify(body) }, getToken()).then(function () { return v; }); })
    .then(function (v) { PH_PUB.busy = false; var n = photosCopy(), again = JSON.stringify(n.photos || {}) !== snap; photosSaveCopy({ photos: n.photos, version: v, pending: again }); thSet('photosVersion', v); if (again) phPublish(); else if (MOD === 'parametres') { var s2 = document.getElementById('phStatus'); if (s2) s2.innerHTML = phStatus(); } },
      function () { PH_PUB.busy = false; var s3 = document.getElementById('phStatus'); if (s3) s3.innerHTML = phStatus(); });
}
function featCount() {""")
a = rep(a, "  if (act === 'featPub') { featPublish(); return true; }", "  if (act === 'featPub') { featPublish(); return true; }\n  if (act === 'thPub') { thPublish(); return true; }\n  if (act === 'thLogoDel') { thSet('logo', ''); render(); return true; }\n  if (act === 'thLogoTkDel') { thSet('ticket.logo', ''); render(); return true; }\n  if (act === 'thFondDel') { thSet('fondImage', ''); render(); return true; }\n  if (act === 'thClr') { thSet(el.getAttribute('data-v'), ''); render(); return true; }\n  if (act === 'thModele') { thModele(el.getAttribute('data-v')); return true; }\n  if (act === 'thPhotoDel') { thPhotoSet(el.getAttribute('data-v'), ''); render(); return true; }\n  if (act === 'phPub') { phPublish(); return true; }\n  if (act === 'thOnglet') { thSet('onglet', el.getAttribute('data-v') === 'defaut' ? '' : el.getAttribute('data-v')); render(); return true; }\n  if (act === 'thOngletDel') { thSet('ongletImage', ''); render(); return true; }\n  if (act === 'thMode') { thSet('mode', el.getAttribute('data-v') === 'sombre' ? 'sombre' : ''); render(); return true; }\n  if (act === 'emoOpen') { var ev = el.getAttribute('data-v'); TH_EMO = ev && TH_EMO !== ev ? ev : null; render(); return true; }\n  if (act === 'emoPick') { thSet('categories.' + el.getAttribute('data-cat') + '.emoji', el.getAttribute('data-v')); TH_EMO = null; render(); return true; }")
a = rep(a, ".featgrid{", ".apgrid{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:18px;margin-top:10px}@media (max-width:760px){.apgrid{grid-template-columns:1fr}}.apform input[type=text]{width:100%}.aprow{display:flex;gap:12px;align-items:flex-end;flex-wrap:wrap}.aprow>div{flex:1;min-width:140px}.aprow input[type=color]{width:64px;height:40px;padding:2px;border:1px solid var(--line);border-radius:8px;background:var(--surface)}.apprev{position:sticky;top:12px;align-self:start}.apbar{border-bottom:3px solid;padding:10px;background:#fff;border-radius:10px 10px 0 0}.apbar img{height:38px;max-width:100%;object-fit:contain}.apbtns{display:flex;gap:8px;flex-wrap:wrap;padding:12px 0}.apb{color:#fff;padding:8px 14px;border-radius:10px;font-weight:700;font-size:14px}.apb.ghost{background:#fff;border:2px solid}.aptk{background:#fff;color:#111;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:12px;line-height:1.5;text-align:center;padding:14px;border:1px dashed #bbb;border-radius:8px;max-width:300px}.aptk img{max-width:200px;max-height:70px;object-fit:contain;display:block;margin:0 auto 6px}.aptk-sep{color:#999;overflow:hidden;white-space:nowrap}.aptk-row{display:flex;justify-content:space-between;gap:10px;text-align:left}.aptk-tot{font-weight:800;font-size:15px}.aptk-big{font-weight:800;font-size:18px;margin:4px 0}.aptk-qr{display:inline-block;width:64px;height:64px;line-height:64px;border:5px double #111;font-weight:800;margin:6px 0;background:repeating-linear-gradient(45deg,#fff 0 5px,#eee 5px 10px)}.aph{margin:18px 0 4px;font-size:15px;border-top:1px solid var(--line);padding-top:12px}.apmods{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:8px}.apmod{display:flex;flex-wrap:wrap;align-items:center;gap:4px;padding:10px;border:2px solid var(--line);border-radius:12px;background:var(--surface);color:var(--ink);cursor:pointer;text-align:left}.apmod.on{border-color:var(--green)}.apmod b{width:100%;font-size:14px;margin-top:4px}.apmod .sw{width:18px;height:18px;border-radius:50%;border:1px solid rgba(0,0,0,.15)}.apchk{display:grid;grid-template-columns:1fr 1fr;gap:4px 12px}.apcats{display:flex;flex-direction:column;gap:6px}.apcat{display:flex;align-items:center;gap:8px}.apcat input[type=color]{width:44px;height:34px;padding:2px;border:1px solid var(--line);border-radius:8px}.apemo{min-width:64px;height:36px;font-size:20px;padding:0 10px;border:1px solid var(--line);border-radius:8px;background:var(--surface);color:var(--ink);cursor:pointer}.apemo.vide{font-size:13px;color:var(--muted);border-style:dashed}.apemogrid{border:1px solid var(--line);border-radius:12px;padding:10px;margin:2px 0 8px;background:var(--soft)}.apemog small{display:block;font-weight:700;color:var(--muted);margin:6px 0 2px}.apemog div{display:flex;flex-wrap:wrap;gap:2px}.apemog button{width:38px;height:38px;font-size:22px;border:1px solid transparent;border-radius:8px;background:transparent;cursor:pointer}.apemog button:hover{background:var(--surface);border-color:var(--line)}.apemog button.on{background:var(--surface);border-color:var(--green)}.apong{flex-direction:column;align-items:center;text-align:center}.apong img{width:32px;height:32px;object-fit:contain;border-radius:6px}.apong b{text-align:center}.apmode{display:grid;grid-template-columns:1fr 1fr;gap:8px}.apmode small{display:block;width:100%;color:var(--muted)}.apphotos{display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:10px}.apph{display:flex;flex-direction:column;gap:4px;align-items:flex-start;border:1px solid var(--line);border-radius:10px;padding:8px}.apph img,.apph0{width:100%;aspect-ratio:1;object-fit:cover;border-radius:8px;background:var(--soft);display:flex;align-items:center;justify-content:center;font-size:28px;color:var(--faint)}.apph small{font-weight:600}.apapp{padding:12px;border-radius:12px;border:1px solid var(--line)}.apapp .apbar{border-radius:10px;margin-bottom:4px}.aptile{display:flex;flex-direction:column;gap:6px;padding:12px;border:1px solid var(--line);overflow:hidden;width:170px}.aptile img{width:calc(100% + 24px);margin:-12px -12px 0;height:80px;object-fit:cover}.featgrid{")
# =============== APPARENCE AVANCÉE (v7) : tuiles, photos, ticket ===============
c = rep(c, """CATS.map(function (c) { return '<button class="cat' + (c.id === cat.id ? ' on' : '') + '" data-a="cat" data-v="' + c.id + '">' + esc(c.nom) + '</button>'; })""",
        """CATS.map(function (c) { var cc = themeCatStyle(c.id); return '<button class="cat' + (c.id === cat.id ? ' on' : '') + '" data-a="cat" data-v="' + c.id + '"' + (cc ? ' style="' + (c.id === cat.id ? 'background:' + cc + ';border-color:' + cc + ';color:' + thInk(cc) : 'border-color:' + cc) + '"' : '') + '>' + esc(themeCatEmoji(c.id)) + esc(c.nom) + '</button>'; })""")
c = rep(c, """return '<button class="prod" data-a="add" data-v="' + p.id + '"><div""",
        """var ph = themePhoto(p.id), cc = themeCatStyle(cat.id); return '<button class="prod' + (ph ? ' ph' : '') + '" data-a="add" data-v="' + p.id + '"' + (cc ? ' style="border-top:5px solid ' + cc + '"' : '') + '>' + (ph ? '<img class="pph" src="' + ph + '" alt="">' : '') + '<div""")
c = rep(c, "  themeCheck(function () { render(); if (manual) toast('Apparence mise à jour'); });",
        "  themeCheck(function () { applyTheme(themeGet().mode === 'sombre' ? 'dark' : 'light'); tkPrepLogo(); photosCheck(render); render(); if (manual) toast('Apparence mise à jour'); });\n  photosCheck(render);")
# ticket : largeur du papier
c = rep(c, "var TK_W = 48; // caractères par ligne (police A, papier 80 mm)", "var TK_W = 48; // caractères par ligne (police A) : 48 en 80 mm, 32 en 58 mm (Apparence du ticket)\nfunction tkSync() { TK_W = themeGet().ticket.papier === '58' ? 32 : 48; }\ntkSync();")
# logo du ticket : fonction relancée quand l'apparence change
i = c.index("var LOGO_RASTER = null;\n(function () {"); j = c.index("})();", i) + 5
blk = c[i:j]
blk = blk.replace("var LOGO_RASTER = null;\n(function () {", "var LOGO_RASTER = null;\nfunction tkPrepLogo() {\n  var TT = themeGet().ticket; if (TT.logoTaille === 'aucun') { LOGO_RASTER = null; return; }")
blk = blk.replace("var w = 384,", "var maxw = TT.papier === '58' ? 384 : 576, w = Math.min(maxw, TT.logoTaille === 'petit' ? 256 : TT.logoTaille === 'grand' ? 512 : 384); w -= w % 8; var")
blk = blk.replace("img.src = themeLogo('print');", "img.src = themeLogo('ticket');")
assert blk.endswith("})();")
blk = blk[:-5] + "}\ntkPrepLogo();"
c = c[:i] + blk + c[j:]
# ticketXml : options
c = rep(c, "function ticketXml(v, opts) {\n  opts = opts || {};\n  var p = v.paiement, x = '<text lang=\"fr\"/>', ap = !!opts.apercu, SEP = Array(TK_W + 1).join('-'),",
        "function ticketXml(v, opts) {\n  opts = opts || {}; tkSync();\n  var TT = themeGet().ticket, AF = TT.afficher;\n  var p = v.paiement, x = '<text lang=\"fr\"/>', ap = !!opts.apercu, SEP = Array(TK_W + 1).join(TT.separateur),")
c = rep(c, "  function opt(val, label) { if (val) t(val); else if (ap) t('[' + label + ' à compléter]'); }\n  st('align=\"center\"');",
        "  function opt(val, label) { if (val) t(val); else if (ap) t('[' + label + ' à compléter]'); }\n  st('align=\"' + (TT.entete === 'gauche' ? 'left' : 'center') + '\"');")
c = rep(c, "  else { st('dw=\"true\" dh=\"true\" em=\"true\"'); t('Caisse Démo'); st('dw=\"false\" dh=\"false\" em=\"false\"'); }",
        "  if (!LOGO_RASTER || TT.nomGrand) { st('dw=\"true\" dh=\"true\" em=\"true\"'); tkWrap(themeGet().nom, TK_W / 2).forEach(function (s) { t(s); }); st('dw=\"false\" dh=\"false\" em=\"false\"'); }")
c = rep(c, "  if (TICKET.site) t(TICKET.site);\n  x += '<feed line=\"1\"/>';",
        "  if (TICKET.site) t(TICKET.site);\n  if (TT.messageEntete) { x += '<feed line=\"1\"/>'; st('em=\"true\"'); tkWrap(TT.messageEntete).forEach(function (s) { t(s); }); st('em=\"false\"'); }\n  x += '<feed line=\"1\"/>';")
c = rep(c, "  t(tkLine('Ticket n° ' + num, frDate(v.horodatage) + ' ' + v.horodatage.slice(11, 16)));\n  if (v.pointDeVente) t('Point de vente : ' + v.pointDeVente.nom);",
        "  if (AF.numero || AF.date) t(tkLine(AF.numero ? 'Ticket n° ' + num : '', AF.date ? frDate(v.horodatage) + ' ' + v.horodatage.slice(11, 16) : ''));\n  if (v.pointDeVente && AF.pdv) t('Point de vente : ' + v.pointDeVente.nom);")
c = rep(c, "  t(nb + ' article' + (nb > 1 ? 's' : ''));", "  if (TT.tauxTVA > 0) t(tkLine('dont TVA ' + String(TT.tauxTVA).replace('.', ',') + ' %', tkMoney(v.total - v.total / (1 + TT.tauxTVA / 100))));\n  if (AF.nbArticles) t(nb + ' article' + (nb > 1 ? 's' : ''));")
c = rep(c, "  if (p.cash > 0) t(tkLine('Cash', tkMoney(p.cash)));\n  if (p.bancontact > 0) t(tkLine('Bancontact', tkMoney(p.bancontact)));\n  if (p.mode === 'cash' && opts.recu) {",
        "  if (p.cash > 0 && AF.paiement) t(tkLine('Cash', tkMoney(p.cash)));\n  if (p.bancontact > 0 && AF.paiement) t(tkLine('Bancontact', tkMoney(p.bancontact)));\n  if (p.mode === 'cash' && opts.recu && AF.rendu) {")
c = rep(c, "  if (TICKET.merci) { st('em=\"true\"'); t(TICKET.merci); st('em=\"false\"'); }\n  if (TICKET.mention) t(TICKET.mention);",
        "  if (themeSaisonActive(TT)) { st('em=\"true\"'); tkWrap(TT.saison).forEach(function (s) { t(s); }); st('em=\"false\"'); }\n  if (TICKET.merci) { st('em=\"true\"'); tkWrap(TICKET.merci).forEach(function (s) { t(s); }); st('em=\"false\"'); }\n  if (TT.qr) { x += '<feed line=\"1\"/><symbol type=\"qrcode_model_2\" level=\"level_m\" width=\"' + (TK_W === 32 ? 4 : 6) + '\" size=\"0\">' + xmlEsc(TT.qr) + '</symbol>'; if (TT.qrTexte) t(TT.qrTexte); }\n  if (TICKET.mention) tkWrap(TICKET.mention).forEach(function (s) { t(s); });")
c = rep(c, "  var x = '<text lang=\"fr\"/>', SEP = Array(TK_W + 1).join('-'), SEP2 = Array(TK_W + 1).join('='), L = v.livraison || {};",
        "  tkSync(); var x = '<text lang=\"fr\"/>', SEP = Array(TK_W + 1).join(themeGet().ticket.separateur), SEP2 = Array(TK_W + 1).join('='), L = v.livraison || {};")
c = rep(c, "    } else if (n.localName === 'cut') {", "    } else if (n.localName === 'symbol') { out += '<div style=\"text-align:' + stt.align + '\"><span class=\"tkqr\" title=\"' + esc(n.textContent) + '\">QR</span></div>';\n    } else if (n.localName === 'cut') {")
c = rep(c, "style=\"width:' + (w / 576 * 100) + '%;image-rendering:pixelated\"", "style=\"width:' + (w / (TK_W === 32 ? 384 : 576) * 100) + '%;image-rendering:pixelated\"")
c = rep(c, "function ticketHtml(xml) {", "window.caisseTicketApercu = function () { return ticketHtml(ticketXml(sampleSale(), { apercu: true, recu: 20 })); }; // aperçu (tests)\nfunction ticketHtml(xml) {")
c = c.replace('</style>', '.tkqr{display:inline-flex;align-items:center;justify-content:center;width:84px;height:84px;border:6px double #111;font-weight:800;margin:6px 0;background:repeating-linear-gradient(45deg,#fff 0 6px,#eee 6px 12px)}\n</style>', 1)
# Export du catalogue (Gestion d'événement › Catalogue, et Soirée à tickets › Catalogue)
a = rep(a, """'<label class="ghost lab">Importer un fichier<input type="file" accept=".json,application/json" data-catfile></label>' +""",
        """'<label class="ghost lab">Importer un fichier<input type="file" accept=".json,application/json" data-catfile></label>' +\n    (CAT.data ? '<button class="ghost" data-c="catExport" title="Fichier JSON, réimportable (Importer un fichier)">Exporter</button><button class="ghost" data-c="catCsv">Exporter pour Excel</button>' : '') +""")
a = rep(a, "function catClick(el) {\n  var c = el.getAttribute('data-c'),", """function catExportName(ext) { var n = slug(themeGet().nom || 'catalogue') || 'catalogue'; return 'catalogue_' + n + (isSoiree(CAT.data) ? '_soiree' : '') + '_' + todayIso() + '.' + ext; }
function catExport() { if (!CAT.data) return; saveJson(catExportName('json'), finalizeCat(CAT.data, CAT.data.version || 0)); toast('Catalogue exporté'); }
function catCsv() {
  var d = CAT.data; if (!d) return; var so = isSoiree(d), rows = [];
  if (so) { rows.push(['Type', 'Catégorie', 'Article', 'Format', 'Cases', 'Prix (€)', 'Visible']); (d.entrees || []).forEach(function (e) { rows.push(['Entrée', '', e.libelle, '', '', e.prix, e.actif === false ? 'non' : 'oui']); }); }
  else { rows.push(['Type', 'Catégorie', 'Article', 'Prix (€)', 'Visible']); (d.pointsDeVente || []).forEach(function (p) { rows.push(['Point de vente', '', p.nom, '', p.actif === false ? 'non' : 'oui']); }); }
  (d.categories || []).forEach(function (k) { (k.produits || []).forEach(function (p) { rows.push(so ? ['Boisson', k.nom, p.libelle, p.format || '', p.cases || 0, '', (k.actif === false || p.actif === false) ? 'non' : 'oui'] : ['Article', k.nom, p.libelle, p.prix, (k.actif === false || p.actif === false) ? 'non' : 'oui']); }); });
  download(catExportName('csv'), rows); toast('Catalogue exporté pour Excel');
}
function catClick(el) {
  var c = el.getAttribute('data-c'),""")
a = rep(a, "  if (c === 'repo') { if (v !== CAT.repo) loadCatFor(v); return; }", "  if (c === 'catExport') { catExport(); return; }\n  if (c === 'catCsv') { catCsv(); return; }\n  if (c === 'repo') { if (v !== CAT.repo) loadCatFor(v); return; }")
# =============== Paquet : code commun (core/) + un dossier par ami ===============
# Les dossiers d'amis ne dépendent PAS de la version : ils chargent ../../core/<app>.js|css et leur sw.js importe ../../core/sw.js.
# Ils sont créés une fois (par l'écran superAdmin, ou ici pour demo) ; une mise à jour ne touche que core/.
import json, html as _html
def kp(h):  # toutes les clés de mémoire préfixées par l'ami (KP = 'caisse:<id>:')
    h = h.replace("'demo-", "KP + '")
    assert '"demo-' not in h
    return h
def split(h):
    css = h[h.index('<style>') + 7:h.index('</style>')]
    b = h.index('<body'); b = h.index('>', b) + 1
    body = h[b:h.index('<script', b)]
    js = '\n;\n'.join(re.findall(r'<script>([\s\S]*?)</script>', h))
    return css, body, js
APPS = {
  'caisse': {'html': kp(c), 'titre': 'Caisse', 'court': 'Caisse', 'tc': '#2F5D8A', 'dark': False, 'display': 'fullscreen',
             'viewport': 'width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no', 'desc': 'Caisse tactile, fonctionne hors ligne.'},
  'admin':  {'html': kp(a), 'titre': 'Admin', 'court': 'Admin', 'tc': '#111A26', 'dark': False, 'display': 'standalone',
             'viewport': 'width=device-width, initial-scale=1, viewport-fit=cover', 'desc': 'Administration : catalogue, stock, caisse, bilan.'},
  'soiree': {'html': kp(so), 'titre': 'Caisse Soirée', 'court': 'Soirée', 'tc': '#0B0F14', 'dark': True, 'display': 'fullscreen',
             'viewport': 'width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no', 'desc': 'Entrées, cartes à cases, boissons, préventes.'},
}
for k in APPS: open(HERE + '' + k + '.html', 'w', encoding='utf-8').write(APPS[k]['html'])  # pour jscheck
if os.path.exists(OUT): shutil.rmtree(OUT)
os.makedirs(OUT + 'core/icons')
V = str(VERSION)
for k, ap in APPS.items():
    css, body, js = split(ap['html'])
    open(OUT + 'core/' + k + '.css', 'w', encoding='utf-8').write(css)
    open(OUT + 'core/' + k + '.js', 'w', encoding='utf-8').write('/* caisse · ' + k + ' · v' + V + ' — code commun à tous les amis */\n'
        'document.body.insertAdjacentHTML("afterbegin", ' + json.dumps(body) + ');\n' + js)
json.dump({'version': VERSION, 'date': __import__('datetime').date.today().isoformat()}, open(OUT + 'core/version.json', 'w'))
open(OUT + 'core/sw.js', 'w', encoding='utf-8').write("""/* Service worker commun, importé par <ami>/<app>/sw.js (importScripts) : une mise à jour de ce fichier
   met à jour toutes les tablettes. Réseau d'abord (3 s), sinon cache. Préfixe propre à l'ami et à l'app. */
var CAISSE_VERSION = '""" + V + """';
var parts = self.location.pathname.split('/'), APPN = parts[parts.length - 2], CORE = self.CAISSE_CORE || '../../core/'; // CAISSE_CORE : posé par <app>/<x>/sw.js (apps rangées sous un client)
var BASE = parts.slice(0, -2).join('/').replace(/[^a-zA-Z0-9]+/g, '-').replace(/^-|-$/g, '');
var PREFIX = 'caisse-' + BASE + '-' + APPN + '-', CACHE = PREFIX + 'v' + CAISSE_VERSION;
var FILES = ['./', './index.html', './manifest.webmanifest', '../client.js', CORE + APPN + '.js', CORE + APPN + '.css',
  CORE + 'icons/' + APPN + '-192.png', CORE + 'icons/' + APPN + '-512.png', CORE + 'icons/' + APPN + '-maskable-512.png', CORE + 'icons/' + APPN + '-apple.png'];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return Promise.all(FILES.map(function (f) { return fetch(f, { cache: 'no-store' }).then(function (r) { if (r.ok) return c.put(new URL(f, self.location).href, r); }).catch(function () {}); }));
  }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k.indexOf(PREFIX) === 0 && k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(new Promise(function (resolve) {
    var done = false;
    function fromCache() {
      if (done) return; done = true;
      caches.open(CACHE).then(function (c) { return c.match(e.request, { ignoreSearch: true }).then(function (r) { return r || c.match(new URL('./index.html', self.location).href); }); }).then(resolve);
    }
    var timer = setTimeout(fromCache, 3000);
    fetch(e.request, { cache: 'no-store' }).then(function (res) {
      if (res && res.ok) { var copy = res.clone(), u = new URL(e.request.url); caches.open(CACHE).then(function (c) { c.put(u.origin + u.pathname, copy); }); }
      clearTimeout(timer);
      if (!done) { done = true; resolve(res); }
    }).catch(function () { clearTimeout(timer); fromCache(); });
  }));
});
""")
# --- modèles des fichiers d'un dossier d'ami (aussi utilisés par l'écran superAdmin : core/templates.js)
T = {}
for k, ap in APPS.items():
    T[k + '/index.html'] = ('<!DOCTYPE html>\n<html lang="fr"' + (' data-theme="dark"' if ap['dark'] else '') + '>\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="' + ap['viewport'] + '">\n'
        '<meta name="theme-color" content="' + ap['tc'] + '">\n<meta name="robots" content="noindex">\n<meta name="mobile-web-app-capable" content="yes">\n<title>' + ap['titre'] + '</title>\n'
        '<link rel="manifest" href="manifest.webmanifest">\n<link rel="icon" href="../{{R}}core/icons/' + k + '-192.png">\n<link rel="apple-touch-icon" href="../{{R}}core/icons/' + k + '-apple.png">\n'
        '<link rel="stylesheet" href="../{{R}}core/' + k + '.css">\n</head>\n<body>\n<script>window.APP_ID = \'' + k + '\';</script>\n<script src="../client.js"></script>\n<script src="../{{R}}core/' + k + '.js"></script>\n</body>\n</html>\n')
    T[k + '/sw.js'] = "/* Hors ligne : tout est dans le service worker commun (mis à jour avec le code) */\nself.CAISSE_CORE = '../{{R}}core/';\nimportScripts('../{{R}}core/sw.js');\n"
    T[k + '/manifest.webmanifest'] = json.dumps({"id": "/app/{{CHEMIN}}/" + k + "/", "name": ap['titre'] + ' · {{NOM_JSON}}', "short_name": ap['court'], "description": ap['desc'], "lang": "fr",
        "start_url": "./index.html", "scope": "./", "display": ap['display'], "orientation": "any", "background_color": "#FFFFFF", "theme_color": ap['tc'],
        "icons": [{"src": "../{{R}}core/icons/" + k + "-192.png", "sizes": "192x192", "type": "image/png"}, {"src": "../{{R}}core/icons/" + k + "-512.png", "sizes": "512x512", "type": "image/png"},
                  {"src": "../{{R}}core/icons/" + k + "-maskable-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable"}]}, ensure_ascii=False, indent=2)
T['index.html'] = """<!DOCTYPE html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex">
<title>{{NOM_HTML}}</title><link rel="icon" href="{{R}}core/icons/caisse-192.png">
<style>body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;background:#F3F5F8;color:#1A2230;display:grid;place-items:center;min-height:100vh}
main{max-width:560px;padding:32px 20px;text-align:center}h1{font-size:30px;margin:12px 0 6px}p{color:#586273;line-height:1.5}
.row{display:grid;gap:14px;margin-top:26px}a{display:block;padding:18px 20px;border-radius:14px;background:#fff;border:1px solid #DCE1E8;text-decoration:none;color:inherit;text-align:left}
a b{display:block;font-size:18px;color:#2F5D8A}a span{color:#586273;font-size:14px}#logo{max-width:320px;max-height:90px}</style></head>
<body><main><img id="logo" src="{{R}}core/icons/caisse-192.png" alt=""><h1 id="nom">{{NOM_HTML}}</h1><p>Choisissez l’application.</p>
<div class="row"><a href="caisse/" id="lcaisse"><b>Caisse</b><span>Vente : articles, panier, encaissement, ticket, caisse du jour</span></a>
<a href="soiree/" id="lsoiree"><b>Caisse Soirée</b><span>Entrées, cartes à cases, boissons, préventes</span></a>
<a href="admin/"><b>Admin</b><span>Catalogue, stock, caisse, commandes, factures, livraisons, bilan, paramètres</span></a></div></main>
<script src="client.js"></script>
<script>try { document.getElementById(window.CLIENT.type === 'simple' ? 'lsoiree' : 'lcaisse').remove(); var P = 'caisse:' + (window.CLIENT.chemin || window.CLIENT.id) + ':', t = {}; ['admin-apparence', 'caisse-apparence'].forEach(function (k) { var o = JSON.parse(localStorage.getItem(P + k) || 'null'); if (o && o.t && !t.nom) t = o.t; });
if (t.nom) { document.getElementById('nom').textContent = t.nom; document.title = t.nom; } if (t.logo) document.getElementById('logo').src = t.logo; if (t.couleur) document.querySelectorAll('a b').forEach(function (b) { b.style.color = t.couleur; }); } catch (e) {}</script>
</body></html>
"""
open(OUT + 'core/templates.js', 'w', encoding='utf-8').write('/* Modèles des fichiers d’un dossier d’ami (écran superAdmin). {{ID}}, {{NOM_HTML}}, {{NOM_JSON}} sont remplacés. */\nwindow.CAISSE_TEMPLATES = ' + json.dumps(T, ensure_ascii=False, indent=1) + ';\n')
def client_js(cl):
    return ('/* App « ' + cl['id'] + ' » : seul fichier propre à cette app. Apparence, fonctionnalités et données : dans ses données (theme.json, config.json…). */\n'
            'window.CLIENT = ' + json.dumps(cl, ensure_ascii=False, indent=1) + ';\n')
for cl in CLIENTS:
    base = OUT + cl.get('chemin', cl['id']) + '/'
    for rel, tpl in T.items():
        if rel.startswith('soiree/' if cl.get('type') == 'simple' else 'caisse/'): continue
        path = base + rel; os.makedirs(os.path.dirname(path), exist_ok=True)
        open(path, 'w', encoding='utf-8').write(tpl.replace('{{ID}}', cl['id']).replace('{{R}}', cl.get('racine', '../')).replace('{{CHEMIN}}', cl.get('chemin', cl['id'])).replace('{{NOM_HTML}}', _html.escape(cl['nom'])).replace('{{NOM_JSON}}', json.dumps(cl['nom'], ensure_ascii=False)[1:-1]))
    open(base + 'client.js', 'w', encoding='utf-8').write(client_js(cl))
# --- pages communes : produit, préparation d'une clé, superAdmin
open(OUT + 'index.html', 'w', encoding='utf-8').write("""<!DOCTYPE html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex">
<title>Caisse</title><link rel="icon" href="core/icons/caisse-192.png">
<style>body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;background:#F3F5F8;color:#1A2230;display:grid;place-items:center;min-height:100vh}
main{max-width:560px;padding:32px 20px;text-align:center}h1{font-size:30px;margin:12px 0 6px}p{color:#586273;line-height:1.5}a{color:#2F5D8A;font-weight:700}img{width:72px;height:72px;border-radius:16px}</style></head>
<body><main><img src="core/icons/caisse-192.png" alt=""><h1>Caisse</h1><p>Caisse tactile hors ligne, avec son application d’administration. Chaque commerce a son adresse, son apparence et ses données ; le code est commun et mis à jour pour tous.</p>
<p><a href="demo/">Voir la démonstration (caisse simple)</a> · <a href="demo-soiree/">Démonstration soirée</a></p><p style="font-size:13px">Version """ + V + """</p></main></body></html>
""")
for f in ('cle.html', 'superadmin.html'):
    src = open(HERE + '' + f, encoding='utf-8').read().replace('{{VERSION}}', V)
    if f == 'superadmin.html': os.makedirs(OUT + 'superadmin'); open(OUT + 'superadmin/index.html', 'w', encoding='utf-8').write(src)
    else: open(OUT + f, 'w', encoding='utf-8').write(src)
README = open(HERE + 'README.md', encoding='utf-8').read()
open(OUT + 'README.md', 'w', encoding='utf-8').write(README)
print('paquet ok', [cl['id'] for cl in CLIENTS])
