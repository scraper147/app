# Caisse

Caisse tactile hors ligne (PWA) avec son application d’administration. **Un seul code, un dossier par app** : chaque app (rattachée à un client) a son adresse, son apparence, ses fonctionnalités et ses données. Une mise à jour du code commun profite à toutes les apps, sans rien déployer chez les clients.

Dépôt : `scraper147/app` → https://scraper147.github.io/app/

## Organisation

```
index.html            page du produit
cle.html              « Préparer la clé d’accès » (une clé par client)
superadmin/           écran SuperAdmin (clients et apps)
core/                 CODE COMMUN (le même pour tous)
  caisse.js/.css  admin.js/.css  soiree.js/.css
  sw.js               service worker commun (importé par chaque dossier)
  templates.js        modèles des fichiers d’un dossier (app, Admin) + clients intégrés (démo)
  icons/  version.json
superadmin/clients.json   liste des clients, CHIFFRÉE (écrite par le SuperAdmin, ne pas écraser)
<client>/             UN DOSSIER PAR CLIENT (écrit par le SuperAdmin)
  index.html          page publique du client (nom, logo, ses apps)
  client.js           window.CAISSE_CLIENT : { id, nom, logo, donnees, cle?, apps: [{ id, nom, type }] }
  admin/              Admin unique du client (barre des apps à gauche ; ?app=<app> choisit l’app gérée)
  <app>/              l’app de vente, à l’adresse …/app/<client>/<app>/ : Caisse (type simple) ou Caisse Soirée (type soiree)
    app.js            window.CAISSE_APP : { id, nom, type }
    index.html  sw.js  manifest.webmanifest
demo/                 client de démonstration intégré : demo/simple/, demo/soiree/, demo/admin/
```

Les dossiers des apps **ne dépendent pas de la version** : une mise à jour ne remplace que `core/` et les pages communes.

## Publier une mise à jour

1. Monter `VERSION` dans `build.py`, reconstruire.
2. Déposer dans le dépôt `core/`, `index.html`, `cle.html`, `superadmin/index.html`. **Ne pas supprimer** les dossiers des clients ni `superadmin/clients.json`.
3. Chaque tablette prend la nouvelle version à son prochain chargement (le service worker commun change).
4. Si les modèles des dossiers ont changé : SuperAdmin › **Remettre les dossiers à jour** (écrit aussi la démo `demo/` et retire les fichiers des anciennes organisations).

## SuperAdmin (`/app/superadmin/`)

- Onglets **Apps** et **Clients**. Toute app appartient à un **client** et a un **type** : *Caisse simple* (Caisse) ou *Caisse complexe (soirée)* (Caisse Soirée). Les deux sont gérées dans l’**Admin unique du client**.
- **Client** : nom, lien court de sa page, logo, contact (chiffré, jamais publié), **mode de données et clé chiffrée** (une seule clé pour toutes ses apps). Enregistré chiffré dans `superadmin/clients.json` (clé tirée de la phrase de passe SuperAdmin : la même sur tous les appareils) ; nom, logo, mode et clé (déjà chiffrée) recopiés dans `<client>/client.js`.
- Changer le lien d’un client ou le client d’une app déplace les dossiers (tablettes à réinstaller depuis la nouvelle adresse ; envoyer les ventes avant).
- **Remettre les dossiers à jour** : réécrit les dossiers des clients, de leurs apps, de leur Admin et de la démo d’après les modèles de cette version, et retire les fichiers des anciennes organisations (`<app>/caisse/`, `<app>/admin/`, ancien `client.js` d’app…). Une ancienne app sans client doit d’abord être rattachée à un client (Modifier).
- Première utilisation sur un appareil : jeton GitHub fine-grained de Loïc, **Contents : Read and write sur `scraper147/app` seulement**, chiffré sur l’appareil avec une phrase de passe ; déverrouillé pour la session. Le SuperAdmin n’a jamais accès aux données des clients.

## Modes de données (fiche du client)

- `local` : démonstration, tout dans le navigateur (un seul appareil). Admin › Paramètres › Sécurité › Charger un exemple / Tout effacer.
- `github` : **un dépôt privé par client**, un dossier par app : `<app>/caisse/` (catalogue, config, theme, photos, offres), `<app>/soiree/` (catalogue de la soirée), `<app>/ventes/` (ventes, stock, caisse, commandes, factures, livraisons, préventes), `<app>/admin/` (comptage du stock d’événement).
  - Le client crée le dépôt privé et un jeton fine-grained (ce dépôt seul, Contents : Read and write), puis ouvre **`/app/cle.html`** : test de l’accès, phrase de passe, clé chiffrée (jeton et nom du dépôt chiffrés). Il envoie le texte ; le SuperAdmin le colle dans la fiche du client.
  - Chaque appareil demande la phrase de passe **une seule fois pour toutes les apps du client** (Caisse, Caisse Soirée, Admin). Admin › Paramètres › Sécurité : **Verrouiller cet appareil** (toutes les apps du client), Préparer une nouvelle clé.

## Admin › Paramètres

Apparence de l’app et Apparence du ticket (theme.json) · Fonctionnalités (config.json) · Sécurité (code de remise, accès, clé, données de démonstration).

Remise ticket sécurisée (option) : code 1234 par défaut, à changer dans Admin › Paramètres › Sécurité (empreinte publiée dans config.json).
