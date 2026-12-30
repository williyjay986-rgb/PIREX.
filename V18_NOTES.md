# PIREX V18

Cette version ajoute trois briques de gestion :

1. Paramètres du site persistés dans SQLite.
2. Notifications enregistrées dans les comptes utilisateurs.
3. Signalements de contenus et suivi de leur statut par l'administration.

Le mode maintenance est enregistré et visible dans les paramètres, mais n'interrompt pas encore automatiquement l'accès public. Les notifications sont internes à PIREX; aucun e-mail ou SMS n'est envoyé. Les signalements ne remplacent pas une procédure juridique de retrait de contenu.

Avant production : tester les migrations sur une copie, activer HTTPS, revoir CSRF/rate-limits, mettre en place sauvegardes hors serveur, politique de confidentialité, procédure de modération et vérifier les droits de diffusion.
