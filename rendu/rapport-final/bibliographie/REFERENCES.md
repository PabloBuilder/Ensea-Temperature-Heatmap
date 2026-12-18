# Bibliographie

<!-- Recenser seulement les références effectivement citées. Vérifier titres, auteurs, publication, année, DOI ou URL et pages selon les consignes officielles, avant de choisir la forme finale de citation. Les renvois ci-dessous seront harmonisés à l’assemblage. -->

## Documents du projet

- <a id="enquete-ensea"></a> Équipe du projet Ensea Temperature Heatmap, *Enquête au sein de l’ENSEA*, support interne non daté, [diapositive 7](../../Info%20rendu/Slide7.jpg), [diapositive 8](../../Info%20rendu/Slide8.jpg), [diapositive 9](../../Info%20rendu/Slide9.jpg) et [diapositive 10](../../Info%20rendu/Slide10.jpg). Présentation du terrain et synthèse des retours, sans transcription des entretiens.
- <a id="cas-architecturaux"></a> Équipe du projet Ensea Temperature Heatmap, *Solutions déjà existantes*, support interne non daté, [diapositive 6](../../Info%20rendu/Slide6.jpg). Repérage initial du bâtiment Lumen et de l’école maternelle de Grabels.
- <a id="conseil-thermique"></a> Équipe du projet Ensea Temperature Heatmap, *Un premier retour*, support interne non daté, [diapositive 14](../../Info%20rendu/Slide14.jpg). Synthèse de l’échange avec Salma Husseini.

- <a id="plans-inventaires"></a> Service du patrimoine de l’ENSEA, [*Plans ENSEA*](../../../Plans%20ENSEA.pdf), document de travail non daté ; équipe du projet, inventaires des [bâtiments A](../../../agregaded%20data/bat%20A%20tab.csv), [C](../../../agregaded%20data/Batiment_C_44_salles.csv) et [D](../../../agregaded%20data/bat%20D%20tab.csv), et [table de correspondance avec la carte](../../../agregaded%20data/correspondance-salles-carte.csv).
- <a id="geometrie-campus"></a> Équipe du projet Ensea Temperature Heatmap, [relevés transcrits des plans](../../../agregaded%20data/releves-geometrie-plans.csv), [table de géométrie par salle](../../../agregaded%20data/geometrie-par-salle.csv) et [données thermiques embarquées](../../../src/data/thermal-zones.json), révision `3d80130`.
- <a id="hypotheses-campus"></a> Équipe du projet Ensea Temperature Heatmap, [table des hypothèses thermiques](../../../agregaded%20data/hypotheses-thermiques.csv), révision `3d80130`. Les repères et variantes ne sont pas des mesures sur le campus.

- <a id="historique-indicateur"></a> Équipe du projet Ensea Temperature Heatmap, [*Rendu de projet*, première version](../../V1%20rendu.md), section 3.3, et [récit interne du projet](../../Info%20rendu/storytelling.md), étapes 3 et 4. Sources historiques sur l’indicateur initial et les échanges pédagogiques.
- <a id="simulation-5r1c"></a> Équipe du projet Ensea Temperature Heatmap, [simulation horaire TypeScript](../../../src/thermal-simulation.ts) et [tests associés](../../../src/thermal-simulation.test.ts), révision `3d80130`.

- <a id="architecture-web"></a> Équipe du projet Ensea Temperature Heatmap, [documentation du dépôt](../../../README.md), [workflow de publication GitHub Pages](../../../.github/workflows/pages.yml) et [gestion des requêtes de simulation](../../../src/use-thermal-simulation.ts).
- <a id="developpement-agentique"></a> Équipe du projet Ensea Temperature Heatmap, [*Notre approche de développement agentique*](../../../.agents/context/agentic-development.md), fiche interne ; [point d’entrée pour les agents](../../../AGENTS.md) et [index du contexte](../../../.agents/context/index.md).
- <a id="localisateur-code"></a> Équipe du projet Ensea Temperature Heatmap, [classement des salles](../../../src/campus-finder.ts), [règles d’accès et d’usage](../../../src/room-usage.ts) et [migration pour les déclarations de présence](../../../supabase/migrations/20260103000000_room_presence.sql), révision `3d80130`.

- <a id="comparaison-episodes"></a> Équipe du projet Ensea Temperature Heatmap, [script de comparaison hors ligne](../../../scripts/compare-5r1c-episodes.py), [synthèse par identifiant de carte](../../../agregaded%20data/comparaison-episodes-salles.csv) et [détail par heure et variante](../../../agregaded%20data/comparaison-episodes-detail.csv). Tableaux historiques déposés à la révision `26f580b`, épisodes de l’été 2025.

- <a id="acquisition-arduino"></a> Équipe du projet Ensea Temperature Heatmap, [*Protocole de mesure et de validation de l’indicateur thermique par capteur TMP36*](../../Protocole%20capteur%20temp%C3%A9rture.md), document interne non daté, et [code d’acquisition](../../Info%20rendu/code.c). Documents de préparation, sans relevé comparatif de terrain.

## Références techniques externes

- <a id="iso-13790"></a> Comité européen de normalisation, *EN ISO 13790:2008. Performance énergétique des bâtiments. Calcul des besoins d’énergie pour le chauffage et le refroidissement des locaux*, 2008. Référence de la méthode horaire simplifiée ; [projet final ISO/FDIS accessible en ligne](https://www.sysecol2.ethz.ch/OptiControl/LiteratureOC/ISO_07_FDIS_13790_ApprovalDraft.pdf), distinct de l’édition normative publiée.
- <a id="open-meteo"></a> Open-Meteo, [*Weather Forecast API*](https://open-meteo.com/en/docs), documentation des séries météorologiques horaires.

## Références philosophiques et sociales

- <a id="jullien-efficacite"></a> Jullien, François, *Traité de l’efficacité*, Grasset, 1996. Référence mobilisée dans la discussion pour relire après coup le choix d’agir à partir des possibilités existantes.
- <a id="latour-sciences"></a> Latour, Bruno, *Petites leçons de sociologie des sciences*, La Découverte, 1993. Référence mobilisée dans la discussion pour rapprocher les conditions matérielles et les usages.

<!-- Avant export, compléter les notices des deux réalisations à partir des sources d’origine et vérifier les crédits des photographies. La présentation de l’équipe est une source sur les pistes étudiées, pas une évaluation indépendante de leurs performances. -->
