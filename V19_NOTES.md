# PIREX V19 — durcissement et vérifications

V19 est une version de préparation technique. Elle ajoute des contrôles de pré-lancement et des tests statiques ciblant les protections de base déjà présentes dans le serveur.

## Vérifications
- présence des pages et fichiers essentiels ;
- version minimale de Node.js ;
- configuration du secret de session ;
- déclaration des dépendances critiques ;
- présence du schéma SQLite et du dossier média ;
- exclusion de `.env` et des fichiers SQLite du dépôt Git ;
- présence du cookie HttpOnly, d'une limite JSON et d'une limitation des routes d'authentification.

## Commandes
```bash
npm test
npm run check
npm run backup
```

`npm run check` peut volontairement retourner un code d'erreur tant que le fichier `.env` n'est pas configuré. C'est attendu : ne publie jamais le site avec le secret d'exemple.

## Limites importantes
Ces contrôles ne prouvent pas que l'application est sûre. Ils ne remplacent pas des tests d'intégration avec dépendances installées, un audit indépendant, des tests de restauration, des contrôles réels des fichiers vidéo, HTTPS, une protection CSRF complète, ni une validation juridique des contenus et publicités. Ne pas ouvrir le serveur à Internet à ce stade.
