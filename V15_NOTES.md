# PIREX V15 — notes de migration

V15 prépare la migration du stockage JSON vers SQLite et ajoute une commande de sauvegarde locale.

## Vérification

1. Faire `npm install`.
2. Lancer `npm run backup`.
3. Lancer `npm run migrate:sqlite`.
4. Vérifier que `data/pirex.sqlite` est créé.
5. Garder `data/pirex.json` intact : le serveur existant continue de l’utiliser.

La migration n'est pas une mise en production. Le serveur ne lit/écrit pas encore SQLite. Il faudra effectuer la bascule avec des tests, un plan de retour arrière et des sauvegardes externes.
