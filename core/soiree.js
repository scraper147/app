/* caisse · soiree · v30 — code commun à tous les amis */
document.body.insertAdjacentHTML("afterbegin", "\n<div id=\"app\"></div>\n<div id=\"camhold\" style=\"display:none\"><video id=\"cam\" playsinline muted autoplay></video></div>\n<input id=\"plistfile\" type=\"file\" multiple style=\"display:none\">\n<input id=\"importfile\" type=\"file\" accept=\".json,application/json\" multiple style=\"display:none\">\n");

/* ================= Socle commun des apps (Caisse, Caisse Soirée, Admin) =================
   Chaque client a son dépôt GitHub privé : les appels à l'API GitHub des apps passent par ghReal (clé du client déverrouillée sur l'appareil). */
/* Utilisateur (client.js du dossier de l'utilisateur) et préfixe de TOUTES les clés de mémoire : plusieurs utilisateurs
   partagent l'adresse scraper147.github.io, leurs données ne doivent jamais se mélanger. */
/* v24 : <client>/client.js (window.CAISSE_CLIENT : nom, logo, données, clé, apps) + <client>/<app>/app.js (window.CAISSE_APP).
   Admin unique du client (<client>/admin/) : l'app gérée vient de ?app=…, sinon de la dernière ouverte sur l'appareil, sinon la première. */
(function () {
  var C = window.CAISSE_CLIENT; if (!C) return;
  var app = window.CAISSE_APP, apps = Array.isArray(C.apps) ? C.apps : [];
  if (!app) {
    var q = /[?&]app=([^&#]+)/.exec(location.search), want = q ? decodeURIComponent(q[1]) : '', last = '';
    try { last = localStorage.getItem('caisse:' + C.id + ':admin-app') || ''; } catch (e) {}
    app = apps.filter(function (a) { return a.id === want; })[0];
    if (want && !app) window.CAISSE_APP_ABSENTE = want; // liste des apps périmée sur cet appareil : relue ci-dessous
    app = app || apps.filter(function (a) { return a.id === last; })[0] || apps[0] || { id: '_', nom: '', type: 'simple', vide: true };
    try { if (!app.vide) localStorage.setItem('caisse:' + C.id + ':admin-app', app.id); } catch (e) {}
    window.ADMIN_APP = app;
  }
  window.CLIENT = { id: app.id, nom: app.nom, type: app.type === 'soiree' ? 'soiree' : 'simple', client: C.id, nomClient: C.nom || '', chemin: C.id + '/' + app.id, racine: '../',
    donnees: 'github', cle: C.cle || null, logoClient: C.logo || '', apps: apps, vide: !!app.vide };
})();
/* client.js relu sur le réseau : sur une connexion lente, le service worker peut servir une copie ancienne (sans la dernière app créée,
   sans la nouvelle clé…). Si la version en ligne est différente, on recharge une fois. */
(function () {
  var C = window.CAISSE_CLIENT; if (!C || navigator.onLine === false || !window.fetch) return;
  function sig(c) { return JSON.stringify([c.nom, c.logo, c.donnees, c.cle, c.apps]); }
  setTimeout(function () {
    window.fetch('../client.js?t=' + Date.now(), { cache: 'no-store' }).then(function (r) { return r.ok ? r.text() : null; }).then(function (t) {
      if (!t) return; var j = null; try { j = JSON.parse(t.slice(t.indexOf('{'), t.lastIndexOf('}') + 1)); } catch (e) { return; }
      var nouv = sig(j), K = 'caisse-client-relu:' + C.id;
      if (nouv === sig(C)) { try { sessionStorage.removeItem(K); } catch (e) {} return; }
      try { if (sessionStorage.getItem(K) === nouv) return; sessionStorage.setItem(K, nouv); } catch (e) { return; }
      if (window.APP_ID === 'admin' || j.donnees !== C.donnees || JSON.stringify(j.cle) !== JSON.stringify(C.cle)) location.reload();
    }).catch(function () {});
  }, window.CAISSE_APP_ABSENTE ? 0 : 1500);
})();
var CLIENT = window.CLIENT || { id: '_', donnees: 'github' };
var KP = 'caisse:' + (CLIENT.chemin || CLIENT.id) + ':'; // chemin = dossier de l'app (« client/app » quand l'app est rangée sous un client)
var RACINE = '../' + (CLIENT.racine || '../'); // depuis une page de l'app (caisse/, admin/, soiree/) vers la racine du site
var APP_ID = window.APP_ID || (/\/admin\//.test(location.pathname) ? 'admin' : /\/soiree\//.test(location.pathname) ? 'soiree' : 'caisse');
/* v30 : un seul type d'app. Le « mode de paiement au bar » (Admin › Catalogue, publié dans config.json : modeBar) choisit l'écran :
   'argent' = Caisse (articles en €), 'cases' ou 'jetons' = Caisse Soirée (Entrées, Cases/Jetons, Boissons). Copie sur l'appareil : KP + 'modeBar'
   (lue par core/start.js avant de charger le code). Sans réglage : ancienne app « soirée » → cases, sinon argent. */
var MODE_KEY = KP + 'modeBar';
function modeBar() { var m = ''; try { m = localStorage.getItem(MODE_KEY) || ''; } catch (e) {} return ['argent', 'cases', 'jetons'].indexOf(m) >= 0 ? m : (CLIENT.type === 'soiree' ? 'cases' : 'argent'); }
function modeSet(m) {
  if (['argent', 'cases', 'jetons'].indexOf(m) < 0) return;
  var was = modeBar(); try { localStorage.setItem(MODE_KEY, m); } catch (e) {}
  if ((was === 'argent') !== (m === 'argent') && (APP_ID !== 'admin' || window.ADMIN_MODE_RELOAD !== false)) setTimeout(function () { location.reload(); }, 50);
}
var SOIREE = APP_ID === 'admin' ? modeBar() !== 'argent' : APP_ID === 'soiree'; // écran Soirée (cases ou jetons) / Admin de la soirée
var DEPOT_CAISSE = 'depot/caisse', DEPOT_VENTES = 'depot/ventes'; // dépôts « virtuels » des apps → dossiers du dépôt privé du client (GH_MAP)
/* ---------- Accès GitHub de l'ami : clé chiffrée (CLIENT.cle) → { token, depot }, gardé sur l'appareil après déverrouillage ---------- */
var ACCES_KEY = CLIENT.client ? 'caisse:' + CLIENT.client + ':acces' : KP + 'acces'; // v24 : un seul déverrouillage par client et par appareil, pour toutes ses apps
function caisseAcces() { try { var a = JSON.parse(localStorage.getItem(ACCES_KEY)); return a && a.token && a.depot ? a : null; } catch (e) { return null; } }
function caisseNormPass(p) { return String(p || '').normalize('NFC').trim().replace(/\s+/g, ' ').toLowerCase(); }
function caisseB64d(s) { var b = atob(s), a = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); return a; }
function caisseB64e(u) { var s = ''; u = new Uint8Array(u); for (var i = 0; i < u.length; i++) s += String.fromCharCode(u[i]); return btoa(s); }
function caisseKey(pass, salt, iter, use) {
  return crypto.subtle.importKey('raw', new TextEncoder().encode(caisseNormPass(pass)), 'PBKDF2', false, ['deriveKey'])
    .then(function (b) { return crypto.subtle.deriveKey({ name: 'PBKDF2', salt: salt, iterations: iter, hash: 'SHA-256' }, b, { name: 'AES-GCM', length: 256 }, false, [use]); });
}
function caisseDecrypt(blob, pass) {
  return caisseKey(pass, caisseB64d(blob.salt), blob.iter || 600000, 'decrypt')
    .then(function (k) { return crypto.subtle.decrypt({ name: 'AES-GCM', iv: caisseB64d(blob.iv) }, k, caisseB64d(blob.data)); })
    .then(function (pt) { return JSON.parse(new TextDecoder().decode(pt)); });
}
function caisseEncrypt(obj, pass) {
  var salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
  return caisseKey(pass, salt, 600000, 'encrypt').then(function (k) { return crypto.subtle.encrypt({ name: 'AES-GCM', iv: iv }, k, new TextEncoder().encode(JSON.stringify(obj))); })
    .then(function (ct) { return { v: 1, kdf: 'PBKDF2-SHA256', iter: 600000, salt: caisseB64e(salt), iv: caisseB64e(iv), data: caisseB64e(ct) }; });
}
function caisseLock() { try { localStorage.removeItem(ACCES_KEY); } catch (e) {} location.reload(); }
/* Écran de déverrouillage (mode GitHub, appareil pas encore déverrouillé) : commun aux trois apps */
function caisseUnlockScreen() {
  if (CLIENT.donnees !== 'github' || caisseAcces() || document.getElementById('caisse-unlock')) return;
  var d = document.createElement('div'); d.id = 'caisse-unlock';
  d.innerHTML = '<style>#caisse-unlock{position:fixed;inset:0;z-index:99999;background:rgba(10,14,20,.86);display:grid;place-items:center;font-family:system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif}' +
    '#caisse-unlock form{background:#fff;color:#1A2230;border-radius:16px;padding:24px;width:min(420px,92vw);display:flex;flex-direction:column;gap:12px;box-shadow:0 20px 60px rgba(0,0,0,.4)}' +
    '#caisse-unlock h2{margin:0;font-size:21px}#caisse-unlock p{margin:0;color:#586273;font-size:14px;line-height:1.45}#caisse-unlock input{font:inherit;font-size:17px;padding:12px;border:1px solid #C9D1DB;border-radius:10px}' +
    '#caisse-unlock button{font:inherit;font-size:17px;font-weight:700;padding:12px;border:0;border-radius:10px;color:#fff;cursor:pointer}#caisse-unlock .err{color:#A33A2B;font-weight:600}</style>' +
    '<form><h2>Déverrouiller cet appareil</h2><p>' + (CLIENT.cle ? 'Entrez la phrase de passe du commerce. Elle n’est demandée qu’une fois sur cet appareil et n’est jamais enregistrée.' : 'La clé d’accès de ce commerce n’est pas encore installée. Contactez la personne qui gère votre accès.') + '</p>' +
    (CLIENT.cle ? '<input type="password" autocomplete="current-password" autocapitalize="none" spellcheck="false" placeholder="Phrase de passe" required><button type="submit">Déverrouiller</button>' : '') + '<p class="err" hidden></p></form>';
  document.body.appendChild(d);
  var f = d.querySelector('form'), btn = d.querySelector('button'), err = d.querySelector('.err'), inp = d.querySelector('input');
  if (btn) btn.style.background = themeGet ? themeGet().couleur : '#2F5D8A';
  if (inp) setTimeout(function () { inp.focus(); }, 50);
  f.addEventListener('submit', function (e) {
    e.preventDefault(); if (!inp) return; btn.disabled = true; btn.textContent = 'Vérification…'; err.hidden = true;
    caisseDecrypt(CLIENT.cle, inp.value).then(function (acc) {
      if (!acc || !acc.token || !acc.depot) throw new Error('clé');
      return (window.caisseRealFetch || fetch)('https://api.github.com/repos/' + acc.depot, { headers: { Authorization: 'Bearer ' + acc.token, Accept: 'application/vnd.github+json' }, cache: 'no-store' }).then(function (r) {
        if (r.status === 401) throw new Error('Le jeton a expiré ou a été révoqué. Une nouvelle clé doit être préparée.');
        if (r.status === 404) throw new Error('Dépôt de données introuvable avec ce jeton.');
        if (!r.ok) throw new Error('GitHub a répondu ' + r.status + '.');
        localStorage.setItem(ACCES_KEY, JSON.stringify({ token: acc.token, depot: acc.depot, le: new Date().toISOString() })); location.reload();
      });
    }).catch(function (x) {
      btn.disabled = false; btn.textContent = 'Déverrouiller'; err.hidden = false;
      err.textContent = x && x.name === 'OperationError' ? 'Phrase de passe incorrecte.' : x instanceof TypeError ? 'Pas de réseau : la vérification a besoin d’internet.' : (x && x.message) || 'Erreur.';
    });
  });
}
if (document.body) setTimeout(caisseUnlockScreen, 0); else document.addEventListener('DOMContentLoaded', caisseUnlockScreen);
(function () {
  var realFetch = window.fetch ? window.fetch.bind(window) : null;
  window.caisseRealFetch = realFetch; // vérification de l'accès au déverrouillage, sans passer par le shim
  function res(status, body, raw) {
    return new Response(raw ? body : JSON.stringify(body), { status: status, headers: { 'Content-Type': raw ? 'text/plain; charset=utf-8' : 'application/json' } });
  }
  function later(v) { return new Promise(function (ok) { setTimeout(function () { ok(v); }, 120 + Math.random() * 120); }); }
  /* ---------- Dépôt GitHub du client : les quatre dépôts « virtuels » du code deviennent quatre dossiers
     du dépôt privé de l'ami (CLIENT.cle déchiffrée → { token, depot }). Le jeton réel est ajouté ici ; les apps gardent leur
     faux jeton. */
  var GH_MAP = { 'depot/caisse': 'caisse/', 'depot/soiree': 'soiree/', 'depot/ventes': 'ventes/', 'depot/admin-donnees': 'admin/' };
  function strip(pre, o) {
    if (Array.isArray(o)) return o.filter(function (x) { return x && typeof x.path === 'string' && x.path.indexOf(pre) === 0; }).map(function (x) { return strip(pre, x); });
    if (o && typeof o === 'object') { if (typeof o.path === 'string' && o.path.indexOf(pre) === 0) o.path = o.path.slice(pre.length); if (o.content && typeof o.content === 'object') strip(pre, o.content); }
    return o;
  }
  function ghReal(path, opts) {
    if (navigator.onLine === false) return Promise.reject(new TypeError('Failed to fetch'));
    var acc = caisseAcces(); if (!acc) return later(res(401, { message: 'Appareil verrouillé' }));
    var q = path.indexOf('?'), p = q >= 0 ? path.slice(0, q) : path, qs = q >= 0 ? path.slice(q) : '';
    var m = /^\/repos\/([^/]+\/[^/]+)(?:\/(.*))?$/.exec(p), hdr = {}, src = opts.headers || {};
    Object.keys(src).forEach(function (k) { if (!/^authorization$/i.test(k)) hdr[k] = src[k]; });
    hdr.Authorization = 'Bearer ' + acc.token; if (!hdr.Accept && !hdr.accept) hdr.Accept = 'application/vnd.github+json';
    var init = { method: opts.method || 'GET', headers: hdr, body: opts.body, cache: 'no-store' };
    var repo = m && decodeURIComponent(m[1]), pre = repo && GH_MAP[repo];
    if (pre != null && CLIENT.client) pre = CLIENT.id + '/' + pre; // v24 : un dossier par app dans le dépôt privé du client
    if (!m || pre == null) return realFetch('https://api.github.com' + path, init);
    var rest = m[2] || '', base = 'https://api.github.com/repos/' + acc.depot;
    if (!rest) return realFetch(base, init);
    if (rest.indexOf('contents') === 0) {
      var fp = rest.slice(9).split('/').filter(Boolean).map(decodeURIComponent);
      var url = base + '/contents/' + (pre + fp.join('/')).split('/').filter(Boolean).map(encodeURIComponent).join('/') + qs;
      return realFetch(url, init).then(function (r) {
        var ct = r.headers.get('Content-Type') || '';
        if (!r.ok || ct.indexOf('json') < 0 || /raw/.test(hdr.Accept || hdr.accept || '')) return r;
        return r.json().then(function (j) { return res(r.status, strip(pre, j)); });
      });
    }
    if (rest.indexOf('git/trees') === 0) {
      return realFetch(base + '/git/trees/HEAD?recursive=1', init).then(function (r) {
        if (r.status === 404 || r.status === 409) return res(200, { sha: '', tree: [], truncated: false }); // dépôt encore vide
        if (!r.ok) return r;
        return r.json().then(function (j) { j.tree = strip(pre, (j.tree || []).filter(function (x) { return x.path.length > pre.length; })); return res(200, j); });
      });
    }
    return realFetch(base + '/' + rest + qs, init);
  }
  window.fetch = function (input, opts) {
    var url = String(input && input.url ? input.url : input);
    if (url.indexOf('https://api.github.com') === 0) return ghReal(url.slice(22), opts || {});
    var mf = /^(?:\.\/)?(catalogue|config|theme|photos|offres)\.json(\?|$)/.exec(url);
    if (mf) {
      var vr = mf[1] === 'catalogue' && APP_ID === 'soiree' ? 'depot/soiree' : DEPOT_CAISSE;
      return ghReal('/repos/' + vr + '/contents/' + mf[1] + '.json', { headers: { Accept: 'application/vnd.github.raw' } });
    }
    return realFetch(input, opts);
  };
})();

/* Catalogue de secours de la Caisse Soirée (structure seulement) : la vente reste bloquée tant que le catalogue publié n'est pas chargé */
var SOIREE_CAT_VIDE = { format: 'chlorophylle-caisse/catalogue', formatVersion: 1, version: 0, date: '', soiree: 'Soirée',
  entrees: [{ id: 'entree', libelle: 'Entrée', prix: 0, ordre: 1, actif: true, compte: 'personne' }], tickets: { prixCase: 1, casesParCarte: 10 },
  prevente: { modele: '^(?:.*[?&]q=)?([0-9a-fA-F]{32})(?:&.*)?$', description: 'Code de 32 caractères (0-9 a-f), seul ou dans un lien …?q=CODE' },
  boissons: [{ id: 'boissons', nom: 'Boissons', ordre: 1, actif: true, produits: [{ id: 'boisson', libelle: 'Boisson', format: 'verre', cases: 1, ordre: 1, actif: true }] }] };

/* ---------- Fonctionnalités activables (Admin › Paramètres) ----------
   Réglage publié par l'Admin (config.json) : l'Admin l'écrit, la Caisse et la Caisse Soirée le lisent
   à chaque affichage. Dépendances : une option « fille » est coupée quand sa « mère » est coupée. */
/* Le réglage est PUBLIÉ par l'Admin dans config.json, à côté de catalogue.json (dépôt de la caisse) ; chaque app en garde
   une copie (clé propre) : l'Admin = dernier réglage (avec « pending » tant qu'il n'est pas publié), la Caisse = dernier
   config.json lu (au démarrage, toutes les 30 s, au retour sur l'app, ⋮ › Vérifier le catalogue). Hors ligne : la copie sert. */
var FEAT_KEY = KP + APP_ID + '-config', CONFIG_FMT = 'caisse/config';
var FEATURES = [
  { id: 'vente', nom: 'Vente', items: [
    { id: 'articleLibre', nom: 'Article libre', desc: 'Libellé et prix tapés à la main sur la caisse.' },
    { id: 'raccourci', nom: 'Raccourci vers un article', desc: 'Bouton à côté des catégories ; « Article libre » passe alors dans le menu ⋮.', off: true },
    { id: 'remiseLigne', nom: 'Remise sur une ligne', desc: 'En % ou en € sur un article du panier.' },
    { id: 'remiseTicket', nom: 'Remise sur le ticket', desc: 'Bouton « Remise ticket » dans le panier.' },
    { id: 'codePatron', nom: 'Remise ticket sécurisée', desc: 'Menu ⋮ › Remise ticket, après saisie d’un code à 4 chiffres. Le code se change dans Paramètres › Sécurité (1234 par défaut).', off: true },
    { id: 'arrondi', nom: 'Arrondi à 5 cents', desc: 'Le total est arrondi aux 5 cents supérieurs.' },
    { id: 'offres', nom: 'Offres (articles offerts)', desc: 'Article offert automatiquement sur un stand (ex. 1 par vente, 50 au total), réglé dans Gestion d’événement › Offres.', off: true } ] },
  { id: 'cmdliv', nom: 'Commandes, livraisons et factures', items: [
    { id: 'commandes', nom: 'Gestion des commandes', desc: 'Commandes de clients (livraison ou retrait sur un stand), statuts, reste à payer, export (Admin).' },
    { id: 'commandesCaisse', nom: 'Retrait des commandes au stand', desc: 'Onglet Commandes sur la caisse : commandes à retirer à ce stand, encaissement du reste à payer, remise au client.', req: 'commandes' },
    { id: 'commandesStock', nom: 'Commandes retirées du stock', desc: 'Une commande en livraison est retirée du stand de stockage, une commande en retrait du stand choisi (dès son enregistrement).', req: 'commandes' },
    { id: 'livraison', nom: 'Livraison à domicile', desc: 'Bouton Livraison sur la caisse avec nom, adresse et téléphone, ticket vendeur ; aussi après coup depuis l’Historique.' },
    { id: 'gestionLivraisons', nom: 'Gestion des livraisons', desc: 'Liste des livraisons à faire, statut À livrer / Livrée, liste pour le livreur (Admin).', req: 'livraison' },
    { id: 'facture', nom: 'Gestion des factures', desc: 'Bouton « À facturer » sur la caisse (payé ou non), encaissement plus tard ; onglet Factures de l’Admin (établie, payée par virement).' } ] },
  { id: 'paiement', nom: 'Paiement', items: [
    { id: 'bancontact', nom: 'Bancontact', desc: 'Sinon, paiement en cash uniquement.' },
    { id: 'mixte', nom: 'Paiement mixte', desc: 'Une partie en cash, le reste en Bancontact.', req: 'bancontact' } ] },
  { id: 'historique', nom: 'Historique sur la tablette', items: [
    { id: 'annulation', nom: 'Annulation d’une vente', desc: 'Avec un motif, depuis l’Historique.' },
    { id: 'export', nom: 'Export manuel des ventes du jour', desc: 'Téléchargement d’un fichier depuis le menu.' } ] },
  { id: 'imprimante', nom: 'Imprimante et tiroir', items: [
    { id: 'imprimante', nom: 'Impression du ticket', desc: 'Ticket, duplicata et aperçu (imprimante Epson Wi-Fi).' },
    { id: 'tiroir', nom: 'Tiroir-caisse', desc: 'Ouverture à l’encaissement, ouverture sans vente avec motif, journal.', req: 'imprimante' } ] },
  { id: 'caisse', nom: 'Caisse du jour', items: [
    { id: 'fond', nom: 'Fond de caisse', desc: 'Demandé à l’ouverture ; onglet Caisse de l’Admin.' },
    { id: 'mouvements', nom: 'Retraits et ajouts d’argent', desc: '', req: 'fond' },
    { id: 'decompte', nom: 'Décompte final', desc: 'Au total ou en billets et pièces, avec l’écart.', req: 'fond' } ] },
  { id: 'stock', nom: 'Stock', items: [
    { id: 'stock', nom: 'Stock par stand', desc: 'Livraisons, transferts et restant par stand (Admin).' },
    { id: 'stockTablette', nom: 'Stock du stand sur la tablette', desc: '', req: 'stock' },
    { id: 'reception', nom: 'Réception de stock sur la tablette', desc: 'Articles venus d’un autre stand.', req: 'stock' },
    { id: 'restantTuiles', nom: 'Restant affiché sur les tuiles', desc: '', req: 'stock' } ] },
  { id: 'catalogue', nom: 'Catalogue', items: [
    { id: 'multiPdv', nom: 'Plusieurs points de vente', desc: 'Sinon, un seul point de vente, choisi d’office.' },
    { id: 'prefixe', nom: 'Préfixe de catégorie dans le libellé', desc: 'Ex. « Boissons Eau » sur le ticket.' } ] },
  { id: 'suivi', nom: 'Suivi des ventes', items: [
    { id: 'envoiAuto', nom: 'Envoi automatique des ventes', desc: 'Sinon, transfert par fichier exporté.' },
    { id: 'historiqueAdmin', nom: 'Historique de vente (Admin)', desc: '' } ] },
  { id: 'options', nom: 'Modules en option', items: [
    { id: 'stockEvenement', nom: 'Comptage du stock d’événement', desc: 'Stock de départ, livraisons et restant compté chaque jour, alerte de stock bas.', off: true } ] }
];
/* Fonctionnalités de la Caisse Soirée (app de type soirée) */
var FEATURES_SOIREE = [
  { id: 'parties', nom: 'Parties de la caisse', items: [
    { id: 'entrees', nom: 'Entrées', desc: 'Entrées payantes et tables VIP.' },
    { id: 'tickets', nom: 'Tickets', desc: 'Cartes à cases (vente à la case ou selon un budget).' },
    { id: 'boissons', nom: 'Boissons', desc: 'Commandes payées en cases.' },
    { id: 'preventes', nom: 'Scan des préventes', desc: 'Bouton « Scanner une prévente » dans les Entrées.', req: 'entrees' } ] },
  { id: 'paiement', nom: 'Paiement', items: [
    { id: 'bancontact', nom: 'Bancontact', desc: 'Sinon, paiement en cash uniquement.' },
    { id: 'mixte', nom: 'Paiement mixte', desc: 'Une partie en cash, le reste en Bancontact.', req: 'bancontact' } ] },
  { id: 'historique', nom: 'Historique et envoi', items: [
    { id: 'annulation', nom: 'Annulation d’une vente', desc: 'Avec un motif, depuis l’Historique.' },
    { id: 'export', nom: 'Export de la soirée', desc: 'Fichier ou CSV depuis le menu.' },
    { id: 'envoiAuto', nom: 'Envoi automatique des ventes', desc: 'Sinon, envoi avec « Envoyer maintenant » ou par fichier.' } ] },
  { id: 'imprimante', nom: 'Imprimante', items: [
    { id: 'imprimante', nom: 'Impression du ticket', desc: 'Ticket après chaque vente (imprimante Epson Wi-Fi, réglée sur chaque appareil : menu ⋮ › Imprimante), réimpression depuis l’Historique. Le ticket se règle dans Paramètres › Apparence du ticket.', off: true } ] }
];
if (SOIREE) FEATURES = FEATURES_SOIREE;
var FEAT_DEF = {}; FEATURES.forEach(function (g) { g.items.forEach(function (it) { FEAT_DEF[it.id] = it; }); });
var _featRaw = null, _featCfg = { f: {}, raccourciId: '' };
function featCfg() {
  var raw = null; try { raw = localStorage.getItem(FEAT_KEY); } catch (e) {}
  if (raw !== _featRaw) { _featRaw = raw; try { _featCfg = JSON.parse(raw) || {}; } catch (e) { _featCfg = {}; } if (!_featCfg.f) _featCfg.f = {}; }
  return _featCfg;
}
/* Profils (Admin › Paramètres › Profils) : publiés dans config.json (profilsActifs, profils [{ id, nom, f, mdpSha }]).
   « Par défaut » = réglage de Paramètres › Fonctionnalités. Chaque caisse retient le profil choisi (KP + app + '-profil'). */
var PROF_KEY = KP + APP_ID + '-profil';
function featProfiles() { var c = featCfg(); return c.profilsActifs && Array.isArray(c.profils) ? c.profils : []; }
function profilChoix() { try { return JSON.parse(localStorage.getItem(PROF_KEY)) || null; } catch (e) { return null; } }
function featProfileCur() { if (APP_ID === 'admin') return null; var ch = profilChoix(); if (!ch || ch.id === 'defaut') return null; return featProfiles().filter(function (p) { return p.id === ch.id; })[0] || null; }
function profilNom() { var p = featProfileCur(); return p ? p.nom : 'Par défaut'; }
function featOwnIn(f, id) { var d = FEAT_DEF[id]; if (f && f[id] != null) return !!f[id]; return !(d && d.off); }
function featOn(f, id) {
  var d = FEAT_DEF[id]; if (!featOwnIn(f, id)) return false;
  if (d && d.req && !featOn(f, d.req)) return false;
  if (id === 'raccourci' && !featCfg().raccourciId) return false;
  return true;
}
function featOwn(id) { var p = featProfileCur(); return featOwnIn(p ? p.f : featCfg().f, id); }
/* Caisse : profil choisi sur la tablette. Admin : vrai si le profil par défaut OU un des profils l'utilise (menus de l'Admin). */
function FEAT(id) {
  if (APP_ID === 'admin') { var ps = featProfiles(); return featOn(featCfg().f, id) || ps.some(function (p) { return featOn(p.f, id); }); }
  var p = featProfileCur(); return featOn(p ? p.f : featCfg().f, id);
}
/* Toutes les fonctionnalités, valeur explicite (profil par défaut ou profil) */
function featFull(f) { var o = {}; Object.keys(FEAT_DEF).forEach(function (id) { o[id] = featOwnIn(f, id); }); return o; }
/* Contenu de config.json : toutes les fonctionnalités, valeur explicite */
function featFile(c, version) {
  var f = {}, d0 = FEAT_DEF; Object.keys(c.f || {}).forEach(function (id) { f[id] = !!c.f[id]; }); /* garde aussi les fonctionnalités de l'autre écran */ Object.keys(d0).forEach(function (id) { f[id] = c.f && c.f[id] != null ? !!c.f[id] : !d0[id].off; });
  return { format: CONFIG_FMT, formatVersion: 1, version: version, majLe: new Date().toISOString(), fonctionnalites: f, modeBar: ['argent', 'cases', 'jetons'].indexOf(c.modeBar) >= 0 ? c.modeBar : modeBar(), raccourciId: c.raccourciId || '', remiseCodeSha: c.remiseCodeSha || '', remiseCodeLe: c.remiseCodeLe || '',
    profilsActifs: !!c.profilsActifs, profils: (c.profils || []).map(function (p) { return { id: p.id, nom: p.nom, f: featFull(p.f), mdpSha: p.mdpSha || '' }; }) };
}
/* config.json lu (caisses) → copie locale du réglage */
function featFromFile(j) { if (j && j.modeBar) modeSet(j.modeBar); return { modeBar: j.modeBar || '', f: j.fonctionnalites || {}, raccourciId: j.raccourciId || '', remiseCodeSha: j.remiseCodeSha || '', remiseCodeLe: j.remiseCodeLe || '', profilsActifs: !!j.profilsActifs, profils: Array.isArray(j.profils) ? j.profils : [], version: +j.version, majLe: j.majLe }; }
/* Caisse Soirée : relire config.json (la Caisse a son propre cfgCheck) */
function featFetch(onChange) {
  if (navigator.onLine === false) return;
  fetch('config.json?t=' + Date.now(), { cache: 'no-store' })
    .then(function (r) { if (r.status === 404) return null; if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
    .then(function (j) {
      var cur = featCfg();
      if (!j || j.format !== CONFIG_FMT) { if (!j && cur.version) { featSave({ f: {}, raccourciId: '' }); if (onChange) onChange(); } return; }
      if (+j.version === cur.version) return;
      featSave(featFromFile(j)); if (onChange) onChange();
    }).catch(function () {});
}
/* ---------- Choix du profil au lancement des caisses (retenu sur la tablette ; « Changer de profil » dans le menu) ---------- */
function profilsOn() { return APP_ID !== 'admin' && featProfiles().length > 0; }
function profilValide() {
  var ch = profilChoix(); if (!ch) return false; if (ch.id === 'defaut') return true;
  var p = featProfiles().filter(function (x) { return x.id === ch.id; })[0];
  return !!p && (p.mdpSha || '') === (ch.sha || '');
}
function profilSha(id, mdp) { return crypto.subtle.digest('SHA-256', new TextEncoder().encode('caisse-profil:' + id + ':' + mdp)).then(function (b) { return Array.prototype.map.call(new Uint8Array(b), function (x) { return ('0' + x.toString(16)).slice(-2); }).join(''); }); }
function profilCheck() { if (!profilsOn() || profilValide()) { var o = document.getElementById('caisse-profil'); if (o && !o.dataset.force) o.remove(); return; } profilScreen(); }
function profilChange() { try { localStorage.removeItem(PROF_KEY); } catch (e) {} profilScreen(true); }
function profilScreen(force) {
  if (!document.body) { document.addEventListener('DOMContentLoaded', function () { profilScreen(force); }); return; }
  var old = document.getElementById('caisse-profil'); if (old) old.remove();
  var t = themeGet(), c = APP_ID === 'soiree' ? themeSoiree().entrees : t.couleur, ps = [{ id: 'defaut', nom: 'Par défaut' }].concat(featProfiles());
  var d = document.createElement('div'); d.id = 'caisse-profil'; if (force) d.dataset.force = '1';
  d.innerHTML = '<style>#caisse-profil{position:fixed;inset:0;z-index:99990;background:rgba(10,14,20,.88);display:grid;place-items:center;font-family:system-ui,-apple-system,\'Segoe UI\',Roboto,Arial,sans-serif;overflow:auto;padding:20px}' +
    '#caisse-profil .box{background:#fff;color:#1A2230;border-radius:16px;padding:22px;width:min(520px,94vw);display:flex;flex-direction:column;gap:10px;box-shadow:0 20px 60px rgba(0,0,0,.4)}#caisse-profil h2{margin:0 0 4px;font-size:22px}#caisse-profil p{margin:0;color:#586273;font-size:14px}' +
    '#caisse-profil .pf{display:flex;flex-direction:column;gap:8px;border:2px solid #DCE1E8;border-radius:12px;padding:14px 16px;cursor:pointer;background:#fff;text-align:left;font:inherit;color:inherit}#caisse-profil .pf b{font-size:18px}#caisse-profil .pf small{color:#586273}' +
    '#caisse-profil .pf.on{border-color:' + c + '}#caisse-profil input{font:inherit;font-size:17px;padding:10px;border:1px solid #C9D1DB;border-radius:10px}#caisse-profil .go{font:inherit;font-size:16px;font-weight:700;padding:10px;border:0;border-radius:10px;color:' + thInk(c) + ';background:' + c + ';cursor:pointer}#caisse-profil .err{color:#A33A2B;font-weight:600}</style>' +
    '<div class="box"><h2>Choisir un profil</h2><p>Le profil choisi reste sur cet appareil. Pour en changer : menu ⋮ › Changer de profil.</p>' +
    ps.map(function (p) { return '<div class="pf" data-pf="' + thEsc(p.id) + '" role="button" tabindex="0"><b>' + thEsc(p.nom) + (p.mdpSha ? ' 🔒' : '') + '</b>' + (p.id === 'defaut' ? '<small>Réglage général de l’app</small>' : '') + '</div>'; }).join('') + '</div>';
  document.body.appendChild(d);
  function choose(p, sha) { try { localStorage.setItem(PROF_KEY, JSON.stringify({ id: p.id, sha: sha || '' })); } catch (e) {} location.reload(); }
  d.addEventListener('click', function (e) {
    if (e.target.closest('input')) return;
    var go = e.target.closest('.go'), card = e.target.closest('[data-pf]'); if (!card) return;
    var p = ps.filter(function (x) { return x.id === card.getAttribute('data-pf'); })[0]; if (!p) return;
    if (!p.mdpSha) { choose(p); return; }
    if (!go) {
      if (card.querySelector('input')) return;
      d.querySelectorAll('.pf').forEach(function (x) { x.classList.remove('on'); var f = x.querySelector('form'); if (f) f.remove(); });
      card.classList.add('on'); card.insertAdjacentHTML('beforeend', '<form><input type="password" placeholder="Mot de passe du profil" autocomplete="off" style="width:100%;box-sizing:border-box"><div style="display:flex;gap:8px;margin-top:8px;align-items:center"><button class="go" type="submit">Ouvrir</button><span class="err" hidden>Mot de passe incorrect.</span></div></form>');
      var f = card.querySelector('form'), inp = f.querySelector('input'); setTimeout(function () { inp.focus(); }, 30);
      f.addEventListener('submit', function (ev) { ev.preventDefault(); profilSha(p.id, inp.value).then(function (h) { if (h === p.mdpSha) choose(p, h); else { f.querySelector('.err').hidden = false; inp.select(); } }); });
    }
  });
}
function featSave(c) { try { localStorage.setItem(FEAT_KEY, JSON.stringify(c)); return true; } catch (e) { return false; } }

/* ---------- Apparence (theme.json publié par l'Admin, à côté de catalogue.json) ----------
   Nom du commerce, couleurs, logo, coordonnées du ticket. Chaque app garde une copie (KP + app + '-apparence') :
   l'Admin = dernier réglage (pending tant qu'il n'est pas publié), les caisses = dernier theme.json lu. */
var THEME_FMT = 'caisse/theme', THEME_COPY = KP + APP_ID + '-apparence';
var THEME_DEF = { nom: 'Caisse', couleur: '#2F5D8A', accent: '#3A8DB0', logo: '',
  ticket: { activite: '', adresse: [], telephone: '', email: '', tva: '', site: '', merci: 'Merci et à bientôt !', mention: 'Ce ticket n’est pas une facture.' } };
var _thRaw = null, _thObj = null;
function themeCopy() {
  var raw = null; try { raw = localStorage.getItem(THEME_COPY); } catch (e) {}
  if (raw !== _thRaw || !_thObj) { _thRaw = raw; try { _thObj = JSON.parse(raw) || {}; } catch (e) { _thObj = {}; } }
  return _thObj;
}
var TH_FONTS = {
  systeme: { nom: 'Système', css: "system-ui,-apple-system,'Segoe UI',Roboto,Arial,sans-serif" },
  moderne: { nom: 'Moderne', css: "'Avenir Next',Avenir,Montserrat,'Segoe UI','Helvetica Neue',Arial,sans-serif" },
  arrondie: { nom: 'Arrondie', css: "ui-rounded,'SF Pro Rounded',Nunito,'Varela Round','Arial Rounded MT Bold',Quicksand,system-ui,sans-serif" },
  elegante: { nom: 'Élégante', css: "'Playfair Display',Didot,'Bodoni MT',Georgia,serif" },
  classique: { nom: 'Classique', css: "'Palatino Linotype','Book Antiqua',Palatino,'Noto Serif',Georgia,serif" },
  condensee: { nom: 'Condensée', css: "'Roboto Condensed','Arial Narrow','sans-serif-condensed','Helvetica Neue',sans-serif" },
  machine: { nom: 'Machine à écrire', css: "'Courier Prime','Courier New',ui-monospace,monospace" },
  manuscrite: { nom: 'Manuscrite', css: "'Segoe Print','Bradley Hand','Dancing Script','Brush Script MT',cursive" },
  affiche: { nom: 'Affiche', css: "Impact,Anton,Haettenschweiler,'Arial Black',sans-serif" }
};
/* Modèles prêts à l'emploi : couleurs, polices, formes (le logo, le nom, le ticket, les catégories et les photos ne changent pas) */
var TH_MODELES = [
  { id: 'ardoise', nom: 'Ardoise', couleur: '#5B8DEF', accent: '#F2B64C', fond: '', barre: '', tuile: '', police: 'moderne', policeTitres: 'moderne', forme: 'arrondi', ombre: false },
  { id: 'lounge', nom: 'Lounge', couleur: '#D4A657', accent: '#9B6FD0', fond: '', barre: '', tuile: '', police: 'moderne', policeTitres: 'elegante', forme: 'carre', ombre: true },
  { id: 'classique', nom: 'Classique', couleur: '#2F5D8A', accent: '#3A8DB0', fond: '#F5F7FA', barre: '#FFFFFF', tuile: '#FFFFFF', police: 'systeme', policeTitres: 'systeme', forme: 'arrondi', ombre: false },
  { id: 'nature', nom: 'Bois et nature', couleur: '#4F6F3A', accent: '#B5835A', fond: '#F4F0E8', barre: '#3E3226', tuile: '#FFFDF8', police: 'moderne', policeTitres: 'classique', forme: 'arrondi', ombre: true },
  { id: 'nuit', nom: 'Nuit élégante', couleur: '#B08D57', accent: '#7A5C99', fond: '#EFEDE8', barre: '#14161C', tuile: '#FFFFFF', police: 'moderne', policeTitres: 'elegante', forme: 'carre', ombre: true },
  { id: 'pop', nom: 'Pop coloré', couleur: '#E4405F', accent: '#FFB400', fond: '#FFF6EC', barre: '#E4405F', tuile: '#FFFFFF', police: 'arrondie', policeTitres: 'arrondie', forme: 'pastille', ombre: true },
  { id: 'minimal', nom: 'Minimal', couleur: '#111111', accent: '#666666', fond: '#FFFFFF', barre: '#FFFFFF', tuile: '#F6F6F6', police: 'systeme', policeTitres: 'moderne', forme: 'carre', ombre: false },
  { id: 'marche', nom: 'Marché', couleur: '#2E7D32', accent: '#F57C00', fond: '#FBF8EF', barre: '#2E7D32', tuile: '#FFFFFF', police: 'arrondie', policeTitres: 'affiche', forme: 'arrondi', ombre: true },
  { id: 'ocean', nom: 'Océan', couleur: '#006D77', accent: '#E29578', fond: '#EDF6F9', barre: '#006D77', tuile: '#FFFFFF', police: 'moderne', policeTitres: 'moderne', forme: 'pastille', ombre: false },
  { id: 'bistrot', nom: 'Bistrot', couleur: '#7B2D26', accent: '#C9A227', fond: '#F7F1E3', barre: '#2B2118', tuile: '#FFFBF2', police: 'classique', policeTitres: 'manuscrite', forme: 'arrondi', ombre: true }
];
function thHex(v, def) { return /^#[0-9a-f]{6}$/i.test(v || '') ? v : def; }
function themeGet() {
  var t = themeCopy().t || {}, d = THEME_DEF, tk = t.ticket || {}, af = tk.afficher || {}, sb = t.sombre || {};
  return { nom: (t.nom || '').trim() || d.nom, couleur: thHex(t.couleur, d.couleur), accent: thHex(t.accent, d.accent), logo: t.logo || '',
    onglet: ['logo', 'client', 'image'].indexOf(t.onglet) >= 0 ? t.onglet : 'defaut', ongletImage: t.ongletImage || '', modele: t.modele || '', mode: t.mode === 'sombre' ? 'sombre' : 'clair', fond: thHex(t.fond, ''), barre: thHex(t.barre, ''), tuile: thHex(t.tuile, ''),
    police: TH_FONTS[t.police] ? t.police : 'systeme', policeTitres: TH_FONTS[t.policeTitres] ? t.policeTitres : (TH_FONTS[t.police] ? t.police : 'systeme'),
    forme: ['carre', 'pastille'].indexOf(t.forme) >= 0 ? t.forme : 'arrondi', ombre: !!t.ombre, densite: t.densite === 'compacte' ? 'compacte' : 'normale',
    fondImage: t.fondImage || '', voile: Math.max(0, Math.min(85, +(t.voile != null ? t.voile : 35) || 0)),
    logoAccueil: t.logoAccueil !== false, fondCaisse: t.fondCaisse || '', voileCaisse: Math.max(0, Math.min(85, +(t.voileCaisse != null ? t.voileCaisse : 35) || 0)),
    sombre: { couleur: thHex(sb.couleur, ''), fond: thHex(sb.fond, '') }, soiree: { entrees: thHex((t.soiree || {}).entrees, ''), tickets: thHex((t.soiree || {}).tickets, ''), boissons: thHex((t.soiree || {}).boissons, ''), fond: thHex((t.soiree || {}).fond, '') }, categories: t.categories && typeof t.categories === 'object' ? t.categories : {}, photosVersion: +t.photosVersion || 0,
    ticket: { activite: tk.activite || '', adresse: Array.isArray(tk.adresse) ? tk.adresse.filter(function (x) { return x && String(x).trim(); }) : [], telephone: tk.telephone || '', email: tk.email || '', tva: tk.tva || '', site: tk.site || '',
      merci: tk.merci != null ? tk.merci : d.ticket.merci, mention: tk.mention != null ? tk.mention : d.ticket.mention,
      logo: tk.logo || '', logoTaille: ['aucun', 'petit', 'grand'].indexOf(tk.logoTaille) >= 0 ? tk.logoTaille : 'moyen', entete: tk.entete === 'gauche' ? 'gauche' : 'centre', nomGrand: !!tk.nomGrand,
      separateur: ['-', '.', '=', '*', '~'].indexOf(tk.separateur) >= 0 ? tk.separateur : '-', papier: tk.papier === '58' ? '58' : '80',
      afficher: { numero: af.numero !== false, date: af.date !== false, pdv: af.pdv !== false, nbArticles: af.nbArticles !== false, paiement: af.paiement !== false, rendu: af.rendu !== false },
      tauxTVA: Math.max(0, +tk.tauxTVA || 0), messageEntete: tk.messageEntete || '', saison: tk.saison || '', saisonDu: tk.saisonDu || '', saisonAu: tk.saisonAu || '', qr: tk.qr || '', qrTexte: tk.qrTexte || '', message: tk.message || '' } };
}
/* Message saisonnier : dates JJ/MM (ou MM-JJ), période qui peut passer le 31/12 */
/* Couleurs de la Caisse Soirée (valeurs effectives) : par défaut Entrées = couleur principale éclaircie, Tickets vert, Boissons ambre */
function themeSoiree() { var t = themeGet(), so = t.soiree; return { entrees: so.entrees || thMix(t.couleur, '#ffffff', .3), tickets: so.tickets || '#6FC3A0', boissons: so.boissons || '#E0B262', fond: so.fond || '#0B0F14' }; }
function themeSaisonActive(tk, now) {
  if (!tk.saison) return false; if (!tk.saisonDu || !tk.saisonAu) return true;
  function md(v) { var m = /^(\d{1,2})[\/.-](\d{1,2})$/.exec(String(v).trim()); return m ? (+m[2]) * 100 + (+m[1]) : null; }
  var a = md(tk.saisonDu), b = md(tk.saisonAu), d = now || new Date(), x = (d.getMonth() + 1) * 100 + d.getDate(); if (a == null || b == null) return true;
  return a <= b ? x >= a && x <= b : x >= a || x <= b;
}
function thLum(h) { var c = thRgb(h).map(function (v) { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; }
function thContrast(a, b) { var x = thLum(a), y = thLum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); }
function thInk(bg) { return thContrast(bg, '#ffffff') >= thContrast(bg, '#111111') ? '#ffffff' : '#111111'; }
function themeCatStyle(cid) { var c = (themeGet().categories || {})[cid] || {}; return /^#[0-9a-f]{6}$/i.test(c.couleur || '') ? c.couleur : ''; }
function themeCatEmoji(cid) { var c = (themeGet().categories || {})[cid] || {}; return c.emoji ? String(c.emoji).slice(0, 4) + ' ' : ''; }
/* Photos des articles : photos.json à part (lu seulement quand theme.json annonce une nouvelle version) */
var PHOTOS_COPY = KP + APP_ID + '-photos', _phRaw = null, _phObj = null;
function photosCopy() { var raw = null; try { raw = localStorage.getItem(PHOTOS_COPY); } catch (e) {} if (raw !== _phRaw || !_phObj) { _phRaw = raw; try { _phObj = JSON.parse(raw) || {}; } catch (e) { _phObj = {}; } } return _phObj; }
function photosSaveCopy(o) { try { localStorage.setItem(PHOTOS_COPY, JSON.stringify(o)); } catch (e) { return false; } _phRaw = null; return true; }
function themePhoto(pid) { var p = (photosCopy().photos || {})[pid]; return p || ''; }
function photosCheck(onChange) {
  var want = themeGet().photosVersion; if (APP_ID === 'admin' || !want || want === (photosCopy().version || 0)) return;
  fetch('photos.json?t=' + Date.now(), { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
    if (!j || !j.photos) return; photosSaveCopy({ photos: j.photos, version: +j.version || want }); if (onChange) onChange();
  }).catch(function () {});
}
function themeSaveCopy(o) { try { localStorage.setItem(THEME_COPY, JSON.stringify(o)); } catch (e) { return false; } _thRaw = null; return true; }
function themeFile(t, version) { return { format: THEME_FMT, formatVersion: 1, version: version, majLe: new Date().toISOString(), apparence: t || {} }; }
function thRgb(h) { h = h.replace('#', ''); return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]; }
function thMix(a, b, t) { var x = thRgb(a), y = thRgb(b); return '#' + x.map(function (v, i) { return ('0' + Math.round(v + (y[i] - v) * t).toString(16)).slice(-2); }).join(''); }
function thEsc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
var TH_ICON = '<g fill="none" stroke="{c}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"><rect x="14" y="40" width="72" height="44" rx="8"/><path d="M26 40V22h48v18"/><path d="M34 30h32"/><path d="M28 58h12M48 58h12M28 70h12M48 70h12"/><path d="M68 58h6v12h-6z"/></g>';
function thSvg(s) { return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s); }
/* kind : 'full' (accueil, grand), 'print' (ticket : noir sur blanc), 'text' (barre du haut), 'square' (carré), 'dark' (grand, sur fond sombre) */
function themeLogo(kind) {
  var t = themeGet(); if (kind === 'ticket') { if (t.ticket.logo) return t.ticket.logo; kind = 'print'; } if (t.logo) return t.logo;
  var n = thEsc(t.nom), sub = thEsc(t.ticket.activite || ''), c = kind === 'print' ? '#000' : kind === 'dark' ? thMix(t.couleur, '#ffffff', .35) : t.couleur, ink = kind === 'print' ? '#000' : kind === 'dark' ? '#EEF2F7' : t.couleur;
  if (kind === 'square') return thSvg('<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect width="100" height="100" rx="20" fill="' + t.couleur + '"/>' + TH_ICON.replace('{c}', '#fff') + '</svg>');
  if (kind === 'text' && t.mode === 'sombre' && !t.barre) { c = t.sombre.couleur || thMix(t.couleur, '#ffffff', .45); ink = c; }
  if (kind === 'text' && t.barre && thContrast(c, t.barre) < 3) { c = thInk(t.barre); ink = c; }
  if (kind === 'text') return thSvg('<svg xmlns="http://www.w3.org/2000/svg" height="100" width="' + (130 + n.length * 27) + '" viewBox="0 0 ' + (130 + n.length * 27) + ' 100">' + TH_ICON.replace('{c}', c) + '<text x="104" y="66" font-family="Arial,Helvetica,sans-serif" font-size="44" font-weight="700" fill="' + ink + '">' + n + '</text></svg>');
  var w = Math.max(900, 300 + n.length * 50);
  return thSvg('<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="220" viewBox="0 0 ' + w + ' 220">' + (kind === 'print' ? '<rect width="' + w + '" height="220" fill="#fff"/>' : '') + '<g transform="translate(40,10) scale(2)">' + TH_ICON.replace('{c}', c) + '</g><text x="270" y="' + (sub ? 128 : 140) + '" font-family="Arial,Helvetica,sans-serif" font-size="84" font-weight="700" fill="' + ink + '">' + n + '</text>' + (sub ? '<text x="274" y="178" font-family="Arial,Helvetica,sans-serif" font-size="34" fill="' + ink + '">' + sub + '</text>' : '') + '</svg>');
}
/* Couleurs : variables CSS de chaque app, recalculées depuis la couleur principale et l'accent */
function themeApply() {
  var t = themeGet(), c = t.couleur, a = t.accent, css = '', light = '', dark = '';
  if (APP_ID === 'caisse') {
    light = '--green:' + c + ';--green-d:' + thMix(c, '#000000', .3) + ';--accent:' + a + ';--tint:' + thMix(c, '#ffffff', .9);
    dark = '--green:' + thMix(c, '#ffffff', .45) + ';--green-d:' + thMix(c, '#ffffff', .7) + ';--accent:' + thMix(a, '#ffffff', .3) + ';--tint:' + thMix(c, '#000000', .75) + ';--on-green:#0E141B';
    css = 'html:root{' + light + '}html:root[data-theme="dark"]{' + dark + '}';
  } else if (APP_ID === 'admin') {
    light = '--green:' + c + ';--green-d:' + thMix(c, '#000000', .35) + ';--gold:' + a + ';--gold-soft:' + thMix(a, '#ffffff', .88) + ';--band:' + thMix(c, '#000000', .78) + ';--band-line:' + thMix(c, '#000000', .6) + ';--s1:' + a + ';--s2:' + c;
    dark = '--green:' + thMix(c, '#ffffff', .45) + ';--green-d:' + thMix(c, '#ffffff', .7) + ';--gold:' + thMix(a, '#ffffff', .3) + ';--gold-soft:' + thMix(a, '#000000', .75) + ';--band:' + thMix(c, '#000000', .88) + ';--band-line:' + thMix(c, '#000000', .72) + ';--s1:' + thMix(a, '#ffffff', .3) + ';--s2:' + thMix(c, '#ffffff', .45);
    css = 'html:root{' + light + '}@media (prefers-color-scheme:dark){html:root:not([data-theme="light"]){' + dark + '}}html:root[data-theme="dark"]{' + dark + '}';
  } else {
    /* Caisse Soirée : une couleur par partie (Entrées = --gold, Tickets = --leaf, Boissons = --mint), fond sombre réglable */
    var so = themeSoiree(), ge = so.entrees, gt = so.tickets, gb = so.boissons;
    css = 'html:root{--gold:' + ge + ';--gold-l:' + thMix(ge, '#ffffff', .3) + ';--leaf:' + gt + ';--mint:' + gb + ';--on-acc:' + thInk(ge) + (t.soiree.fond ? ';--bg:' + so.fond + ';--surface:' + thMix(so.fond, '#ffffff', .06) + ';--surface2:' + thMix(so.fond, '#ffffff', .1) + ';--soft:' + thMix(so.fond, '#ffffff', .12) : '') + '}' +
      'html [data-caisse="entrees"]{--on-acc:' + thInk(ge) + '}html [data-caisse="tickets"]{--on-acc:' + thInk(gt) + '}html [data-caisse="boissons"]{--on-acc:' + thInk(gb) + '}';
  }
  /* couleurs fines, mode sombre personnalisé, polices, formes, fond d'écran */
  var sb = t.sombre, F = TH_FONTS[t.police].css, FT = TH_FONTS[t.policeTitres].css, R = document.documentElement;
  if (APP_ID === 'caisse') {
    css += 'html:root{' + (t.fond ? '--ground:' + t.fond + ';' : '') + (t.tuile ? '--surface:' + t.tuile + ';' : '') + '}';
    if (t.barre) css += 'html:root:not([data-theme="dark"]) .header{background:' + t.barre + ';color:' + thInk(t.barre) + '}html:root:not([data-theme="dark"]) .header .sub,html:root:not([data-theme="dark"]) .header small{color:' + thInk(t.barre) + ';opacity:.8}';
    if (sb.couleur || sb.fond) css += 'html:root[data-theme="dark"]{' + (sb.couleur ? '--green:' + sb.couleur + ';--green-d:' + thMix(sb.couleur, '#ffffff', .4) + ';--on-green:' + thInk(sb.couleur) + ';' : '') + (sb.fond ? '--ground:' + sb.fond + ';--surface:' + thMix(sb.fond, '#ffffff', .06) + ';' : '') + '}';
    css += 'body,button,input,select,textarea{font-family:' + F + '}h1,h2,h3,.cat,.prod .m,.tabs button,.mt-l{font-family:' + FT + '}';
    css += '.prod{position:relative;overflow:hidden}.prod.ph{height:178px;padding-top:0}.prod .pph{width:calc(100% + 32px);margin:0 -16px 6px;height:84px;object-fit:cover;display:block}';
    if (!t.logoAccueil) css += '#app>.center>img:first-child{display:none}';
    /* fond de l'écran de vente (zone des articles), choisi à part du fond de la page d'accueil */
    if (t.fondCaisse) css += '.body .catalog{background-image:linear-gradient(rgba(255,255,255,' + (t.voileCaisse / 100) + '),rgba(255,255,255,' + (t.voileCaisse / 100) + ')),url("' + t.fondCaisse + '");background-size:cover;background-position:center}html[data-theme="dark"] .body .catalog{background-image:linear-gradient(rgba(0,0,0,' + (t.voileCaisse / 100) + '),rgba(0,0,0,' + (t.voileCaisse / 100) + ')),url("' + t.fondCaisse + '")}';
    if (t.fondImage) css += '#app>.center{background-image:linear-gradient(rgba(255,255,255,' + (t.voile / 100) + '),rgba(255,255,255,' + (t.voile / 100) + ')),url("' + t.fondImage + '");background-size:cover;background-position:center}html[data-theme="dark"] #app>.center{background-image:linear-gradient(rgba(0,0,0,' + (t.voile / 100) + '),rgba(0,0,0,' + (t.voile / 100) + ')),url("' + t.fondImage + '")}';
  } else if (APP_ID === 'admin') {
    css += 'html:root:not([data-theme="dark"]){' + (t.fond ? '--bg:' + t.fond + ';' : '') + (t.tuile ? '--surface:' + t.tuile + ';' : '') + (t.barre ? '--band:' + t.barre + ';--band-ink:' + thInk(t.barre) + ';--band-muted:' + thMix(thInk(t.barre), t.barre, .35) + ';--band-line:' + thMix(t.barre, thInk(t.barre), .18) + ';' : '') + '}';
    if (sb.couleur || sb.fond) css += 'html:root[data-theme="dark"]{' + (sb.couleur ? '--green:' + sb.couleur + ';--green-d:' + thMix(sb.couleur, '#ffffff', .4) + ';' : '') + (sb.fond ? '--bg:' + sb.fond + ';--surface:' + thMix(sb.fond, '#ffffff', .06) + ';' : '') + '}';
    css += 'html:root{--text:' + F + ';--display:' + FT + '}';
  } else {
    css += 'body,button,input,select,textarea{font-family:' + F + '}h1,h2,h3{font-family:' + FT + '}';
    /* Caisse Soirée (toujours sombre) : fond d'écran sur la page d'accueil, voile sombre */
    if (!t.logoAccueil) css += '.home img.logo{display:none}';
    if (t.fondCaisse) css += '.full[data-caisse] .main{background-image:linear-gradient(rgba(0,0,0,' + (t.voileCaisse / 100) + '),rgba(0,0,0,' + (t.voileCaisse / 100) + ')),url("' + t.fondCaisse + '");background-size:cover;background-position:center}';
    if (t.fondImage) css += '.home{background-image:linear-gradient(rgba(0,0,0,' + (t.voile / 100) + '),rgba(0,0,0,' + (t.voile / 100) + ')),url("' + t.fondImage + '");background-size:cover;background-position:center}';
  }
  css += 'html.th-carre *:not(.cbadge):not(.dot):not(.sw){border-radius:3px!important}' +
    'html.th-pastille :is(button,.btn,.cat,.rchip,.small,.free,.apb,select,input[type=text],input[type=password],input[type=search]){border-radius:999px!important}html.th-pastille :is(.prod,.mtile,.mod,section,.card,.modal){border-radius:24px!important}' +
    'html.th-ombre :is(.prod,.mtile,.mod,section,.cat,.card,.evcard,.modal){box-shadow:0 4px 14px rgba(0,0,0,.10)!important}' + (APP_ID === 'caisse' ? 'html.th-compact body{zoom:.9}' : '');
  ['th-carre', 'th-pastille', 'th-ombre', 'th-compact'].forEach(function (k) { R.classList.remove(k); });
  if (t.forme !== 'arrondi') R.classList.add('th-' + t.forme); if (t.ombre) R.classList.add('th-ombre'); if (t.densite === 'compacte') R.classList.add('th-compact');
  var el = document.getElementById('theme-vars');
  if (!el) { el = document.createElement('style'); el.id = 'theme-vars'; document.head.appendChild(el); }
  el.textContent = css;
  document.title = APP_ID === 'admin' ? 'Admin · ' + t.nom : APP_ID === 'soiree' ? 'Caisse Soirée · ' + t.nom : t.nom;
  /* icône de l'onglet : Admin = logo du client (SuperAdmin) ; Caisse et Caisse Soirée = choix de l'Apparence */
  var ic = themeFavicon(), li = document.querySelector('link[rel="icon"]');
  if (ic) { if (!li) { li = document.createElement('link'); li.rel = 'icon'; document.head.appendChild(li); } if (!li.getAttribute('data-def')) li.setAttribute('data-def', li.getAttribute('href') || ''); li.setAttribute('href', ic); }
  else if (li && li.getAttribute('data-def') != null) li.setAttribute('href', li.getAttribute('data-def'));
  var m = document.querySelector('meta[name="theme-color"]'); if (m) m.setAttribute('content', APP_ID === 'caisse' ? c : thMix(c, '#000000', .78));
}
function themeFavicon() {
  var t = themeGet();
  if (APP_ID === 'admin') return CLIENT.logoClient || '';
  if (t.onglet === 'logo') return t.logo || themeLogo('square');
  if (t.onglet === 'client') return CLIENT.logoClient || '';
  if (t.onglet === 'image') return t.ongletImage || '';
  return '';
}
/* Coordonnées du ticket : recopiées dans l'objet TICKET de la caisse (référence gardée pour les mises à jour) */
var _thTicket = null;
function themeTicket(obj) {
  if (obj) _thTicket = obj; if (!_thTicket) return;
  var tk = themeGet().ticket; Object.keys(tk).forEach(function (k) { _thTicket[k] = tk[k]; });
}
/* Caisses : relire theme.json (comme config.json) ; onChange appelé si la version a changé */
function themeCheck(onChange) {
  if (APP_ID === 'admin' || navigator.onLine === false) return;
  fetch('theme.json?t=' + Date.now(), { cache: 'no-store' })
    .then(function (r) { if (r.status === 404) return null; if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
    .then(function (j) {
      var cur = themeCopy();
      if (!j || j.format !== THEME_FMT) { if (!j && cur.version) { themeSaveCopy({}); themeApply(); themeTicket(); if (onChange) onChange(); } return; }
      if (+j.version === cur.version) return;
      themeSaveCopy({ t: j.apparence || {}, version: +j.version }); themeApply(); themeTicket(); if (onChange) onChange();
    }).catch(function () {});
}
try { themeApply(); } catch (e) {}

/* Code de la remise ticket : empreinte SHA-256 de 'caisse-remise:<code>' (jamais le code), publiée dans config.json */
var REMISE_SHA_DEFAUT = '45edae630ded19020597081f0c2a8bce98de6ebf1f6f32422ec4ee761ac944bb'; // 1234
function remiseCodeSha() { return featCfg().remiseCodeSha || REMISE_SHA_DEFAUT; }

var STORE_KEY = KP + 'soiree'; // propre à cette application (même compte GitHub = même mémoire navigateur)
(function () {
'use strict';
var LOGO_FULL = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI5MDAiIGhlaWdodD0iMjIwIiB2aWV3Qm94PSIwIDAgOTAwIDIyMCI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNDAsMTApIHNjYWxlKDIpIj48ZyBmaWxsPSJub25lIiBzdHJva2U9IiM2RkE4REMiIHN0cm9rZS13aWR0aD0iNiIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIj48cmVjdCB4PSIxNCIgeT0iNDAiIHdpZHRoPSI3MiIgaGVpZ2h0PSI0NCIgcng9IjgiLz48cGF0aCBkPSJNMjYgNDBWMjJoNDh2MTgiLz48cGF0aCBkPSJNMzQgMzBoMzIiLz48cGF0aCBkPSJNMjggNThoMTJNNDggNThoMTJNMjggNzBoMTJNNDggNzBoMTIiLz48cGF0aCBkPSJNNjggNThoNnYxMmgtNnoiLz48L2c+PC9nPjx0ZXh0IHg9IjI3MCIgeT0iMTI4IiBmb250LWZhbWlseT0iQXJpYWwsSGVsdmV0aWNhLHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iODQiIGZvbnQtd2VpZ2h0PSI3MDAiIGZpbGw9IiNFRUYyRjciPlNvaXLDqWU8L3RleHQ+PHRleHQgeD0iMjc0IiB5PSIxNzgiIGZvbnQtZmFtaWx5PSJBcmlhbCxIZWx2ZXRpY2Esc2Fucy1zZXJpZiIgZm9udC1zaXplPSIzNCIgZmlsbD0iI0E2QjBCRCI+RW50csOpZXMgwrcgY2FzZXMgwrcgYm9pc3NvbnM8L3RleHQ+PC9zdmc+';
var LOGO_S = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAiIGhlaWdodD0iMTAwIiB2aWV3Qm94PSIwIDAgMTAwIDEwMCI+PHJlY3Qgd2lkdGg9IjEwMCIgaGVpZ2h0PSIxMDAiIHJ4PSIyMCIgZmlsbD0iIzFBMjMzMCIvPjxnIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzZGQThEQyIgc3Ryb2tlLXdpZHRoPSI2IiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBzdHJva2UtbGluZWNhcD0icm91bmQiPjxyZWN0IHg9IjE0IiB5PSI0MCIgd2lkdGg9IjcyIiBoZWlnaHQ9IjQ0IiByeD0iOCIvPjxwYXRoIGQ9Ik0yNiA0MFYyMmg0OHYxOCIvPjxwYXRoIGQ9Ik0zNCAzMGgzMiIvPjxwYXRoIGQ9Ik0yOCA1OGgxMk00OCA1OGgxMk0yOCA3MGgxMk00OCA3MGgxMiIvPjxwYXRoIGQ9Ik02OCA1OGg2djEyaC02eiIvPjwvZz48L3N2Zz4=';
/* Catalogue intégré : utilisé tant que catalogue.json n'a pas pu être chargé (premier lancement sans réseau, aperçu). */
var DEFAULT_CAT = JSON.parse(JSON.stringify(SOIREE_CAT_VIDE)); // catalogue de secours : vente bloquée tant que le catalogue publié n'est pas chargé

var APP_VERSION = 'v30'; // = numéro du cache dans sw.js
var CAT_KEY = STORE_KEY + '-catalogue';
var DEV_KEY = STORE_KEY + '-appareil';
var FORMAT_CAT = 'chlorophylle-caisse/catalogue';
var FORMAT_SOIREE = 'chlorophylle-caisse/soiree';
var CAISSES = {
  entrees: { nom: 'Entrées', lettre: 'E', desc: 'Entrées à 15 €, tables VIP et scan des préventes' },
  tickets: { nom: 'Tickets', lettre: 'T', desc: 'Cartes de 18 cases, vente à la case ou selon un budget' },
  boissons: { nom: 'Boissons', lettre: 'B', desc: 'Encodage des commandes : nombre de cases à barrer' }
};
var BILLS = [5, 10, 20, 50, 100];

/* ---------- Outils ---------- */
function pad(n) { return (n < 10 ? '0' : '') + n; }
function r2(n) { return Math.round(n * 100) / 100; }
function money(n) { n = r2(n); return (n % 1 ? n.toFixed(2).replace('.', ',') : String(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' €'; }
function num(v) { var x = parseFloat(String(v || '').replace(',', '.')); return isNaN(x) ? 0 : x; }
function isoDate(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
function isoLocal(d) { var o = -d.getTimezoneOffset(), sg = o >= 0 ? '+' : '-'; o = Math.abs(o); return isoDate(d) + 'T' + pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds()) + sg + pad(Math.floor(o / 60)) + ':' + pad(o % 60); }
function frDate(iso) { var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso || ''); return m ? m[3] + '/' + m[2] + '/' + m[1] : iso; }
function esc(t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function slug(t) { return String(t || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
function plural(n, s, p) { return n + ' ' + (Math.abs(n) > 1 ? (p || s + 's') : s); }
/* Une soirée va de midi à midi : une vente à 2 h du matin compte pour la soirée de la veille. */
function nightOf(d) { return isoDate(new Date((d || new Date()).getTime() - 12 * 3600 * 1000)); }
function tonight() { return nightOf(new Date()); }
function hhmm(iso) { return String(iso || '').slice(11, 16); }

/* ---------- Catalogue ---------- */
function normalizeCatalogue(c) {
  if (!c || typeof c !== 'object') throw new Error('Le fichier ne contient pas un catalogue.');
  if (c.format && c.format !== FORMAT_CAT) throw new Error('Ce fichier n’est pas un catalogue de cette caisse (format « ' + c.format + ' »).');
  if (!Array.isArray(c.entrees) || !Array.isArray(c.boissons) || !c.tickets) throw new Error('Il manque les entrées, les tickets ou les boissons.');
  var ids = {};
  function byOrder(a, b) { return (a.ordre || 0) - (b.ordre || 0); }
  function active(x) { return x && x.actif !== false; }
  function useId(id, what) { if (!id) throw new Error(what + ' sans identifiant.'); if (ids[id]) throw new Error('Identifiant en double : ' + id); ids[id] = 1; return String(id); }
  var entrees = c.entrees.filter(active).slice().sort(byOrder).map(function (e) {
    if (!e.libelle || typeof e.prix !== 'number' || e.prix < 0) throw new Error('Entrée invalide : ' + (e.libelle || e.id || '?'));
    /* compte : 'personne' (entrée) ou 'table' (table VIP) ; à défaut, déduit de l'identifiant / du libellé */
    var compte = e.compte === 'table' || e.compte === 'personne' ? e.compte : (/vip|table/i.test(String(e.id) + ' ' + e.libelle) ? 'table' : 'personne');
    return { id: useId(e.id, 'Une entrée'), libelle: String(e.libelle), prix: e.prix, compte: compte };
  });
  var t = c.tickets, jm = t.mode === 'jetons', pc = Number(t.prixCase), cpc = Number(t.casesParCarte), jets = [];
  if (jm) {
    jets = (Array.isArray(t.jetons) ? t.jetons : []).filter(active).slice().sort(byOrder).map(function (j) {
      if (!j.id || !j.libelle || !(+j.prix > 0)) throw new Error('Jeton invalide : ' + (j.libelle || j.id || '?'));
      return { id: String(j.id), libelle: String(j.libelle), prix: +j.prix, couleur: /^#[0-9a-f]{6}$/i.test(j.couleur || '') ? j.couleur : '#E0B262' };
    });
    if (!jets.length) throw new Error('Aucun jeton actif.');
    if (!(pc > 0)) pc = 0; if (!(cpc > 0) || cpc % 1) cpc = 1;
  } else if (!(pc > 0) || !(cpc > 0) || cpc % 1) throw new Error('Tickets : prix de la case ou nombre de cases par carte invalide.');
  var cats = c.boissons.filter(active).slice().sort(byOrder).map(function (k) {
    if (!k.id || !k.nom || !Array.isArray(k.produits)) throw new Error('Catégorie de boissons incomplète : ' + (k.nom || k.id || '?'));
    var prods = k.produits.filter(active).slice().sort(byOrder).map(function (p) {
      if (!p.libelle) throw new Error('Boisson sans libellé dans « ' + k.nom + ' ».');
      if (jm) {
        var pj = {}; Object.keys(p.jetons || {}).forEach(function (k) { var n = Math.round(+p.jetons[k] || 0); if (n > 0 && jets.some(function (j) { return j.id === k; })) pj[k] = n; });
        if (!Object.keys(pj).length) throw new Error('Prix en jetons manquant pour « ' + p.libelle + ' ».');
        return { id: useId(p.id, 'Une boisson'), libelle: String(p.libelle), format: p.format === 'bouteille' ? 'bouteille' : 'verre', cases: 0, jetons: pj };
      }
      if (typeof p.cases !== 'number' || p.cases <= 0 || p.cases % 1) throw new Error('Nombre de cases invalide pour « ' + p.libelle + ' ».');
      return { id: useId(p.id, 'Une boisson'), libelle: String(p.libelle), format: p.format === 'bouteille' ? 'bouteille' : 'verre', cases: p.cases };
    });
    return { id: String(k.id), nom: String(k.nom), produits: prods };
  }).filter(function (k) { return k.produits.length; });
  if (!entrees.length) throw new Error('Aucune entrée active.');
  if (!cats.length) throw new Error('Aucune boisson active.');
  var modele = null;
  var pv = c.prevente || DEFAULT_CAT.prevente; // ancien catalogue sans modèle : modèle intégré
  if (pv && pv.modele) { try { new RegExp(pv.modele); modele = String(pv.modele); } catch (e) { throw new Error('Modèle des QR de prévente invalide.'); } }
  return { version: Number(c.version) || 0, date: String(c.date || ''), soiree: String(c.soiree || 'Soirée'), integre: !!c.integre, modeleQR: modele,
    entrees: entrees, tickets: { prixCase: pc, casesParCarte: cpc, mode: jm ? 'jetons' : 'cases' }, jetons: jets, boissons: cats };
}
var CATALOGUE;
try { CATALOGUE = normalizeCatalogue(JSON.parse(localStorage.getItem(CAT_KEY))); } catch (e) { CATALOGUE = null; }
if (!CATALOGUE) { var dc = JSON.parse(JSON.stringify(DEFAULT_CAT)); dc.integre = true; CATALOGUE = normalizeCatalogue(dc); }
function catalogueLabel(c) { return (c.integre ? 'Catalogue intégré v' : 'Catalogue v') + c.version + (c.date ? ' du ' + frDate(c.date) : ''); }
function PC() { return CATALOGUE.tickets.prixCase; }
function CPC() { return CATALOGUE.tickets.casesParCarte; }
function drinkById(id) { var r = null; CATALOGUE.boissons.forEach(function (k) { k.produits.forEach(function (p) { if (p.id === id) r = { p: p, k: k }; }); }); return r; }

/* ---------- Appareil ---------- */
var DEV = {};
try { DEV = JSON.parse(localStorage.getItem(DEV_KEY)) || {}; } catch (e) { DEV = {}; }
if (!DEV.id) { DEV.id = Math.random().toString(36).slice(2, 6); try { localStorage.setItem(DEV_KEY, JSON.stringify(DEV)); } catch (e) {} }
function devName() { return DEV.nom || 'Appareil ' + DEV.id; }

/* ---------- État ---------- */
var S = {
  screen: 'home', caisse: 'entrees', tab: 'caisse', menu: false, modal: null, toast: '', cartOpen: false,
  cartE: [], tk: { cases: 0, budget: null }, kpMode: 'cases', kpVal: '', cartB: [], bcat: CATALOGUE.boissons[0].id,
  payMode: 'cash', received: '', mix: '',
  nights: {}, exported: {}, histNight: null, bilanNight: null, imports: {}, importFiles: [],
  scan: null, scanCode: '', usedPct: 0, confirmDel: null
};
try {
  var saved = JSON.parse(localStorage.getItem(STORE_KEY) || 'null');
  if (saved) { S.nights = saved.nights || {}; S.exported = saved.exported || {}; if (saved.caisse && CAISSES[saved.caisse]) S.caisse = saved.caisse; }
} catch (e) {}
var STORAGE_LIMIT = 5000000;
function storageUsed() { var n = 0; try { for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); n += k.length + (localStorage.getItem(k) || '').length; } } catch (e) {} return n; }
function storageMo(n) { return (n / 1000000).toFixed(1).replace('.', ',') + ' Mo'; }
function refreshUsage() { S.usedPct = Math.round(storageUsed() * 100 / STORAGE_LIMIT); }
function persist(noSync) {
  try { localStorage.setItem(STORE_KEY, JSON.stringify({ nights: S.nights, exported: S.exported, caisse: S.caisse })); refreshUsage();
    if (!noSync && typeof AUTO !== 'undefined' && AUTO) autoSchedule(AUTO_DELAI); // modification : envoi automatique un peu plus tard
    return true; }
  catch (e) { S.modal = 'storage'; S.menu = false; refreshUsage(); return false; }
}
refreshUsage();

function recs(night) { return S.nights[night || tonight()] || []; }
function valid(list) { return (list || []).filter(function (v) { return !v.annulation; }); }
function nextId(caisse, night, lettre) {
  var list = recs(night), n = list.filter(function (r) { return r.id.charAt(0) === lettre; }).length + 1;
  return lettre + '-' + DEV.id + '-' + night.replace(/-/g, '') + '-' + ('000' + n).slice(-4);
}
function addRecord(r) {
  var night = tonight(), list = S.nights[night] || (S.nights[night] = []);
  r.horodatage = isoLocal(new Date()); r.soiree = night; r.appareil = { id: DEV.id, nom: devName() };
  list.push(r); delete S.exported[night];
  return persist();
}

/* ---------- Totaux ---------- */
/* Remise en euros sur une ligne du panier Entrées (v27) : jamais plus que le montant de la ligne */
function remiseE(l) { return Math.min(Math.max(0, l.remise || 0), r2(l.prix * l.qty)); }
function lineTotE(l) { return r2(l.prix * l.qty - remiseE(l)); }
function cartETotal() { return r2(S.cartE.reduce(function (a, l) { return a + lineTotE(l); }, 0)); }
function cartBCases() { return S.cartB.reduce(function (a, l) { return a + l.cases * l.qty; }, 0); }
function payTotal() { return S.caisse === 'entrees' ? cartETotal() : JET() ? jtTotal() : S.tk.cases * PC(); }
function tkText(n) {
  var c = Math.floor(n / CPC()), r = n % CPC();
  if (!n) return 'aucune case';
  return (c ? plural(c, 'carte') : '') + (c && r ? ' + ' : '') + (r ? plural(r, 'case') : '');
}

/* ---------- Résumé d'une soirée (utilisé par le bilan et l'export) ---------- */
/* Ligne d'entrée = table VIP (compte à part) ou personne (compte dans les entrées) */
function isTableLine(l) {
  var e = CATALOGUE.entrees.filter(function (x) { return x.id === l.produitId; })[0];
  if (e) return e.compte === 'table';
  return /vip|table/i.test(String(l.produitId) + ' ' + l.libelle);
}
/* Nombre d'entrées liées à une prévente (un QR peut valoir plusieurs entrées, v24) */
function nbQ(r) {
  if (r.qr) return (r.lignes || []).reduce(function (a, l) { return a + (l.produitId === PQR_ID ? l.quantite : 0); }, 0);
  return r.personnes > 0 ? r.personnes : 1;
}
/* v25 : les préventes scannées sont des ventes d'entrée à 0 € sur un produit propre « Prévente QR code » (hors tuiles) */
var PQR_ID = 'prevente-qr';
function pqrLibelle() { var e = CATALOGUE.entrees.filter(function (x) { return x.id === PQR_ID; })[0]; return e ? e.libelle : 'Prévente QR code'; }
function isQ(r) { return r.type === 'prevente' || r.qr === true; }
function summarize(list) {
  var R = { recette: 0, cash: 0, bancontact: 0, entrees: { recette: 0, ventes: 0, produits: {}, personnes: 0, invites: 0, tables: 0, tablesInvitees: 0, preventes: 0, forcees: 0, anomalies: { doublon: 0, format: 0, inconnu: 0 } },
    tickets: { recette: 0, ventes: 0, cases: 0, cartes: 0, casesSeules: 0 }, jetons: { vendus: {}, recus: {} }, boissons: { commandes: 0, cases: 0, produits: {}, categories: {} }, heures: {}, appareils: {} };
  function hour(r, key, n) { var h = parseInt(hhmm(r.horodatage), 10); if (isNaN(h)) return; var b = R.heures[h] || (R.heures[h] = { entrees: 0, commandes: 0 }); b[key] += n; }
  valid(list).forEach(function (r) {
    if (r.appareil) R.appareils[r.appareil.id] = r.appareil.nom;
    if (r.paiement) { R.recette += r.total; R.cash += r.paiement.cash; R.bancontact += r.paiement.bancontact; }
    if (r.type === 'prevente') { R.entrees.preventes += nbQ(r); if (r.sansQR) R.entrees.sansQR = (R.entrees.sansQR || 0) + 1; if (r.forcee) { R.entrees.forcees++; R.entrees.anomalies[r.anomalie || 'doublon']++; } hour(r, 'entrees', nbQ(r)); }
    else if (r.type === 'entree') {
      if (r.qr) { if (r.forcee) { R.entrees.forcees++; R.entrees.anomalies[r.anomalie || 'format'] = (R.entrees.anomalies[r.anomalie || 'format'] || 0) + 1; } } else R.entrees.ventes++;
      R.entrees.recette += r.total; (r.lignes || []).forEach(function (l) { if (l.remise) R.entrees.remises = r2((R.entrees.remises || 0) + l.remise); });
      r.lignes.forEach(function (l) {
        var p = R.entrees.produits[l.produitId] || (R.entrees.produits[l.produitId] = { libelle: l.libelle, quantite: 0, total: 0 });
        p.quantite += l.quantite; p.total += l.total;
        if (l.produitId === PQR_ID) { R.entrees.preventes += l.quantite; hour(r, 'entrees', l.quantite); }
        else if (isTableLine(l)) { R.entrees.tables += l.quantite; if (!l.prixUnitaire) R.entrees.tablesInvitees += l.quantite; }
        else { R.entrees.personnes += l.quantite; if (!l.prixUnitaire) R.entrees.invites += l.quantite; hour(r, 'entrees', l.quantite); }
      });
    } else if (r.type === 'jetons') {
      R.tickets.ventes++; R.tickets.recette += r.total; R.jetons.vendus = jtAdd(R.jetons.vendus, r.jetons);
    } else if (r.type === 'ticket') {
      R.tickets.ventes++; R.tickets.recette += r.total; R.tickets.cases += r.cases; R.tickets.cartes += r.cartes; R.tickets.casesSeules += r.casesSeules;
    } else if (r.type === 'commande') {
      R.boissons.commandes++; R.boissons.cases += r.totalCases; hour(r, 'commandes', 1); if (r.totalJetons) R.jetons.recus = jtAdd(R.jetons.recus, r.totalJetons);
      r.lignes.forEach(function (l) {
        var p = R.boissons.produits[l.produitId] || (R.boissons.produits[l.produitId] = { libelle: l.libelle, categorie: l.categorie, format: l.format, quantite: 0, cases: 0 });
        p.quantite += l.quantite; p.cases += l.totalCases; p.jt = (p.jt || 0) + jtCount(l.totalJetons); p.val = r2((p.val || 0) + jtValue(l.totalJetons));
        var k = R.boissons.categories[l.categorie] || (R.boissons.categories[l.categorie] = { quantite: 0, cases: 0 });
        k.quantite += l.quantite; k.cases += l.totalCases; k.jt = (k.jt || 0) + jtCount(l.totalJetons); k.val = r2((k.val || 0) + jtValue(l.totalJetons));
      });
    }
  });
  ['recette', 'cash', 'bancontact'].forEach(function (k) { R[k] = r2(R[k]); });
  return R;
}
function nightFile(night) {
  var all = recs(night);
  return { format: FORMAT_SOIREE, formatVersion: 1, soiree: night, evenement: CATALOGUE.soiree,
    appareil: { id: DEV.id, nom: devName() }, catalogueVersion: CATALOGUE.version, prixCase: PC(), casesParCarte: CPC(), modeTickets: JET() ? 'jetons' : 'cases', jetons: JET() ? JETS() : [],
    miseAJour: isoLocal(new Date()), nombreEnregistrements: all.length, nombreAnnulations: all.length - valid(all).length,
    resume: summarize(all), enregistrements: all };
}
function fileName(night) { return 'soiree_' + night + '_' + (slug(devName()) || DEV.id) + '.json'; }

var toastTimer;
function toast(t, ms) { S.toast = t; clearTimeout(toastTimer); toastTimer = setTimeout(function () { S.toast = ''; render(); }, ms || 3500); }

/* ---------- Son et vibration (scan) ---------- */
var AC = null;
function beep(ok) {
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    var o = AC.createOscillator(), g = AC.createGain(); o.connect(g); g.connect(AC.destination);
    o.frequency.value = ok ? 1320 : 220; o.type = ok ? 'sine' : 'square'; g.gain.value = .18;
    o.start(); o.stop(AC.currentTime + (ok ? .15 : .5));
  } catch (e) {}
  try { navigator.vibrate && navigator.vibrate(ok ? 80 : [200, 100, 200]); } catch (e) {}
}

/* ---------- Caméra / QR des préventes ---------- */
var CAM = { stream: null, det: null, timer: null, ignore: null, ignoreUntil: 0 };
var VIDEO = document.getElementById('cam'), CAMHOLD = document.getElementById('camhold');
function camStart() {
  S.scan.cam = 'starting';
  if (!('BarcodeDetector' in window)) { S.scan.cam = 'nodet'; render(); return; }
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { S.scan.cam = 'denied'; render(); return; }
  navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: false }).then(function (st) {
    if (S.modal !== 'scan') { st.getTracks().forEach(function (t) { t.stop(); }); return; }
    CAM.stream = st; VIDEO.srcObject = st; VIDEO.play().catch(function () {});
    try { CAM.det = new BarcodeDetector({ formats: ['qr_code'] }); } catch (e) { S.scan.cam = 'nodet'; render(); return; }
    S.scan.cam = 'on'; render(); camLoop();
  }).catch(function () { S.scan.cam = 'denied'; render(); });
}
function camLoop() {
  clearTimeout(CAM.timer);
  if (!CAM.stream) return;
  if (S.scan && S.scan.state === 'live' && VIDEO.readyState >= 2) {
    CAM.det.detect(VIDEO).then(function (codes) {
      if (codes && codes.length && S.scan && S.scan.state === 'live') onCode(codes[0].rawValue);
    }).catch(function () {}).then(function () { CAM.timer = setTimeout(camLoop, 180); });
  } else CAM.timer = setTimeout(camLoop, 180);
}
function camStop() {
  clearTimeout(CAM.timer);
  if (CAM.stream) CAM.stream.getTracks().forEach(function (t) { t.stop(); });
  CAM.stream = null; VIDEO.srcObject = null;
}
function findPrevente(code) {
  var hit = null;
  Object.keys(S.nights).forEach(function (n) { valid(S.nights[n]).forEach(function (r) { if (r.type === 'prevente' && r.code === code && (!hit || r.horodatage > hit.horodatage)) hit = r; }); });
  return hit;
}
/* Lecture d'un QR (ou d'un code saisi) :
   1. format : le QR doit suivre le modèle officiel du catalogue (prevente.modele) ; on n'en garde que le code du billet ;
   2. doublon : déjà scanné sur cet appareil ;
   3. liste : si la liste des billets vendus est chargée, le code doit y figurer. */
function parseQR(raw, manual) {
  var txt = String(raw || '').trim(), m;
  if (!txt) return null;
  if (/^[0-9a-f]{32}$/i.test(txt)) return { code: txt.toLowerCase(), ok: true };          // code seul (saisie ou QR simplifié)
  if (CATALOGUE.modeleQR) {
    m = new RegExp(CATALOGUE.modeleQR).exec(txt);
    if (m) return { code: (m[1] || txt).toLowerCase(), ok: true };
    return { code: txt, ok: false };
  }
  return { code: txt, ok: true };                                                         // pas de modèle : tout est accepté
}
function onCode(raw, manual) {
  var q = parseQR(raw, manual);
  if (!q) return;
  if (!manual && (q.code === CAM.ignore || raw === CAM.ignore) && Date.now() < CAM.ignoreUntil) return; // le même QR est encore devant la caméra
  S.scan.code = q.code; S.scan.raw = String(raw).trim(); S.scan.prev = null;
  if (!q.ok) { S.scan.state = 'format'; beep(false); render(); return; }
  /* v24 : pas de contrôle de doublon (un même QR peut être lu plusieurs fois) */
  if (PLIST.codes && !PLIST.set[q.code]) { S.scan.state = 'inconnu'; beep(false); render(); return; }
  var b = PLIST.billets && PLIST.billets[q.code];
  S.scan.billet = b || null;
  if (b && b.s && b.s !== tonight()) { S.scan.state = 'date'; beep(false); render(); return; }
  if (b && !b.p) { S.scan.state = 'nonpaye'; beep(false); render(); return; }
  askCount(q.code, null);
}
/* QR accepté : on demande le nombre d'entrées liées au QR avant d'enregistrer */
function askCount(code, anomalie) {
  var b = PLIST.billets && PLIST.billets[code], deja = dejaValide(code);
  S.scan.state = 'count'; S.scan.code = code; S.scan.anomalie = anomalie; S.scanCode = '';
  S.scan.billet = b || null; S.scan.deja = deja;
  /* nombre proposé : entrées du billet (prix ÷ 12) moins celles déjà validées ce soir pour ce QR ; 1 sans liste */
  /* v28-v29 : jamais plus d'entrées que le billet n'en compte, et jamais plus de MAX_QR par QR code */
  S.scan.max = Math.min(MAX_QR, b && b.n ? b.n : MAX_QR);
  S.scan.n = b && b.n ? Math.min(S.scan.max, Math.max(1, b.n - deja.n)) : 1;
  CAM.ignore = code; CAM.ignoreUntil = Date.now() + 8000;
  beep(true); render();
}
/* Entrées déjà validées ce soir pour ce QR (information, ne bloque pas) */
var MAX_QR = 9; // nombre maximum d'entrées pour un QR code (v29)
function dejaValide(code) {
  var d = { n: 0, h: null };
  valid(recs(tonight())).forEach(function (r) { if (isQ(r) && r.code === code) { d.n += nbQ(r); if (!d.h || r.horodatage > d.h) d.h = r.horodatage; } });
  return d;
}
function recordPrevente(code, anomalie, n) {
  n = Math.max(1, Math.min(S.scan && S.scan.max || MAX_QR, Math.round(n || 1)));
  var forcee = !!anomalie, night = tonight(), r = { id: nextId('entrees', night, 'E'), caisse: 'entrees', type: 'entree', qr: true, code: code,
    lignes: [{ produitId: PQR_ID, libelle: pqrLibelle(), prixUnitaire: 0, quantite: n, total: 0 }], total: 0, paiement: { mode: 'gratuit', cash: 0, bancontact: 0 } };
  r.controle = PLIST.codes ? 'liste' : CATALOGUE.modeleQR ? 'format' : 'aucun';
  if (forcee) { r.forcee = true; r.anomalie = anomalie; }
  var bl = PLIST.billets && PLIST.billets[code]; if (bl) r.billet = { entrees: bl.n, soiree: bl.s, paye: bl.p };
  var ok = addRecord(r);
  CAM.ignore = code; CAM.ignoreUntil = Date.now() + 8000;
  if (!ok) { S.scan = null; camStop(); S.storageMsg = 'Prévente NON enregistrée dans l’appareil'; return; }
  S.scan.state = 'ok'; S.scan.code = code; S.scan.forcee = forcee; S.scan.controle = r.controle; S.scan.prev = null; S.scanCode = ''; S.scan.n = n;
  render();
  var at = r.id;
  // reste affiché jusqu'au bouton « Scanner le suivant » (plus de retour automatique)
  S.scan.lastId = at;
}

/* ---------- Actions ---------- */
/* TEST UNIQUEMENT : bouton du menu qui efface les préventes scannées pour enchaîner les essais. Mettre false avant la soirée. */
var TEST_EFFACER_PREVENTES = true;
function countQ() { var n = 0; Object.keys(S.nights).forEach(function (d) { (S.nights[d] || []).forEach(function (r) { if (isQ(r)) n++; }); }); return n; }
var A = {
  profilChange: function () { S.menu = false; profilChange(); },
  catRetry: function () { loadSiteCatalogue(true); },
  open: function (c) { if (!FEAT(c)) { toast('Partie désactivée pour ce profil'); return; } if (catBlocked()) { toast('Vente bloquée : catalogue de la soirée pas encore chargé'); loadSiteCatalogue(false); return; } S.caisse = c; S.screen = 'pos'; S.tab = 'caisse'; S.menu = false; S.cartOpen = false; persist(); },
  caisse: function (c) { S.caisse = c; S.tab = S.tab === 'hist' ? 'hist' : 'caisse'; S.cartOpen = false; S.menu = false; S.histNight = null; persist(); },
  goHome: function () { S.screen = 'home'; S.menu = false; if (S.siteUpdate && !S.modal) { S.importing = S.siteUpdate; S.modal = 'import'; } },
  tab: function (t) { S.tab = t; S.menu = false; S.cartOpen = false; S.histNight = null; },
  noQr: function () { S.menu = false; S.modal = 'noqr'; S.nqN = 1; },
  nqInc: function () { S.nqN = Math.min(50, (S.nqN || 1) + 1); },
  nqDec: function () { S.nqN = Math.max(1, (S.nqN || 1) - 1); },
  nqSave: function () {
    var n = S.nqN || 1, night = tonight(), ok = true;
    for (var i = 0; i < n && ok; i++) {
      // une entrée par personne (comme un scan), même référence ; code vide : jamais pris pour un doublon de QR
      ok = addRecord({ id: nextId('entrees', night, 'Q'), caisse: 'entrees', type: 'prevente', code: '', sansQR: true, controle: 'justificatif' });
    }
    S.modal = null;
    if (ok) toast(plural(n, 'entrée') + ' prévente sans QR enregistrée' + (n > 1 ? 's' : ''), 4000);
    else S.storageMsg = 'Prévente NON enregistrée dans l\u2019appareil';
  },
  qlist: function () { S.menu = false; S.modal = 'qlist'; S.qSearch = ''; },
  testDelQ: function () { S.menu = false; S.modal = 'testDelQ'; },
  testDelQGo: function () {
    var n = countQ();
    Object.keys(S.nights).forEach(function (d) {
      var before = S.nights[d].length;
      S.nights[d] = S.nights[d].filter(function (r) { return !isQ(r); });
      if (S.nights[d].length !== before) delete S.exported[d];
      if (!S.nights[d].length) delete S.nights[d];
    });
    CAM.ignore = null; S.modal = null;
    if (persist()) toast(plural(n, 'prévente') + ' effacée' + (n > 1 ? 's' : '') + ' (test)');
  },
  bilan: function () { if (S.screen !== 'bilan') S.prevScreen = S.screen; S.screen = 'bilan'; S.menu = false; S.bilanNight = null; },
  bilanBack: function () { S.screen = S.prevScreen === 'pos' ? 'pos' : 'home'; },
  bilanNight: function (n) { S.bilanNight = n; },
  fullscreen: function () { var el = document.documentElement; (el.requestFullscreen || el.webkitRequestFullscreen || function () {}).call(el); },
  toggleMenu: function () { S.menu = !S.menu; },
  openCart: function () { S.cartOpen = true; S.menu = false; },
  closeCart: function () { S.cartOpen = false; },
  close: function () { if (S.modal === 'scan') camStop(); S.modal = S.modal === 'ghcfg' && S.ghBack ? S.ghBack : null; S.ghBack = null; S.ghPending = null; S.scan = null; S.storageMsg = ''; },
  // Entrées
  addE: function (id) {
    var e = CATALOGUE.entrees.filter(function (x) { return x.id === id; })[0]; if (!e) return;
    var l = S.cartE.filter(function (x) { return x.id === id && x.prix === e.prix; })[0];
    if (l) l.qty++; else S.cartE.push({ id: e.id, libelle: e.libelle, prix: e.prix, qty: 1 });
  },
  incE: function (i) { S.cartE[+i].qty++; },
  decE: function (i) { i = +i; if (--S.cartE[i].qty <= 0) S.cartE.splice(i, 1); else if (S.cartE[i].remise) S.cartE[i].remise = remiseE(S.cartE[i]); },
  remE: function (i) { var l = S.cartE[+i]; if (!l || !(l.prix > 0)) return; S.remI = +i; S.remVal = l.remise ? String(l.remise).replace('.', ',') : ''; S.modal = 'remise'; },
  remSet: function (v) { S.remVal = String(v); },
  remOk: function () { var l = S.cartE[S.remI]; if (l) { var v = r2(num(S.remVal)); l.remise = v > 0 ? Math.min(v, r2(l.prix * l.qty)) : 0; if (!l.remise) delete l.remise; } S.modal = null; },
  remDel: function () { var l = S.cartE[S.remI]; if (l) delete l.remise; S.modal = null; },
  clearE: function () { S.cartE = []; },
  scan: function () { S.menu = false; S.modal = 'scan'; S.scan = { state: 'live', cam: 'starting' }; S.scanCode = ''; camStart(); },
  scanManual: function () { if (S.scanCode.trim()) onCode(S.scanCode, true); },
  scanNext: function () { S.scan.state = 'live'; S.scanCode = ''; },
  scanRefuse: function () { CAM.ignore = S.scan.code; CAM.ignoreUntil = Date.now() + 8000; S.scan.state = 'live'; S.scanCode = ''; },
  scanForce: function () { var st = S.scan.state; askCount(st === 'format' ? S.scan.raw.slice(0, 300) : S.scan.code, st === 'dup' ? 'doublon' : st); },
  scanN: function (v) { S.scan.n = Math.max(1, Math.min(S.scan.max || MAX_QR, (S.scan.n || 1) + Number(v))); },
  scanSetN: function (v) { S.scan.n = Math.max(1, Math.min(S.scan.max || MAX_QR, Number(v))); },
  scanOk: function () { recordPrevente(S.scan.code, S.scan.anomalie, S.scan.n); },
  // Tickets
  tkAdd: function (n) { S.tk.cases = Math.max(0, Math.min(9999, S.tk.cases + (+n))); S.tk.budget = null; },
  tkClear: function () { S.tk = { cases: 0, budget: null }; S.kpVal = ''; },
  kpMode: function (m) { S.kpMode = m; S.kpVal = ''; },
  kp: function (d) { if (S.kpVal.length < 5) S.kpVal = (S.kpVal === '0' ? '' : S.kpVal) + d; },
  kpBack: function () { S.kpVal = S.kpVal.slice(0, -1); },
  kpApply: function () {
    var v = parseInt(S.kpVal, 10) || 0; if (!v) return;
    if (S.kpMode === 'cases') S.tk = { cases: Math.min(9999, v), budget: null };
    else S.tk = { cases: Math.floor(v / PC()), budget: v };
    S.kpVal = '';
  },
  budget: function (v) { v = +v; S.tk = { cases: Math.floor(v / PC()), budget: v }; S.kpMode = 'budget'; S.kpVal = ''; },
  // Boissons
  bcat: function (id) { S.bcat = id; },
  addB: function (id) {
    var d = drinkById(id); if (!d) return;
    var l = S.cartB.filter(function (x) { return x.id === id && x.cases === d.p.cases; })[0];
    if (l) l.qty++; else S.cartB.push({ id: id, libelle: d.p.libelle, format: d.p.format, categorie: d.k.nom, cases: d.p.cases, jetons: d.p.jetons || null, qty: 1 });
  },
  incB: function (i) { S.cartB[+i].qty++; },
  decB: function (i) { i = +i; if (--S.cartB[i].qty <= 0) S.cartB.splice(i, 1); },
  clearB: function () { S.cartB = []; },
  saveB: function () {
    if (!S.cartB.length) return;
    var night = tonight(), tot = cartBCases();
    var r = { id: nextId('boissons', night, 'B'), caisse: 'boissons', type: 'commande',
      lignes: S.cartB.map(function (l) { return { produitId: l.id, categorie: l.categorie, libelle: l.libelle, format: l.format, cases: l.cases, quantite: l.qty, totalCases: l.cases * l.qty }; }),
      totalCases: tot, valeur: r2(tot * PC()) };
    if (JET()) { r.lignes.forEach(function (l, i) { var c = S.cartB[i]; l.cases = 0; l.totalCases = 0; l.jetons = c.jetons || {}; l.totalJetons = jtAdd({}, c.jetons || {}, c.qty); }); r.totalCases = 0; r.totalJetons = cartBJetons(); r.valeur = jtValue(r.totalJetons); }
    S.cartB = []; S.cartOpen = false;
    if (addRecord(r)) { S.modal = 'okB'; S.okCases = tot; S.okLines = r.lignes; S.okJetons = r.totalJetons || null; soPrintAuto(r); } // reste affiché jusqu'à « OK »
    else S.storageMsg = 'Commande NON enregistrée dans l’appareil';
  },
  // Encaissement
  openPay: function () {
    if (S.caisse === 'entrees' && S.cartE.length && !(payTotal() > 0)) { S.payMode = 'gratuit'; A.validate(); return; } // panier à 0 € : validé directement
    if (!(payTotal() > 0)) return; S.modal = 'pay'; S.payMode = 'cash'; S.mix = ''; S.received = ''; /* toujours vide : le caissier saisit ce qu'il reçoit */ },
  mode: function (m) { S.payMode = m; },
  bill: function (b) { var f = S.payMode === 'mix' ? 'mix' : 'received'; S[f] = String(r2(num(S[f]) + +b)).replace('.', ','); },
  exact: function () { S.received = String(r2(payTotal())).replace('.', ','); },
  resetReceived: function () { S.received = ''; },
  resetMix: function () { S.mix = ''; },
  validate: function () {
    var t = r2(payTotal()), pay, msg = 'Vente enregistrée', night = tonight(), r;
    if (S.payMode === 'gratuit') { pay = { mode: 'gratuit', cash: 0, bancontact: 0 }; msg = 'Enregistré à 0 € · ' + S.cartE.map(function (l) { return l.qty + ' × ' + l.libelle; }).join(', '); }
    else if (S.payMode === 'cash') { pay = { mode: 'cash', cash: t, bancontact: 0 }; msg += ' · À rendre : ' + money(Math.max(0, num(S.received) - t)); }
    else if (S.payMode === 'bc') pay = { mode: 'bancontact', cash: 0, bancontact: t };
    else { var c = r2(num(S.mix)); pay = { mode: 'mixte', cash: c, bancontact: r2(t - c) }; }
    if (S.caisse === 'entrees') {
      r = { id: nextId('entrees', night, 'E'), caisse: 'entrees', type: 'entree',
        lignes: S.cartE.map(function (l) { var o = { produitId: l.id, libelle: l.libelle, prixUnitaire: l.prix, quantite: l.qty, total: lineTotE(l) }; if (remiseE(l)) o.remise = remiseE(l); return o; }),
        total: t, paiement: pay };
      S.cartE = [];
    } else if (JET()) {
      var jq = jtClean(S.jt.q), nj = jtCount(jq);
      r = { id: nextId('tickets', night, 'T'), caisse: 'tickets', type: 'jetons', jetons: jq, nombre: nj, budget: S.jt.budget, total: t, paiement: pay,
        lignes: jtOrder(jq).map(function (k) { var j = jetById(k); return { jetonId: k, libelle: j ? j.libelle : k, prixUnitaire: j ? j.prix : 0, quantite: jq[k], total: r2((j ? j.prix : 0) * jq[k]) }; }) };
      msg = plural(nj, 'jeton') + ' vendu' + (nj > 1 ? 's' : '') + (pay.mode === 'cash' ? ' · À rendre : ' + money(Math.max(0, num(S.received) - t)) : '');
      S.jt = { q: {}, budget: null }; S.kpVal = '';
    } else {
      var n = S.tk.cases;
      r = { id: nextId('tickets', night, 'T'), caisse: 'tickets', type: 'ticket', cases: n, cartes: Math.floor(n / CPC()), casesSeules: n % CPC(),
        prixCase: PC(), budget: S.tk.budget, total: t, paiement: pay };
      msg = plural(n, 'case') + ' vendue' + (n > 1 ? 's' : '') + (pay.mode === 'cash' ? ' · À rendre : ' + money(Math.max(0, num(S.received) - t)) : '');
      S.tk = { cases: 0, budget: null }; S.kpVal = '';
    }
    S.modal = null; S.cartOpen = false;
    if (addRecord(r)) { toast(msg, 5000); soPrintAuto(r, { recu: S.payMode === 'cash' ? num(S.received) : 0 }); } else S.storageMsg = 'Vente NON enregistrée dans l’appareil';
  },
  // Historique, annulation
  histNight: function (n) { S.histNight = n; },
  askCancel: function (ref) { S.modal = 'cancel'; S.cancelRef = ref; S.cancelMotif = ''; },
  doCancel: function () {
    var p = (S.cancelRef || '').split('|'), v = recs(p[0]).filter(function (x) { return x.id === p[1]; })[0];
    if (!v || v.annulation) { S.modal = null; return; }
    v.annulation = { horodatage: isoLocal(new Date()), motif: (S.cancelMotif || '').trim().slice(0, 120) };
    var was = !!S.exported[p[0]]; delete S.exported[p[0]]; S.modal = null;
    if (persist()) toast('Enregistrement de ' + hhmm(v.horodatage) + ' annulé' + (was ? ' · pensez à ré-exporter la soirée' : ''));
  },
  // Fichiers
  download: function (night) {
    night = night || tonight();
    var name = fileName(night), blob = new Blob([JSON.stringify(nightFile(night), null, 2)], { type: 'application/json' });
    saveBlob(blob, name); S.exported[night] = true; persist(); S.menu = false; toast(name + ' téléchargé');
  },
  showDays: function () { S.menu = false; S.modal = 'days'; S.confirmDel = null; },
  askDel: function (d) { S.confirmDel = d; },
  delDay: function (d) { if (d === tonight() || !S.exported[d]) return; delete S.nights[d]; delete S.exported[d]; S.confirmDel = null; if (persist()) toast('Soirée du ' + frDate(d) + ' effacée de l’appareil'); },
  importFiles: function () { var f = document.getElementById('importfile'); f.value = ''; f.click(); },
  clearImports: function () { S.imports = {}; S.importFiles = []; toast('Fichiers importés retirés du bilan'); },
  csv: function () { exportCsv(S.bilanNight || tonight()); },
  device: function () { S.menu = false; S.modal = 'device'; S.devName = DEV.nom || ''; },
  saveDevice: function () { DEV.nom = (S.devName || '').trim().slice(0, 30); try { localStorage.setItem(DEV_KEY, JSON.stringify(DEV)); } catch (e) {} S.modal = null; toast('Nom de l’appareil : ' + devName()); },
  checkCat: function () { S.menu = false; if (!S.catLoading) loadSiteCatalogue(true); },
  installCatalogue: function () {
    var im = S.importing;
    try { localStorage.setItem(CAT_KEY, JSON.stringify(im.raw)); } catch (e) {}
    CATALOGUE = im.cat; S.bcat = CATALOGUE.boissons[0].id; S.cartE = []; S.cartB = []; S.tk = { cases: 0, budget: null }; S.jt = { q: {}, budget: null }; jtNames();
    S.modal = null; S.importing = null; S.siteUpdate = null; toast(catalogueLabel(CATALOGUE) + ' installé');
  }
};
function saveBlob(blob, name) {
  var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name;
  document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
}

/* Import des fichiers des autres appareils (bilan consolidé ; gardé en mémoire tant que l'app est ouverte) */
document.getElementById('importfile').addEventListener('change', function (e) {
  var files = Array.prototype.slice.call(e.target.files || []); if (!files.length) return;
  var done = 0, ok = 0, errs = [], lastNight = null;
  files.forEach(function (f) {
    var rd = new FileReader();
    rd.onload = function () {
      try {
        var j = JSON.parse(rd.result);
        if (j.format !== FORMAT_SOIREE || !Array.isArray(j.enregistrements)) throw new Error('pas un fichier de soirée');
        if (j.appareil && j.appareil.id === DEV.id) throw new Error('fichier de cet appareil');
        importNight(j, f.name); lastNight = j.soiree; ok++;
      } catch (err) { errs.push(f.name + ' : ' + err.message); }
      if (++done === files.length) {
        if (lastNight) S.bilanNight = lastNight;
        toast(ok + ' fichier' + (ok > 1 ? 's' : '') + ' importé' + (ok > 1 ? 's' : '') + (errs.length ? ' · ignoré : ' + errs.join(' ; ') : ''), 6000);
        render();
      }
    };
    rd.readAsText(f);
  });
});
function importNight(j, nom) {
  var m = S.imports[j.soiree] || (S.imports[j.soiree] = {}), n = 0, ap = j.appareil || {};
  // remplace un import précédent du même appareil pour cette soirée
  Object.keys(m).forEach(function (id) { if (m[id].appareil && m[id].appareil.id === ap.id) delete m[id]; });
  j.enregistrements.forEach(function (r) { if (r && r.id) { m[r.id] = r; n++; } });
  S.importFiles = S.importFiles.filter(function (x) { return !(x.soiree === j.soiree && x.appareil === ap.id); });
  S.importFiles.push({ nom: nom, soiree: j.soiree, appareil: ap.id, appareilNom: ap.nom || '?', n: n });
  return n;
}
function bilanRecords(night) {
  var map = {};
  recs(night).forEach(function (r) { map[r.id] = r; });
  var im = S.imports[night] || {};
  Object.keys(im).forEach(function (id) { if (!map[id]) map[id] = im[id]; });
  return Object.keys(map).map(function (k) { return map[k]; });
}
function exportCsv(night) {
  var R = summarize(bilanRecords(night)), L = [], pc = PC();
  function row() { L.push(Array.prototype.slice.call(arguments).map(function (x) { x = String(x == null ? '' : x); return /[;"\n]/.test(x) ? '"' + x.replace(/"/g, '""') + '"' : x; }).join(';')); }
  function n(x) { return String(r2(x)).replace('.', ','); }
  row('Soirée', 'Soirée du ' + frDate(night)); row('');
  row('RECETTE', 'Total', 'Cash', 'Bancontact'); row('', n(R.recette), n(R.cash), n(R.bancontact)); row('');
  row('ENTRÉES', 'Quantité', 'Montant €');
  Object.keys(R.entrees.produits).forEach(function (k) { var p = R.entrees.produits[k]; row(p.libelle, p.quantite, n(p.total)); });
  row('Préventes (QR)', R.entrees.preventes, 0); var an = R.entrees.anomalies; if (an.doublon) row('dont doublons acceptés', an.doublon, ''); if (an.format) row('dont QR non reconnus acceptés', an.format, ''); if (an.inconnu) row('dont billets hors liste acceptés', an.inconnu, '');
  row('');
  row('TICKETS', 'Ventes', 'Cases vendues', 'Cartes complètes', 'Cases à l’unité', 'Montant €');
  row('', R.tickets.ventes, R.tickets.cases, R.tickets.cartes, R.tickets.casesSeules, n(R.tickets.recette)); row('');
  row('BOISSONS', 'Catégorie', 'Format', 'Quantité', 'Cases barrées', 'Valeur €');
  Object.keys(R.boissons.produits).map(function (k) { return R.boissons.produits[k]; }).sort(function (a, b) { return a.categorie < b.categorie ? -1 : a.categorie > b.categorie ? 1 : b.quantite - a.quantite; })
    .forEach(function (p) { row(p.libelle, p.categorie, p.format, p.quantite, p.cases, n(p.cases * pc)); });
  row('Total', '', '', '', R.boissons.cases, n(R.boissons.cases * pc)); row('');
  if (JET()) { row('JETONS', 'Vendus', 'Reçus au bar', 'Écart'); JETS().forEach(function (j) { var a = R.jetons.vendus[j.id] || 0, b = R.jetons.recus[j.id] || 0; row(j.libelle, a, b, a - b); }); }
  else { row('CASES', 'Vendues', 'Barrées', 'Écart'); row('', R.tickets.cases, R.boissons.cases, R.tickets.cases - R.boissons.cases); }
  var blob = new Blob(['﻿' + L.join('\r\n')], { type: 'text/csv;charset=utf-8' });
  saveBlob(blob, 'bilan_chlorophylle_' + night + '.csv'); toast('Bilan CSV téléchargé');
}

/* ---------- Envoi des ventes sur GitHub (uniquement à la demande) ----------
   Dépôt privé des ventes, dossier de cette caisse. Jeton GitHub des CAISSES (même clé et même phrase de passe que
   la Caisse Bar et la Caisse Sapins), intégré CHIFFRÉ (AES-GCM 256, PBKDF2-SHA256). Déverrouillé une fois par appareil.
   Rien n'est envoyé sans un appui sur « Envoyer ». */
var GH_REPO = DEPOT_VENTES;   // vide = fonction masquée
var GH_DOSSIER = 'soiree';     // dossier de cette caisse dans le dépôt des ventes
var CLE_CHIFFREE = { socle: true }; // clé du client : gérée par le socle commun // clé « Clé de vente » du 19/11 (remplace celle du 27/10)
var GH_KEY = STORE_KEY + '-github';
var GH = {};
try { GH = JSON.parse(localStorage.getItem(GH_KEY)) || {}; } catch (e) { GH = {}; }
if (!GH.envois) GH.envois = {};
/* Clé changée dans une nouvelle version de l'app : le jeton déverrouillé avec l'ancienne clé est oublié,
   la phrase de passe sera redemandée au prochain envoi. */
if (GH.cle !== CLE_CHIFFREE.data) { delete GH.token; GH.cle = CLE_CHIFFREE.data; try { localStorage.setItem(GH_KEY, JSON.stringify(GH)); } catch (e) {} }
if (!GH.token) GH.token = 'jeton'; // jeton fictif : le vrai est ajouté par le socle commun (clé du client)
function saveGh() { try { localStorage.setItem(GH_KEY, JSON.stringify(GH)); return true; } catch (e) { return false; } }
function ghConfigured() { return !!(GH_REPO && CLE_CHIFFREE); }
function ghReady() { return ghConfigured() && !!GH.token; }
function normPass(p) { return String(p || '').normalize('NFC').trim().replace(/\s+/g, ' ').toLowerCase(); }
function b64d(str) { var s = atob(str), a = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) a[i] = s.charCodeAt(i); return a; }
function decryptToken(blob, pass) {
  return crypto.subtle.importKey('raw', new TextEncoder().encode(normPass(pass)), 'PBKDF2', false, ['deriveKey']).then(function (base) {
    return crypto.subtle.deriveKey({ name: 'PBKDF2', salt: b64d(blob.salt), iterations: blob.iter, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
  }).then(function (k) { return crypto.subtle.decrypt({ name: 'AES-GCM', iv: b64d(blob.iv) }, k, b64d(blob.data)); })
    .then(function (pt) { return new TextDecoder().decode(pt).trim(); });
}
function ghApi(method, url, body) {
  return fetch('https://api.github.com' + url, { method: method, cache: 'no-store',
    headers: { 'Authorization': 'Bearer ' + GH.token, 'Accept': 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' },
    body: body ? JSON.stringify(body) : undefined });
}
function ghError(status) {
  if (status === 0) return 'Pas de connexion internet. Réessayez quand l’appareil a du réseau.';
  if (status === 401) return 'GitHub refuse le jeton : il a expiré ou a été révoqué. L\u2019envoi a été verrouillé sur cet appareil ; si une nouvelle version de la caisse contient une nouvelle clé, déverrouillez à nouveau avec la phrase de passe.';
  if (status === 403) return 'Accès refusé : le jeton n’a pas le droit d’écrire dans le dépôt des ventes.';
  if (status === 404) return 'Dépôt des ventes introuvable, ou le jeton n’y a pas accès.';
  if (status === 422) return 'GitHub a refusé le fichier.';
  return 'Erreur GitHub (code ' + status + ').';
}
function b64utf8(s) { return btoa(unescape(encodeURIComponent(s))); }
function utf8b64(s) { return decodeURIComponent(escape(atob(String(s).replace(/\s/g, '')))); }
function ghUrl(path) { return '/repos/' + GH_REPO + '/contents/' + path.split('/').map(encodeURIComponent).join('/'); }
/* chlorophylle/AAAA-MM-JJ_<nom de l'appareil>_<id appareil>.json : un fichier par appareil et par soirée, un renvoi le remplace */
function ghPath(night) { var n = slug(DEV.nom || '').slice(0, 24); return GH_DOSSIER + '/' + night + '_' + (n ? n + '_' : '') + DEV.id + '.json'; }
/* Empreinte du contenu d'une soirée : si elle change depuis le dernier envoi, la soirée est à renvoyer */
function nightSig(night) { var l = recs(night); return l.length + '|' + l.filter(function (r) { return r.annulation; }).length + '|' + devName(); }
/* Envoi d'une soirée (remplace le fichier de cet appareil). Lance une exception (code HTTP, ou 0 sans réseau) en cas d'échec. */
async function ghPut(night, auto) {
  var sig = nightSig(night), path = ghPath(night), url = ghUrl(path);
  var body = { message: (auto ? 'Envoi automatique · ' : '') + 'Soirée, soirée du ' + frDate(night) + ' (' + devName() + ', appareil ' + DEV.id + ')',
               content: b64utf8(JSON.stringify(nightFile(night), null, 2)) };
  var old = GH.chemins && GH.chemins[night]; // ancien nom de fichier (appareil renommé) : supprimé pour ne pas compter deux fois
  for (var essai = 0; essai < 2; essai++) {
    var g = await ghApi('GET', url);
    if (g.ok) body.sha = (await g.json()).sha; else if (g.status === 404) delete body.sha; else throw g.status;
    var r = await ghApi('PUT', url, body);
    if (r.ok) break;
    if ((r.status === 409 || r.status === 422) && essai === 0) continue; // fichier modifié entre-temps : on relit et on réessaie
    throw r.status;
  }
  if (old && old !== path) {
    try { var go = await ghApi('GET', ghUrl(old)); if (go.ok) await ghApi('DELETE', ghUrl(old), { message: 'Renommage de l’appareil ' + DEV.id, sha: (await go.json()).sha }); } catch (e) {}
  }
  GH.envois[night] = isoLocal(new Date()); GH.chemins = GH.chemins || {}; GH.chemins[night] = path;
  GH.sig = GH.sig || {}; GH.sig[night] = sig; saveGh();
  S.exported[night] = true; persist(true);
  return path;
}
async function ghSend(night) {
  if (S.ghBusy || !ghReady()) return;
  night = night || tonight();
  S.ghBusy = night; S.menu = false; render();
  try {
    var path = await ghPut(night, false);
    AUTO.err = null; AUTO.last = Date.now();
    toast('Envoyé sur GitHub à ' + hhmm(GH.envois[night]) + ' : ' + path, 5000);
  } catch (e) {
    if (e === 401) { delete GH.token; saveGh(); } // jeton refusé : il faudra déverrouiller à nouveau
    S.ghResult = { titre: 'Envoi impossible', text: ghError(typeof e === 'number' ? e : 0) }; S.modal = 'ghres';
  } finally { S.ghBusy = null; render(); }
}

/* ---------- Envoi automatique ----------
   Dès que l'appareil a internet (et que l'envoi est déverrouillé), chaque soirée modifiée depuis son dernier envoi
   est envoyée, sans action ni message. Après une modification : envoi ~15 s plus tard, au plus une fois par minute.
   Vérification aussi au démarrage, au retour du réseau, au retour de l'app au premier plan et toutes les minutes. */
var AUTO_DELAI = 15000, AUTO_MIN_INTERVALLE = 60000;
var AUTO = { timer: null, last: 0, err: null };
function nightsToSend() {
  GH.sig = GH.sig || {};
  return Object.keys(S.nights).filter(function (n) { return S.nights[n] && S.nights[n].length && GH.sig[n] !== nightSig(n); }).sort();
}
function autoSchedule(delay) { if (!ghConfigured()) return; clearTimeout(AUTO.timer); AUTO.timer = setTimeout(autoSync, delay); }
async function autoSync() { if (!FEAT('envoiAuto')) return;
  if (!ghReady() || S.ghBusy || navigator.onLine === false) return;
  var todo = nightsToSend(); if (!todo.length) return;
  var wait = AUTO.last + AUTO_MIN_INTERVALLE - Date.now();
  if (wait > 0 && !AUTO.err) { autoSchedule(wait); return; }
  S.ghBusy = 'auto'; render();
  try { for (var i = 0; i < todo.length; i++) await ghPut(todo[i], true); AUTO.err = null; }
  catch (e) { if (e === 401) { delete GH.token; saveGh(); } AUTO.err = typeof e === 'number' ? e : 0; }
  finally { AUTO.last = Date.now(); S.ghBusy = null; render(); }
}
function autoStatus() {
  if (!ghConfigured()) return null;
  if (!ghReady()) return { ko: true, court: 'Envoi auto inactif', t: 'Envoi automatique inactif : touchez pour déverrouiller GitHub' };
  if (S.ghBusy === 'auto') return { court: 'Envoi…', t: 'Envoi automatique en cours…' };
  var n = nightsToSend().length, last = Object.keys(GH.envois).map(function (k) { return GH.envois[k]; }).sort().pop();
  if (n) {
    if (navigator.onLine === false) return { warn: true, court: 'En attente de réseau', t: 'Pas de réseau : ' + plural(n, 'soirée') + ' à envoyer dès le retour d’internet' };
    if (AUTO.err === 401) return { ko: true, court: 'Envoi auto inactif', t: 'GitHub refuse le jeton : touchez pour déverrouiller à nouveau' };
    if (AUTO.err != null) return { warn: true, court: 'Nouvel essai bientôt', t: 'Dernier envoi automatique échoué (' + ghError(AUTO.err) + ') : nouvel essai automatique' };
    return { court: 'Envoi prévu', t: 'Envoi automatique dans quelques instants' };
  }
  return { ok: true, court: last ? 'À jour ' + hhmm(last) : 'À jour', t: last ? 'Envoi automatique : à jour (dernier envoi ' + (frDate(last).slice(0, 5)) + ' à ' + hhmm(last) + ')' : 'Envoi automatique actif : rien à envoyer' };
}
window.addEventListener('online', function () { autoSchedule(2000); render(); });
window.addEventListener('offline', function () { render(); });
document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') autoSchedule(3000); });
setInterval(function () { autoSync(); }, 60000);
autoSchedule(5000);

/* Bilan : charge depuis GitHub les fichiers des AUTRES appareils pour la soirée affichée */
async function ghLoad(night) {
  if (S.ghBusy || !ghReady()) return;
  S.ghBusy = 'load'; render();
  try {
    var r = await ghApi('GET', ghUrl(GH_DOSSIER));
    if (r.status === 404) throw 'vide';
    if (!r.ok) throw r.status;
    var list = (await r.json()).filter(function (f) { return f.type === 'file' && f.name.indexOf(night + '_') === 0 && /\.json$/.test(f.name); });
    var n = 0, recsN = 0, mine = 0;
    for (var i = 0; i < list.length; i++) {
      var fr = await ghApi('GET', ghUrl(list[i].path));
      if (!fr.ok) throw fr.status;
      var meta = await fr.json(), j;
      try { j = JSON.parse(utf8b64(meta.content)); } catch (e) { continue; }
      if (j.format !== FORMAT_SOIREE || !Array.isArray(j.enregistrements)) continue;
      if (j.appareil && j.appareil.id === DEV.id) { mine++; continue; }
      recsN += importNight(j, list[i].name); n++;
    }
    S.bilanNight = night;
    toast(n ? n + ' fichier' + (n > 1 ? 's' : '') + ' chargé' + (n > 1 ? 's' : '') + ' depuis GitHub (' + recsN + ' enregistrements)' : 'Aucun fichier d’un autre appareil pour la soirée du ' + frDate(night) + ' sur GitHub', 6000);
  } catch (e) {
    if (e === 'vide') toast('Aucun fichier sur GitHub dans le dossier « ' + GH_DOSSIER + ' »', 6000);
    else { S.ghResult = { titre: 'Chargement impossible', text: ghError(typeof e === 'number' ? e : 0).replace('d’écrire dans', 'de lire'), lecture: true }; S.modal = 'ghres'; }
  } finally { S.ghBusy = null; render(); }
}
async function ghUnlock() {
  if (!normPass(S.ghPass)) { S.ghMsg = { ok: false, text: 'Saisissez la phrase de passe.' }; render(); return; }
  S.ghMsg = { ok: null, text: 'Déverrouillage…' }; render();
  var token;
  try { token = await decryptToken(CLE_CHIFFREE, S.ghPass); }
  catch (e) { S.ghMsg = { ok: false, text: 'Phrase de passe incorrecte.' }; S.ghPass = ''; render(); return; }
  GH.token = token; saveGh(); S.ghPass = '';
  S.ghMsg = { ok: true, text: 'Déverrouillé sur cet appareil. Vérification de l’accès au dépôt…' }; render();
  await ghTest();
  AUTO.err = null; autoSchedule(1000);
  if (typeof plistAuto === 'function') setTimeout(function () { plistAuto(true); }, 1500);
  if (S.ghPending && S.ghMsg && S.ghMsg.ok) { var d = S.ghPending; S.ghPending = null; S.modal = S.ghBack || null; S.ghBack = null; if (d === 'load') ghLoad(S.bilanNight || tonight()); else ghSend(d); }
}
async function ghTest() {
  if (!ghReady()) return;
  try {
    var r = await ghApi('GET', '/repos/' + GH_REPO);
    if (!r.ok) throw r.status;
    var d = await r.json();
    S.ghMsg = { ok: true, text: 'Dépôt « ' + d.full_name + ' » accessible' + (d.private ? ' (privé)' : ' — attention : ce dépôt est PUBLIC') + '. Les fichiers vont dans le dossier « ' + GH_DOSSIER + ' ».' };
  } catch (e) { S.ghMsg = { ok: false, text: ghError(typeof e === 'number' ? e : 0) }; }
  render();
}
Object.assign(A, {
  openGh: function () { S.menu = false; S.modal = 'ghcfg'; S.ghPass = ''; S.ghMsg = null; S.ghPending = null; S.ghBack = null; },
  ghUnlock: function () { ghUnlock(); },
  ghAsk: function (d) { S.menu = false; S.ghPending = d; S.ghBack = S.modal; S.modal = 'ghcfg'; S.ghPass = '';
    S.ghMsg = { ok: null, text: d === 'load' ? 'Pour charger les fichiers des autres appareils, déverrouillez d’abord GitHub sur cet appareil.' : 'Pour envoyer la soirée du ' + frDate(d) + ', déverrouillez d’abord l’envoi sur cet appareil.' }; },
  ghTest: function () { S.ghMsg = { ok: null, text: 'Test en cours…' }; ghTest(); },
  ghLock: function () { delete GH.token; saveGh(); S.ghMsg = null; S.modal = null; toast('Envoi sur GitHub verrouillé sur cet appareil'); },
  ghSend: function (d) { if (ghReady()) ghSend(d || tonight()); else A.ghAsk(d || tonight()); },
  ghLoad: function () { if (ghReady()) ghLoad(S.bilanNight || tonight()); else A.ghAsk('load'); }
});

/* ---------- Liste des billets de prévente vendus (facultative) ----------
   Chargée depuis le dossier « preventes/ » du dépôt privé des ventes (tous les fichiers du dossier),
   ou importée depuis un fichier. N'importe quel format convient (CSV, JSON, texte, export de la billetterie) :
   on y relève tous les codes de 32 caractères (0-9 a-f). Gardée sur l'appareil, utilisable hors ligne.
   Jamais dans le dépôt public de l'app : la liste permettrait de fabriquer de faux billets valides. */
var PLIST_KEY = STORE_KEY + '-preventes';
var PL_DOSSIER = 'preventes';
var PLIST = {};
function plistLoad() {
  try { PLIST = JSON.parse(localStorage.getItem(PLIST_KEY)) || {}; } catch (e) { PLIST = {}; }
  PLIST.set = {}; (PLIST.codes || []).forEach(function (c) { PLIST.set[c] = 1; });
  PLIST.billets = PLIST.billets || {};
}
/* Export de la billetterie (v26) : CSV « ; » avec colonnes control (code du QR), cout (prix : 12 € par entrée),
   paye (NULL = paiement non confirmé), reference (AAAAMMJJ de l'événement) et date (jour de la soirée). */
var PRIX_ENTREE_PREVENTE = 12;
function parseBillets(txt) {
  var lines = String(txt || '').split(/\r?\n/), out = {};
  function cells(l) { return l.split(';').map(function (c) { return c.trim().replace(/^"|"$/g, '').trim(); }); }
  var h = null;
  for (var i = 0; i < lines.length; i++) {
    if (!lines[i].trim()) continue;
    var c = cells(lines[i]);
    if (!h) { var low = c.map(function (x) { return x.toLowerCase(); }); if (low.indexOf('control') >= 0) h = low; continue; }
    var g = function (k) { var j = h.indexOf(k); return j >= 0 ? (c[j] || '') : ''; };
    var code = g('control').toLowerCase();
    if (!/^[0-9a-f]{32}$/.test(code)) continue;
    var cout = parseFloat(g('cout').replace(',', '.')), n = cout > 0 ? Math.max(1, Math.round(cout / PRIX_ENTREE_PREVENTE)) : 0;
    var ref = g('reference').replace(/\D/g, ''), jour = parseInt(g('date'), 10), soiree = '';
    if (ref.length >= 6 && jour >= 1 && jour <= 31) soiree = ref.slice(0, 4) + '-' + ref.slice(4, 6) + '-' + (jour < 10 ? '0' : '') + jour;
    var p = g('paye'); 
    out[code] = { n: n, s: soiree, p: !!p && p.toUpperCase() !== 'NULL' && parseFloat(p) !== 0 };
  }
  return out;
}
plistLoad();
function plistSave(codes, source, billets) {
  var uniq = {}; codes.forEach(function (c) { uniq[c.toLowerCase()] = 1; });
  var data = { codes: Object.keys(uniq), billets: billets || {}, source: source, charge: isoLocal(new Date()) };
  try { localStorage.setItem(PLIST_KEY, JSON.stringify(data)); } catch (e) { toast('Mémoire pleine : liste non enregistrée'); return false; }
  plistLoad(); refreshUsage(); return true;
}
function extractCodes(txt) { return String(txt || '').match(/\b[0-9a-fA-F]{32}\b/g) || []; }
function plistLabel() {
  if (!PLIST.codes) return CATALOGUE.modeleQR ? 'Pas de liste : seul le format du QR est contrôlé' : 'Pas de liste ni de modèle : tout QR est accepté';
  var t = tonight(), nb = 0, ne = 0;
  Object.keys(PLIST.billets || {}).forEach(function (k) { var b = PLIST.billets[k]; if (b.s === t) { nb++; ne += b.n || 0; } });
  var v = PLIST.verifie || PLIST.charge;
  return 'Liste des préventes : ' + plural(PLIST.codes.length, 'billet') + (nb ? ' dont ' + plural(nb, 'billet') + ' (' + plural(ne, 'entrée') + ') pour ce soir' : '') +
    ' · mise à jour ' + (frDate(v) === frDate(isoLocal(new Date())) ? '' : 'le ' + frDate(v) + ' ') + 'à ' + hhmm(v);
}
async function plistFromGitHub(quiet) {
  if (S.plBusy || !ghReady()) return;
  S.plBusy = true; PLIST_AUTO.last = Date.now(); if (!quiet) { S.plMsg = { ok: null, text: 'Chargement depuis GitHub…' }; render(); }
  try {
    var r = await ghApi('GET', ghUrl(PL_DOSSIER));
    if (r.status === 404) throw 'vide';
    if (!r.ok) throw r.status;
    var files = (await r.json()).filter(function (f) { return f.type === 'file'; }), codes = [], names = [], billets = {};
    for (var i = 0; i < files.length; i++) {
      var fr = await ghApi('GET', ghUrl(files[i].path));
      if (!fr.ok) throw fr.status;
      var meta = await fr.json(), txt;
      if (meta.content) { try { txt = utf8b64(meta.content); } catch (e8) { txt = atob(String(meta.content).replace(/\s/g, '')); } } // export Windows (cp1252) : les codes restent lisibles
      else if (meta.download_url) { var raw = await fetch(meta.download_url); txt = await raw.text(); } // gros fichier (> 1 Mo)
      var found = extractCodes(txt), b = parseBillets(txt); Object.keys(b).forEach(function (k) { billets[k] = b[k]; });
      if (found.length) { codes = codes.concat(found); names.push(files[i].name); }
    }
    if (!codes.length) throw 'aucun';
    if (quiet && PLIST.codes && PLIST.codes.length === codes.filter(function (c, i, a) { return a.indexOf(c) === i; }).length && JSON.stringify(PLIST.billets || {}) === JSON.stringify(billets)) { PLIST.verifie = isoLocal(new Date()); return; } // rien de neuf
    if (plistSave(codes, 'GitHub ' + PL_DOSSIER + '/' + (names.length > 1 ? ' (' + names.length + ' fichiers)' : names[0]), billets))
      S.plMsg = { ok: true, text: plural(PLIST.codes.length, 'billet') + ' chargé' + (PLIST.codes.length > 1 ? 's' : '') + ' depuis ' + names.join(', ') + '.' };
  } catch (e) {
    PLIST_AUTO.err = e;
    if (quiet) return;
    S.plMsg = { ok: false, text: e === 'vide' ? 'Le dossier « ' + PL_DOSSIER + ' » n’existe pas dans le dépôt des ventes.'
      : e === 'aucun' ? 'Aucun code de billet (32 caractères 0-9 a-f) trouvé dans le dossier « ' + PL_DOSSIER + ' ».'
      : ghError(typeof e === 'number' ? e : 0).replace('d’écrire dans', 'de lire') };
  } finally { S.plBusy = false; if (!quiet || S.modal === 'scan') render(); }
}
/* Chargement automatique (v26) : au démarrage, au retour du réseau / au premier plan, puis toutes les 10 min, si l'envoi GitHub est déverrouillé */
var PLIST_AUTO = { last: 0, err: null };
function plistAuto(force) {
  if (!navigator.onLine || !ghReady() || S.plBusy) return;
  if (!force && Date.now() - PLIST_AUTO.last < 10 * 60 * 1000) return;
  plistFromGitHub(true);
}
setTimeout(function () { plistAuto(true); }, 4000);
setInterval(function () { plistAuto(false); }, 60 * 1000);
window.addEventListener('online', function () { setTimeout(function () { plistAuto(true); }, 3000); });
document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') plistAuto(false); });
document.getElementById('plistfile').addEventListener('change', function (e) {
  var files = Array.prototype.slice.call(e.target.files || []); if (!files.length) return;
  var codes = [], done = 0, billets = {};
  files.forEach(function (f) {
    var rd = new FileReader();
    rd.onload = function () {
      codes = codes.concat(extractCodes(rd.result)); var b = parseBillets(rd.result); Object.keys(b).forEach(function (k) { billets[k] = b[k]; });
      if (++done === files.length) {
        if (!codes.length) S.plMsg = { ok: false, text: 'Aucun code de billet (32 caractères 0-9 a-f) trouvé dans ' + (files.length > 1 ? 'ces fichiers' : 'ce fichier') + '.' };
        else if (plistSave(codes, files.length > 1 ? files.length + ' fichiers' : 'fichier ' + files[0].name, billets)) S.plMsg = { ok: true, text: plural(PLIST.codes.length, 'billet') + ' importé' + (PLIST.codes.length > 1 ? 's' : '') + '.' };
        render();
      }
    };
    rd.readAsText(f);
  });
});
Object.assign(A, {
  plist: function () { S.menu = false; S.plBack = S.modal === 'scan' ? 'scan' : null; if (S.modal === 'scan') camStop(); S.modal = 'plist'; S.plMsg = null; S.plDel = false; },
  plistBack: function () { S.modal = null; S.scan = null; if (S.plBack === 'scan') A.scan(); S.plBack = null; },
  plistGh: function () { if (ghReady()) plistFromGitHub(); else { S.ghPending = null; S.ghBack = 'plist'; S.modal = 'ghcfg'; S.ghPass = ''; S.ghMsg = { ok: null, text: 'Pour charger la liste depuis GitHub, déverrouillez d’abord GitHub sur cet appareil.' }; } },
  plistFile: function () { var f = document.getElementById('plistfile'); f.value = ''; f.click(); },
  plistAskDel: function () { S.plDel = true; },
  plistDel: function () { try { localStorage.removeItem(PLIST_KEY); } catch (e) {} plistLoad(); refreshUsage(); S.plDel = false; S.plMsg = { ok: true, text: 'Liste effacée de cet appareil : seul le format du QR est contrôlé.' }; }
});
function vPlist() {
  var m = S.plMsg;
  return '<div class="overlay"><div class="modal" style="width:min(620px,96vw)" data-caisse="entrees"><h2>Liste des préventes vendues</h2>' +
    '<div class="result" style="display:block;font-size:16px;line-height:1.45"><strong>' + plistLabel() + '</strong></div>' +
    '<div class="sub" style="line-height:1.5">Avec une liste, un QR au bon format mais absent de la liste est signalé comme <strong>billet inconnu</strong>. ' +
      'Déposez l’export de la billetterie (CSV, Excel enregistré en CSV, JSON ou texte) dans le dossier <strong>' + PL_DOSSIER + '/</strong> du dépôt privé des ventes, puis chargez-le ici ; ou importez le fichier directement. ' +
      'Tous les codes de 32 caractères trouvés sont repris. Rechargez la liste si des préventes ont été vendues depuis.</div>' +
    (m ? '<div class="result' + (m.ok === false ? ' ko' : '') + '" style="display:block;font-size:15px;line-height:1.45">' + esc(m.text) + '</div>' : '') +
    '<div class="actions" style="justify-content:flex-start">' +
      (ghConfigured() ? '<button class="btn btn-primary" data-a="plistGh"' + (S.plBusy ? ' disabled' : '') + '>' + (S.plBusy ? 'Chargement…' : 'Charger depuis GitHub') + '</button>' : '') +
      '<button class="btn" data-a="plistFile">Importer un fichier</button>' +
      (PLIST.codes ? (S.plDel ? '<button class="btn btn-danger" data-a="plistDel" style="border:1px solid var(--red)">Confirmer l’effacement</button>' : '<button class="btn btn-danger" data-a="plistAskDel">Effacer la liste</button>') : '') +
    '</div>' +
    '<div class="actions"><button class="btn" data-a="plistBack">' + (S.plBack === 'scan' ? '← Retour au scan' : 'Fermer') + '</button></div></div></div>';
}

/* ---------- Icônes ---------- */
function svg(p, s) { return '<svg viewBox="0 0 24 24" width="' + (s || 26) + '" height="' + (s || 26) + '" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>'; }
var I = {
  print: '<path d="M6 9V3h12v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>',
  entrees: '<path d="M4 21V5a2 2 0 0 1 2-2h8l4 4v14"/><path d="M2 21h20"/><circle cx="12" cy="13" r="1"/>',
  tickets: '<path d="M3 8a2 2 0 0 0 2-2h14a2 2 0 0 0 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 0-2 2H5a2 2 0 0 0-2-2v-2a2 2 0 0 0 0-4z"/><path d="M9 7v10M15 7v10"/>',
  boissons: '<path d="M7 3h10l-1.5 8a3.5 3.5 0 0 1-7 0z"/><path d="M12 14.5V21M8.5 21h7"/>',
  qr: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM20 14v.01M17 20h4v-3M14 20v.01"/>',
  dots: '<circle cx="12" cy="5" r="1.6" fill="currentColor"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/><circle cx="12" cy="19" r="1.6" fill="currentColor"/>',
  down: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
  cal: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  refresh: '<path d="M20 12a8 8 0 1 1-2.34-5.66L20 8"/><path d="M20 3v5h-5"/>',
  home: '<path d="M4 11l8-7 8 7"/><path d="M6 10v10h12V10"/>',
  tablet: '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M11 18h2"/>',
  up: '<path d="M12 20V9M7 14l5-5 5 5M5 4h14"/>'
};
/* Smartphone ou tablette : plus petit côté de l'écran < 600 px */
var PHONE = Math.min(screen.width, screen.height) < 600;
if (PHONE) document.documentElement.classList.add('phone');
try { screen.orientation.lock(PHONE ? 'portrait' : 'landscape').catch(function () {}); } catch (e) {}

function nightStats(night) {
  var R = summarize(recs(night));
  return R;
}
function nightLabel(n) { return 'Soirée du ' + frDate(n); }

/* ---------- Accueil ---------- */
function vHome() {
  jtNames();
  var R = nightStats(tonight());
  var k = {
    entrees: plural(R.entrees.personnes + R.entrees.preventes, 'entrée') + ' ce soir',
    tickets: JET() ? plural(jtCount(R.jetons.vendus), 'jeton') + ' vendu' + (jtCount(R.jetons.vendus) > 1 ? 's' : '') : plural(R.tickets.cases, 'case') + ' vendue' + (R.tickets.cases > 1 ? 's' : ''),
    boissons: plural(R.boissons.commandes, 'commande')
  };
  return '<div class="home">' +
    '<img class="logo" src="' + themeLogo('dark') + '" alt="' + esc(themeGet().nom) + '">' +
    (S.usedPct >= 80 ? vStorageBar() : '') +
    vAutoBar() + vCatBlock() +
    '<div class="ctiles' + (catBlocked() ? ' off' : '') + '">' + Object.keys(CAISSES).map(function (c) {
      return '<button class="ctile" data-caisse="' + c + '" data-a="open" data-v="' + c + '">' + svg(I[c], 40) +
        '<div style="display:flex;flex-direction:column;gap:6px"><span class="t">' + CAISSES[c].nom + '</span><span class="k">' + k[c] + '</span></div></button>';
    }).join('') + '</div>' +
    '<div class="homelinks"><span class="sub">App ' + APP_VERSION + ' · ' + esc(catalogueLabel(CATALOGUE)) + '</span>' +
      (profilsOn() ? '<button class="btn-link" data-a="profilChange">Profil : ' + esc(profilNom()) + '</button>' : '') +
      '<button class="btn-link" data-a="device">Nom de l’appareil</button>' +
      (ghConfigured() ? '<button class="btn-link" data-a="openGh">Envoi des ventes</button>' : '') +
      '</div>' +
    '</div>';
}

/* ---------- En-tête caisse ---------- */
/* État de l'envoi automatique : bandeau sur l'accueil, mention discrète dans l'en-tête des caisses */
function vAutoBar() {
  var a = autoStatus(); if (!a) return '';
  var st = a.ko ? 'background:var(--warn-bg);color:var(--red);border-color:var(--red)' : a.warn ? 'background:var(--warn-bg);color:var(--warn-text)' : 'color:var(--muted)';
  return '<button class="autobar" data-a="openGh" style="' + st + '">☁ ' + esc(a.t) + '</button>';
}
function vAutoMini() {
  var a = autoStatus(); if (!a) return '';
  return '<br><span data-a="openGh" style="cursor:pointer;color:' + (a.ko ? 'var(--red)' : a.warn ? 'var(--amber)' : 'var(--faint)') + '">☁ ' + esc(a.court) + '</span>';
}
function vHeader() {
  var home = '<img src="' + themeLogo('square') + '" alt="Accueil \u2013 retour à l\u2019accueil" title="Accueil" data-a="goHome" style="cursor:pointer">';
  var segC = '<div class="ctitle">' + svg(I[S.caisse], PHONE ? 22 : 26) + '<span>' + CAISSES[S.caisse].nom + '</span></div>';
  var segT = '<div class="seg"><button class="' + (S.tab === 'caisse' ? 'on' : '') + '" data-a="tab" data-v="caisse">' + (S.caisse === 'boissons' ? 'Commande' : 'Caisse') + '</button><button class="' + (S.tab === 'hist' ? 'on' : '') + '" data-a="tab" data-v="hist">Historique</button></div>';
  var right = '<button class="iconbtn" data-a="toggleMenu" aria-label="Menu">' + svg(I.dots, 22) + '</button>';
  if (PHONE) return '<div class="header">' + home + segC + '<div style="flex:1"></div>' + right + '</div>' +
    '<div class="subbar">' + segT + '<div class="hdate" style="margin-left:auto;font-size:12px">' + frDate(tonight()).slice(0, 5) + '<br>' + esc(devName()) + '</div></div>';
  return '<div class="header">' + home + segC + segT +
    '<div style="flex:1"></div><div class="hdate">' + nightLabel(tonight()) + '<br>' + esc(devName()) + vAutoMini() + '</div>' + right + '</div>';
}

function vPos() {
  var body = S.tab === 'hist' ? vHist() : S.caisse === 'entrees' ? vEntrees() : S.caisse === 'tickets' ? vTickets() : vBoissons();
  return '<div class="full" data-caisse="' + S.caisse + '">' + vHeader() + vStorageBar() + body + vMenu() + '</div>';
}

/* ---------- Caisse 1 : Entrées ---------- */
function vEntrees() {
  var R = nightStats(tonight()), vip = R.entrees.tables, tot0 = S.cartE.length && !(cartETotal() > 0);
  var html = '<div class="body"><div class="main">' +
    '<div class="strip"><div class="stat"><b>' + (R.entrees.personnes + R.entrees.preventes) + '</b><span>Entrées ce soir</span></div>' +
      '<div class="stat"><b>' + (R.entrees.personnes - R.entrees.invites) + '</b><span>Payantes</span></div>' +
      '<button class="stat statbtn" data-a="qlist"><b>' + R.entrees.preventes + '</b><span>Préventes QR · voir la liste ›</span></button>' +
      '<div class="stat"><b>' + vip + '</b><span>Tables VIP</span></div></div>' +
    '<div class="bigtiles">' + CATALOGUE.entrees.filter(function (e) { return e.id !== PQR_ID; }).map(function (e) {
      return '<button class="bigt" data-a="addE" data-v="' + esc(e.id) + '"><span class="m">' + esc(e.libelle) + '</span><span class="p">' + money(e.prix) + '</span></button>';
    }).join('') +
    '<button class="bigt scan" data-a="scan">' + svg(I.qr, 54) + '<div style="display:flex;flex-direction:column;gap:4px"><span class="m">Scanner une prévente</span><span class="sub">QR code du billet · contrôle du format, puis nombre d\u2019entrées</span></div></button>' +
    '</div></div>';
  html += vCart('E', S.cartE, function (l) { return money(l.prix) + ' / unité' + (remiseE(l) ? ' · <b style="color:var(--amber)">remise −' + money(remiseE(l)) + '</b>' : l.prix > 0 ? ' · <span style="opacity:.7">toucher pour une remise</span>' : ''); },
    function (l) { return (remiseE(l) ? '<s style="opacity:.55;font-size:.8em;margin-right:6px">' + money(l.prix * l.qty) + '</s>' : '') + money(lineTotE(l)); },
    '<div class="row"><span style="font-size:22px;font-weight:800">TOTAL</span><span class="total">' + money(cartETotal()) + '</span></div>' +
    '<button class="pay" data-a="openPay"' + (S.cartE.length ? '' : ' disabled') + '>' + (tot0 ? 'Valider (0\u00a0€)' : 'Encaisser') + '</button>', 'Panier', 'Touchez une entrée pour l’ajouter',
    money(cartETotal()));
  return html + '</div>';
}

function vCart(K, cart, unit, lineTot, footer, title, emptyTxt, barTotal) {
  var html = '';
  if (PHONE && cart.length && !S.cartOpen) {
    var nb = cart.reduce(function (a, l) { return a + l.qty; }, 0);
    html += '<button class="cartbar" data-a="openCart"><span class="n">' + nb + '</span><span>Voir ' + (K === 'B' ? 'la commande' : 'le panier') + '</span><span class="tt">' + barTotal + '</span></button>';
  }
  html += '<div class="cart' + (S.cartOpen ? ' open' : '') + '"><div class="cart-h">' + (PHONE ? '<button class="back" data-a="closeCart">← Retour</button>' : '') +
    '<h2>' + title + '</h2>' + (cart.length ? '<button class="small btn-danger" data-a="clear' + K + '">Vider</button>' : '') + '</div><div class="lines">';
  if (!cart.length) html += '<div class="empty">' + emptyTxt + '</div>';
  cart.forEach(function (l, i) {
    var clic = K === 'E' && l.prix > 0;
    html += '<div class="line"><div class="info"' + (clic ? ' data-a="remE" data-v="' + i + '" style="cursor:pointer" title="Toucher pour une remise"' : '') + '><span class="n">' + esc(l.libelle) + (l.format === 'bouteille' ? ' <span class="pill">bouteille</span>' : '') + '</span><span class="u">' + unit(l) + '</span></div>' +
      '<div class="qty"><button data-a="dec' + K + '" data-v="' + i + '" aria-label="Retirer un">−</button><span>' + l.qty + '</span><button data-a="inc' + K + '" data-v="' + i + '" aria-label="Ajouter un">+</button></div>' +
      '<span class="t">' + lineTot(l) + '</span></div>';
  });
  return html + '</div><div class="cart-f">' + footer + '</div></div>';
}

/* ================= v29 : jetons (au lieu des cartes à cases) et impression du ticket ================= */
/* Catalogue en mode « jetons » (tickets.mode = 'jetons') : jetons de plusieurs valeurs (catalogue.jetons : id, libelle, prix, couleur).
   Partie « Jetons » : vente par type et quantité, ou par budget (répartition proposée, modifiable).
   Boissons : prix en nombre de jetons de chaque type (produit.jetons = { idJeton: n }), le bar reçoit ces jetons. */
function JET() { return !!(CATALOGUE && CATALOGUE.tickets && CATALOGUE.tickets.mode === 'jetons'); }
function JETS() { return (CATALOGUE && CATALOGUE.jetons) || []; }
function jetById(id) { return JETS().filter(function (j) { return j.id === id; })[0] || null; }
function jtClean(m) { var o = {}; Object.keys(m || {}).forEach(function (k) { var n = Math.round(+m[k] || 0); if (n > 0) o[k] = n; }); return o; }
function jtAdd(a, b, mul) { var o = Object.assign({}, a || {}); Object.keys(b || {}).forEach(function (k) { o[k] = (o[k] || 0) + (b[k] || 0) * (mul || 1); }); return jtClean(o); }
function jtCount(m) { return Object.keys(m || {}).reduce(function (s, k) { return s + (m[k] || 0); }, 0); }
function jtValue(m, list) { var L = list || JETS(); return r2(Object.keys(m || {}).reduce(function (s, k) { var j = L.filter(function (x) { return x.id === k; })[0]; return s + (j ? j.prix * m[k] : 0); }, 0)); }
function jtOrder(m) { var ids = JETS().map(function (j) { return j.id; }); return Object.keys(m || {}).filter(function (k) { return m[k] > 0; }).sort(function (a, b) { var x = ids.indexOf(a), y = ids.indexOf(b); return (x < 0 ? 99 : x) - (y < 0 ? 99 : y); }); }
function jtLib(k) { var j = jetById(k); return j ? j.libelle : k; }
function jtText(m) { var ks = jtOrder(m); return ks.length ? ks.map(function (k) { return m[k] + ' × ' + jtLib(k); }).join(', ') : 'aucun jeton'; }
function jtChips(m) { return jtOrder(m).map(function (k) { var j = jetById(k); return '<span class="jchip" style="--jc:' + (j ? j.couleur : '#888') + '"><i></i>' + m[k] + ' × ' + esc(jtLib(k)) + '</span>'; }).join(' '); }
/* Budget → jetons : les plus grosses valeurs d'abord, sans dépasser le budget */
function jtSplit(budget) {
  var rest = r2(budget), o = {};
  JETS().slice().sort(function (a, b) { return b.prix - a.prix; }).forEach(function (j) { var n = Math.floor((rest + 1e-9) / j.prix); if (n > 0) { o[j.id] = n; rest = r2(rest - n * j.prix); } });
  return o;
}
if (!S.jt) S.jt = { q: {}, budget: null };
function jtTotal() { return jtValue(S.jt.q); }
function vJetons() {
  var q = S.jt.q, tot = jtTotal(), n = jtCount(q), kv = parseInt(S.kpVal, 10) || 0, sp = kv ? jtSplit(kv) : null;
  var tiles = JETS().map(function (j) {
    var c = q[j.id] || 0;
    return '<div class="jtile" style="--jc:' + j.couleur + '"><button class="jadd" data-a="jtAdd" data-v="' + esc(j.id) + '"><i></i><b>' + esc(j.libelle) + '</b><small>' + money(j.prix) + '</small></button>' +
      '<div class="jq"><button data-a="jtDec" data-v="' + esc(j.id) + '"' + (c ? '' : ' disabled') + ' aria-label="Retirer un jeton">−</button><span>' + c + '</span><button data-a="jtAdd" data-v="' + esc(j.id) + '" aria-label="Ajouter un jeton">+</button></div></div>';
  }).join('');
  var budgetInfo = S.jt.budget != null ? '<div class="hint">Budget ' + money(S.jt.budget) + ' → ' + plural(n, 'jeton') + ' pour ' + money(tot) + (S.jt.budget - tot > 0.001 ? ' · il reste ' + money(S.jt.budget - tot) : ' · budget utilisé entièrement') + '</div>' : '';
  return '<div class="body"><div class="main"><div class="tk">' +
    '<div class="panel"><div class="row"><h3>Vente en cours</h3><button class="small btn-danger" data-a="jtClear"' + (n ? '' : ' disabled') + '>Remettre à zéro</button></div>' +
      '<div class="jtiles">' + tiles + '</div>' +
      '<div class="tkbig"><span class="n">' + n + '</span><span class="l">' + (n > 1 ? 'jetons' : 'jeton') + '</span><span class="s">' + (n ? jtChips(q) : 'Touchez un jeton pour l’ajouter') + '</span><span class="e">' + money(tot) + '</span></div>' + budgetInfo +
      '<button class="pay" data-a="openPay"' + (n ? '' : ' disabled') + '>Encaisser ' + (n ? money(tot) : '') + '</button>' +
    '</div>' +
    '<div class="panel"><h3>Le client donne un budget…</h3>' +
      '<div class="kpdisp"><b>' + (S.kpVal || '0') + ' €</b><span>' + (sp ? jtText(sp) + ' = <strong>' + money(jtValue(sp)) + '</strong>' + (kv - jtValue(sp) > 0.001 ? ' · reste ' + money(kv - jtValue(sp)) : '') : 'Budget du client en €') + '</span></div>' +
      '<div class="kp">' + [1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (d) { return '<button data-a="kp" data-v="' + d + '">' + d + '</button>'; }).join('') +
        '<button data-a="kpBack" aria-label="Effacer un chiffre">⌫</button><button data-a="kp" data-v="0">0</button>' +
        '<button data-a="jtBudget" style="background:var(--acc);color:var(--on-acc);border:none;font-size:18px"' + (kv ? '' : ' disabled') + '>OK</button></div>' +
      '<div class="sub" style="font-weight:700">Budgets rapides</div>' +
      '<div class="quick">' + [10, 20, 30, 50, 100].map(function (b) { return '<button data-a="jtBudget" data-v="' + b + '">' + b + ' €</button>'; }).join('') + '</div>' +
      '<div class="sub">« OK » remplace la vente en cours par une répartition en jetons (les plus grosses valeurs d’abord), à ajuster ensuite avec + et −.</div>' +
    '</div></div></div></div>';
}
function cartBJetons() { return S.cartB.reduce(function (a, l) { return jtAdd(a, l.jetons || {}, l.qty); }, {}); }
function vBoissonsJ() {
  var cats = CATALOGUE.boissons, cat = cats.filter(function (k) { return k.id === S.bcat; })[0] || cats[0], tot = cartBJetons(), n = jtCount(tot);
  var html = '<div class="body"><div class="main"><div class="cats">' +
    cats.map(function (k) { return '<button class="cat' + (k.id === cat.id ? ' on' : '') + '" data-a="bcat" data-v="' + esc(k.id) + '">' + esc(k.nom) + '</button>'; }).join('') +
    '</div><div class="products">' +
    cat.produits.map(function (p) {
      return '<button class="prod' + (p.format === 'bouteille' ? ' btl' : '') + '" data-a="addB" data-v="' + esc(p.id) + '"><div style="display:flex;flex-direction:column;gap:2px;align-items:flex-start"><span class="m">' + esc(p.libelle) + '</span>' +
        (p.format === 'bouteille' ? '<span class="tag">Bouteille</span>' : '') + '</div><span class="p jp">' + jtChips(p.jetons) + '</span></button>';
    }).join('') + '</div></div>';
  html += vCart('B', S.cartB, function (l) { return jtText(l.jetons) + ' / unité'; }, function (l) { return plural(jtCount(l.jetons) * l.qty, 'jeton'); },
    '<div class="barrer"><b>' + n + '</b><span>' + (n > 1 ? 'jetons à recevoir' : 'jeton à recevoir') + '</span><span class="jrecv">' + (n ? jtChips(tot) : '') + '</span></div>' +
    '<button class="pay" data-a="saveB"' + (S.cartB.length ? '' : ' disabled') + '>Valider la commande</button>', 'Commande', 'Touchez une boisson pour l’ajouter', plural(n, 'jeton'));
  return html + '</div>';
}
function vOkBJ() {
  var m = S.okJetons || {};
  return '<div class="overlay"><div class="modal" data-caisse="boissons" style="width:min(560px,96vw);text-align:center"><h2>Jetons à recevoir</h2>' +
    '<div style="font-size:64px;font-weight:800;color:var(--acc)">' + jtCount(m) + '</div><div class="jrecv big">' + jtChips(m) + '</div>' +
    '<div class="sub" style="margin-top:10px">' + (S.okLines || []).map(function (l) { return l.quantite + ' × ' + esc(l.libelle); }).join(', ') + '</div>' +
    '<div class="actions" style="justify-content:center"><button class="btn btn-primary" data-a="close" style="height:60px;min-width:200px;font-size:20px">OK</button></div></div></div>';
}
Object.assign(A, {
  jtAdd: function (id) { S.jt.q[id] = (S.jt.q[id] || 0) + 1; S.jt.budget = null; },
  jtDec: function (id) { if (S.jt.q[id] > 0) S.jt.q[id]--; if (!S.jt.q[id]) delete S.jt.q[id]; S.jt.budget = null; },
  jtClear: function () { S.jt = { q: {}, budget: null }; S.kpVal = ''; },
  jtBudget: function (v) { var b = v ? +v : (parseInt(S.kpVal, 10) || 0); if (!b) return; S.jt = { q: jtSplit(b), budget: b }; S.kpVal = ''; }
});

/* ---------- Impression du ticket (Epson ePOS-Print, même imprimante que la Caisse) ----------
   Fonctionnalité « Impression du ticket » (Admin › Paramètres › Fonctionnalités). Ticket réglé dans Admin › Apparence du ticket.
   Une vente n'est jamais bloquée par l'imprimante. */
var PR_KEY = STORE_KEY + '-imprimante', PR = {};
try { PR = JSON.parse(localStorage.getItem(PR_KEY)) || {}; } catch (e) { PR = {}; }
function savePr() { try { localStorage.setItem(PR_KEY, JSON.stringify(PR)); } catch (e) {} }
function prOn() { return FEAT('imprimante') && !!PR.ip; }
function prBase(ip) { ip = String(ip || '').trim().replace(/\/+$/, ''); return /^https?:\/\//i.test(ip) ? ip : 'https://' + ip; }
var EPOS_NS = 'http://www.epson-pos.com/schemas/2011/03/epos-print', PR_ST = { state: null, text: '' }, PRQ = Promise.resolve();
function xmlEsc(t) { return String(t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' }[c]; }); }
function prDecode(st, ok, code) {
  if (st & 0x20) return { state: 'ko', text: 'Capot ouvert' };
  if (st & 0x80000) return { state: 'ko', text: 'Plus de papier' };
  if (st & (0x400 | 0x800 | 0x2000)) return { state: 'ko', text: 'Erreur imprimante' };
  if (st & 0x8) return { state: 'ko', text: 'Imprimante hors ligne' };
  if (!ok) return { state: 'ko', text: code === 'EX_TIMEOUT' ? 'Imprimante occupée (délai dépassé)' : 'Imprimante : ' + (code || 'erreur') };
  if (st & 0x20000) return { state: 'warn', text: 'Papier bientôt fini' };
  return { state: 'ok', text: 'Imprimante prête' };
}
function eposSend(inner, timeoutMs) {
  timeoutMs = timeoutMs || 10000;
  var url = prBase(PR.ip) + '/cgi-bin/epos/service.cgi?devid=local_printer&timeout=' + timeoutMs;
  var soap = '<?xml version="1.0" encoding="utf-8"?><s:Envelope xmlns:s="http://schemas.xmlsoap.org/soap/envelope/"><s:Body><epos-print xmlns="' + EPOS_NS + '">' + inner + '</epos-print></s:Body></s:Envelope>';
  var ctrl = typeof AbortController === 'function' ? new AbortController() : null, timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, timeoutMs + 5000);
  return fetch(url, { method: 'POST', body: soap, cache: 'no-store', signal: ctrl ? ctrl.signal : undefined, headers: { 'Content-Type': 'text/xml; charset=utf-8', 'If-Modified-Since': 'Thu, 01 Jan 1970 00:00:00 GMT', 'SOAPAction': '""' } })
    .then(function (r) { return r.text(); })
    .then(function (txt) {
      var res = new DOMParser().parseFromString(txt, 'text/xml').getElementsByTagName('response')[0];
      if (!res) return { ok: false, state: 'ko', text: 'Réponse inattendue de l’imprimante' };
      var ok = res.getAttribute('success') === 'true', d = prDecode(parseInt(res.getAttribute('status') || '0', 10) || 0, ok, res.getAttribute('code'));
      return { ok: ok, state: d.state, text: d.text };
    })
    .catch(function () { return { ok: false, state: 'off', text: 'Imprimante injoignable' }; })
    .then(function (r) { clearTimeout(timer); PR_ST = { state: r.state, text: r.text }; return r; });
}
/* Ticket : réglages d'Admin › Apparence du ticket (theme.json) */
function tkW() { return themeGet().ticket.papier === '58' ? 32 : 48; }
function tkTxt(s) { return String(s).replace(/[–—]/g, '-').replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/…/g, '...').replace(/−/g, '-').replace(/ /g, ' '); }
function tkMoney(n) { return (Math.round(n * 100) / 100).toFixed(2).replace('.', ','); }
function tkWrap(s, w) {
  w = w || tkW(); var out = [], line = '';
  String(s).split(/\s+/).forEach(function (word) {
    while (word.length > w) { if (line) { out.push(line); line = ''; } out.push(word.slice(0, w)); word = word.slice(w); }
    if (!word) return;
    if (!line) line = word; else if (line.length + 1 + word.length <= w) line += ' ' + word; else { out.push(line); line = word; }
  });
  if (line) out.push(line);
  return out;
}
function tkLine(left, right, w) { w = w || tkW(); left = String(left); right = String(right || ''); var sp = w - left.length - right.length; if (sp < 1) return tkWrap(left, w).concat([Array(Math.max(0, w - right.length) + 1).join(' ') + right]).join('\n'); return left + Array(sp + 1).join(' ') + right; }
var LOGO_RASTER = null, LOGO_SRC = '';
function tkPrepLogo() {
  var T = themeGet().ticket, src = T.logoTaille === 'aucun' ? '' : themeLogo('ticket') + '|' + T.logoTaille + '|' + T.papier;
  if (src === LOGO_SRC) return; LOGO_SRC = src; LOGO_RASTER = null; if (!src) return;
  try {
    var img = new Image();
    img.onload = function () {
      if (LOGO_SRC !== src) return;
      var w = Math.min(tkW() === 32 ? 384 : 576, T.logoTaille === 'petit' ? 256 : T.logoTaille === 'grand' ? 512 : 384); w -= w % 8;
      var h = Math.round(img.height * w / img.width), c = document.createElement('canvas'); c.width = w; c.height = h;
      var g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.drawImage(img, 0, 0, w, h);
      var px = g.getImageData(0, 0, w, h).data, bpr = Math.ceil(w / 8), bytes = new Uint8Array(bpr * h);
      for (var y = 0; y < h; y++) for (var x = 0; x < w; x++) { var i = (y * w + x) * 4; if (Math.min(px[i], px[i + 1], px[i + 2]) < 175) bytes[y * bpr + (x >> 3)] |= 0x80 >> (x & 7); }
      var s = ''; for (var k = 0; k < bytes.length; k++) s += String.fromCharCode(bytes[k]);
      LOGO_RASTER = { w: w, h: h, data: btoa(s) };
    };
    img.src = themeLogo('ticket');
  } catch (e) {}
}
function soTicketXml(v, opts) {
  opts = opts || {};
  var th = themeGet(), T = th.ticket, AF = T.afficher, W = tkW(), x = '<text lang="fr"/>', p = v.paiement, SEP = Array(W + 1).join(T.separateur), SEP2 = Array(W + 1).join('=');
  var big = 'dw="true" dh="true" em="true"', nobig = 'dw="false" dh="false" em="false"';
  function t(s) { x += '<text>' + xmlEsc(tkTxt(s)) + '&#10;</text>'; }
  function st(a) { x += '<text ' + a + '/>'; }
  function wr(s) { String(s).split(/\r?\n/).forEach(function (l) { if (!l.trim()) t(''); else tkWrap(l, W).forEach(function (z) { t(z); }); }); }
  st('align="' + (T.entete === 'gauche' ? 'left' : 'center') + '"');
  if (opts.duplicata) { st('reverse="true" ' + big); t(' DUPLICATA '); st('reverse="false" ' + nobig); x += '<feed line="1"/>'; }
  if (LOGO_RASTER) x += '<image width="' + LOGO_RASTER.w + '" height="' + LOGO_RASTER.h + '" color="color_1" mode="mono">' + LOGO_RASTER.data + '</image>';
  if (!LOGO_RASTER || T.nomGrand) { st(big); tkWrap(th.nom, W / 2).forEach(function (z) { t(z); }); st(nobig); }
  if (T.activite) { st('em="true"'); wr(T.activite); st('em="false"'); }
  T.adresse.forEach(function (l) { wr(l); });
  [T.telephone, T.email, T.tva ? 'TVA ' + T.tva : '', T.site].forEach(function (l) { if (l) wr(l); });
  if (T.messageEntete) { st('em="true"'); wr(T.messageEntete); st('em="false"'); }
  x += '<feed line="1"/>'; st('align="left"');
  var dt = frDate(v.horodatage) + ' ' + v.horodatage.slice(11, 16);
  if (AF.numero || AF.date) t(AF.numero ? tkLine('Ticket n° ' + v.id.split('-').pop(), AF.date ? dt : '', W) : dt);
  t(CAISSES[v.caisse] ? (v.caisse === 'tickets' && v.type === 'jetons' ? 'Jetons' : CAISSES[v.caisse].nom) : '');
  t(SEP2);
  if (v.type === 'entree') (v.lignes || []).forEach(function (l) {
    if (l.quantite === 1 && !l.remise) { t(tkLine(l.libelle, tkMoney(l.total), W)); return; }
    tkWrap(l.libelle, W).forEach(function (s) { t(s); }); t(tkLine('   ' + l.quantite + ' x ' + tkMoney(l.prixUnitaire), tkMoney(l.prixUnitaire * l.quantite), W));
    if (l.remise) t(tkLine('   Remise', '-' + tkMoney(l.remise), W));
  });
  else if (v.type === 'ticket') { t(tkLine(v.cases + ' case' + (v.cases > 1 ? 's' : '') + ' x ' + tkMoney(v.prixCase), tkMoney(v.total), W)); t('   ' + tkText(v.cases)); }
  else if (v.type === 'jetons') (v.lignes || []).forEach(function (l) { t(tkLine(l.quantite + ' x ' + l.libelle + ' (' + tkMoney(l.prixUnitaire) + ')', tkMoney(l.total), W)); });
  else if (v.type === 'commande') {
    (v.lignes || []).forEach(function (l) { t(tkLine(l.quantite + ' x ' + l.libelle + (l.format === 'bouteille' ? ' (btl)' : ''), l.totalJetons ? String(jtCount(l.totalJetons)) + ' j.' : l.totalCases + ' c.', W)); });
    t(SEP); st('em="true"');
    if (v.totalJetons) { t('JETONS A RECEVOIR'); jtOrder(v.totalJetons).forEach(function (k) { t(tkLine('  ' + jtLib(k), String(v.totalJetons[k]), W)); }); }
    else t(tkLine('CASES A BARRER', String(v.totalCases), W));
    st('em="false"');
  }
  if (p) {
    t(SEP); st(big); t(tkLine('TOTAL', tkMoney(v.total) + ' EUR', W / 2)); st(nobig);
    if (T.tauxTVA > 0) t(tkLine('dont TVA ' + String(r2(T.tauxTVA)).replace('.', ',') + ' %', tkMoney(v.total - v.total / (1 + T.tauxTVA / 100)), W));
    t(SEP);
    if (AF.paiement && p.cash > 0) t(tkLine('Cash', tkMoney(p.cash), W));
    if (AF.paiement && p.bancontact > 0) t(tkLine('Bancontact', tkMoney(p.bancontact), W));
    if (AF.paiement && p.mode === 'gratuit') t('Gratuit');
    if (AF.rendu && p.mode === 'cash' && opts.recu > 0) { t(tkLine('Reçu', tkMoney(opts.recu), W)); t(tkLine('Rendu', tkMoney(Math.max(0, opts.recu - v.total)), W)); }
  }
  if (v.annulation) { x += '<feed line="1"/>'; st('em="true"'); wr('ANNULÉ le ' + frDate(v.annulation.horodatage) + ' à ' + v.annulation.horodatage.slice(11, 16)); st('em="false"'); }
  x += '<feed line="1"/>'; st('align="center"');
  if (themeSaisonActive(T)) { st('em="true"'); wr(T.saison); st('em="false"'); }
  if (T.merci) { st('em="true"'); wr(T.merci); st('em="false"'); }
  if (T.message) { x += '<feed line="1"/>'; wr(T.message); }
  if (T.qr) x += '<feed line="1"/><symbol type="qrcode_model_2" level="level_m" width="' + (W === 32 ? 4 : 6) + '" height="0" size="0">' + xmlEsc(T.qr) + '</symbol>';
  if (T.qrTexte) wr(T.qrTexte);
  if (T.mention) { x += '<feed line="1"/>'; wr(T.mention); }
  if (opts.duplicata) { var now = isoLocal(new Date()); wr('Duplicata imprimé le ' + frDate(now) + ' à ' + now.slice(11, 16)); }
  return x + '<feed line="3"/><cut type="feed"/>';
}
function soFind(ref) { var p = String(ref || '').split('|'); return { night: p[0], v: recs(p[0]).filter(function (x) { return x.id === p[1]; })[0] }; }
function soPrint(ref, opts) {
  if (!prOn()) return; var f = soFind(ref); if (!f.v) return;
  S.lastPrint = ref; tkPrepLogo();
  PRQ = PRQ.then(function () { return new Promise(function (ok) { setTimeout(ok, LOGO_RASTER || !LOGO_SRC ? 0 : 600); }); }).then(function () {
    return eposSend(soTicketXml(f.v, opts), 15000).then(function (r) { toast(r.ok ? (opts && opts.duplicata ? 'Duplicata imprimé' : 'Ticket imprimé') : 'Ticket non imprimé : ' + r.text + ' (la vente est bien enregistrée)', r.ok ? 2500 : 6000); render(); });
  });
}
function soPrintAuto(r, opts) { if (!r || !prOn()) return; S.lastPrint = r.soiree + '|' + r.id; if (PR.auto !== false) soPrint(S.lastPrint, opts); }
function vPrinter() {
  var st = PR_ST.state ? '<div class="result ' + (PR_ST.state === 'ok' ? 'ok' : 'ko') + '" style="font-size:15px">' + esc(PR_ST.text) + '</div>' : '';
  return '<div class="overlay"><div class="modal" style="width:min(560px,96vw)"><h2>Imprimante de tickets</h2>' +
    '<div class="sub">Imprimante Epson Wi-Fi (ePOS-Print), sur le même réseau que l’appareil. Le ticket se règle dans l’Admin › Paramètres › Apparence du ticket.</div>' +
    '<label class="f">Adresse IP de l’imprimante<input type="text" data-f="prIp" value="' + esc(S.prIp != null ? S.prIp : PR.ip || '') + '" placeholder="ex. 192.168.1.50" autocomplete="off" inputmode="decimal"></label>' +
    '<label class="f" style="flex-direction:row;align-items:center;gap:10px;cursor:pointer"><input type="checkbox" data-a="prAuto"' + (PR.auto !== false ? ' checked' : '') + ' style="width:22px;height:22px"> Imprimer automatiquement après chaque vente</label>' +
    st + '<div class="actions" style="flex-wrap:wrap">' +
    (PR.ip ? '<a class="btn" href="' + esc(prBase(PR.ip)) + '" target="_blank" rel="noopener" style="display:inline-flex;align-items:center;text-decoration:none">Accepter le certificat</a><button class="btn" data-a="prTest">Ticket test</button><button class="btn btn-danger" data-a="prDel">Retirer</button>' : '') +
    '<button class="btn" data-a="close">Fermer</button><button class="btn btn-primary" data-a="prSave">Enregistrer</button></div></div></div>';
}
Object.assign(A, {
  printer: function () { S.menu = false; S.modal = 'printer'; S.prIp = null; },
  prSave: function () { var ip = String(S.prIp != null ? S.prIp : PR.ip || '').trim(); PR.ip = ip; savePr(); S.prIp = null; if (ip) { toast('Imprimante enregistrée'); eposSend('', 5000).then(render); } },
  prAuto: function () { PR.auto = PR.auto === false; savePr(); },
  prDel: function () { delete PR.ip; savePr(); PR_ST = { state: null, text: '' }; toast('Imprimante retirée'); },
  prTest: function () {
    var th = themeGet(); toast('Impression du ticket test…');
    eposSend('<text lang="fr"/><text align="center"/><text dw="true" dh="true" em="true"/><text>' + xmlEsc(tkTxt(th.nom)) + '&#10;</text><text dw="false" dh="false" em="false"/><text>Ticket test&#10;' + xmlEsc(frDate(isoLocal(new Date()))) + '&#10;</text><feed line="3"/><cut type="feed"/>', 10000)
      .then(function (r) { toast(r.ok ? 'Ticket test imprimé' : r.text + (r.state === 'off' ? ' : vérifiez l’adresse, le Wi-Fi et le certificat' : ''), 6000); render(); });
  },
  prRe: function (ref) { S.menu = false; soPrint(ref || S.lastPrint, { duplicata: true }); },
  prLast: function () { S.menu = false; if (S.lastPrint) soPrint(S.lastPrint, {}); else toast('Aucune vente à imprimer'); }
});
setTimeout(tkPrepLogo, 800);

function jtNames() { CAISSES.tickets.nom = JET() ? 'Jetons' : 'Tickets'; }
jtNames();
/* ---------- Caisse 2 : Tickets ---------- */
function vTickets() {
  if (JET()) return vJetons();
  var n = S.tk.cases, cpc = CPC(), pc = PC(), cartes = Math.floor(n / cpc), reste = n % cpc, tot = n * pc;
  var grid = '<div class="card18" style="grid-template-columns:repeat(' + Math.ceil(cpc / 2) + ',1fr)">';
  var shown = n && reste === 0 ? cpc : reste;
  for (var i = 0; i < cpc; i++) grid += '<i class="' + (i < shown ? 'on' : '') + '"></i>';
  grid += '</div>';
  var more = cartes ? (reste ? plural(cartes, 'carte complète', 'cartes complètes') + ' + la carte ci-dessus' : (cartes > 1 ? plural(cartes, 'carte complète', 'cartes complètes') : '1 carte complète')) : (n ? 'carte entamée' : 'carte de ' + cpc + ' cases à ' + money(pc) + ' la case');
  var kv = parseInt(S.kpVal, 10) || 0, prev;
  if (S.kpMode === 'cases') prev = kv ? plural(kv, 'case') + ' = <strong>' + money(kv * pc) + '</strong>' : 'Nombre de cases demandé';
  else prev = kv ? 'Max <strong>' + plural(Math.floor(kv / pc), 'case') + '</strong> = ' + money(Math.floor(kv / pc) * pc) + (kv % pc ? ' · reste ' + money(kv % pc) : '') : 'Budget du client en €';
  var budgetInfo = S.tk.budget != null ? '<div class="hint">Budget ' + money(S.tk.budget) + ' → <strong>' + plural(n, 'case') + '</strong> pour ' + money(tot) +
    (S.tk.budget - tot > 0 ? ' · il reste ' + money(S.tk.budget - tot) + ' (moins d’une case)' : ' · budget utilisé entièrement') + '</div>' : '';
  return '<div class="body"><div class="main"><div class="tk">' +
    '<div class="panel"><div class="row"><h3>Vente en cours</h3><button class="small btn-danger" data-a="tkClear"' + (n ? '' : ' disabled') + '>Remettre à zéro</button></div>' +
      '<div class="tkbig"><span class="n">' + n + '</span><span class="l">' + (n > 1 ? 'cases' : 'case') + '</span><span class="s">' + tkText(n) + '</span>' +
        '<div style="height:8px"></div>' + grid + '<span class="cards-more">' + more + '</span>' +
        '<span class="e">' + money(tot) + '</span></div>' + budgetInfo +
      '<div class="tkbtns">' +
        '<button class="plus" data-a="tkAdd" data-v="' + cpc + '">+ 1 carte<small>' + cpc + ' cases · ' + money(cpc * pc) + '</small></button>' +
        '<button class="plus" data-a="tkAdd" data-v="1">+ 1 case<small>' + money(pc) + '</small></button>' +
        '<button data-a="tkAdd" data-v="-' + cpc + '"' + (n >= cpc ? '' : ' disabled') + '>− 1 carte<small>−' + cpc + ' cases</small></button>' +
        '<button data-a="tkAdd" data-v="-1"' + (n ? '' : ' disabled') + '>− 1 case<small>−' + money(pc) + '</small></button>' +
      '</div>' +
      
      '<button class="pay" data-a="openPay"' + (n ? '' : ' disabled') + '>Encaisser ' + (n ? money(tot) : '') + '</button>' +
    '</div>' +
    '<div class="panel"><h3>Le client demande…</h3>' +
      '<div class="seg" style="align-self:stretch"><button style="flex:1" class="' + (S.kpMode === 'cases' ? 'on' : '') + '" data-a="kpMode" data-v="cases">Un nombre de cases</button><button style="flex:1" class="' + (S.kpMode === 'budget' ? 'on' : '') + '" data-a="kpMode" data-v="budget">Un budget (€)</button></div>' +
      '<div class="kpdisp"><b>' + (S.kpVal || '0') + (S.kpMode === 'budget' ? ' €' : '') + '</b><span>' + prev + '</span></div>' +
      '<div class="kp">' + [1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (d) { return '<button data-a="kp" data-v="' + d + '">' + d + '</button>'; }).join('') +
        '<button data-a="kpBack" aria-label="Effacer un chiffre">⌫</button><button data-a="kp" data-v="0">0</button>' +
        '<button data-a="kpApply" style="background:var(--acc);color:var(--on-acc);border:none;font-size:18px"' + (kv ? '' : ' disabled') + '>OK</button></div>' +
      '<div class="sub" style="font-weight:700">Budgets rapides</div>' +
      '<div class="quick">' + [10, 20, 30, 50, 100].map(function (b) { return '<button data-a="budget" data-v="' + b + '">' + b + ' €</button>'; }).join('') + '</div>' +
      '<div class="sub">« OK » remplace la vente en cours. Avec un budget, l’app calcule le maximum de cases possible (' + money(pc) + ' la case).</div>' +
    '</div></div></div></div>';
}

/* ---------- Caisse 3 : Boissons ---------- */
function vBoissons() {
  if (JET()) return vBoissonsJ();
  var cats = CATALOGUE.boissons, cat = cats.filter(function (k) { return k.id === S.bcat; })[0] || cats[0], pc = PC(), tot = cartBCases();
  var html = '<div class="body"><div class="main"><div class="cats">' +
    cats.map(function (k) { return '<button class="cat' + (k.id === cat.id ? ' on' : '') + '" data-a="bcat" data-v="' + esc(k.id) + '">' + esc(k.nom) + '</button>'; }).join('') +
    '</div><div class="products">' +
    cat.produits.map(function (p) {
      return '<button class="prod' + (p.format === 'bouteille' ? ' btl' : '') + '" data-a="addB" data-v="' + esc(p.id) + '"><div style="display:flex;flex-direction:column;gap:2px;align-items:flex-start"><span class="m">' + esc(p.libelle) + '</span>' +
        (p.format === 'bouteille' ? '<span class="tag">Bouteille</span>' : '') + '</div><span class="p">' + plural(p.cases, 'case') + '<small>' + money(p.cases * pc) + '</small></span></button>';
    }).join('') + '</div></div>';
  html += vCart('B', S.cartB, function (l) { return plural(l.cases, 'case') + ' / unité'; }, function (l) { return plural(l.cases * l.qty, 'case'); },
    '<div class="barrer"><b>' + tot + '</b><span>' + (tot > 1 ? 'cases à barrer' : 'case à barrer') + '</span><span style="text-transform:none;letter-spacing:0;font-size:14px;color:var(--faint)">valeur ' + money(tot * pc) + '</span></div>' +
    '<button class="pay" data-a="saveB"' + (S.cartB.length ? '' : ' disabled') + '>Valider la commande</button>', 'Commande', 'Touchez une boisson pour l’ajouter', plural(tot, 'case'));
  return html + '</div>';
}

/* ---------- Historique ---------- */
function nightsList(extra) {
  var t = tonight(), ds = Object.keys(S.nights).filter(function (d) { return S.nights[d] && S.nights[d].length; });
  (extra || []).forEach(function (d) { if (ds.indexOf(d) < 0) ds.push(d); });
  if (ds.indexOf(t) < 0) ds.push(t);
  return ds.sort().reverse().slice(0, 7);
}
function payText(p) { return p.mode === 'gratuit' ? 'Gratuit (0\u00a0€)' : p.mode === 'cash' ? 'Cash' : p.mode === 'bancontact' ? 'Bancontact' : 'Mixte · cash ' + money(p.cash) + ' + BC ' + money(p.bancontact); }
function vHist() {
  var days = nightsList(), night = days.indexOf(S.histNight) >= 0 ? S.histNight : tonight();
  var all = recs(night).filter(function (r) { return r.caisse === S.caisse; }), ok = valid(all), nAnn = all.length - ok.length;
  var html = '<div class="hist"><div class="hhead"><h2>' + CAISSES[S.caisse].nom + ' · ' + nightLabel(night).toLowerCase() + '</h2>' +
    (days.length > 1 ? '<div class="hdays">' + days.map(function (d) { return '<button class="choice' + (d === night ? ' on' : '') + '" data-a="histNight" data-v="' + d + '">' + (d === tonight() ? 'Ce soir' : frDate(d).slice(0, 5)) + '</button>'; }).join('') + '</div>' : '') + '</div>';
  if (!all.length) return html + '<div class="empty" style="padding:60px">Rien d’enregistré pour cette soirée sur cet appareil</div></div>';
  var R = summarize(ok), sum;
  if (S.caisse === 'entrees') sum = plural(R.entrees.personnes + R.entrees.preventes, 'entrée') + ' (' + (R.entrees.personnes - R.entrees.invites) + ' payantes, ' + R.entrees.invites + ' invités, ' + R.entrees.preventes + ' préventes QR) · ' + money(R.entrees.recette);
  else if (S.caisse === 'tickets') sum = plural(R.tickets.ventes, 'vente') + ' · ' + (JET() ? plural(jtCount(R.jetons.vendus), 'jeton') : plural(R.tickets.cases, 'case')) + ' · ' + money(R.tickets.recette);
  else sum = plural(R.boissons.commandes, 'commande') + ' · ' + (JET() ? plural(jtCount(R.jetons.recus), 'jeton') + ' reçu' + (jtCount(R.jetons.recus) > 1 ? 's' : '') : plural(R.boissons.cases, 'case') + ' à barrer');
  html += '<div class="hsum"><strong>' + sum + '</strong>' + (nAnn ? '<span class="sub">' + nAnn + ' annulé' + (nAnn > 1 ? 's' : '') + ', non compté' + (nAnn > 1 ? 's' : '') + '</span>' : '') + '</div><div class="table">';
  all.slice().reverse().forEach(function (v) {
    var lines, pm = '', tt;
    if (v.type === 'prevente' && v.sansQR) { lines = ['Prévente sans QR <span class="pill warn">justificatif</span>', '<span class="sub">justificatif de paiement</span>']; tt = '0\u00a0€'; pm = 'Prévente'; }
    else if (isQ(v)) { lines = ['Prévente QR' + (nbQ(v) > 1 ? ' · <strong>' + nbQ(v) + ' entrées</strong>' : '') + (v.forcee ? ' <span class="pill warn">' + ({ format: 'QR non reconnu accepté', inconnu: 'hors liste, accepté', date: 'autre soirée, accepté', nonpaye: 'non payé, accepté' }[v.anomalie] || 'doublon accepté') + '</span>' : v.controle === 'liste' ? ' <span class="pill">liste ✓</span>' : ''), '<span class="sub" style="word-break:break-all">' + esc(v.code) + '</span>']; tt = '0 €'; pm = 'Prévente'; }
    else if (v.type === 'entree') { lines = v.lignes.map(function (l) { return l.quantite + ' × ' + esc(l.libelle) + (l.remise ? ' <span class="pill warn">remise −' + money(l.remise) + '</span>' : ''); }); pm = payText(v.paiement); tt = money(v.total); }
    else if (v.type === 'jetons') { lines = [jtChips(v.jetons)]; if (v.budget) lines.push('<span class="sub">budget ' + money(v.budget) + '</span>'); pm = payText(v.paiement); tt = money(v.total); }
    else if (v.type === 'ticket') { lines = [plural(v.cases, 'case') + ' (' + tkText(v.cases) + ')']; if (v.budget) lines.push('<span class="sub">budget ' + money(v.budget) + '</span>'); pm = payText(v.paiement); tt = money(v.total); }
    else { lines = v.lignes.map(function (l) { return l.quantite + ' × ' + esc(l.libelle) + (l.format === 'bouteille' ? ' (bouteille)' : '') + ' · ' + (l.totalJetons ? jtText(l.totalJetons) : plural(l.totalCases, 'case')); }); pm = v.totalJetons ? 'jetons reçus' : 'à barrer'; tt = v.totalJetons ? plural(jtCount(v.totalJetons), 'jeton') : plural(v.totalCases, 'case'); }
    var an = v.annulation;
    html += '<div class="sale' + (an ? ' cancelled' : '') + '"><span class="h">' + hhmm(v.horodatage) + '</span><div class="l">' + lines.map(function (x) { return '<span>' + x + '</span>'; }).join('') +
      (an ? '<span class="annul">Annulé à ' + hhmm(an.horodatage) + (an.motif ? ' · ' + esc(an.motif) : '') + '</span>' : '') + '</div>' +
      '<span class="pm">' + pm + '</span><span class="tt">' + tt + '</span><span class="act">' + (an || !prOn() ? '' : '<button class="btn" data-a="prRe" data-v="' + esc(night + '|' + v.id) + '">Ticket</button> ') + (an ? '' : '<button class="btn btn-danger" data-a="askCancel" data-v="' + esc(night + '|' + v.id) + '">Annuler</button>') + '</span></div>';
  });
  return html + '</div></div>';
}

/* ---------- Bilan de la soirée ---------- */
function vBilanJetons(R) {
  var rows = JETS().map(function (j) { var a = R.jetons.vendus[j.id] || 0, b = R.jetons.recus[j.id] || 0; return '<tr><td><span class="jchip" style="--jc:' + j.couleur + '"><i></i>' + esc(j.libelle) + '</span> <span class="sub">' + money(j.prix) + '</span></td><td class="n">' + a + '</td><td class="n hide-phone">' + money(a * j.prix) + '</td><td class="n">' + b + '</td><td class="n">' + (a - b) + '</td></tr>'; }).join('');
  return '<section class="sect"><h3><i style="background:var(--leaf)"></i>Jetons</h3><div class="bgrid">' +
    '<div class="kpi"><span>Jetons vendus</span><b>' + jtCount(R.jetons.vendus) + '</b><small>' + money(R.tickets.recette) + '</small></div>' +
    '<div class="kpi"><span>Reçus au bar</span><b>' + jtCount(R.jetons.recus) + '</b><small>valeur ' + money(jtValue(R.jetons.recus)) + '</small></div>' +
    '<div class="kpi"><span>Encore en poche</span><b>' + (jtCount(R.jetons.vendus) - jtCount(R.jetons.recus)) + '</b><small>vendus − reçus</small></div>' +
    '<div class="kpi"><span>Ventes</span><b>' + R.tickets.ventes + '</b></div></div>' +
    '<div style="height:12px"></div><table class="btable"><thead><tr><th>Jeton</th><th class="n">Vendus</th><th class="n hide-phone">Montant</th><th class="n">Reçus</th><th class="n">Écart</th></tr></thead><tbody>' + rows + '</tbody></table></section>';
}
function vBilan() {
  var nights = nightsList(Object.keys(S.imports)), night = S.bilanNight && nights.indexOf(S.bilanNight) >= 0 ? S.bilanNight : tonight();
  var R = summarize(bilanRecords(night)), pc = PC(), files = S.importFiles.filter(function (f) { return f.soiree === night; });
  var vip = (R.entrees.produits.vip || {}).quantite || 0, ecart = R.tickets.cases - R.boissons.cases;
  function kpi(lbl, val, small) { return '<div class="kpi"><span>' + lbl + '</span><b>' + val + '</b>' + (small ? '<small>' + small + '</small>' : '') + '</div>'; }
  var html = '<div class="full" data-caisse="boissons"><div class="header"><img src="' + themeLogo('square') + '" alt="Accueil" data-a="goHome">' +
    '<h2 style="margin:0;font-size:' + (PHONE ? '18' : '22') + 'px;font-weight:800">Bilan</h2><div style="flex:1"></div>' +
    '<button class="btn" data-a="bilanBack" style="height:46px">← Retour</button></div><div class="bilan">';
  html += '<div class="hhead" style="margin:0 auto"><h2 style="margin:0;font-size:24px">' + nightLabel(night) + '</h2>' +
    (nights.length > 1 ? '<div class="hdays">' + nights.map(function (d) { return '<button class="choice' + (d === night ? ' on' : '') + '" data-a="bilanNight" data-v="' + d + '">' + (d === tonight() ? 'Ce soir' : frDate(d).slice(0, 5)) + '</button>'; }).join('') + '</div>' : '') + '</div>';
  html += '<div class="srcs">Données : <strong>cet appareil (' + esc(devName()) + ')</strong>' +
    (files.length ? ' + ' + files.map(function (f) { return '<strong>' + esc(f.appareilNom) + '</strong> (' + f.n + ')'; }).join(', ') : '') +
    '. Pour le bilan complet, chaque appareil envoie sa soirée sur GitHub (menu ⋮), puis « Charger depuis GitHub » ici. Sans réseau : exporter les fichiers et les importer.' +
    '<div class="actions" style="justify-content:flex-start;margin-top:10px">' +
    (ghConfigured() ? '<button class="btn btn-primary" data-a="ghLoad"' + (S.ghBusy ? ' disabled' : '') + '>' + (S.ghBusy === 'load' ? 'Chargement…' : 'Charger depuis GitHub') + '</button>' : '') +
    '<button class="btn" data-a="importFiles">Importer des fichiers</button>' +
    (S.importFiles.length ? '<button class="btn btn-danger" data-a="clearImports">Retirer les imports</button>' : '') +
    '<button class="btn" data-a="csv">Exporter le bilan (CSV)</button></div></div>';

  html += '<section class="sect"><h3><i style="background:var(--gold)"></i>Recette</h3><div class="bgrid">' +
    kpi('Total encaissé', money(R.recette)) + kpi('Cash', money(R.cash)) + kpi('Bancontact', money(R.bancontact)) +
    kpi('Entrées', money(R.entrees.recette)) + kpi(JET() ? 'Jetons' : 'Tickets', money(R.tickets.recette)) + '</div></section>';

  html += '<section class="sect"><h3><i style="background:var(--gold)"></i>Entrées</h3><div class="bgrid">' +
    kpi('Entrées totales', R.entrees.personnes + R.entrees.preventes, 'payantes + préventes') +
    kpi('Entrées payantes', R.entrees.personnes - R.entrees.invites, money(((R.entrees.produits.entree || {}).total) || 0)) +
    kpi('Préventes QR', R.entrees.preventes, R.entrees.forcees ? [['doublon', 'doublon'], ['format', 'QR non reconnu'], ['inconnu', 'hors liste']].filter(function (x) { return R.entrees.anomalies[x[0]]; }).map(function (x) { return R.entrees.anomalies[x[0]] + ' ' + x[1] + ' accepté' + (R.entrees.anomalies[x[0]] > 1 ? 's' : ''); }).join(', ') : 'aucune anomalie acceptée') +
    kpi('Tables VIP', vip, money(((R.entrees.produits.vip || {}).total) || 0)) + '</div></section>';

  html += JET() ? vBilanJetons(R) : '<section class="sect"><h3><i style="background:var(--leaf)"></i>Tickets</h3><div class="bgrid">' +
    kpi('Cases vendues', R.tickets.cases, money(R.tickets.cases * pc)) +
    kpi('Équivalent cartes', String(r2(R.tickets.cases / CPC())).replace('.', ','), 'de ' + CPC() + ' cases') +
    kpi('Cartes complètes', R.tickets.cartes, plural(R.tickets.casesSeules, 'case') + ' à l’unité') +
    kpi('Ventes', R.tickets.ventes, R.tickets.ventes ? 'moy. ' + String(r2(R.tickets.cases / R.tickets.ventes)).replace('.', ',') + ' cases' : '') + '</div></section>';

  html += '<section class="sect"><h3><i style="background:var(--mint)"></i>Boissons</h3><div class="bgrid">' +
    kpi('Commandes', R.boissons.commandes) + (JET() ? kpi('Jetons reçus', jtCount(R.jetons.recus), 'valeur ' + money(jtValue(R.jetons.recus))) + '</div>' : kpi('Cases barrées', R.boissons.cases, 'valeur ' + money(R.boissons.cases * pc)) +
    kpi('Cases non barrées', ecart, ecart >= 0 ? 'vendues − barrées (cartes encore en poche)' : 'plus barrées que vendues : fichiers manquants ?') + '</div>');
  var prods = Object.keys(R.boissons.produits).map(function (k) { return R.boissons.produits[k]; });
  if (prods.length) {
    var max = Math.max.apply(null, prods.map(function (p) { return p.quantite; }));
    html += '<div style="height:12px"></div><table class="btable"><thead><tr><th>Boisson</th><th class="n">Qté</th><th class="hide-phone" style="width:30%"></th><th class="n">' + (JET() ? 'Jetons' : 'Cases') + '</th><th class="n hide-phone">Valeur</th></tr></thead><tbody>';
    CATALOGUE.boissons.map(function (k) { return k.nom; }).concat(Object.keys(R.boissons.categories)).filter(function (v, i, a) { return a.indexOf(v) === i && R.boissons.categories[v]; }).forEach(function (cn) {
      var kc = R.boissons.categories[cn];
      html += '<tr class="cat"><td>' + esc(cn) + '</td><td class="n">' + kc.quantite + '</td><td class="hide-phone"></td><td class="n">' + (JET() ? kc.jt : kc.cases) + '</td><td class="n hide-phone">' + money(JET() ? kc.val : kc.cases * pc) + '</td></tr>';
      prods.filter(function (p) { return p.categorie === cn; }).sort(function (a, b) { return b.quantite - a.quantite; }).forEach(function (p) {
        html += '<tr><td>' + esc(p.libelle) + (p.format === 'bouteille' ? ' <span class="pill">bouteille</span>' : '') + '</td><td class="n">' + p.quantite + '</td>' +
          '<td class="hide-phone"><div class="bar"><i style="width:' + Math.round(p.quantite * 100 / max) + '%"></i></div></td><td class="n">' + (JET() ? p.jt : p.cases) + '</td><td class="n hide-phone">' + money(JET() ? p.val : p.cases * pc) + '</td></tr>';
      });
    });
    html += '</tbody></table>';
  } else html += '<div class="sub" style="margin-top:10px">Aucune commande enregistrée pour cette soirée.</div>';
  html += '</section>';

  var hs = Object.keys(R.heures).map(Number).sort(function (a, b) { return (a < 12 ? a + 24 : a) - (b < 12 ? b + 24 : b); });
  if (hs.length) {
    var mx = 1; hs.forEach(function (h) { mx = Math.max(mx, R.heures[h].entrees, R.heures[h].commandes); });
    html += '<section class="sect"><h3><i style="background:var(--text)"></i>Activité par heure</h3><div class="hours">' + hs.map(function (h) {
      var b = R.heures[h];
      return '<div class="hcol" title="' + h + ' h : ' + b.entrees + ' entrées, ' + b.commandes + ' commandes"><div class="bars"><i style="height:' + Math.round(b.entrees * 100 / mx) + '%;background:var(--gold)"></i><i style="height:' + Math.round(b.commandes * 100 / mx) + '%;background:var(--mint)"></i></div><span>' + h + 'h</span></div>';
    }).join('') + '</div><div class="legend"><span><i style="background:var(--gold)"></i>Entrées (payantes + préventes)</span><span><i style="background:var(--mint)"></i>Commandes boissons</span></div></section>';
  }
  return html + '</div></div>';
}

/* ---------- Menu ⋮ ---------- */
function vMenu() {
  if (!S.menu) return '';
  function tile(a, icon, label, sub, v) { return '<button class="mtile" data-a="' + a + '"' + (v ? ' data-v="' + v + '"' : '') + '>' + svg(icon) + '<span class="mt-l">' + label + '</span>' + (sub ? '<span class="mt-s">' + sub + '</span>' : '') + '</button>'; }
  return '<div class="menu-back" data-a="toggleMenu"></div><div class="menu" role="menu">' +
    '<div class="mgroup">Soirée</div><div class="mgrid">' +
      (ghConfigured() ? tile('ghSend', I.up, S.ghBusy && S.ghBusy !== 'load' ? 'Envoi en cours…' : 'Envoyer maintenant', (autoStatus() || {}).court || '') : '') +
      tile('download', I.down, 'Exporter la soirée', 'Fichier des 3 caisses de cet appareil') +
      tile('showDays', I.cal, 'Soirées enregistrées', 'Télécharger, effacer, mémoire') + '</div>' +
    '<div class="mgroup">Appareil</div><div class="mgrid">' +
      tile('checkCat', I.refresh, S.catLoading ? 'Vérification…' : 'Vérifier le catalogue', S.siteUpdate ? 'Mise à jour disponible' : 'Installé : v' + CATALOGUE.version) +
      /* TEST UNIQUEMENT : à retirer avant la soirée (TEST_EFFACER_PREVENTES = false) */
      (TEST_EFFACER_PREVENTES ? tile('testDelQ', I.qr, 'TEST · Effacer les préventes', plural(countQ(), 'prévente') + ' scannée' + (countQ() > 1 ? 's' : '') + ' sur l\u2019appareil') : '') +
      (FEAT('imprimante') ? tile('printer', I.print, 'Imprimante', PR.ip ? esc(PR.ip) + (PR.auto === false ? ' · impression à la demande' : '') : 'À régler') + (PR.ip ? tile('prLast', I.print, 'Imprimer le dernier ticket', '') : '') : '') +
      tile('device', I.tablet, 'Nom de l’appareil', devName()) +
      (profilsOn() ? tile('profilChange', I.refresh, 'Changer de profil', 'Profil : ' + esc(profilNom())) : '') +
      tile('goHome', I.home, 'Accueil', 'Choisir une autre caisse') + '</div>' +
    '<div class="meta">' + esc(catalogueLabel(CATALOGUE)) + ' · appareil ' + esc(DEV.id) + '</div></div>';
}

/* ---------- Fenêtres ---------- */
function vPay() {
  var t = payTotal(), rec = num(S.received), ch = rec - t, mixC = num(S.mix);
  var can = S.payMode === 'cash' ? rec >= t - 0.001 : S.payMode === 'mix' ? (mixC > 0 && mixC < t) : true;
  var what = S.caisse === 'entrees' ? S.cartE.map(function (l) { return l.qty + ' × ' + esc(l.libelle); }).join(', ') : JET() ? jtText(S.jt.q) : plural(S.tk.cases, 'case') + ' (' + tkText(S.tk.cases) + ')';
  var html = '<div class="overlay"><div class="modal paymodal" style="width:min(640px,96vw)" data-caisse="' + S.caisse + '"><div class="row"><div><h2>Encaissement</h2><div class="sub">' + what + '</div></div><span style="font-size:40px;font-weight:800">' + money(t) + '</span></div>' +
    '<div class="modes"><button class="mode' + (S.payMode === 'cash' ? ' on' : '') + '" data-a="mode" data-v="cash">Cash</button><button class="mode' + (S.payMode === 'bc' ? ' on' : '') + '" data-a="mode" data-v="bc">Bancontact</button><button class="mode' + (S.payMode === 'mix' ? ' on' : '') + '" data-a="mode" data-v="mix">Mixte</button></div>';
  var body;
  if (S.payMode === 'cash') {
    body = '<div class="sub" style="font-weight:700">Billets reçus</div><div class="bills">' +
      BILLS.map(function (b) { return '<button class="bill" data-a="bill" data-v="' + b + '">' + b + ' €</button>'; }).join('') + '<button class="bill exact" data-a="exact">Montant exact</button></div>' +
      '<div style="display:flex;gap:12px;align-items:flex-end"><label class="f" style="flex:1">Montant reçu (€)<input type="text" inputmode="decimal" data-f="received" value="' + esc(S.received) + '" placeholder="0" autocomplete="off"></label><button class="btn btn-danger" data-a="resetReceived">Effacer</button></div>' +
      '<div class="result' + (ch >= -0.001 ? '' : ' ko') + '"><b>' + (ch >= -0.001 ? 'À rendre' : 'Il manque') + '</b><span>' + money(Math.abs(ch)) + '</span></div>';
  } else if (S.payMode === 'bc') {
    body = '<div class="result" style="display:block;font-size:18px;line-height:1.5">Encaissez <strong style="white-space:nowrap;font-size:1.25em">' + money(t) + '</strong> sur le terminal, puis validez.</div>';
  } else {
    body = '<div class="sub" style="font-weight:700">Billets reçus (part cash)</div><div class="bills">' +
      BILLS.map(function (b) { return '<button class="bill" data-a="bill" data-v="' + b + '">' + b + ' €</button>'; }).join('') + '<button class="bill" data-a="resetMix" style="font-size:15px;color:var(--red)">Effacer</button></div>' +
      '<label class="f">Part payée en cash (€)<input type="text" inputmode="decimal" data-f="mix" value="' + esc(S.mix) + '" placeholder="0" autocomplete="off"></label>' +
      (mixC >= t - 0.001 && mixC > 0 ? '<div class="result ko"><b>Le cash couvre tout</b><span style="font-size:18px">Choisissez « Cash »</span></div>'
        : '<div class="result"><b>Reste en Bancontact</b><span>' + money(Math.max(0, t - mixC)) + '</span></div>');
  }
  html += '<div class="paybody' + (S.payMode === 'bc' ? ' mid' : '') + '">' + body + '</div>';
  return html + '<div class="actions"><button class="btn" data-a="close" style="height:60px">Retour</button><button class="btn btn-primary" data-a="validate" style="height:60px;font-size:20px;padding:0 36px"' + (can ? '' : ' disabled') + '>Valider la vente</button></div></div></div>';
}

function vScan() {
  var s = S.scan || {}, msg = '';
  if (s.state === 'count') {
    var qs = ''; var mx = s.max || MAX_QR; for (var k = 1; k <= Math.min(6, mx); k++) qs += '<button class="btn' + (s.n === k ? ' btn-primary' : '') + '" data-a="scanSetN" data-v="' + k + '" style="flex:1;height:56px;font-size:22px;font-weight:800;min-width:0;padding:0">' + k + '</button>';
    msg = '<div class="scanmsg ok" style="gap:12px"><big>' + (s.anomalie ? '⚠ QR accepté' : '✓ QR valide') + '</big><code>' + esc(String(s.code).slice(0, 160)) + '</code>' +
      (s.billet && s.billet.n ? '<span style="font-size:20px;font-weight:800;color:#fff">Billet : ' + plural(s.billet.n, 'entrée') + (s.billet.s ? ' · soirée du ' + frDate(s.billet.s).slice(0, 5) : '') + '</span>' : '') +
      (s.deja && s.deja.n ? '<span style="background:rgba(150,95,10,.9);color:#fff;padding:6px 12px;border-radius:10px;font-size:16px">Déjà validé ce soir : <strong>' + plural(s.deja.n, 'entrée') + '</strong> (dernière à ' + hhmm(s.deja.h) + ')' + (s.billet && s.billet.n && s.deja.n >= s.billet.n ? ' · <strong>toutes les entrées du billet sont passées</strong>' : '') + '</span>' : '') +
      '<span style="font-size:18px;font-weight:700">Nombre d\u2019entrées à valider ?' + (mx ? ' <span style="font-weight:600;opacity:.85">(maximum ' + mx + ')</span>' : '') + '</span>' +
      '<div style="display:flex;gap:6px;width:100%">' + qs + '</div>' +
      '<div style="display:flex;align-items:center;justify-content:center;gap:18px"><button class="btn" data-a="scanN" data-v="-1" style="width:64px;height:64px;font-size:30px"' + (s.n > 1 ? '' : ' disabled') + '>−</button>' +
      '<b style="font-size:54px;min-width:80px;text-align:center;line-height:1">' + s.n + '</b><button class="btn" data-a="scanN" data-v="1" style="width:64px;height:64px;font-size:30px"' + (s.n < mx ? '' : ' disabled') + '>+</button></div></div>';
  }
  else if (s.state === 'ok') msg = '<div class="scanmsg ok"><big>✓ ' + plural(s.n || 1, 'entrée') + ' validée' + ((s.n || 1) > 1 ? 's' : '') + '</big><code>' + esc(s.code) + '</code><span>' + (s.forcee ? 'Entrée acceptée malgré l\u2019alerte' : 'Prévente enregistrée') +
    (s.forcee ? '' : s.controle === 'liste' ? ' · billet trouvé dans la liste' : s.controle === 'format' ? ' · QR officiel (format)' : '') + '</span></div>';
  else if (s.state === 'format') msg = '<div class="scanmsg dup"><big>✗ QR non reconnu</big><code>' + esc(String(s.raw).slice(0, 160)) + '</code><span>Ce n\u2019est pas un QR de prévente officiel Soirée</span></div>';
  else if (s.state === 'date') msg = '<div class="scanmsg dup"><big>✗ Mauvaise soirée</big><code>' + esc(s.code) + '</code><span>Billet pour la soirée du <strong>' + frDate(s.billet.s) + '</strong>' + (s.billet.n ? ' (' + plural(s.billet.n, 'entrée') + ')' : '') + '</span></div>';
  else if (s.state === 'nonpaye') msg = '<div class="scanmsg dup" style="background:rgba(150,95,10,.94)"><big>⚠ Paiement non confirmé</big><code>' + esc(s.code) + '</code><span>Billet ' + (s.billet.n ? 'de ' + plural(s.billet.n, 'entrée') + ' ' : '') + 'enregistré, mais <strong>pas marqué payé</strong> dans la liste. Demander la preuve de paiement.</span></div>';
  else if (s.state === 'inconnu') msg = '<div class="scanmsg dup"><big>✗ Billet inconnu</big><code>' + esc(s.code) + '</code><span>QR au bon format mais <strong>absent de la liste</strong> des préventes vendues</span></div>';
  else if (s.state === 'dup') msg = '<div class="scanmsg dup"><big>✗ Déjà scannée</big><code>' + esc(s.code) + '</code><span>Première entrée ' + (s.prev.soiree !== tonight() ? 'le ' + frDate(s.prev.soiree) + ' ' : '') + 'à <strong>' + hhmm(s.prev.horodatage) + '</strong>' + (s.prev.appareil ? ' (' + esc(s.prev.appareil.nom) + ')' : '') + '</span></div>';
  else if (s.cam === 'nodet') msg = '<div class="scanmsg info">La lecture des QR codes n’est pas disponible dans ce navigateur.<br>Utilisez Chrome sur la tablette, ou saisissez le code ci-dessous.</div>';
  else if (s.cam === 'denied') msg = '<div class="scanmsg info">Caméra inaccessible.<br>Autorisez la caméra pour cette app (icône à gauche de l’adresse dans Chrome), ou saisissez le code ci-dessous.</div>';
  else if (s.cam === 'starting') msg = '<div class="scanmsg info">Démarrage de la caméra…</div>';
  var acts = s.state === 'dup' || s.state === 'format' || s.state === 'inconnu' || s.state === 'date' || s.state === 'nonpaye'
    ? '<button class="btn" data-a="scanForce" style="border-color:var(--amber);color:var(--amber)">Laisser entrer quand même</button><button class="btn btn-primary" data-a="scanRefuse" style="background:var(--red);color:#fff">Refuser · scanner le suivant</button>'
    : s.state === 'count' ? '<button class="btn" data-a="scanRefuse">Annuler · scanner le suivant</button><button class="btn btn-primary" data-a="scanOk" style="flex:1;height:60px;font-size:20px">Valider ' + plural(s.n, 'entrée') + '</button>'
    : s.state === 'ok' ? '<button class="btn btn-primary" data-a="scanNext">Scanner le suivant</button>' : '';
  var n = summarize(recs(tonight())).entrees.preventes;
  return '<div class="overlay"><div class="modal" style="width:min(640px,96vw)" data-caisse="entrees"><div class="row"><div><h2>Prévente QR</h2><div class="sub">' + plural(n, 'entrée') + ' en prévente ce soir sur cet appareil</div></div><button class="btn" data-a="close">Fermer</button></div>' +
    '<div class="scanbox' + (s.state === 'count' ? ' count' : '') + '"><div id="camslot"></div>' + (s.cam === 'on' && s.state === 'live' ? '<div class="scanframe"></div>' : '') + msg + '</div>' +
    (acts ? '<div class="actions">' + acts + '</div>' : '') +
    (s.state === 'count' ? '' : '<div style="display:flex;gap:10px;align-items:flex-end"><label class="f" style="flex:1">Ou saisir le code du billet<input type="text" data-f="scanCode" value="' + esc(S.scanCode || '') + '" placeholder="code de la prévente" autocomplete="off" autocapitalize="none" spellcheck="false"></label>' +
    '<button class="btn" data-a="scanManual"' + ((S.scanCode || '').trim() && s.state !== 'dup' ? '' : ' disabled') + '>Valider</button></div>') +
    '<div class="row" style="padding:10px 14px;border:1px solid var(--line2);border-radius:12px;flex-wrap:wrap"><span class="sub" style="font-weight:700">' + plistLabel() + '</span></div>' +
    '<div class="sub">Un QR code peut valoir plusieurs entrées et peut être lu plusieurs fois (pas de contrôle des doublons).</div></div></div>';
}

function vOkB() {
  if (S.okJetons) return vOkBJ();
  var n = S.okCases, cpc = CPC(), c = Math.floor(n / cpc), r = n % cpc;
  function box(v, l) { return '<div class="result" style="flex:1;display:flex;flex-direction:column;gap:2px;padding:12px"><span style="font-size:40px;font-weight:800;line-height:1">' + v + '</span><b style="font-size:15px">' + l + '</b></div>'; }
  return '<div class="overlay"><div class="modal" style="width:min(480px,96vw);align-items:center;text-align:center" data-caisse="boissons">' +
    '<div class="sub" style="font-weight:700">Commande enregistrée</div>' +
    '<div class="bigok"><b>' + n + '</b><span>' + (n > 1 ? 'cases à barrer' : 'case à barrer') + '</span></div>' +
    '<div style="display:flex;align-items:center;gap:10px;width:100%">' + box(c, c > 1 ? 'cartes pleines' : 'carte pleine') + '<span style="font-size:28px;font-weight:800">+</span>' + box(r, r > 1 ? 'cases en plus' : 'case en plus') + '</div>' +
    '<div class="sub" style="font-size:14px">carte pleine = ' + cpc + ' cases</div>' +
    '<div class="sub" style="line-height:1.5">' + (S.okLines || []).map(function (l) { return l.quantite + ' × ' + esc(l.libelle) + (l.format === 'bouteille' ? ' (bouteille)' : ''); }).join(' · ') + '</div>' +
    '<button class="btn btn-primary" data-a="close" style="width:100%;height:60px;font-size:20px">OK · nouvelle commande</button></div></div>';
}

/* Remise en euros sur une ligne du panier Entrées (v27) */
function vRemise() {
  var l = S.cartE[S.remI]; if (!l) return '';
  var brut = r2(l.prix * l.qty), v = r2(num(S.remVal)), trop = v > brut;
  var qs = [3, 5, 10, 15].filter(function (x) { return x <= brut; }).map(function (x) { return '<button class="btn" data-a="remSet" data-v="' + x + '" style="flex:1;height:54px;font-size:20px;font-weight:800;min-width:0;padding:0">' + x + '\u00a0€</button>'; }).join('');
  return '<div class="overlay"><div class="modal" style="width:min(520px,96vw)" data-caisse="entrees"><h2>Remise</h2>' +
    '<div class="result" style="display:block;font-size:17px;line-height:1.45"><strong>' + l.qty + ' × ' + esc(l.libelle) + '</strong> · ' + money(brut) + '</div>' +
    '<label class="f">Remise sur cette ligne (€)<input type="text" inputmode="decimal" data-f="remVal" value="' + esc(S.remVal || '') + '" placeholder="0" autocomplete="off" autofocus></label>' +
    (qs ? '<div style="display:flex;gap:8px">' + qs + '</div>' : '') +
    '<div class="row" style="font-size:20px"><span>Nouveau total de la ligne</span><strong>' + money(Math.max(0, r2(brut - Math.min(v, brut)))) + '</strong></div>' +
    (trop ? '<div class="sub" style="color:var(--amber)">La remise est limitée au montant de la ligne (' + money(brut) + ').</div>' : '') +
    '<div class="actions">' + (l.remise ? '<button class="btn btn-danger" data-a="remDel">Retirer la remise</button>' : '') + '<button class="btn" data-a="close">Annuler</button><button class="btn btn-primary" data-a="remOk">Appliquer</button></div></div></div>';
}
function vCancel() {
  var p = (S.cancelRef || '').split('|'), v = recs(p[0]).filter(function (x) { return x.id === p[1]; })[0];
  if (!v) return '';
  var desc = isQ(v) ? 'Prévente ' + esc(v.code) + ' · ' + plural(nbQ(v), 'entrée') : v.type === 'commande' ? v.lignes.map(function (l) { return l.quantite + ' × ' + esc(l.libelle); }).join(', ') + ' · ' + (v.totalJetons ? jtText(v.totalJetons) : plural(v.totalCases, 'case'))
    : v.type === 'jetons' ? jtText(v.jetons) + ' · ' + money(v.total) : v.type === 'ticket' ? plural(v.cases, 'case') + ' · ' + money(v.total) : v.lignes.map(function (l) { return l.quantite + ' × ' + esc(l.libelle); }).join(', ') + ' · ' + money(v.total);
  var p2 = v.paiement;
  return '<div class="overlay"><div class="modal"><h2>Annuler cet enregistrement ?</h2>' +
    '<div class="result" style="display:block;line-height:1.5"><strong>' + frDate(p[0]) + ' à ' + hhmm(v.horodatage) + '</strong><br>' + desc + '</div>' +
    '<label class="f">Motif (facultatif)<input type="text" data-f="cancelMotif" value="' + esc(S.cancelMotif || '') + '" placeholder="ex. erreur de saisie" autocomplete="off"></label>' +
    '<div class="sub">Il reste visible dans l’historique et dans l’export, marqué « annulé », mais n’est plus compté. ' +
    (p2 && p2.cash > 0 ? 'Pensez à rendre <strong>' + money(p2.cash) + '</strong> en cash si le client est remboursé. ' : '') +
    (p2 && p2.bancontact > 0 ? 'Un paiement Bancontact se rembourse sur le terminal. ' : '') + 'Cette action ne peut pas être défaite.</div>' +
    '<div class="actions"><button class="btn" data-a="close">Retour</button><button class="btn" data-a="doCancel" style="background:var(--red);border-color:var(--red);color:#fff">Annuler l’enregistrement</button></div></div></div>';
}

function vDevice() {
  return '<div class="overlay"><div class="modal"><h2>Nom de l’appareil</h2>' +
    '<div class="sub">Sert à reconnaître les fichiers exportés et le bilan (ex. « Entrée », « Caisse tickets », « Bar 1 »). Identifiant technique : ' + esc(DEV.id) + '.</div>' +
    '<label class="f">Nom<input type="text" data-f="devName" value="' + esc(S.devName || '') + '" placeholder="Appareil ' + esc(DEV.id) + '" autocomplete="off" maxlength="30"></label>' +
    '<div class="actions"><button class="btn" data-a="close">Annuler</button><button class="btn btn-primary" data-a="saveDevice">Enregistrer</button></div></div></div>';
}

function vGhCfg() {
  var m = S.ghMsg;
  var body = ghReady()
    ? '<div class="sub" style="font-size:15px;line-height:1.5">L’envoi est déverrouillé sur cet appareil (dépôt <strong>' + esc(GH_REPO) + '</strong>, dossier <strong>' + esc(GH_DOSSIER) + '</strong>, appareil <strong>' + esc(devName()) + '</strong>). Rien ne part sans un appui sur « Envoyer ». Verrouiller efface le jeton de cet appareil.</div>'
    : '<div class="sub" style="font-size:15px;line-height:1.5">Saisissez la <strong>phrase de passe des caisses</strong> (la même que pour la Caisse Bar et la Caisse Sapins). Elle n’est demandée qu’une fois sur cet appareil et n’est jamais enregistrée.</div>' +
      '<label class="f">Phrase de passe<input type="password" data-f="ghPass" value="' + esc(S.ghPass || '') + '" autocomplete="off" autocapitalize="none" spellcheck="false"></label>';
  return '<div class="overlay"><div class="modal" style="width:min(600px,96vw)"><h2>Envoi des ventes sur GitHub</h2>' + body +
    (m ? '<div class="result' + (m.ok === false ? ' ko' : '') + '" style="display:block;font-size:15px;line-height:1.45">' + esc(m.text) + '</div>' : '') +
    '<div class="actions"><button class="btn" data-a="close">Fermer</button>' +
      (ghReady() ? '<button class="btn btn-danger" data-a="ghLock">Verrouiller cet appareil</button><button class="btn btn-primary" data-a="ghTest">Tester l’accès</button>'
                 : '<button class="btn btn-primary" data-a="ghUnlock">Déverrouiller</button>') + '</div></div></div>';
}
function vGhRes() {
  var r = S.ghResult || {};
  return '<div class="overlay"><div class="modal" style="width:min(520px,96vw)"><h2 style="color:var(--red)">' + esc(r.titre || 'Envoi impossible') + '</h2>' +
    '<div style="font-size:17px;line-height:1.5">' + esc(r.text || '') + '</div>' +
    '<div class="sub">' + (r.lecture ? 'Vous pouvez réessayer plus tard ou importer les fichiers exportés.' : 'Les données restent enregistrées sur l’appareil. Réessayez plus tard ou utilisez l’export en fichier.') + '</div>' +
    '<div class="actions"><button class="btn btn-primary" data-a="close">OK</button></div></div></div>';
}
/* Liste des préventes validées ce soir sur cet appareil (clic sur le compteur « Préventes QR ») */
/* Prévente sans QR code : le client montre son justificatif de paiement */
function vNoQr() {
  var n = S.nqN || 1;
  return '<div class="overlay"><div class="modal" style="width:min(560px,96vw)" data-caisse="entrees"><h2>Prévente sans QR code</h2>' +
    '<div class="sub" style="line-height:1.5">Le client a perdu son QR code mais montre la <strong>preuve de son paiement</strong> (mail de confirmation, extrait bancaire…). L\u2019entrée est comptée comme prévente, à 0 €.</div>' +
    '<div class="row" style="justify-content:flex-start;gap:16px"><span class="sub" style="font-weight:700">Nombre de personnes</span>' +
      '<div class="qty"><button data-a="nqDec"' + (n > 1 ? '' : ' disabled') + ' aria-label="Une de moins">−</button><span>' + n + '</span><button data-a="nqInc" aria-label="Une de plus">+</button></div></div>' +
    '<div class="sub">Vérifiez que le justificatif correspond bien à cette soirée et au nombre de places.</div>' +
    '<div class="actions"><button class="btn" data-a="close">Annuler</button><button class="btn btn-primary" data-a="nqSave">Enregistrer ' + plural(n, 'entrée') + '</button></div></div></div>';
}
function vQlist() {
  var all = recs(tonight()).filter(isQ).slice().reverse();
  var q = (S.qSearch || '').trim().toLowerCase(), m = /[0-9a-f]{32}/i.exec(q); if (m) q = m[0].toLowerCase(); // URL complète collée : on garde le code
  var shown = q ? all.filter(function (r) { return (String(r.code || '') + ' ' + String(r.justificatif || '')).toLowerCase().indexOf(q) >= 0; }) : all;
  var ok = valid(all).length, nE = valid(all).reduce(function (a, r) { return a + nbQ(r); }, 0);
  var rows = shown.map(function (r) {
    var tag = r.annulation ? '<span class="pill warn">annulée</span>' : r.sansQR ? '<span class="pill warn">sans QR · justificatif</span>' : r.forcee ? '<span class="pill warn">' + ({ format: 'QR non reconnu', inconnu: 'hors liste', date: 'autre soirée', nonpaye: 'non payé' }[r.anomalie] || 'doublon') + ' · accepté</span>' : r.controle === 'liste' ? '<span class="pill">liste ✓</span>' : '<span class="pill">✓</span>';
    return '<div class="qrow' + (r.annulation ? ' cancelled' : '') + '"><span class="h">' + hhmm(r.horodatage) + '</span><code>' + esc(r.sansQR ? 'sans QR code' : r.code) + '</code>' + '<span style="white-space:nowrap">' + (nbQ(r) > 1 ? '<b style="margin-right:8px;font-size:17px">× ' + nbQ(r) + '</b>' : '') + tag + '</span></div>';
  }).join('');
  return '<div class="overlay"><div class="modal" style="width:min(680px,96vw);max-height:92%" data-caisse="entrees"><div class="row"><div><h2>Préventes validées</h2><div class="sub">' + nightLabel(tonight()) + ' · ' + plural(ok, 'prévente') + ' (' + plural(nE, 'entrée') + ') sur cet appareil' + (all.length > ok ? ' (+ ' + (all.length - ok) + ' annulée' + (all.length - ok > 1 ? 's' : '') + ')' : '') + '</div></div><button class="btn" data-a="close">Fermer</button></div>' +
    (all.length ? '<label class="f">Rechercher un code<input type="text" data-f="qSearch" value="' + esc(S.qSearch || '') + '" placeholder="quelques caractères du code" autocomplete="off" autocapitalize="none" spellcheck="false"></label>' : '') +
    '<div style="overflow-y:auto;min-height:0">' + (rows || '<div class="empty">' + (all.length ? 'Aucun code ne correspond' : 'Aucune prévente scannée ce soir') + '</div>') + '</div>' +
    '<div class="sub">Plus récentes en haut. Pour annuler une prévente : onglet Historique.</div></div></div>';
}
function vTestDelQ() {
  var n = countQ();
  return '<div class="overlay"><div class="modal" style="width:min(520px,96vw)"><h2 style="color:var(--red)">TEST · Effacer les préventes scannées</h2>' +
    '<div style="font-size:17px;line-height:1.5">Efface <strong>' + plural(n, 'prévente') + '</strong> enregistrée' + (n > 1 ? 's' : '') + ' sur cet appareil (toutes les soirées). Les mêmes QR codes pourront être scannés à nouveau.</div>' +
    '<div class="sub">Fonction de test : les entrées payantes, tickets et commandes ne sont pas touchés. Les préventes effacées disparaissent de l\u2019historique et des prochains envois. À retirer avant la soirée.</div>' +
    '<div class="actions"><button class="btn" data-a="close">Annuler</button><button class="btn" data-a="testDelQGo" style="background:var(--red);border-color:var(--red);color:#fff"' + (n ? '' : ' disabled') + '>Effacer ' + plural(n, 'prévente') + '</button></div></div></div>';
}
function vStorageBar() {
  if (S.usedPct < 80) return '';
  return '<button class="memwarn" data-a="showDays">⚠ Mémoire de l’appareil pleine à ' + S.usedPct + ' % : touchez ici pour effacer les anciennes soirées exportées</button>';
}
function vStorage() {
  return '<div class="overlay"><div class="modal" style="width:min(600px,96vw)"><h2 style="color:var(--red)">Mémoire pleine : enregistrement impossible</h2>' +
    (S.storageMsg ? '<div class="result ko" style="display:block;font-size:18px;font-weight:800">' + esc(S.storageMsg) + '</div>' : '') +
    '<div style="font-size:17px;line-height:1.5">L’appareil n’a plus de place. Les données restent disponibles <strong>tant que l’app reste ouverte</strong>.<br><strong>1.</strong> Exportez tout de suite la soirée.<br><strong>2.</strong> Effacez les anciennes soirées déjà exportées.</div>' +
    '<div class="actions"><button class="btn" data-a="close">Fermer</button><button class="btn" data-a="showDays">Effacer d’anciennes soirées</button><button class="btn btn-primary" data-a="download">Exporter la soirée</button></div></div></div>';
}
function vDays() {
  var dates = Object.keys(S.nights).filter(function (d) { return S.nights[d] && S.nights[d].length; }).sort().reverse();
  var rows = dates.map(function (d) {
    var R = summarize(S.nights[d]), isT = d === tonight();
    return '<div class="row" style="padding:12px 4px;border-bottom:1px solid var(--soft);flex-wrap:wrap">' +
      '<div style="display:flex;flex-direction:column;gap:2px"><strong style="font-size:18px">' + nightLabel(d) + (isT ? ' <span class="sub">(ce soir)</span>' : '') + '</strong>' +
      '<span class="sub">' + (GH.envois[d] ? 'Envoyée sur GitHub le ' + frDate(GH.envois[d]).slice(0, 5) + ' à ' + hhmm(GH.envois[d]) + ' · ' : '') + money(R.recette) + ' · ' + (R.entrees.personnes + R.entrees.preventes) + ' entrées · ' + R.tickets.cases + ' cases vendues · ' + R.boissons.commandes + ' commandes</span></div>' +
      '<div class="dayact">' + (isT ? '' : !S.exported[d] ? '<span class="sub">Pas encore exportée</span>'
        : S.confirmDel === d ? '<button class="btn btn-danger" data-a="delDay" data-v="' + d + '" style="border:1px solid var(--red)">Confirmer</button>'
        : '<button class="btn btn-danger" data-a="askDel" data-v="' + d + '">Effacer</button>') +
      (ghConfigured() ? '<button class="btn" data-a="ghSend" data-v="' + d + '"' + (S.ghBusy ? ' disabled' : '') + '>' + (S.ghBusy === d ? 'Envoi…' : GH.envois[d] ? 'Renvoyer sur GitHub' : 'Envoyer sur GitHub') + '</button>' : '') +
      '<button class="btn" data-a="download" data-v="' + d + '">Télécharger</button></div></div>';
  }).join('');
  return '<div class="overlay"><div class="modal" style="width:min(680px,96vw);max-height:90%"><div class="row"><h2>Soirées enregistrées</h2><button class="btn" data-a="close">Fermer</button></div>' +
    '<div class="memgauge"><div class="row"><span>Mémoire de l’appareil</span><strong' + (S.usedPct >= 80 ? ' style="color:var(--red)"' : '') + '>' + storageMo(storageUsed()) + ' sur ' + storageMo(STORAGE_LIMIT) + ' (' + S.usedPct + ' %)</strong></div>' +
    '<div class="bar"><i style="width:' + Math.min(100, S.usedPct) + '%"></i></div></div>' +
    '<div class="sub">Une soirée ne peut être effacée qu’après avoir été téléchargée ou envoyée sur GitHub. La soirée en cours ne peut pas être effacée.</div>' +
    '<div>' + (rows || '<div class="empty">Aucune donnée enregistrée</div>') + '</div></div></div>';
}
function vImport() {
  var im = S.importing;
  if (im.error) return '<div class="overlay"><div class="modal"><h2>Catalogue non valide</h2><div class="result ko" style="display:block;font-size:16px">' + esc(im.error) + '</div>' +
    '<div class="sub">Le catalogue actuel reste en place.</div><div class="actions"><button class="btn" data-a="close">Fermer</button></div></div></div>';
  var c = im.cat;
  return '<div class="overlay"><div class="modal"><h2>Nouveau catalogue disponible</h2><div class="sub">Installé actuellement : ' + esc(catalogueLabel(CATALOGUE)) + '</div>' +
    '<div style="display:flex;flex-direction:column;gap:4px;padding:14px 16px;border:1px solid var(--line2);border-radius:12px"><strong style="font-size:18px">' + esc(catalogueLabel(c)) + '</strong>' +
    '<span class="sub">Entrées : ' + c.entrees.map(function (e) { return esc(e.libelle) + ' ' + money(e.prix); }).join(' · ') + '</span>' +
    (c.tickets.mode === 'jetons' ? '<span class="sub">Jetons : ' + c.jetons.map(function (j) { return esc(j.libelle) + ' ' + money(j.prix); }).join(' · ') + '</span>' : '<span class="sub">Tickets : ' + money(c.tickets.prixCase) + ' la case, cartes de ' + c.tickets.casesParCarte + ' cases</span>') +
    '<span class="sub">Boissons : ' + c.boissons.map(function (k) { return esc(k.nom) + ' (' + k.produits.length + ')'; }).join(' · ') + '</span></div>' +
    ((S.cartE.length || S.cartB.length || S.tk.cases || jtCount(S.jt.q)) ? '<div class="result ko" style="font-size:15px;font-weight:700">Les paniers en cours seront vidés.</div>' : '') +
    '<div class="sub">Ce qui est déjà enregistré ne change pas.</div>' +
    '<div class="actions"><button class="btn" data-a="close">Plus tard</button><button class="btn btn-primary" data-a="installCatalogue">Installer</button></div></div></div>';
}

/* ---------- Rendu ---------- */
var app = document.getElementById('app');
/* Fonctionnalités du profil : parties, préventes, paiements, annulation, export (boutons retirés après chaque affichage) */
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
setTimeout(function () { themeCheck(function () { render(); }); }, 500);
setInterval(function () { if (document.visibilityState !== 'hidden') themeCheck(function () { render(); }); }, 30000);
document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') themeCheck(function () { render(); }); });
function render() {
  var act = document.activeElement, f = act && act.dataset ? act.dataset.f : null, pos = f ? act.selectionStart : null;
  if (VIDEO.parentNode !== CAMHOLD) CAMHOLD.appendChild(VIDEO); // la vidéo survit au rendu
  var html = S.screen === 'home' ? vHome() : S.screen === 'bilan' ? vBilan() : vPos();
  var M = { remise: vRemise, noqr: vNoQr, qlist: vQlist, testDelQ: vTestDelQ, plist: vPlist, ghcfg: vGhCfg, ghres: vGhRes, pay: vPay, scan: vScan, okB: vOkB, cancel: vCancel, device: vDevice, printer: vPrinter, storage: vStorage, days: vDays, import: vImport };
  if (S.storageMsg && !S.modal) S.modal = 'storage';
  if (S.modal && M[S.modal]) html += M[S.modal]();
  if (S.toast) html += '<div class="toast">' + esc(S.toast) + '</div>';
  app.innerHTML = html;
  if (soirPrune(app)) return;
  var slot = app.querySelector('#camslot');
  if (slot) { slot.appendChild(VIDEO); if (VIDEO.srcObject) VIDEO.play().catch(function () {}); }
  if (f) { var el = app.querySelector('[data-f="' + f + '"]'); if (el) { el.focus(); try { el.setSelectionRange(pos, pos); } catch (e) {} } }
}
document.addEventListener('click', function (e) {
  var el = e.target.closest('[data-a]');
  if (!el || el.disabled) return;
  if (el.classList.contains('overlay') && e.target !== el) return; // clic dans la fenêtre, pas à côté
  var fn = A[el.dataset.a]; if (!fn) return;
  fn(el.dataset.v); render(); reloadIfIdle();
});
document.addEventListener('input', function (e) {
  var f = e.target.dataset && e.target.dataset.f;
  if (f) { S[f] = e.target.value; render(); }
});
document.addEventListener('keydown', function (e) {
  if (e.key === 'Enter' && e.target.dataset && e.target.dataset.f === 'scanCode') { A.scanManual(); render(); }
});

/* Catalogue : catalogue.json à côté de index.html */
function catBlocked() { return !!CATALOGUE.integre; }
function vCatBlock() {
  if (!catBlocked()) return '';
  return '<div class="catblock"><b>Vente bloquée sur cette tablette</b><span>' + (S.catLoading ? 'Chargement du catalogue de la soirée…' : S.catErr === 'absent' ? 'Aucun catalogue de soirée n\u2019est publié : publiez-le dans l\u2019Admin (Gestion de la soirée \u203a Catalogue).' : 'Le catalogue de la soirée n\u2019a pas encore pu être chargé : connectez la tablette à internet.') +
    ' Tant qu\u2019il n\u2019est pas chargé, la caisse ne vend pas (pour ne pas utiliser les prix d\u2019exemple).</span>' + (S.catLoading ? '' : '<button class="btn" data-a="catRetry">Réessayer</button>') + '</div>';
}
function loadSiteCatalogue(manual) {
  if (manual && navigator.onLine === false) { toast('Pas de réseau : impossible de vérifier le catalogue'); render(); return; }
  S.catLoading = true; render();
  fetch('catalogue.json?t=' + Date.now(), { cache: 'no-store' })
    .then(function (r) { if (!r.ok) { var er = new Error('HTTP ' + r.status); er.status = r.status; throw er; } return r.json(); })
    .then(function (raw) {
      S.catLoading = false; S.catErr = null;
      var cat;
      try { cat = normalizeCatalogue(raw); } catch (err) { S.importing = { error: err.message }; S.modal = 'import'; render(); return; }
      if (CATALOGUE.integre && !localStorage.getItem(CAT_KEY)) {
        try { localStorage.setItem(CAT_KEY, JSON.stringify(raw)); } catch (e) {}
        CATALOGUE = cat; S.bcat = cat.boissons[0].id;
      } else if (JSON.stringify(raw) !== localStorage.getItem(CAT_KEY)) {
        S.siteUpdate = { raw: raw, cat: cat };
        if ((manual || S.screen === 'home') && !S.modal) { S.importing = S.siteUpdate; S.modal = 'import'; }
      } else { S.siteUpdate = null; if (manual) toast('Le catalogue est à jour (' + catalogueLabel(CATALOGUE) + ')'); }
      render();
    })
    .catch(function (e) { S.catLoading = false; S.catErr = e && e.status === 404 ? 'absent' : 'reseau'; if (manual) toast(S.catErr === 'absent' ? 'Aucun catalogue publié' : 'Pas de réseau : impossible de vérifier le catalogue'); render(); });
}
render();
if (location.protocol !== 'file:') loadSiteCatalogue(false);
if (navigator.storage && navigator.storage.persist) { navigator.storage.persist().catch(function () {}); }
/* Mise à jour de l'app : le nouveau service worker prend la main dès qu'il est installé ;
   la page se recharge alors toute seule, tout de suite sur l'accueil, sinon au prochain retour à l'accueil (jamais pendant une vente). */
/* Écran toujours allumé tant que l'app est ouverte au premier plan (API Screen Wake Lock de Chrome).
   Le verrou est relâché par le système quand l'app passe en arrière-plan : on le redemande au retour,
   et au premier toucher si le navigateur l'a refusé au démarrage. */
var WAKE = null;
function keepAwake() {
  if (!('wakeLock' in navigator) || document.visibilityState !== 'visible' || (WAKE && !WAKE.released)) return;
  navigator.wakeLock.request('screen').then(function (l) { WAKE = l; }).catch(function () {});
}
document.addEventListener('visibilitychange', keepAwake);
document.addEventListener('pointerdown', keepAwake, true);
keepAwake();
var UPDATE_READY = false;
function reloadIfIdle() { if (UPDATE_READY && S.screen === 'home' && !S.modal && !S.cartE.length && !S.cartB.length && !S.tk.cases && !jtCount(S.jt.q)) location.reload(); }
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  var hadController = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange', function () { if (!hadController) { hadController = true; return; } UPDATE_READY = true; reloadIfIdle(); });
  navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(function (reg) {
    document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') reg.update().catch(function () {}); });
  }).catch(function () {});
}
})();
