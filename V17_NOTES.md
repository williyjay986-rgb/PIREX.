# PIREX V17 — gestion des comptes administrateurs

- Ajout de `GET /api/admin/users`, réservé aux administrateurs. La réponse ne contient que l'identifiant, le nom, l'e-mail et le rôle; aucun secret d'authentification n'est exposé.
- Ajout de `PATCH /api/admin/users/:id/role` pour attribuer le rôle administrateur.
- Protection contre la rétrogradation de son propre compte et contre la suppression du dernier administrateur.
- PIREX Studio affiche les comptes et permet de promouvoir un utilisateur en administrateur après confirmation.
- `create-admin.js` crée maintenant le compte directement dans SQLite et demande le mot de passe de façon interactive; il ne lit/écrit plus l'ancien fichier JSON.

## Créer le premier administrateur
Après avoir configuré `.env` et exécuté `npm install`, lance :
`npm run create-admin -- "Nom admin" admin@example.com`
Puis saisis un mot de passe d'au moins 12 caractères dans le terminal. Ne partage jamais ce mot de passe.

## Limites
Cette étape n'est pas un audit de sécurité. Avant une publication publique, ajouter notamment une protection CSRF adaptée aux cookies, un processus de réinitialisation de mot de passe, une politique de confidentialité, une politique de conservation des données, des tests de charge et un audit indépendant. N'attribue les droits admin qu'à des personnes de confiance.
