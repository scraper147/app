#!/bin/sh
# Paquet de mise à jour du site (dépôt scraper147/app) : code commun seulement.
# JAMAIS superadmin/clients.json ni les dossiers d'apps / de clients. À lancer juste après build.py
# (les tests écrivent des fichiers de test dans out/).
set -e; D=$(cd "$(dirname "$0")/.." && pwd)
V=$(python3 -c "import json;print(json.load(open('$D/out/app/core/version.json'))['version'])")
mkdir -p "$D/dist"; Z="$D/dist/app-mise-a-jour-v$V.zip"; rm -f "$Z"
cd "$D/out/app"; zip -qr "$Z" core superadmin/index.html index.html cle.html README.md
if unzip -l "$Z" | grep -q clients.json; then echo "ERREUR clients.json dans le zip"; exit 1; fi
unzip -l "$Z" | tail -1; echo "$Z"
