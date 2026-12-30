# PIREX V16 — SQLite activé

- Le serveur charge désormais `better-sqlite3` et le schéma `scripts/schema.sql`.
- Les données de comptes, sessions, catalogue, saisons/épisodes et annonces sont stockées dans SQLite.
- Favoris, progression et historique sont stockés dans les colonnes JSON des comptes.
- Import initial automatique de `data/pirex.json` vers `data/pirex.sqlite` si la base ne contient pas encore de comptes.
- Le JSON historique est conservé; faire une sauvegarde avant le premier démarrage.
- Les écritures utilisent une transaction SQLite et préservent les relations de sessions.

Cette version est une étape d'architecture locale, pas une déclaration de disponibilité en production.
