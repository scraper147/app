/* ================= Mode démo : serveur local à la place de GitHub =================
   Les appels à l'API GitHub (api.github.com) et la lecture de catalogue.json sont servis par un petit
   « serveur » rangé dans la mémoire du navigateur (localStorage, clé DEMO_KEY). L'Admin et la Caisse,
   publiées sur le même site (admin/ et caisse/), partagent donc les mêmes données : catalogue publié,
   ventes envoyées, stock, fichiers de caisse. Aucun jeton, aucun compte. */
/* Utilisateur (client.js du dossier de l'utilisateur) et préfixe de TOUTES les clés de mémoire : plusieurs utilisateurs
   partagent l'adresse scraper147.github.io, leurs données ne doivent jamais se mélanger. */
var CLIENT = window.CLIENT || { id: 'demo', donnees: 'local' };
var KP = 'caisse:' + (CLIENT.chemin || CLIENT.id) + ':'; // chemin = dossier de l'app (« client/app » quand l'app est rangée sous un client)
var RACINE = '../' + (CLIENT.racine || '../'); // depuis une page de l'app (caisse/, admin/, soiree/) vers la racine du site
var SOIREE = CLIENT.type === 'soiree'; // caisse complexe : Caisse Soirée + Admin de la soirée (pas de caisse simple)
var APP_ID = window.APP_ID || (/\/admin\//.test(location.pathname) ? 'admin' : /\/soiree\//.test(location.pathname) ? 'soiree' : 'caisse');
var DEMO_KEY = KP + 'serveur';
var DEMO_CAT_REPO = 'demo/caisse', DEMO_SALES_REPO = 'demo/ventes';
function demoDb() { try { return JSON.parse(localStorage.getItem(DEMO_KEY)) || {}; } catch (e) { return {}; } }
function demoDbSave(db) { try { localStorage.setItem(DEMO_KEY, JSON.stringify(db)); return true; } catch (e) { return false; } }
function demoB64(s) { return btoa(unescape(encodeURIComponent(s))); }
function demoUnb64(s) { return decodeURIComponent(escape(atob(String(s).replace(/\s/g, '')))); }
function demoSha(text) { var h = 2166136261; for (var i = 0; i < text.length; i++) { h ^= text.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; } return ('0000000' + h.toString(16)).slice(-8) + Date.now().toString(16) + Math.random().toString(16).slice(2, 10); }
function demoPut(db, repo, path, text) { if (!db[repo]) db[repo] = {}; db[repo][path] = { sha: demoSha(text), text: text }; return db[repo][path]; }
/* ---------- Accès GitHub de l'ami : clé chiffrée (CLIENT.cle) → { token, depot }, gardé sur l'appareil après déverrouillage ---------- */
var ACCES_KEY = KP + 'acces';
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
if (CLIENT.donnees === 'github') { if (document.body) setTimeout(caisseUnlockScreen, 0); else document.addEventListener('DOMContentLoaded', caisseUnlockScreen); }
(function () {
  var realFetch = window.fetch ? window.fetch.bind(window) : null;
  window.caisseRealFetch = realFetch; // vérification de l'accès au déverrouillage, sans passer par le shim
  function res(status, body, raw) {
    return new Response(raw ? body : JSON.stringify(body), { status: status, headers: { 'Content-Type': raw ? 'text/plain; charset=utf-8' : 'application/json' } });
  }
  function later(v) { return new Promise(function (ok) { setTimeout(function () { ok(v); }, 120 + Math.random() * 120); }); }
  function api(path, opts) {
    if (navigator.onLine === false) return Promise.reject(new TypeError('Failed to fetch'));
    var method = (opts.method || 'GET').toUpperCase(), q = path.indexOf('?'), p = q >= 0 ? path.slice(0, q) : path;
    var hdr = opts.headers || {}, accept = (typeof hdr.get === 'function' ? hdr.get('Accept') : hdr.Accept || hdr.accept) || '';
    var body = null; try { body = opts.body ? JSON.parse(opts.body) : null; } catch (e) {}
    var m = /^\/repos\/([^/]+\/[^/]+)(?:\/(.*))?$/.exec(p);
    if (p === '/user') return later(res(200, { login: 'demo' }));
    if (!m) return later(res(404, { message: 'Not Found' }));
    var repo = decodeURIComponent(m[1]), rest = m[2] || '', db = demoDb(), files = db[repo] || {};
    if (!rest) return later(res(200, { full_name: repo, private: true, permissions: { pull: true, push: true } }));
    if (rest.indexOf('contents') === 0) {
      var fp = rest.slice(9).split('/').filter(Boolean).map(decodeURIComponent).join('/'), f = files[fp];
      if (method === 'GET') {
        if (f) {
          if (/raw/.test(accept)) return later(res(200, f.text, true));
          return later(res(200, { type: 'file', name: fp.split('/').pop(), path: fp, sha: f.sha, size: f.text.length, encoding: 'base64', content: demoB64(f.text) }));
        }
        var seen = {}, list = [];
        Object.keys(files).forEach(function (k) {
          if (fp && k.indexOf(fp + '/') !== 0) return;
          var r = fp ? k.slice(fp.length + 1) : k, parts = r.split('/'), name = parts[0], full = (fp ? fp + '/' : '') + name;
          if (seen[name]) return; seen[name] = 1;
          list.push(parts.length > 1 ? { type: 'dir', name: name, path: full, sha: 'dir' } : { type: 'file', name: name, path: full, sha: files[full].sha, size: files[full].text.length });
        });
        return later(list.length ? res(200, list) : res(404, { message: 'Not Found' }));
      }
      if (method === 'PUT') {
        if (!body || typeof body.content !== 'string') return later(res(422, { message: 'content missing' }));
        if (f && body.sha !== f.sha) return later(res(409, { message: 'sha does not match' }));
        if (!f && body.sha) return later(res(422, { message: 'sha given for a new file' }));
        var n = demoPut(db, repo, fp, demoUnb64(body.content));
        if (!demoDbSave(db)) return later(res(422, { message: 'Mémoire de démonstration pleine' }));
        return later(res(f ? 200 : 201, { content: { name: fp.split('/').pop(), path: fp, sha: n.sha }, commit: { sha: n.sha } }));
      }
      if (method === 'DELETE') {
        if (!f) return later(res(404, { message: 'Not Found' }));
        if (!body || body.sha !== f.sha) return later(res(409, { message: 'sha does not match' }));
        delete files[fp]; db[repo] = files; demoDbSave(db);
        return later(res(200, { commit: {} }));
      }
    }
    if (rest.indexOf('git/trees') === 0) {
      var tree = [], dirs = {};
      Object.keys(files).forEach(function (k) {
        var parts = k.split('/'); for (var i = 1; i < parts.length; i++) dirs[parts.slice(0, i).join('/')] = 1;
        tree.push({ path: k, mode: '100644', type: 'blob', sha: files[k].sha, size: files[k].text.length });
      });
      Object.keys(dirs).forEach(function (d) { tree.push({ path: d, mode: '040000', type: 'tree', sha: 'dir' }); });
      return later(res(200, { sha: 'demo', tree: tree, truncated: false }));
    }
    if (rest.indexOf('git/blobs/') === 0) {
      var sha = rest.slice(10), hit = null;
      Object.keys(files).forEach(function (k) { if (files[k].sha === sha) hit = files[k]; });
      return later(hit ? res(200, { sha: sha, encoding: 'base64', content: demoB64(hit.text), size: hit.text.length }) : res(404, { message: 'Not Found' }));
    }
    return later(res(404, { message: 'Not Found' }));
  }
  /* ---------- Mode GitHub (CLIENT.donnees === 'github') : les quatre dépôts « virtuels » du code deviennent quatre dossiers
     du dépôt privé de l'ami (CLIENT.cle déchiffrée → { token, depot }). Le jeton réel est ajouté ici ; les apps gardent leur
     faux jeton « demo ». */
  var GH_MAP = { 'demo/caisse': 'caisse/', 'demo/soiree': 'soiree/', 'demo/ventes': 'ventes/', 'demo/admin-donnees': 'admin/' };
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
    if (url.indexOf('https://api.github.com') === 0) return CLIENT.donnees === 'github' ? ghReal(url.slice(22), opts || {}) : api(url.slice(22), opts || {});
    var mf = /^(?:\.\/)?(catalogue|config|theme|photos)\.json(\?|$)/.exec(url);
    if (mf && CLIENT.donnees === 'github') {
      var vr = mf[1] === 'catalogue' && APP_ID === 'soiree' ? 'demo/soiree' : DEMO_CAT_REPO;
      return ghReal('/repos/' + vr + '/contents/' + mf[1] + '.json', { headers: { Accept: 'application/vnd.github.raw' } });
    }
    if (mf) {
      var f = (demoDb()[mf[1] === 'catalogue' && APP_ID === 'soiree' ? 'demo/soiree' : DEMO_CAT_REPO] || {})[mf[1] + '.json']; // apparence et réglages : communs à toutes les apps de l'ami
      return later(f ? res(200, f.text, true) : res(404, 'Not Found', true));
    }
    return realFetch(input, opts);
  };
})();

/* ---------- Données d'exemple (bouton « Charger un exemple » de l'Admin) ---------- */
var DEMO_SOIREE_CAT = { format: 'chlorophylle-caisse/catalogue', formatVersion: 1, version: 1, date: '2026-11-24', soiree: 'Soirée démo',
  entrees: [{ id: 'entree', libelle: 'Entrée', prix: 15, ordre: 1, actif: true, compte: 'personne' }, { id: 'vip', libelle: 'Table VIP', prix: 200, ordre: 2, actif: true, compte: 'table' },
    { id: 'invite', libelle: 'Entrée invité/prévente', prix: 0, ordre: 3, actif: true, compte: 'personne' }],
  tickets: { prixCase: 3, casesParCarte: 18 },
  /* préventes : code de 32 caractères (0-9 a-f), seul, précédé de DEMO-, ou dans un lien (…?q=CODE…, ex. QR des billetteries) */
  prevente: { modele: '^(?:.*[?&]q=|DEMO-)?([0-9a-fA-F]{32})(?:&.*)?$', description: 'Code de 32 caractères (0-9 a-f), seul ou dans un lien …?q=CODE' },
  boissons: [
    { id: 'softs', nom: 'Softs', ordre: 1, actif: true, produits: [{ id: 'eau', libelle: 'Eau', format: 'verre', cases: 1, ordre: 1, actif: true }, { id: 'soft', libelle: 'Soft', format: 'verre', cases: 1, ordre: 2, actif: true }] },
    { id: 'bieres', nom: 'Bières', ordre: 2, actif: true, produits: [{ id: 'biere', libelle: 'Bière', format: 'verre', cases: 1, ordre: 1, actif: true }, { id: 'speciale', libelle: 'Bière spéciale', format: 'verre', cases: 2, ordre: 2, actif: true }] },
    { id: 'vins', nom: 'Vins et bulles', ordre: 3, actif: true, produits: [{ id: 'vin', libelle: 'Verre de vin', format: 'verre', cases: 2, ordre: 1, actif: true }, { id: 'cava-btl', libelle: 'Cava', format: 'bouteille', cases: 10, ordre: 2, actif: true }] }] };
function demoIso(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function demoReset() {
  var keys = [];
  for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (k && k.indexOf(KP) === 0) keys.push(k); }
  keys.forEach(function (k) { localStorage.removeItem(k); });
}
function demoSeed() {
  var keepCfg = null, keepTh = null; try { keepCfg = localStorage.getItem(KP + 'admin-config'); keepTh = localStorage.getItem(KP + 'admin-apparence'); } catch (e) {}
  demoReset();
  if (keepCfg) try { localStorage.setItem(KP + 'admin-config', keepCfg); } catch (e) {}
  if (keepTh) try { localStorage.setItem(KP + 'admin-apparence', keepTh); } catch (e) {}
  var seed = 7; function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
  function pick(a) { return a[Math.floor(rnd() * a.length)]; }
  function r2(n) { return Math.round(n * 100) / 100; }
  /* les deux jours précédents : aujourd'hui reste libre pour les ventes faites pendant la démo */
  var today = new Date(), d1 = new Date(today), d2 = new Date(today); d1.setDate(today.getDate() - 1); d2.setDate(today.getDate() - 2);
  var days = [demoIso(d2), demoIso(d1)], start = new Date(today); start.setDate(today.getDate() - 3);
  var PDV = [{ id: 'pdv1', nom: 'Stand principal' }, { id: 'pdv2', nom: 'Stand 2' }];
  var CATS = [
    { id: 'boissons', nom: 'Boissons', produits: [['eau', 'Eau', 2], ['soft', 'Soft', 2.5], ['biere', 'Bière', 3], ['vin', 'Verre de vin', 4]] },
    { id: 'snacks', nom: 'Snacks', produits: [['chips', 'Chips', 2], ['hotdog', 'Hot-dog', 4.5], ['gaufre', 'Gaufre', 3.5]] },
    { id: 'goodies', nom: 'Goodies', produits: [['tshirt', 'T-shirt', 15], ['casquette', 'Casquette', 12], ['gobelet', 'Gobelet réutilisable', 1]] },
    { id: 'services', nom: 'Services', produits: [['livraison', 'Livraison', 10]] }
  ];
  var cat = { format: 'agri-garden-caisse/catalogue', formatVersion: 1, version: 1, date: demoIso(start),
    pointsDeVente: PDV.map(function (p) { return { id: p.id, nom: p.nom, actif: true }; }),
    categories: CATS.map(function (k, i) { return { id: k.id, nom: k.nom, ordre: i + 1, actif: true, prefixe: false,
      produits: k.produits.map(function (p, j) { return { id: p[0], libelle: p[1], prix: p[2], ordre: j + 1, actif: true }; }) }; }) };
  var db = {};
  demoPut(db, DEMO_CAT_REPO, 'catalogue.json', JSON.stringify(cat, null, 1) + '\n');
  var PROD = [], LIV = { id: 'livraison', libelle: 'Livraison', prix: 10, cat: 'Services' }; CATS.forEach(function (k) { if (k.id !== 'services') k.produits.forEach(function (p) { PROD.push({ id: p[0], libelle: p[1], prix: p[2], cat: k.nom }); }); });
  /* Stock : livraison au début, un transfert entre stands */
  var arts = {}; PROD.forEach(function (p) { arts[p.id] = { libelle: p.libelle, categorie: p.cat }; });
  var liv1 = {}, liv2 = {}, tr = {};
  PROD.forEach(function (p) { liv1[p.id] = p.prix >= 10 ? 30 : 200; liv2[p.id] = p.prix >= 10 ? 15 : 120; });
  tr.biere = 24; tr.eau = 24;
  var t0 = demoIso(start) + 'T09:00:00', stockId = 'evenement-demo';
  var stock = { format: 'agri-garden-caisse/stock', formatVersion: 1, id: stockId, nom: 'Événement démo', creeLe: t0, majLe: t0, majPar: 'Admin',
    depot: { id: 'depot', nom: 'Réserve' }, stands: { pdv1: { nom: PDV[0].nom }, pdv2: { nom: PDV[1].nom } }, articles: arts,
    mouvements: {
      m1: { type: 'livraison', date: demoIso(start), stand: 'pdv1', lignes: liv1, creeLe: t0, source: 'admin' },
      m2: { type: 'livraison', date: demoIso(start), stand: 'pdv2', lignes: liv2, creeLe: t0, source: 'admin' },
      m3: { type: 'transfert', date: days[1], de: 'pdv1', vers: 'pdv2', lignes: tr, creeLe: days[1] + 'T12:30:00', source: 'admin' }
    } };
  demoPut(db, DEMO_SALES_REPO, 'sapin/stock/' + stockId + '.json', JSON.stringify(stock, null, 1) + '\n');
  /* Ventes et caisse : deux jours, deux stands */
  days.forEach(function (day, di) {
    PDV.forEach(function (pl, pi) {
      var n = (pi ? 22 : 38) + Math.floor(rnd() * 10), ventes = [], cash = 0, banc = 0, tir = [];
      var last = 18;
      for (var i = 0; i < n; i++) {
        var tm = 600 + Math.floor((480 * (i + rnd() * 0.8)) / n), hor = day + 'T' + String(Math.floor(tm / 60)).padStart(2, '0') + ':' + String(tm % 60).padStart(2, '0') + ':' + String(Math.floor(rnd() * 60)).padStart(2, '0');
        var lignes = [], nl = 1 + Math.floor(rnd() * 3), used = {};
        for (var j = 0; j < nl; j++) {
          var p = pick(PROD); if (used[p.id]) continue; used[p.id] = 1;
          var q = p.prix >= 10 ? 1 : 1 + Math.floor(rnd() * 3);
          lignes.push({ produitId: p.id, categorie: p.cat, libelle: p.libelle, articleLibre: false, prixUnitaire: p.prix, quantite: q, remise: null, total: r2(p.prix * q) });
        }
        var CLI = [['Dupont Marie', 'Rue des Lilas 12, 1000 Bruxelles', '0471 23 45 67'], ['Martin Paul', 'Avenue du Parc 3, 5000 Namur', '0485 11 22 33'], ['Leroy Sophie', 'Chaussée de Wavre 140, 1050 Ixelles', '0496 98 76 54']];
        var withLiv = pi === 0 && (i === 4 || i === 15 || i === 27), cli = CLI[(i + di) % 3];
        if (withLiv) lignes.push({ produitId: LIV.id, categorie: LIV.cat, libelle: LIV.libelle, articleLibre: false, prixUnitaire: LIV.prix, quantite: 1, remise: null, total: LIV.prix });
        var tot = r2(lignes.reduce(function (a, l) { return a + l.total; }, 0)), remT = null;
        if (i % 17 === 5) { remT = { type: 'pourcentage', valeur: 10 }; tot = r2(Math.round(tot * 0.9 * 20) / 20); }
        var mode = rnd() < 0.55 ? 'cash' : 'bancontact', pay = { mode: mode, cash: mode === 'cash' ? tot : 0, bancontact: mode === 'cash' ? 0 : tot };
        var id = pl.id + '-' + day.replace(/-/g, '') + '-' + String(i + 1).padStart(4, '0');
        var fac = (i === 8 || i === 20) && pi === 0 ? { societe: i === 8 ? 'Jardin SA' : 'Événements Plus SRL', adresse: i === 8 ? 'Rue Haute 1, 5000 Namur' : 'Boulevard Central 20, 1000 Bruxelles', tva: i === 8 ? 'BE 0123.456.789' : 'BE 0987.654.321', email: i === 8 ? 'compta@jardin.be' : 'factures@evenements-plus.be', payee: i === 8, horodatage: hor } : null;
        if (fac && !fac.payee) pay = { mode: 'a-facturer', cash: 0, bancontact: 0 };
        var v = { id: id, horodatage: hor, pointDeVente: { id: pl.id, nom: pl.nom }, lignes: lignes, sousTotal: r2(lignes.reduce(function (a, l) { return a + l.total; }, 0)), remiseTicket: remT, total: tot, paiement: pay };
        if (withLiv) v.livraison = { nom: cli[0], adresse: cli[1], telephone: cli[2] };
        if (fac) v.facture = fac;
        if (i === 9 && di === 0) v.annulation = { horodatage: hor.slice(0, 14) + '59:00', motif: 'Erreur de saisie' };
        else { cash += pay.cash; banc += pay.bancontact; }
        if (pay.mode === 'cash') tir.push({ horodatage: hor, motif: 'Vente', venteId: id });
        ventes.push(v);
      }
      tir.push({ horodatage: day + 'T14:05:00', motif: 'Faire de la monnaie', venteId: null });
      var valid = ventes.filter(function (v) { return !v.annulation; });
      var nonPaye = r2(valid.filter(function (v) { return v.paiement.mode === 'a-facturer'; }).reduce(function (a, v) { return a + v.total; }, 0));
      var file = { format: 'agri-garden-caisse/ventes', formatVersion: 1, date: day, pointDeVente: { id: pl.id, nom: pl.nom }, catalogueVersion: 1,
        miseAJour: day + 'T' + String(last).padStart(2, '0') + ':30:00', nombreVentes: valid.length, nombreAnnulations: ventes.length - valid.length,
        totalJournee: r2(cash + banc + nonPaye), totalCash: r2(cash), totalBancontact: r2(banc), totalNonPaye: nonPaye, nombreAFacturer: valid.filter(function (v) { return v.facture; }).length, ouverturesTiroir: tir, nombreOuverturesSansVente: 1, caisse: null, ventes: ventes };
      demoPut(db, DEMO_SALES_REPO, 'sapin/' + day + '_' + pl.id + '_' + pl.nom.toLowerCase().replace(/\s+/g, '-') + '_demo.json', JSON.stringify(file, null, 1) + '\n');
      /* fichier de caisse : fond, retrait, et comptage la veille */
      var fond = 150, ent = {
        f1: { type: 'fond', montant: fond, detail: null, horodatage: day + 'T09:45:00', source: 'admin' },
        r1: { type: 'retrait', montant: 100, motif: 'Dépôt au coffre', detail: null, horodatage: day + 'T15:00:00', source: 'caisse', appareil: 'demo' }
      };
      if (true) {
        var att = r2(fond + cash - 100), compte = r2(att - (pi ? 0 : 2.5));
        ent.c1 = { type: 'comptage', montant: compte, detail: null, horodatage: day + 'T18:30:00', source: 'caisse', appareil: 'demo', attendu: att, ecart: r2(compte - att), laisse: fond, recette: r2(compte - fond), attenduApres: fond };
      }
      var cx = { format: 'agri-garden-caisse/caisse', formatVersion: 1, date: day, pointDeVente: { id: pl.id, nom: pl.nom }, creeLe: day + 'T09:45:00', majLe: day + 'T18:30:00', majPar: 'Admin', entrees: ent };
      demoPut(db, DEMO_SALES_REPO, 'sapin/caisse/' + day + '_' + pl.id + '.json', JSON.stringify(cx, null, 1) + '\n');
    });
  });
  /* Commandes de clients (année en cours) */
  var yr = String(today.getFullYear()), cmd = { format: 'agri-garden-caisse/commandes', formatVersion: 1, annee: yr, majLe: days[1] + 'T18:00:00', commandes: {} };
  function cmdAdd(n, nom, tel, mode, lieu, dj, lignes, paye, st, note) {
    var d = new Date(today); d.setDate(today.getDate() + dj); var dt = demoIso(d), id = 'c' + n;
    var L = lignes.map(function (x) { var p = PROD.filter(function (q) { return q.id === x[0]; })[0]; return { produitId: p.id, libelle: p.libelle, prixUnitaire: p.prix, quantite: x[1], total: r2(p.prix * x[1]) }; });
    var tot = r2(L.reduce(function (a, l) { return a + l.total; }, 0));
    cmd.commandes[id] = { id: id, numero: n, creeLe: days[0] + 'T10:0' + n + ':00', source: 'admin', client: { nom: nom, tel: tel, email: '' }, mode: mode,
      livraison: mode === 'livraison' ? { adresse: lieu, date: dt, creneau: '14h-16h' } : null, retrait: mode === 'retrait' ? { stand: { id: lieu, nom: lieu === 'pdv1' ? PDV[0].nom : PDV[1].nom }, date: dt } : null,
      lignes: L, total: tot, paye: { montant: paye, mode: paye > 0 ? 'bancontact' : '' }, statut: st, note: note || '', historique: [{ statut: st, le: days[0] + 'T10:00:00' }] };
  }
  cmdAdd(1, 'Lambert Julie', '0472 10 20 30', 'livraison', 'Rue de la Gare 8, 1300 Wavre', 1, [['tshirt', 4], ['casquette', 2]], 0, 'a-preparer', 'Sonner deux fois');
  cmdAdd(2, 'Club de foot Les Aigles', '0478 55 66 77', 'retrait', 'pdv1', 0, [['biere', 48], ['soft', 24], ['chips', 30]], 100, 'prete');
  cmdAdd(3, 'Renard Thomas', '0499 01 02 03', 'livraison', 'Place communale 2, 5190 Spy', 2, [['gobelet', 50], ['vin', 12]], 98, 'a-preparer');
  cmdAdd(4, 'Mercier Anne', '0470 44 33 22', 'retrait', 'pdv2', -1, [['gaufre', 10]], 35, 'livree');
  demoPut(db, DEMO_SALES_REPO, 'sapin/commandes/' + yr + '.json', JSON.stringify(cmd, null, 1) + '\n');
  /* Soirée à tickets : catalogue et liste de préventes pour ce soir */
  var sc = JSON.parse(JSON.stringify(DEMO_SOIREE_CAT)); sc.date = demoIso(today);
  demoPut(db, 'demo/soiree', 'catalogue.json', JSON.stringify(sc, null, 1) + '\n');
  var csv = 'control;cout;paye;reference;date\n', ref = demoIso(today).replace(/-/g, '');
  ['0a1b2c3d4e5f60718293a4b5c6d7e8f9', '1111aaaa2222bbbb3333cccc4444dddd', '9f8e7d6c5b4a39281706f5e4d3c2b1a0', 'abcdefabcdefabcdefabcdefabcdef01', '00112233445566778899aabbccddeeff']
    .forEach(function (c, i) { csv += c + ';' + (i === 3 ? 24 : 12) + ';' + (i === 4 ? 'NULL' : '1') + ';' + ref + ';' + today.getDate() + '\n'; });
  demoPut(db, DEMO_SALES_REPO, 'preventes/billetterie-demo.csv', csv);
  /* Comptage du stock d'événement */
  var sid = 'stock-evenement-' + days[0], sart = [['fut', 'Bière (fût)', 'fûts', 'Boissons'], ['soft', 'Softs', 'caisses', 'Boissons'], ['vin', 'Vin', 'bouteilles', 'Boissons'], ['gob', 'Gobelets', 'cartons', 'Matériel']];
  var sdoc = { format: 'admin/stock', formatVersion: 1, id: sid, nom: 'Stock événement', debut: days[0], statut: 'ouvert', creeLe: days[0] + 'T08:00:00', clotureLe: null, majLe: days[1] + 'T23:00:00',
    articles: sart.map(function (a) { return { id: a[0], nom: a[1], unite: a[2], categorie: a[3], actif: true }; }),
    stockInitial: { fut: 10, soft: 20, vin: 48, gob: 6 },
    jours: {} };
  sdoc.jours[days[0]] = { livraisons: { fut: 4 }, restant: { fut: 7, soft: 12, vin: 30, gob: 4 } };
  sdoc.jours[days[1]] = { livraisons: { soft: 10 }, restant: { fut: 2, soft: 11, vin: 14, gob: 3 } };
  demoPut(db, 'demo/admin-donnees', 'stock/' + sid + '.json', JSON.stringify(sdoc, null, 1) + '\n');
  if (keepTh) { try { var kt = JSON.parse(keepTh); kt.pending = false; kt.err = null; kt.version = kt.version || 1; localStorage.setItem(KP + 'admin-apparence', JSON.stringify(kt)); demoPut(db, DEMO_CAT_REPO, 'theme.json', JSON.stringify(themeFile(kt.t, kt.version), null, 1) + '\n'); } catch (e) {} }
  /* réglage des fonctionnalités gardé : republié pour les caisses */
  if (keepCfg) { try { var kc = JSON.parse(keepCfg); kc.pending = false; kc.err = null; var cf = featFile(kc, kc.version || 1); kc.version = cf.version; kc.publieLe = cf.majLe; localStorage.setItem(KP + 'admin-config', JSON.stringify(kc)); demoPut(db, DEMO_CAT_REPO, 'config.json', JSON.stringify(cf, null, 1) + '\n'); } catch (e) {} }
  demoDbSave(db);
}

/* ---------- Fonctionnalités activables (Admin › Paramètres) ----------
   Réglage rangé à côté des données de démo (clé demo-config) : l'Admin l'écrit, la Caisse et la Caisse Soirée le lisent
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
    { id: 'arrondi', nom: 'Arrondi à 5 cents', desc: 'Le total est arrondi aux 5 cents supérieurs.' } ] },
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
    { id: 'envoiAuto', nom: 'Envoi automatique des ventes', desc: 'Sinon, envoi avec « Envoyer maintenant » ou par fichier.' } ] }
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
  var f = {}, d0 = FEAT_DEF; Object.keys(d0).forEach(function (id) { f[id] = c.f && c.f[id] != null ? !!c.f[id] : !d0[id].off; });
  return { format: CONFIG_FMT, formatVersion: 1, version: version, majLe: new Date().toISOString(), fonctionnalites: f, raccourciId: c.raccourciId || '', remiseCodeSha: c.remiseCodeSha || '', remiseCodeLe: c.remiseCodeLe || '',
    profilsActifs: !!c.profilsActifs, profils: (c.profils || []).map(function (p) { return { id: p.id, nom: p.nom, f: featFull(p.f), mdpSha: p.mdpSha || '' }; }) };
}
/* config.json lu (caisses) → copie locale du réglage */
function featFromFile(j) { return { f: j.fonctionnalites || {}, raccourciId: j.raccourciId || '', remiseCodeSha: j.remiseCodeSha || '', remiseCodeLe: j.remiseCodeLe || '', profilsActifs: !!j.profilsActifs, profils: Array.isArray(j.profils) ? j.profils : [], version: +j.version, majLe: j.majLe }; }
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
    sombre: { couleur: thHex(sb.couleur, ''), fond: thHex(sb.fond, '') }, soiree: { entrees: thHex((t.soiree || {}).entrees, ''), tickets: thHex((t.soiree || {}).tickets, ''), boissons: thHex((t.soiree || {}).boissons, ''), fond: thHex((t.soiree || {}).fond, '') }, categories: t.categories && typeof t.categories === 'object' ? t.categories : {}, photosVersion: +t.photosVersion || 0,
    ticket: { activite: tk.activite || '', adresse: Array.isArray(tk.adresse) ? tk.adresse.filter(function (x) { return x && String(x).trim(); }) : [], telephone: tk.telephone || '', email: tk.email || '', tva: tk.tva || '', site: tk.site || '',
      merci: tk.merci != null ? tk.merci : d.ticket.merci, mention: tk.mention != null ? tk.mention : d.ticket.mention,
      logo: tk.logo || '', logoTaille: ['aucun', 'petit', 'grand'].indexOf(tk.logoTaille) >= 0 ? tk.logoTaille : 'moyen', entete: tk.entete === 'gauche' ? 'gauche' : 'centre', nomGrand: !!tk.nomGrand,
      separateur: ['-', '.', '=', '*', '~'].indexOf(tk.separateur) >= 0 ? tk.separateur : '-', papier: tk.papier === '58' ? '58' : '80',
      afficher: { numero: af.numero !== false, date: af.date !== false, pdv: af.pdv !== false, nbArticles: af.nbArticles !== false, paiement: af.paiement !== false, rendu: af.rendu !== false },
      tauxTVA: Math.max(0, +tk.tauxTVA || 0), messageEntete: tk.messageEntete || '', saison: tk.saison || '', saisonDu: tk.saisonDu || '', saisonAu: tk.saisonAu || '', qr: tk.qr || '', qrTexte: tk.qrTexte || '' } };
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
    if (t.fondImage) css += '#app>.center{background-image:linear-gradient(rgba(255,255,255,' + (t.voile / 100) + '),rgba(255,255,255,' + (t.voile / 100) + ')),url("' + t.fondImage + '");background-size:cover;background-position:center}html[data-theme="dark"] #app>.center{background-image:linear-gradient(rgba(0,0,0,' + (t.voile / 100) + '),rgba(0,0,0,' + (t.voile / 100) + ')),url("' + t.fondImage + '")}';
  } else if (APP_ID === 'admin') {
    css += 'html:root:not([data-theme="dark"]){' + (t.fond ? '--bg:' + t.fond + ';' : '') + (t.tuile ? '--surface:' + t.tuile + ';' : '') + (t.barre ? '--band:' + t.barre + ';--band-ink:' + thInk(t.barre) + ';--band-muted:' + thMix(thInk(t.barre), t.barre, .35) + ';--band-line:' + thMix(t.barre, thInk(t.barre), .18) + ';' : '') + '}';
    if (sb.couleur || sb.fond) css += 'html:root[data-theme="dark"]{' + (sb.couleur ? '--green:' + sb.couleur + ';--green-d:' + thMix(sb.couleur, '#ffffff', .4) + ';' : '') + (sb.fond ? '--bg:' + sb.fond + ';--surface:' + thMix(sb.fond, '#ffffff', .06) + ';' : '') + '}';
    css += 'html:root{--text:' + F + ';--display:' + FT + '}';
  } else {
    css += 'body,button,input,select,textarea{font-family:' + F + '}h1,h2,h3{font-family:' + FT + '}';
    /* Caisse Soirée (toujours sombre) : fond d'écran sur la page d'accueil, voile sombre */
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
