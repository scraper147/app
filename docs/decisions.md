# Caisse (ex-Caisse Démo) — décisions

Produit « caisse » : une caisse tactile hors ligne et son Admin, sans marque. Code commun hébergé et déployé par Loïc seul ; **une app = un dossier** dans le dépôt du site, rangé sous son **client** (`<client>/<app>/`).

Sources dans le projet (`claude/caisse-demo/`) : `build.py`, `shim.js`, `cle.html`, `superadmin.html`, `icons.js`, `README.md` (README du dépôt), `gh_test.js` (test du mode GitHub et du SuperAdmin avec un faux GitHub en mémoire). Sources des apps d'origine dans `/home/claude/src/` (Caisse Sapins v38, Admin v50, Caisse Soirée v30).

**Reprendre des changements d'Agri-Garden** : télécharger `index.html` et `sw.js` de `scraper147/sapin` et `scraper147/admin` dans `src/` (garder les anciens), relancer build.py (chaque remplacement vérifie son texte), chercher les nouveaux textes « sapin », « Spy », « GitHub », « patron », mettre chaque nouveauté derrière une fonctionnalité (`FEATURES` dans shim.js + garde `FEAT('…')` dans build.py), monter `VERSION`, tester, livrer un zip de mise à jour avec `mkzip.sh` (seulement `core/`, `superadmin/index.html`, `index.html`, `cle.html`, `README.md` ; jamais les dossiers de clients ou d'apps ni `superadmin/clients.json`).

## v22 (29/11/2026) : profils
- **Admin › Paramètres › Profils** (caisse simple et soirée) : option « Utiliser plusieurs profils » ; coupée = un seul profil « Par défaut » (= Paramètres › Fonctionnalités). Liste des profils (Par défaut + profils créés), création, modification (nom, mot de passe facultatif, fonctionnalités), suppression. Nouveau profil = copie des fonctionnalités du profil « Par défaut » (boutons « Copier le profil Par défaut » et « Réglages standard »).
- Publié dans `config.json` : `profilsActifs`, `profils: [{ id, nom, f (toutes les fonctionnalités, valeur explicite), mdpSha }]` ; mot de passe = SHA-256 de `caisse-profil:<id>:<mot de passe>` (frein, pas une protection forte).
- **Caisse et Caisse Soirée** : au lancement, écran « Choisir un profil » (Par défaut + profils, 🔒 = mot de passe demandé) ; choix retenu sur la tablette (`KP + app + '-profil'` = { id, sha }) ; redemandé si le profil est supprimé ou son mot de passe changé. « Changer de profil » : menu ⋮ (Caisse, Caisse Soirée) et lien sur l'accueil de la Caisse Soirée.
- `FEAT(id)` : caisses = profil choisi ; Admin = profil par défaut OU un des profils (menus de l'Admin visibles si une caisse en a besoin). Grille de Fonctionnalités = profil par défaut (`featOwnIn/featOn`).
- **Fonctionnalités de la Caisse Soirée** (nouveau, `FEATURES_SOIREE`, affichées dans Paramètres › Fonctionnalités d'une app soirée) : Entrées, Tickets, Boissons, Scan des préventes, Bancontact, Paiement mixte, Annulation, Export, Envoi automatique. La Caisse Soirée relit `config.json` (`featFetch`) et retire les parties / boutons coupés (`soirPrune`).
- build.py, gh_test.js : chemins relatifs (même code que le dossier `caisse-dev` pour Claude Code). Tests : `tests/profils.js` (démo, caisse et soirée), gh_test (profil « Bar » sans Boissons en mode GitHub).

## v21 (26/11/2026) : pas de vente aux prix d'exemple sur la Caisse Soirée
- Mode GitHub : tant que la tablette n'a jamais chargé le catalogue publié (catalogue intégré de démo), la Caisse Soirée bloque la vente : bandeau « Vente bloquée sur cette tablette » sur l'accueil (catalogue non publié → publier dans l'Admin ; pas de réseau → connecter la tablette), tuiles grisées, bouton « Réessayer ». Débloqué dès que catalogue.json est chargé. Mode démo (local) inchangé. `catBlocked()`, `vCatBlock()`, `S.catErr` (absent / reseau) dans build.py.
- QR de prévente : pas de réglage dans l'Admin pour l'instant (format par défaut de la v20) ; une page de gestion des QR dans l'Admin sera faite quand un cas réel le demandera.
- gh_test : soirée bloquée sans catalogue publié, débloquée après publication + Réessayer.

## v20 (26/11/2026) : revue des dépendances au mode démo
- Revue du code des trois apps (hors shim) : lectures directes du serveur local (`demoDb`) et valeurs de démo.
- Corrigé : accueil de l'Admin (« Catalogue pas encore publié · 0 fichier » en mode GitHub → « Catalogue, stock, caisse, bilan ») ; modèle des QR de prévente de la Caisse Soirée : l'ancien modèle intégré de démo (`DEMO-<32 hex>`) refusait les vrais QR (lien `…display_ev.php?q=<32 hex>&action=control`) quand le catalogue publié n'a pas de modèle (l'Admin ne l'édite pas) → modèle neutre `^(?:.*[?&]q=|DEMO-)?([0-9a-fA-F]{32})(?:&.*)?$` (code seul, DEMO-code ou lien …?q=code).
- Sans risque : `GH.token = 'demo'` et dépôts `demo/...` (noms internes remplacés par le shim), section « Données de démonstration » (affichée seulement en mode local), boutons « Essayer avec un exemple » (Stock, Bilan : exemples explicites), `thCatList` (passe au dépôt en mode GitHub).
- Suites : (1) blocage de la vente fait en v21 ; (2) modèle des QR : plus tard, page dédiée dans l'Admin quand un cas réel se présente.
- gh_test : Caisse Soirée en mode GitHub (catalogue de la soirée publié par l'Admin et lu par la caisse, entrée vendue et envoyée dans `ventes/soiree/`).

## v19 (26/11/2026) : raccourci vers un article en mode GitHub
- Bug : Paramètres › Fonctionnalités › « Raccourci vers un article » lisait le catalogue uniquement dans le serveur local de démo ; en mode GitHub la liste restait vide (« publiez d’abord un catalogue »). Utilise maintenant `thCatList()` / `thLoadCats()` (catalogue publié lu dans le dépôt de l'app, comme l'Apparence). Vérifié dans gh_test.

## v18 (25/11/2026) : couleurs de la Caisse Soirée
- Avant : seule la couleur principale (éclaircie) touchait la Caisse Soirée (partie Entrées) ; le reste de l'Apparence ne s'y appliquait pas.
- Apparence de l'app (app soirée) › « Couleurs de la Caisse Soirée » : Entrées, Tickets, Boissons, Fond (`theme.json › soiree.{entrees,tickets,boissons,fond}`). Appliquées par `themeApply` (variables `--gold` = Entrées, `--leaf` = Tickets, `--mint` = Boissons, `--bg/--surface/--soft` depuis le fond ; texte des boutons lisible par partie via `[data-caisse]{--on-acc}`). Défauts : couleur principale éclaircie, vert #6FC3A0, ambre #E0B262, #0B0F14. `themeSoiree()` dans shim.js.
- Section « Couleurs » renommée « Couleurs de l’Admin » dans une app soirée ; aperçu propre à la Caisse Soirée (trois tuiles, bouton Encaisser).
- Bug corrigé : les noms de polices entre guillemets cassaient l'attribut `style` des aperçus et des boutons Modèles (fond et couleurs de l'aperçu ignorés) ; `TH_FONTS` utilise des apostrophes.

## v17 (25/11/2026) : accueil de la Caisse Soirée épuré
- Tuiles Entrées / Tickets / Boissons sans le texte de présentation (seulement le titre et le compteur du soir).

## v16 (25/11/2026) : fond d'écran de la Caisse Soirée
- Le fond d'écran de l'Apparence s'applique aussi à la page d'accueil de la Caisse Soirée (`.home`, voile sombre) ; libellé « Image (page d’accueil de la Caisse Soirée) » dans une app soirée.
- Logo de l'app dans la Caisse Soirée : vérifié (accueil et écrans de vente), il vient du theme.json de la même app. L'apparence est propre à chaque app (pas partagée entre les apps d'un client : point « À faire plus tard » n° 1).

## v15 (25/11/2026) : ouverture d'un stock importé
- Bug : un stock gardé sur la tablette (importé ou pas encore envoyé) ne s'ouvrait pas (« "undefined" is not valid JSON »). `stkLocal` de l'Admin d'origine coupait la clé à une longueur fixe (`k.slice(16)`, longueur de `admin-stock-ops:`) ; avec le préfixe `KP` l'identifiant était faux. Corrigé dans build.py (`k.slice((KP + 'admin-stock-ops:').length)`) ; aucune autre coupure de ce type dans les trois apps.
- Fichiers de stock de l'Admin d'avant (`admin/stock-lot`, `admin/stock`) : même format, importables tels quels dans Gestion de la soirée › Stock › Importer un fichier (vérifié avec « Alice au pays des merveilles »).

## v14 (25/11/2026) : deux types d'apps bien séparés
- **Caisse simple** = `caisse/` + `admin/` (Admin › Gestion d'événement). **Caisse complexe (soirée)** = `soiree/` + `admin/`, **sans** `caisse/` (`SOIREE = CLIENT.type === 'soiree'` dans shim.js).
- Admin d'une app soirée = menu « Chlorophylle Night » de l'Admin d'origine, renommé « Gestion de la soirée » : Catalogue (format `chlorophylle-caisse/catalogue` : entrées, prix de la case, boissons en cases), Stock (stock de l'événement, `admin/stock` : départ, livraisons, restant compté chaque jour), Bilan (fichiers `soiree/<nuit>_<appareil>.json` du dépôt des ventes, « Charger depuis le serveur »). Pas de Gestion d'événement.
- Paramètres d'une app soirée : Apparence de l'app (sans Catégories ni Photos) et Sécurité (sans Code de remise) ; pas d'Apparence du ticket (la Caisse Soirée n'imprime pas) ni de Fonctionnalités (elles concernent la caisse simple). L'option « Soirée à tickets » disparaît des Fonctionnalités.
- SuperAdmin : fichiers selon le type, changer le type retire l'autre app de vente (avertissement), liens des cartes et de la page du client selon le type.
- Démos : `demo/` (simple) et `demo-soiree/` (soirée), créées par build.py ; sur le site en ligne, à régler depuis le SuperAdmin (le zip ne contient jamais de dossiers d'apps).
- Vérifié : Admin soirée (menus, catalogue, stock, bilan après une vente envoyée par la Caisse Soirée), Admin simple inchangé, gh_test (passage au type soirée : `soiree/` créé, `caisse/` retiré, page du client à jour).

## v13 (25/11/2026) : liste des clients protégée, fond d'écran, style avant modèle
- **Bug corrigé** : les zips v11 et v12 contenaient un `superadmin/clients.json` de test (gh_test écrit dans out/) qui écrasait la vraie liste à chaque dépôt. Paquet désormais fait par `mkzip.sh` (juste après build.py, refuse un zip contenant clients.json).
- **SuperAdmin › Clients › Historique** (et bouton dans l'écran « liste illisible ») : parcourt les anciennes versions de `clients.json` (commits du dépôt), garde celles lisibles avec la phrase de passe, « Récupérer les clients manquants » (fusion, n'écrase rien).
- Fond d'écran : seulement la page d'accueil de la caisse (plus le bandeau de l'Admin).
- Apparence de l'app : section Style avant Modèles ; un modèle ne change plus le style (Ardoise et Lounge ne sont plus « sombres » d'office).

## v12 (25/11/2026) : logo du client, icône d'onglet
- **SuperAdmin › Clients › Logo** : image redimensionnée sur l'appareil (PNG, 192 × 192 au plus), rangée chiffrée dans `clients.json` (`logo`, data URL). Recopiée en `logoClient` dans le `client.js` de chacune de ses apps (filesFor) ; changer le logo réécrit ces `client.js`. Affichée sur la page du client (image + icône d'onglet + apple-touch-icon) et sur sa carte dans le SuperAdmin.
- **Admin** : en-tête et icône d'onglet = logo du client (sinon logo de l'app / icône par défaut).
- **Apparence de l'app › Icône de l'onglet de la caisse** (`theme.json › onglet` : défaut / logo de l'app / logo du client, si défini / image au choix `ongletImage` 128 × 128). Appliquée par `themeApply` (`themeFavicon` dans shim.js) à la Caisse et à la Caisse Soirée.
- Vérifié : gh_test (logo → client.js, page client, onglet et en-tête Admin), Playwright local (options image et logo reprises par la caisse).

## v11 (25/11/2026) : lien court du client, nettoyage des Paramètres
- Champ « Lien de sa page (court, au choix : ex. ag) » ; `pagesRepair()` au chargement du SuperAdmin recrée les pages de clients manquantes (cas de la 404 sur `…/app/ag/`).
- Retrait du titre « Paramètres » et du texte « Version de démonstration » dans les sous-menus des Paramètres.

## v10 (25/11/2026) : apps rangées sous leur client

- **Adresses** : page du client `…/app/<client>/` (index.html, liste de ses apps, liens relatifs `./<app>/…`) ; ses apps dans `…/app/<client>/<app>/`. Une app sans client reste au premier niveau (`…/app/<app>/`, ex. `demo/`). Le préfixe `client/` de la v9 est abandonné (anciennes pages `client/…` supprimées par « Remettre les dossiers à jour »).
- **Modèles indépendants de la profondeur** : `{{R}}` = chemin du dossier de l'app vers la racine du site (`../` ou `../../`), `{{CHEMIN}}` = dossier de l'app (manifest `id` `/app/<chemin>/<x>/`) ; `<app>/<x>/sw.js` pose `self.CAISSE_CORE = '../{{R}}core/'` avant `importScripts` ; `core/sw.js` utilise `CAISSE_CORE` (défaut `../../core/` pour les anciens dossiers) et un préfixe de cache tiré du chemin complet.
- **client.js** : `chemin` et `racine` en plus. **Mémoire** : `KP = 'caisse:' + (CLIENT.chemin || CLIENT.id) + ':'` (deux clients peuvent avoir une app du même nom sans se mélanger ; demo garde `caisse:demo:`). `RACINE` (shim) pour les liens vers `cle.html` depuis l'Admin.
- **SuperAdmin** : apps trouvées à un ou deux niveaux (`(<client>/)?<app>/client.js`) ; identifiant d'app unique ; adresse d'un client unique et différente des apps sans client et des noms réservés ; changer le client d'une app ou l'adresse d'un client **déplace** les apps (nouveaux fichiers puis suppression des anciens, `appFilesUnder`) avec un avertissement : tablettes à réinstaller depuis la nouvelle adresse, ventes à envoyer avant (en mode GitHub les données restent dans le dépôt ; la mémoire locale change de clé). Suppression d'un client refusée tant qu'il a des apps. Pages orphelines supprimées.
- **Vérifié** (`gh_test.js`) : app créée sans client puis rattachée (déplacée vers `jardin-de-marie-srl/jardin/`, ancien dossier retiré), page du client avec liens fonctionnels vers l'app imbriquée (core en `../../../`), adresse du client changée en `marie` (app déplacée, ancienne page retirée), resynchronisation sans écriture, mode GitHub complet sur l'app imbriquée, suppression.

## v9 (25/11/2026) : page de chaque client
- Page publique par client (nom + apps, jamais de coordonnées), « Page du client », « Copier le lien », régénérée à chaque changement.

## v8 (25/11/2026) : icônes de catégorie, clair / sombre dans l'Apparence
- Grille de 161 emojis ; plus de bouton lune / soleil ; Style Clair / Sombre dans Apparence de l'app (`theme.json › mode`) ; modèles sombres Ardoise et Lounge.

## v7 (25/11/2026) : apparence avancée, export du catalogue, SuperAdmin Apps + Clients
- Apparence de l'app (modèles, couleurs, polices, formes, fond, catégories, photos `photos.json`) ; Apparence du ticket (logo, contenu, TVA, messages, QR, papier) ; export du catalogue (JSON, CSV) ; SuperAdmin Apps (type simple / soirée, client) et Clients (chiffrés dans `superadmin/clients.json`).

## v5–v6 (25/11/2026)
- Commandes au stand et dans le stock (`commandesCaisse`, `commandesStock`) ; apparence de l'app / du ticket séparées.

## v3–v4 (24/11/2026)
- Dépôt `scraper147/app`, `core/`, mode GitHub (clé chiffrée, déverrouillage, `ghReal`), `cle.html`, `superadmin/` ; remise ticket sécurisée (code réglable).

## v1–v2 (24/11/2026)
- Clés de mémoire préfixées, Apparence (theme.json).

## Stockage et jeton
- `local` : tout dans le navigateur (`caisse:<chemin>:serveur`), un seul appareil.
- `github` : dépôt privé du client (dossiers `caisse/`, `soiree/`, `ventes/`, `admin/`), jeton limité à ce dépôt, chiffré avec sa phrase ; Loïc ne voit jamais le jeton.

## À faire plus tard
1. Plusieurs apps pour un même client avec le même design (apparence partagée au niveau du client).
2. SuperAdmin : canal stable / beta, dernière activité, « Nouveautés de la version ».
3. Caisse Soirée qui applique le style clair / sombre ; fonctionnalités propres à la soirée si besoin.
5. Page « QR code des préventes » dans l'Admin (format des QR par billetterie), quand un cas réel se présente.
4. Exemple de données soirée : ajouter des fichiers de ventes de soirée (aujourd'hui : catalogue, stock et préventes seulement).

## Points ouverts
- Écrans « GitHub » d'origine de la Caisse et de la Caisse Soirée (« Oublier » ne verrouille pas l'accès commun).
- Préventes > 1 Mo non relayées en mode GitHub.
- Titre « Stock » de l'écran Comptage du stock ; sections « À facturer » du Bilan visibles quand `facture` est coupée.
- Polices système (rendu variable) ; QR non dessiné dans l'aperçu.
- Pages clients au design neutre (l'apparence des apps est dans les dépôts privés) ; seul le logo du client y est repris.
- Le logo du client est public (copié dans les client.js et la page du client, dépôt public).
- Déplacer une app (changement de client ou d'adresse du client) oblige à réinstaller ses tablettes ; en mode démo (`local`) les données locales de l'ancienne adresse ne suivent pas.
