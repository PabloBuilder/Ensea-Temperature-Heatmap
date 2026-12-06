# Project context index

## Status and evidence

Prototype plus design discovery. `src/model.ts` still uses demo room scores and `src/weather.ts` requests current weather; no scientific room-temperature calculation was verified. Distinguish source behavior from design decisions. Read only the relevant branch.

## Intent routes

| User intent / keywords | Next node | Read when |
|---|---|---|
| idée globale, objectif, réorganisation, périmètre | [Project scope](project.md) | Establish purpose and first-release boundaries |
| voies futures, évolution, roadmap, étapes, historique, ensoleillement, personnalisation | [Future directions](future.md) | Explore deferred directions, prerequisites and non-commitments |
| formule, indice, classement, température extérieure, climatisation, chauffage | [Thermal indicator](indicator.md) | Discuss calculation, scientific limits or equipment rules |
| approximation de température intérieure, base scientifique, ISO 13790, 5R1C, typologie | [Physical room-temperature estimation](thermal-model-research.md) | Find research evidence, model reference and project design |
| données, patrimoine, isolation, construction, capteur, tests | [Data and validation](data-validation.md) | Prepare collection, resolve missing evidence or design experiments |
| heatmap, couleurs, bâtiment, étage, téléphone, meilleurs endroits, compte | [Webapp and delivery](webapp.md) | Design navigation, recommendations or personalization |
| code, React, TypeScript, Vite, SVG, CSV, JSON, API météo, Open-Meteo, SunCalc, soleil, fallback, hébergement | [Technical architecture](technical.md) | Select implementation boundaries, prepare assets/data or implement weather resilience |

## Existing evidence / assets

- [Original project proposal](../../idée_de_Projet.md): historical motivation, organization, survey and initial formula. Not evidence that an app or survey is currently operational.
- [Original temperature formula](../../formule%20de%20la%20température%20intérieur.md): initial formula sketch, not a validated or finalized specification.
- [School plans PDF](../../Plans%20ENSEA.pdf) and [building D floor image](../../Batiment%20D-%203%20éme%20etage%20.png): existing assets; contents, coverage, geometry and reuse suitability not inspected during bootstrap.

Latest direction: scientific approximation of indoor air temperature by room, not guaranteed exact temperatures. Keep equipment priority separate from passive thermal estimation. Earlier ranking-only scope does not preclude the research prototype; public temperature display remains undecided.

## Navigation boundaries

Each leaf lists evidence, boundaries and unresolved decisions. Route to verified source owners through focused leaves. Grow domain routing here rather than turning the root AGENTS.md into a leaf catalog.
