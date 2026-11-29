# Caisse — produit multi-clients (site `scraper147/app`)

Caisse tactile hors ligne et son Admin, sans marque, tirées des apps Agri-Garden de Loïc (Caisse Sapins, Admin, Caisse Soirée Chlorophylle). Publié sur https://scraper147.github.io/app/ (dépôt public `scraper147/app`, GitHub Pages). Langue de l'interface, des messages de commit et des réponses : **français**.

Historique complet des décisions (v1 → v22) : `docs/decisions.md`. Le lire avant un changement important et y ajouter une section `## vN` à chaque livraison.

## Organisation

```
src/        apps d'origine, NON modifiées : sapin_index.html (Caisse Sapins v38), admin_index.html (Admin v50), soiree_index.html (Caisse Soirée v30)
build/      build.py   : fabrique le site à partir de src/ (remplacements vérifiés) → out/app/
            shim.js    : socle commun ajouté en tête de chaque app (serveur local, mode GitHub, fonctionnalités, apparence)
            superadmin.html, cle.html, README.md (README du site), icons.js (icônes PNG), mkzip.sh (paquet de mise à jour)
            gh_test.js : test de bout en bout avec un faux GitHub en mémoire (SuperAdmin, clé, mode GitHub, Caisse, Caisse Soirée)
tests/      tests Playwright ponctuels sur la démo locale (serveur sur le port 8765)
docs/       decisions.md
out/        généré (ne pas modifier à la main) ; dist/ : zips
```

**On ne modifie jamais `src/`** : tout changement des apps passe par `build.py` (fonction `rep(s, ancien, nouveau)` qui s'arrête si le texte n'est pas trouvé exactement le nombre de fois attendu) ou par `shim.js`. Monter `VERSION` dans `build.py` à chaque livraison.

## Commandes

```sh
npm i                    # playwright (navigateur : npx playwright install chromium si besoin)
npm run build            # out/app/ + icônes
npm run serve            # http://localhost:8765/app/  (laisser tourner pour les tests)
npm run test:github      # doit finir par « no errors »
npm run test:soiree; npm run test:simple; npm run test:profils
npm run zip              # dist/app-mise-a-jour-vN.zip, juste après un build (les tests écrivent des fichiers de test dans out/)
```

Livraison : Loïc dépose le zip dans `scraper147/app`. Le zip contient seulement `core/`, `superadmin/index.html`, `index.html`, `cle.html`, `README.md`. **Jamais** `superadmin/clients.json` ni les dossiers d'apps ou de clients (bug v11–v12 : un clients.json de test écrasait la vraie liste ; mkzip.sh refuse ce cas).

## Architecture (résumé)

- **Une app = un dossier** du site : `<app>/` ou, rangée sous un client, `<client>/<app>/` (page du client `<client>/index.html`). Fichier propre : `client.js` (`window.CLIENT = { id, nom, type, client, chemin, racine, donnees, cle, logoClient… }`). Le code est commun dans `core/<app>.js|css` et `core/sw.js` ; `core/templates.js` sert au SuperAdmin pour écrire les dossiers.
- **Types** : `simple` = `caisse/` + `admin/` (Admin › Gestion d'événement) ; `soiree` = `soiree/` + `admin/` (Admin › Gestion de la soirée : Catalogue, Stock, Bilan = menu « Chlorophylle Night » de l'Admin d'origine). `SOIREE = CLIENT.type === 'soiree'`.
- **Données** : `donnees: 'local'` = « serveur » dans localStorage (`caisse:<chemin>:serveur`, dépôts virtuels `demo/caisse`, `demo/soiree`, `demo/ventes`, `demo/admin-donnees`) ; `donnees: 'github'` = dépôt privé du client, les dépôts virtuels deviennent les dossiers `caisse/`, `soiree/`, `ventes/`, `admin/` (shim : `ghReal`, `GH_MAP`). Les apps gardent un faux jeton « demo », remplacé par le shim.
- **Clés de mémoire** préfixées `KP = 'caisse:' + (CLIENT.chemin || CLIENT.id) + ':'` (build.py `kp()` remplace `'demo-`). Attention aux longueurs de préfixe codées en dur dans le code d'origine (bug v15 `k.slice(16)`).
- **Réglages publiés par l'Admin** à côté du catalogue : `config.json` (fonctionnalités, `FEATURES` / `FEAT()` dans shim.js), `theme.json` (apparence : `themeGet/themeApply/themeLogo/themeSoiree`), `photos.json`. Les caisses les relisent au démarrage, toutes les 30 s et au retour sur l'app.
- **Profils** (v22) : `config.json › profilsActifs, profils` ; écran de choix au lancement des caisses (shim : `profilScreen/profilCheck/profilChange`) ; `FEAT()` = profil choisi (caisses) ou union (Admin). Fonctionnalités de la Caisse Soirée : `FEATURES_SOIREE`.
- **SuperAdmin** (`superadmin/`) : jeton de Loïc chiffré sur l'appareil, liste des clients chiffrée dans `superadmin/clients.json` (AES-GCM, clé tirée de la phrase de passe), historique pour récupérer une ancienne liste, logo du client recopié en `logoClient`.
- **Mode GitHub d'une app** : `cle.html` chiffre `{ token, depot }` avec la phrase de passe du client (PBKDF2-SHA256 600 000, AES-GCM) ; écran de déverrouillage du shim.

## Règles

- Sécurité : jamais de jeton ni de phrase de passe en clair (code, tests, logs, messages). Aucune donnée personnelle de client dans les pages publiques (le dépôt du site est public ; seuls le nom et le logo du client y figurent).
- Tester aussi en **mode GitHub** (gh_test.js), pas seulement en démo locale : plusieurs bugs ne se voyaient qu'en mode GitHub (v19 raccourci, v20 accueil Admin et QR de prévente).
- Nouvelle fonctionnalité de la caisse simple : derrière un interrupteur (`FEATURES` + garde `FEAT('…')`).
- Reprendre des changements d'Agri-Garden : copier les nouveaux `index.html` dans `src/` (garder les anciens), relancer le build (chaque remplacement vérifie son texte), chercher les textes de marque (« sapin », « Spy », « GitHub », « patron », « Chlorophylle »), mettre la nouveauté derrière une fonctionnalité.
- Réponses à Loïc : concises, en français, sans jargon technique inutile.

## À faire plus tard (voir docs/decisions.md)

1. Apparence partagée entre plusieurs apps d'un même client.
2. SuperAdmin : canal stable / beta, dernière activité, « Nouveautés de la version ».
3. Caisse Soirée : style clair / sombre ; fonctionnalités propres à la soirée si besoin.
4. Exemple de données soirée avec des ventes.
5. Page « QR code des préventes » dans l'Admin, quand un cas réel se présente.
