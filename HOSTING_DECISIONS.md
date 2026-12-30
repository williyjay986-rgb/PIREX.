# Décisions à prendre pour l'hébergement de PIREX

Ce document aide à préparer un devis; il ne recommande pas un fournisseur particulier.

| Élément | À décider / vérifier |
|---|---|
| Domaine | Nom disponible, titulaire adulte/responsable, renouvellement et accès DNS |
| Hébergement web | Node.js 20+, HTTPS, variables d'environnement, journaux, redémarrage et déploiement |
| Base de données | SQLite uniquement si stockage persistant et sauvegardes fiables; sinon base managée adaptée |
| Vidéos | Stockage objet + CDN, limites de bande passante, transcodage et protection des fichiers |
| Trafic | Nombre de visiteurs simultanés attendu et coût de transfert sortant |
| Sauvegardes | Fréquence, rétention, copie hors site et exercice de restauration |
| Sécurité | Audit, gestion des secrets, mises à jour et surveillance |
| Contenus | Autorisations de diffusion écrites et procédure de retrait |
| Publicités | Réseau autorisé, consentement et règles adaptées aux mineurs et aux pays desservis |
