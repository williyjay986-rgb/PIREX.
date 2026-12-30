# PIREX — prototype du site web

## Lancer le prototype
1. Décompressez `PIREX_site_prototype.zip`.
2. Ouvrez `index.html` dans un navigateur récent.
3. Pour un aperçu optimal, utilisez Chrome, Firefox, Safari ou Edge.

## Fonctions incluses
- Interface responsive ordinateur / tablette / mobile.
- Navigation Accueil, Films, Séries, Animes, TV en direct et Ma liste.
- Recherche et filtres de catalogue.
- Fiches de titres avec fenêtre de détails.
- Favoris enregistrés localement dans le navigateur.
- Sélecteur de langue : français, anglais, espagnol, créole haïtien, japonais et portugais.
- Emplacements publicitaires de démonstration.
- Chaînes TV fictives de démonstration.

## Important avant un lancement public
Ce prototype est une maquette front-end. Il ne contient ni comptes utilisateurs, ni serveur, ni vidéos, ni flux TV réels, ni système publicitaire actif.
Pour diffuser des films, séries, animes ou chaînes, PIREX devra obtenir les licences et autorisations nécessaires. Les contenus et chaînes de cette maquette sont fictifs.
La prochaine phase technique sera le backend, l'authentification, le catalogue administrable, le lecteur vidéo autorisé et l'intégration publicitaire conforme aux règles des fournisseurs.

## Nouveau : PIREX Studio (administration prototype)
- Ouvrir `admin.html` pour accéder au tableau de bord de démonstration.
- Ajouter et supprimer des entrées de catalogue localement.
- Visualiser les sections chaînes TV, publicités et étapes de lancement.
- Les données restent dans le stockage local du navigateur et ne sont pas partagées avec le site public.

## Version 3 : comptes et profils de démonstration
- `account.html` : formulaire local de création/connexion de profil démo.
- `profile.html` : profil, déconnexion et historique de consultation des aperçus.
- `app.js` : enregistre localement l'ouverture d'un aperçu dans l'historique.
- Tout est stocké dans le navigateur via `localStorage` : ce n'est pas une authentification sécurisée, pas de synchronisation entre appareils, et pas de backend.
- Ne saisissez aucun vrai mot de passe dans cette démo.

## Version 4 : fiches de contenu et lecteur de test
- `details.html?id=1` : fiche de contenu, synopsis, ajout à la liste et épisodes de démonstration.
- `watch.html?id=1` : lecteur HTML5 de test. Choisis un fichier vidéo local dont tu as les droits pour tester la lecture.
- La progression est mémorisée localement par titre/épisode et peut être reprise sur le même navigateur.
- Aucun film, série ou anime commercial n'est fourni. Les fiches et épisodes sont fictifs; le lecteur ne publie ni n'héberge le fichier choisi.
- Pour un vrai lancement, il faudra intégrer des contenus sous licence, un stockage vidéo autorisé, un backend et une diffusion sécurisée.

## Version 5 : serveur local et API
Cette version ajoute un premier backend de développement : inscription/connexion avec mots de passe hachés via `scrypt`, cookie de session HTTP-only, profil serveur, catalogue API, favoris et progression API, ainsi que des routes d'administration protégées.

### Démarrer le serveur
1. Installe Node.js 20 ou plus récent.
2. Ouvre un terminal dans le dossier `pirex_site_prototype`.
3. Copie `.env.example` vers `.env`, puis remplace `SESSION_SECRET` par une longue valeur aléatoire (au moins 32 caractères).
4. Lance `npm install`, puis `npm start`.
5. Ouvre `http://localhost:3000` dans ton navigateur. Pour V5, ne lance pas le site en ouvrant directement `index.html` : utilise l'adresse locale du serveur.

### Créer un administrateur
Après le premier démarrage (pour créer le fichier `data/pirex.json`), lance :
`node create-admin.js "Nom admin" admin@exemple.com "un-mot-de-passe-long-12"`
Puis connecte-toi avec ce compte. Les routes admin API sont protégées; le tableau `admin.html` reste encore une interface de démonstration et sera relié à ces routes dans une prochaine version.

### Limites à connaître
- V5 est un socle local de développement, pas une plateforme prête à publier sur Internet.
- Le stockage JSON et les sessions locales sont adaptés à une démonstration mono-serveur seulement. Avant tout lancement public, il faudra une vraie base de données, un magasin de sessions robuste, protection CSRF, validation/audit de sécurité, sauvegardes, HTTPS et supervision.
- Les favoris et la progression disposent d'API mais certaines pages front-end restent encore en mode prototype local.
- Aucun film, anime, série ou flux TV n'est fourni. N'ajoute et ne diffuse que des contenus dont PIREX détient les droits ou une autorisation explicite.
- Les publicités ne sont pas actives; leur intégration devra respecter les règles du fournisseur et la protection des données des visiteurs.

## Version 6 : PIREX Studio relié au serveur
- `admin.html` vérifie la session serveur et refuse l’accès aux comptes non-administrateurs.
- L’administrateur peut ajouter et supprimer des entrées du catalogue partagé via l’API du serveur.
- Les entrées comportent catégorie, année, résumé et indicateur de vérification des droits. Cet indicateur est une déclaration de l’administrateur, pas une preuve juridique.
- `account.html` utilise désormais les routes d’inscription et de connexion du serveur V5; les mots de passe ne sont plus stockés dans `localStorage`.
- Le bouton de déconnexion ferme la session côté serveur.

### Utiliser PIREX Studio
1. Démarre le serveur avec `npm start`.
2. Crée le compte administrateur avec `node create-admin.js "Nom admin" admin@exemple.com "mot-de-passe-long-12"`.
3. Ouvre `http://localhost:3000/account.html` et connecte-toi avec ce compte.
4. Ouvre `http://localhost:3000/admin.html` pour gérer le catalogue partagé.

Le catalogue reste stocké dans un fichier JSON local. Ce n’est pas encore une base de données adaptée à un service public à grande échelle. Ne publie pas PIREX sans migration vers une base robuste, HTTPS, protection CSRF, sauvegardes, contrôle d’accès renforcé et audit de sécurité. N’ajoute que des contenus pour lesquels tu as les droits de diffusion.


## PIREX V7 — profils synchronisés

V7 ajoute des routes serveur pour modifier le nom du profil, enregistrer les favoris et conserver les 50 dernières entrées d'historique. Le lecteur envoie périodiquement la progression et l'historique lorsqu'un membre est connecté. Les données sont stockées dans le fichier local `data/pirex.json`.

Les médias choisis dans le lecteur restent des fichiers locaux de test et ne sont pas envoyés au serveur. Avant toute mise en ligne, il faudra migrer le stockage JSON vers une base de données transactionnelle, ajouter une politique de sauvegarde, renforcer la protection CSRF et configurer HTTPS, ainsi que vérifier les droits de diffusion de chaque contenu.


## PIREX V8 — catalogue enrichi
V8 ajoute la recherche serveur dans le catalogue (`GET /api/catalog?q=...&type=...`) et l’édition des fiches depuis PIREX Studio. L’administrateur peut modifier le titre, le résumé et le lien HTTPS de l’affiche; il peut aussi conserver la catégorie, l’année et l’indicateur de vérification des droits. Les liens d’affiches sont facultatifs et doivent pointer vers des images que tu as le droit d’utiliser. Aucun fichier vidéo n’est téléversé par cette version.

Pour tester : démarre le serveur (`npm start`), connecte-toi avec un compte administrateur, puis ouvre `http://localhost:3000/admin.html`. Dans le tableau, utilise « Modifier » ou « Supprimer ». L’API de catalogue accepte les paramètres `q` (recherche) et `type` (film, series, anime, cartoon ou tv).

## PIREX V9 — téléversement vidéo local
V9 ajoute un téléversement de fichiers vidéo réservé aux comptes administrateurs. Depuis PIREX Studio, la colonne « Vidéo » permet d'ajouter ou retirer un fichier MP4, WebM ou OGG (maximum 500 Mo). Les fichiers sont placés dans le dossier `media/` et référencés par le catalogue. La fiche du contenu et le lecteur récupèrent ensuite le média depuis le serveur.

### Tester V9
1. Arrête puis redémarre le serveur après installation de la nouvelle dépendance : `npm install`, puis `npm start`.
2. Connecte-toi à `http://localhost:3000/account.html` avec un compte administrateur, puis ouvre `http://localhost:3000/admin.html`.
3. Ajoute une fiche de contenu, coche la vérification des droits si elle a réellement été effectuée, puis utilise « Ajouter vidéo » dans sa ligne.
4. Choisis un fichier MP4, WebM ou OGG de moins de 500 Mo. Ouvre ensuite sa fiche et clique sur « Regarder maintenant ».

Le téléversement est une fonction de développement local, pas un service de diffusion à grande échelle. Les vidéos doivent être créées par toi, libres de droits ou couvertes par une autorisation écrite. Le serveur JSON actuel n'est pas adapté à plusieurs administrateurs simultanés ni à une bibliothèque vidéo importante. Avant une publication publique, il faudra un stockage objet/CDN, contrôle antivirus et validation approfondie des fichiers, quotas, sauvegardes, autorisations de diffusion, HTTPS, protection CSRF, base de données robuste et audit de sécurité. Les formats acceptés sont contrôlés par type MIME mais cela ne remplace pas une inspection de contenu côté serveur.


## PIREX V10 — lecteur amélioré
- Ajout de sous-titres locaux WebVTT (.vtt), sans téléversement.
- Sélecteur de qualité affiché lorsque le catalogue fournit `mediaVariants` (tableau d'objets `{ label, url, default }`).
- Chargement de `subtitleUrl` et de ses métadonnées facultatives depuis la fiche catalogue.
- Reprise de lecture locale et synchronisation de progression lorsque les routes serveur sont disponibles.

Pour proposer plusieurs qualités en production, il faut préparer et héberger légalement chaque version vidéo, puis renseigner les URL correspondantes dans `mediaVariants`. Le lecteur ne convertit pas lui-même les vidéos et ne crée pas de flux adaptatif HLS/DASH.


## PIREX V11 — saisons et épisodes

Depuis PIREX Studio, les comptes administrateurs peuvent créer des saisons et ajouter leurs épisodes pour les séries, animes et dessins animés. Les fiches publiques chargent ensuite ces saisons et épisodes depuis le catalogue du serveur. Les métadonnées d’épisodes sont prêtes ; l’association de fichiers vidéo distincts à chaque épisode et les tests de diffusion en production restent à réaliser. Utilise uniquement des vidéos et flux dont tu possèdes les droits de diffusion.


## V12 — annonces et statistiques de démonstration
- PIREX Studio permet de créer, activer, désactiver et supprimer des annonces HTTPS.
- Emplacements prévus : accueil, catalogue et avant lecture. L’accueil affiche la première annonce active.
- Les compteurs d’impressions et de clics sont enregistrés dans le fichier de données local.
- Ce module ne connecte aucun réseau publicitaire et ne génère aucun revenu. Pour monétiser réellement, il faudra un fournisseur approuvé, les autorisations nécessaires, des règles de confidentialité et des contrôles adaptés au public.
- N’affiche que des publicités légales, vérifiées et appropriées.


## V13 — finition visuelle et expérience mobile
- Ajustements responsive pour petits écrans et navigation mobile accessible.
- États de focus clavier, lien d'évitement et prise en compte de `prefers-reduced-motion`.
- Manifeste PWA et icône PIREX pour proposer l'installation depuis un navigateur compatible.
- Service worker limité aux ressources statiques : les API, sessions, pages de navigation et fichiers vidéo ne sont jamais mis en cache.
- L'installation PWA nécessite HTTPS en production (ou localhost en développement). Le mode hors ligne complet n'est pas garanti.

V13 reste une version de pré-lancement. Avant publication, il faudra notamment effectuer un audit indépendant, configurer HTTPS, sauvegardes, stockage vidéo/CDN, politique de confidentialité et conditions d'utilisation, ainsi que vérifier les droits de chaque contenu et flux TV. Le prototype publicitaire ne constitue pas à lui seul un compte publicitaire ni un revenu réel.


## V14 — vérification de pré-lancement
V14 ajoute un contrôle de configuration (`npm run check`), des tests structurels (`npm test`), un fichier `.gitignore`, ainsi que `SECURITY.md` et `DEPLOYMENT_CHECKLIST.md`. Ces outils vérifient la présence de fichiers et quelques prérequis locaux ; ils ne prouvent pas que l'application est sûre ni prête pour Internet.

### Vérifications locales
1. `npm install`
2. `npm test`
3. `cp .env.example .env`, puis remplace `SESSION_SECRET` par une clé aléatoire longue.
4. `npm run check`
5. `npm start`

Le test de pré-lancement peut signaler des éléments manquants selon ta configuration. Ne mets pas le site en ligne sur la seule base de ces tests. Le serveur utilise encore un stockage JSON local et des sessions artisanales : une migration et un audit indépendant sont obligatoires avant un lancement public. Consulte `SECURITY.md` et `DEPLOYMENT_CHECKLIST.md`.

## V15 — préparation de la base de données et des sauvegardes

Cette version ajoute une première étape de migration vers SQLite, sans basculer le serveur dessus : le serveur actuel continue d’utiliser `data/pirex.json`. La migration crée séparément `data/pirex.sqlite` pour vérifier et préparer les données relationnelles.

Commandes (Node.js 20+) :

```bash
npm install
npm run backup
npm run migrate:sqlite
```

- `npm run backup` copie les données JSON/SQLite présentes et les fichiers médias dans un dossier horodaté sous `data/`.
- `npm run migrate:sqlite` importe comptes (avec leurs empreintes de mot de passe), sessions, catalogue, saisons/épisodes et annonces dans SQLite.
- La migration refuse d’écraser un fichier SQLite existant. Elle ne supprime ni ne modifie le JSON source.
- **Important :** V15 ne connecte pas encore l’application à SQLite. Ne supprime pas `data/pirex.json` et ne considère pas la migration comme une bascule terminée.

Avant tout hébergement public, il faudra connecter et tester le serveur sur la base choisie, mettre les médias dans un stockage adapté, configurer HTTPS, secrets et sauvegardes hors serveur, puis faire un audit de sécurité et vérifier les licences de diffusion.

## V16 — persistance SQLite réellement activée

Le serveur utilise maintenant `data/pirex.sqlite` comme stockage principal pour les comptes, sessions, catalogue, saisons/épisodes, favoris, progression, historique et annonces. Les écritures passent par des transactions SQLite. Au premier démarrage, si `data/pirex.json` existe et que la base SQLite ne contient aucun compte, le serveur importe les données JSON dans SQLite. Le fichier JSON d'origine n'est jamais supprimé.

### Démarrage / migration

1. Fais une copie de sauvegarde du dossier `data/` et du dossier `media/`.
2. Copie `.env.example` vers `.env` et définis un `SESSION_SECRET` aléatoire d'au moins 32 caractères.
3. Exécute `npm install`, puis `npm start`.
4. Si l'ancien fichier `data/pirex.json` est présent, l'import initial vers SQLite est automatique. Vérifie les données avant toute suppression manuelle de l'ancien fichier.
5. Exécute `npm test` et `npm run check`.

La base est créée dans `data/pirex.sqlite`. Sauvegarde le fichier SQLite avec les fichiers `-wal`/`-shm` après avoir arrêté le serveur, ou utilise une sauvegarde cohérente via l'API de sauvegarde prévue dans les prochaines étapes.

**Limites importantes :** V16 est une étape de développement local. La couche actuelle conserve une interface de compatibilité qui recharge puis réécrit les tables dans une transaction pour chaque mutation; c'est adapté à un prototype, pas à un grand nombre d'utilisateurs simultanés. Avant une publication, il faut tester la concurrence, la restauration, les migrations, le stockage vidéo, la protection CSRF, la configuration HTTPS, les sauvegardes hors serveur et faire réaliser un audit de sécurité. Ne publie pas avec des données personnelles réelles avant ces vérifications. Les médias doivent être détenus ou autorisés pour la diffusion.

## PIREX V17 — gestion des comptes
V17 ajoute une page de gestion des utilisateurs dans PIREX Studio. Les administrateurs peuvent consulter les comptes et promouvoir un utilisateur en administrateur. L'API ne renvoie jamais les empreintes ni les sels des mots de passe. Le serveur empêche de retirer son propre rôle et de rétrograder le dernier administrateur.

La commande `create-admin.js` a été corrigée pour écrire directement dans SQLite (et non plus dans l'ancien fichier JSON). Après `npm install` et configuration de `.env`, exécute `npm run create-admin -- "Nom admin" admin@example.com`, puis saisis un mot de passe d'au moins 12 caractères dans le terminal.

V17 reste un environnement de développement. Avant une ouverture publique, une protection CSRF, un audit de sécurité indépendant, des sauvegardes testées, une politique de confidentialité et des contrôles juridiques restent indispensables.

## V18 — paramètres, notifications et signalements

- `GET /api/settings` expose uniquement les paramètres publics du site.
- `GET/PUT /api/admin/settings` permet aux administrateurs de lire et modifier le nom, le slogan, l'annonce et le mode maintenance (le mode maintenance est un réglage informatif à ce stade : il ne bloque pas automatiquement les pages).
- `POST /api/admin/notifications` enregistre une notification pour chaque compte utilisateur; `GET /api/me/notifications` et `PATCH /api/me/notifications/:id/read` gèrent la boîte de réception.
- `POST /api/reports` permet à un utilisateur connecté de signaler un contenu; `GET/PATCH /api/admin/reports` permet à l'administration de traiter les signalements.

Ces fonctions nécessitent toujours une revue de sécurité, une politique de confidentialité et des tests en environnement de préproduction avant toute ouverture publique.

## V19 — vérifications avant publication

V19 ajoute des tests statiques de sécurité et enrichit la commande `npm run check`. Lance `npm test` puis `npm run check`. Le contrôle peut échouer tant que `.env` n'est pas configuré : c'est intentionnel. Consulte `V19_NOTES.md`, `SECURITY.md` et `DEPLOYMENT_CHECKLIST.md`. Ces contrôles ne constituent pas un audit et ne rendent pas le site prêt pour une ouverture publique.
