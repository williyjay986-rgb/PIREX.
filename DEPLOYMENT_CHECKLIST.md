# PIREX — liste de contrôle avant lancement

Cette liste n'est pas une autorisation de lancement. Chaque point doit être vérifié et validé avant d'ouvrir le service au public.

## Produit
- [ ] Parcours inscription, connexion, déconnexion et récupération de compte testés.
- [ ] Pages accueil, catalogue, fiches, saisons, épisodes et lecteur testées sur Android, iPhone et ordinateur.
- [ ] Accessibilité clavier, contrastes, sous-titres et messages d'erreur vérifiés.
- [ ] Tests de charge réalisés avec le nombre de visiteurs attendu.

## Technique et sécurité
- [ ] Base de données de production et migrations.
- [ ] Stockage vidéo/CDN avec protection, quotas et sauvegardes.
- [ ] HTTPS, secrets sécurisés, sessions robustes et protection CSRF.
- [ ] Audit indépendant et correction des vulnérabilités.
- [ ] Surveillance, alertes, journaux et plan de reprise après incident.
- [ ] Domaine, DNS, hébergement et procédure de retour arrière configurés.

## Contenus, vie privée et revenus
- [ ] Autorisations de diffusion écrites pour chaque vidéo et flux TV.
- [ ] Droits des affiches, bandes-annonces, sous-titres et autres éléments confirmés.
- [ ] Politique de confidentialité, conditions d'utilisation et contact de support publiés.
- [ ] Fournisseur publicitaire approuvé, règles de consentement et protection des mineurs vérifiées.
- [ ] Aucun revenu estimé à partir des compteurs de clics/impressions de démonstration.

## Décision
- [ ] Un adulte responsable / professionnel technique a relu la configuration de production.
- [ ] Tous les points bloquants sont résolus et documentés.

## V20 — validation opérationnelle supplémentaire
- [ ] Déploiement de préproduction isolé testé avec des données fictives.
- [ ] Procédure de retour arrière répétée.
- [ ] Sauvegarde restaurée avec succès sur un environnement séparé.
- [ ] Stockage vidéo/CDN et limites de bande passante validés.
- [ ] Tests de contrôle d'accès effectués pour chaque route administrateur.
- [ ] Procédure de retrait rapide d'un contenu signalé définie.
- [ ] Responsable adulte désigné pour les contrats, le domaine, la facturation et les obligations légales.
