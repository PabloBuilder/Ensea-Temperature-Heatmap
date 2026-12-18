# Project context index

## Status and evidence

The heatmap uses a browser-side passive hourly simulation, not local measurements. `src/App.tsx` consumes `useThermalSimulation`; demo scores retained in `src/model.ts` are not live inputs. See [runtime thermal design](thermal-model-5r1c.md) for entities, limitations and verification. Read only the relevant branch.

## Intent routes

| User intent / keywords | Next node | Read when |
|---|---|---|
| rapport final, rendu, rédaction, enquête, philosophie, anthropologie, couverture | [Cadrage du rapport final](final-report.md) | Retrouver les arbitrages confirmés, les sources et les limites de preuve du rapport |
| idée globale, objectif, réorganisation, périmètre | [Project scope](project.md) | Establish purpose and first-release boundaries |
| développement agentique, Pi Agent, modèles, multi-agent, skills, architecture contextuelle | [Approche de développement agentique](agentic-development.md) | Comprendre l'organisation humaine et agentique ainsi que le rôle du contexte |
| voies futures, évolution, roadmap, étapes, historique, ensoleillement, personnalisation | [Future directions](future.md) | Explore deferred directions, prerequisites and non-commitments |
| formule, indice, classement, température extérieure, climatisation, chauffage | [Thermal indicator](indicator.md) | Discuss calculation, scientific limits or equipment rules |
| approximation de température intérieure, base scientifique, ISO 13790, 5R1C, typologie | [Physical room-temperature estimation](thermal-model-research.md) | Find research evidence, model reference and project design |
| azimut, orientation façade, nord/sud, Google Maps, SVG vs réalité | [Facade registration and runtime model](thermal-model-5r1c.md#facade-registration) | Diagnose real bearings independently of display rotation |
| données, patrimoine, isolation, construction, capteur, tests | [Data and validation](data-validation.md) | Prepare collection, resolve missing evidence or design experiments |
| heatmap, couleurs, badge, popup, téléphone, repérer, chaud/frais, mode Expert, compte, profils | [Webapp and delivery](webapp.md) | Find implemented interactions and deferred personalization |
| code, React, TypeScript, Vite, SVG, CSV, JSON, API météo, Open-Meteo, SunCalc, soleil, fallback, hébergement | [Technical architecture](technical.md) | Find implementation, data build and weather owners |

## Existing evidence / assets

- [Original project proposal](../../idée_de_Projet.md): historical motivation, organization, survey and initial formula. Not evidence that an app or survey is currently operational.
- [Original temperature formula](../../formule%20de%20la%20température%20intérieur.md): initial formula sketch, not a validated or finalized specification.
- [School plans PDF](../../Plans%20ENSEA.pdf) and [building D floor image](../../Batiment%20D-%203%20éme%20etage%20.png): existing assets; contents, coverage, geometry and reuse suitability not inspected during bootstrap.

Current direction: show explicitly labeled estimates in the webapp and rank across the campus. Active equipment is outside the live passive model. The [project report](../../rendu/V1%20rendu.md) and [sensor protocol](../../rendu/Protocole%20capteur%20temp%C3%A9rture.md) are project evidence, not proof of a measured campaign or deployment.

## Navigation boundaries

Each leaf lists evidence, boundaries and unresolved decisions. Route to verified source owners through focused leaves. Grow domain routing here rather than turning the root AGENTS.md into a leaf catalog.
