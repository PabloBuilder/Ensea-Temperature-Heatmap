# Atlas thermique ENSEA

**Des plans du campus de Cergy à une carte des températures intérieures estimées.**

[![Carte en ligne](https://img.shields.io/badge/Carte-en%20ligne-A80052?style=flat-square&logo=github&logoColor=white)](https://pablobuilder.github.io/Ensea-Temperature-Heatmap/)
[![Modèle 5R1C](https://img.shields.io/badge/Mod%C3%A8le-5R1C-17615E?style=flat-square)](#comment-on-estime-la-température)
[![Licence MIT](https://img.shields.io/badge/Licence-MIT-394B59?style=flat-square&logo=opensourceinitiative&logoColor=white)](LICENSE)

![Carte thermique du bâtiment A : les salles sont colorées selon leur température estimée. Le Localisateur est à gauche.](docs/images/atlas-apercu.jpg)

*Bâtiment A, niveau 1. Les couleurs représentent une simulation horaire, pas des relevés de capteurs.*

## À quoi sert l’Atlas ?

Quand on cherche une salle pour travailler, la plus fraîche n’est pas forcément accessible ni adaptée. L’Atlas permet de parcourir les bâtiments **A, C et D**, de comparer les températures estimées et de repérer une salle selon son besoin : travail seul ou en groupe, avec ou sans poste informatique sur place.

La carte et le Localisateur sont **accessibles sans compte**. Le compte sert uniquement à retrouver ses préférences sur un autre appareil.

## Du plan à la carte

```mermaid
flowchart LR
    A[Plans et inventaires des salles] --> B[Données géométriques et thermiques par zone]
    B --> D[Simulation horaire 5R1C]
    C[Météo et rayonnement solaire] --> D
    D --> E[Carte thermique]
    D --> F[Localisateur]
    A --> G[Types de salles et règles d’accès]
    G --> F
    H[Besoin de l’utilisateur] --> F
```

### 1. Reconstituer les salles à partir des données du campus

Les [inventaires CSV](agregaded%20data/) et les plans sont rapprochés par bâtiment, étage et identifiant de salle. Ce lien permet d’associer la géométrie utilisée par le calcul à la bonne forme sur le plan interactif.

| Provenance | Exemples |
| --- | --- |
| **Relevé ou transcrit** | Identifiants, dimensions indiquées sur les plans ou dans l’inventaire, repères de façade et protections solaires documentées. |
| **Calculé** | Volume à partir de la surface au sol et de la hauteur ; séparation du vitrage et de la paroi opaque lorsque la surface du mur et le taux de vitrage sont exploitables. |
| **Estimé ou supposé** | Certaines dimensions manquantes, propriétés thermiques des parois et du vitrage, hypothèses d’exploitation. Ces valeurs ne sont pas des mesures sur site. |

**Exemple : A01 et A02 ont deux contours sur le plan, mais un seul espace thermique.** Le plan indique l’absence de mur entre les deux. Les traiter comme deux salles thermiquement indépendantes introduirait une séparation qui n’existe pas.

### 2. Comment on estime la température

Le calcul s’appuie sur le **modèle horaire 5R1C**, avec l’**EN ISO 13790:2008** comme référence. Cinq résistances représentent les échanges de chaleur entre l’extérieur, l’air intérieur, les surfaces et la masse du bâtiment. Une capacité représente la chaleur que le bâtiment peut stocker puis restituer.

L’adaptation porte sur **les entrées du modèle**, pas sur ses équations de référence : géométrie des zones, orientation du vitrage, protections solaires et hypothèses sur les matériaux. La météo horaire d’[Open-Meteo](https://open-meteo.com/) fournit la température extérieure et le rayonnement ; la position du soleil sert à estimer ce que reçoit chaque façade. L’état thermique d’une heure est transmis à la suivante : une pièce ne refroidit pas immédiatement parce que l’air extérieur vient de se rafraîchir.

Le modèle produit une **température estimée de l’air intérieur**. Dans le scénario de référence, les fenêtres sont fermées et ni le chauffage ni la climatisation ne sont simulés. Les apports liés à l’occupation et aux usages ne sont pas comptés. Ce n’est ni une mesure intérieure ni une validation par capteurs.

[Équations et conventions](.agents/context/thermal-model-5r1c-equations.md) · [Hypothèses et limites](.agents/context/thermal-model-5r1c.md)

### 3. Transformer l’estimation en conseil

Le Localisateur applique les **règles d’accès documentées**, puis filtre les salles selon **l’usage recherché**, avant de les classer selon la préférence **Frais** ou **Chaud**. Sélectionner un résultat ouvre le bon étage et met la salle en évidence. Une salle peut avoir une température estimée sans être recommandable ; une recommandation ne dit pas non plus que la salle est libre au moment de la recherche.

## Lancer le projet

L’application utilise **React, TypeScript, Vite et des plans SVG**. La simulation tourne dans le navigateur ; un compte et une base de données ne sont pas nécessaires pour explorer la carte.

```bash
npm ci
npm run dev
```

| Commande | Rôle |
| --- | --- |
| `npm test` | Vérifier les règles de recherche et les comportements testés du modèle. |
| `npm run build` | Vérifier TypeScript et produire le site statique dans `dist/`. |

Après une modification des données sources ou de la géométrie, régénérer les données du site :

```bash
python -B scripts/build-room-geometry.py
python -B scripts/build-web-thermal-data.py
```

Les deux scripts acceptent `--check` pour vérifier que les fichiers générés sont à jour sans les modifier.

<details>
<summary>Déploiement et configuration facultative des profils</summary>

| Paramètre | Valeur attendue |
| --- | --- |
| Supabase / SQL | Appliquer [`20260101000000_room_profiles.sql`](supabase/migrations/20260101000000_room_profiles.sql) au projet. La politique de sécurité limite chaque compte à sa propre ligne. |
| Supabase / Auth | Activer le fournisseur e-mail et l’inscription par e-mail avec confirmation. Mettre `{{ .Token }}` dans les modèles **Confirm signup** et **Magic link** pour envoyer un code au lieu d’un lien. [Documentation des codes](https://supabase.com/docs/guides/auth/auth-email-passwordless). |
| Supabase / SMTP | Pour les utilisateurs hors équipe du projet, configurer un [service SMTP personnalisé](https://supabase.com/docs/guides/auth/auth-smtp) et vérifier ses quotas. |
| Vite local | Copier `.env.example` vers `.env.local` et renseigner l’URL HTTPS du projet et la clé `sb_publishable_…` ; ne jamais utiliser une clé `service_role` ou secrète. |
| GitHub Pages | Dans **Settings → Pages**, sélectionner **GitHub Actions**. Renseigner les deux mêmes variables publiques dans **Actions → Variables** au niveau du dépôt. Le workflow construit et publie le site sur `main`. |

**Connexion Google (facultative).** Dans Google Cloud, créer un client OAuth de type **Application Web** et ajouter comme URI de redirection celle fournie par Supabase dans **Authentication → Sign In / Providers → Google** (`https://<projet>.supabase.co/auth/v1/callback`). Activer ce fournisseur dans Supabase et y renseigner l’identifiant et le secret Google. Dans **Authentication → URL Configuration**, définir la *Site URL* et autoriser l’URL complète du site GitHub Pages (avec le chemin du dépôt et le `/` final), ainsi que `http://localhost:5173/` pour le développement si nécessaire. Si l’application OAuth Google est en mode test, y ajouter les comptes de test. Le secret Google reste dans Supabase, jamais dans GitHub ni dans Vite. [Documentation Supabase](https://supabase.com/docs/guides/auth/social-login/auth-google).

Supprimer un profil efface ses préférences dans `room_profiles` ; cela ne supprime pas l’identité de connexion gérée par Supabase Auth. Aucun e-mail n’est recopié dans la table des préférences.

</details>

## Licence et crédits

Le code est sous [licence MIT](LICENSE). Le logo, les plans et les autres éléments tiers conservent leurs droits respectifs. Données météorologiques : [Open-Meteo](https://open-meteo.com/).
