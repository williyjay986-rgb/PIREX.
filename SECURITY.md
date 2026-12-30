# Sécurité — PIREX

## État
PIREX V14 est un prototype de pré-lancement. Il n'est pas approuvé pour une exposition publique et ce dépôt ne constitue pas un audit de sécurité.

## Avant toute mise en ligne
- Migrer le fichier JSON vers une base de données transactionnelle gérée et sauvegardée.
- Remplacer les sessions/fichiers locaux par un magasin de sessions et un stockage fiables.
- Ajouter une protection CSRF robuste et vérifier les origines des requêtes qui modifient des données.
- Mettre en place HTTPS, cookies Secure, secrets gérés hors du dépôt et rotation des clés.
- Valider les fichiers vidéo par inspection réelle du contenu, antivirus, limites de quota et stockage objet/CDN.
- Ajouter journalisation sans mots de passe ni jetons, alertes, sauvegardes testées et procédure de restauration.
- Faire réaliser un audit indépendant (authentification, autorisations, téléversements, XSS, CSRF, injections, dépendances).
- Vérifier les licences et autorisations écrites de chaque film, épisode, affiche et flux TV.
- Publier politique de confidentialité, conditions d'utilisation et règles de conservation/suppression des comptes.
- Utiliser un fournisseur publicitaire compatible avec la loi locale, les règles de la plateforme et un public potentiellement mineur. Ne pas profiler les enfants.

## Règles pour les tests
Utiliser des comptes et vidéos fictifs ou dont tu possèdes les droits. Ne jamais déposer de vrais mots de passe, clés privées ou données personnelles dans les tickets, captures ou dépôts de code.
