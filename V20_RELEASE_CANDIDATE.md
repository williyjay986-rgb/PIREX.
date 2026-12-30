# PIREX V20 — candidat à la mise en ligne

V20 clôt la série de prototypes et rassemble les éléments de préparation au lancement. Il ne s'agit PAS d'une autorisation de mise en production : plusieurs vérifications externes et décisions opérationnelles restent nécessaires.

## Ce que contient cette version
- Application web et interface PWA dans `public/`.
- Serveur Node.js/Express et base SQLite.
- Gestion du catalogue, des comptes, des saisons/épisodes, des favoris et de la progression selon les fonctions déjà présentes.
- Outils de sauvegarde et de migration dans `scripts/`.
- Vérifications automatisées (`npm test`) et pré-contrôle (`npm run check`).
- Documentation sécurité et checklist de déploiement.

## Démarrage local
1. Installer Node.js 20 ou supérieur.
2. Copier `.env.example` vers `.env`.
3. Générer une clé aléatoire longue pour `SESSION_SECRET` (au moins 32 caractères) et la garder privée.
4. Exécuter `npm install`.
5. Créer un compte administrateur avec `npm run create-admin`.
6. Exécuter `npm start`, puis ouvrir `http://localhost:3000`.
7. Lancer `npm test` et `npm run check`.

Ne jamais partager le fichier `.env`, les sauvegardes, la base SQLite ou les fichiers vidéo privés.

## Avant toute ouverture publique
- Choisir un hébergeur adapté, un domaine et un stockage vidéo/CDN; ne pas servir une bibliothèque vidéo importante depuis un petit serveur web généraliste.
- Configurer HTTPS, sauvegardes hors serveur et restauration testée.
- Vérifier la configuration proxy/TLS, les cookies de session, la protection CSRF et les contrôles d'accès sur chaque route avec un professionnel.
- Réaliser audit indépendant, tests de charge, surveillance et plan de réponse aux incidents.
- Obtenir les autorisations écrites pour chaque film, épisode, affiche, sous-titre et flux TV. Les compteurs publicitaires internes ne constituent pas un revenu réel.
- Faire vérifier les conditions d'utilisation, la confidentialité, les règles publicitaires et les obligations applicables en Haïti et dans les pays ciblés par un adulte responsable et des professionnels compétents.
- Prévoir support utilisateur, modération, procédure de retrait de contenu et contact de signalement.

## Décision de lancement
**Statut : NON PRÊT POUR PRODUCTION.** V20 est un candidat de lancement à tester. Ne pas exposer le serveur publiquement tant que tous les points bloquants de `DEPLOYMENT_CHECKLIST.md` ne sont pas validés.
