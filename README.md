# Atlas thermique ENSEA

`npm ci`, puis `npm run dev`. `npm test` lance les tests ; `npm run build` produit le site statique dans `dist/`.
La carte et le Localisateur fonctionnent sans compte ni projet Supabase. Sans configuration Supabase, le questionnaire ne persiste pas au-delà de la visite.

## Configuration des profils synchronisés

| Paramètre | Valeur attendue |
| --- | --- |
| Supabase / SQL | Appliquer [`20260101000000_room_profiles.sql`](supabase/migrations/20260101000000_room_profiles.sql) au projet. La politique de sécurité limite chaque compte à sa propre ligne. |
| Supabase / Auth | Activer le fournisseur e-mail et l’inscription par e-mail avec confirmation. Mettre `{{ .Token }}` dans les modèles **Confirm signup** et **Magic link** pour envoyer un code au lieu d’un lien. [Documentation des codes](https://supabase.com/docs/guides/auth/auth-email-passwordless). |
| Supabase / SMTP | Pour les utilisateurs hors équipe du projet, configurer un [service SMTP personnalisé](https://supabase.com/docs/guides/auth/auth-smtp) et vérifier ses quotas. |
| Vite local | Copier `.env.example` vers `.env.local` et renseigner l’URL HTTPS du projet et la clé `sb_publishable_…` ; ne jamais utiliser une clé `service_role` ou secrète. |
| GitHub Pages | Dans **Settings → Pages**, sélectionner **GitHub Actions**. Renseigner les deux mêmes variables publiques dans **Actions → Variables** au niveau du dépôt. Le workflow construit et publie le site sur `main`. |

Supprimer un profil efface ses préférences dans `room_profiles` ; cela ne supprime pas l’identité de connexion gérée par Supabase Auth. Aucun e-mail n’est recopié dans la table des préférences.

## Données des salles

Les statuts et types du Localisateur proviennent des CSV, pas de Supabase. Le statut `Exploitable` autorise la recommandation sauf mention explicite d’accès restreint dans le type. Un statut absent ne vaut pas autorisation. La température reste une simulation, sans information sur la disponibilité réelle.
Après une modification des CSV, générer les données avec `python -B scripts/build-room-geometry.py` puis `python -B scripts/build-web-thermal-data.py`.
