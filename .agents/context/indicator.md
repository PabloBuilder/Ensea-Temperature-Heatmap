# Thermal indicator contract

Purpose / keywords: formule custom, hiérarchie, météo, température extérieure, chauffage, climatisation, indice.

## Confirmed requirements

- Ranking remains the heatmap use case. The new modeling goal is a scientifically grounded approximation of indoor air temperature per room without active heating/cooling. Public display of predicted temperatures is not approved; see [physical room-temperature estimation](thermal-model-research.md).
- Approved inputs: fixed room characteristics, shared outdoor temperature and solar irradiance, plus solar position calculated from date/time and school coordinates. Open-Meteo + SunCalc are selected. No live indoor measurements or occupancy inputs. Primary/backup API and last-known-value behavior: [technical weather contract](technical.md#approved-weather-behavior).
- The indicator must work year-round; no separate user-facing winter/summer comfort profile is required.
- A room's color may change with outdoor weather even when its ranking stays the same.
- Solar weather is in scope. Static facade/window orientation, glazing and protections connect room characteristics to solar exposure. Recent weather and inertia are in scope for the [whole-map 5R1C design](thermal-model-5r1c.md), not committed production behavior.
- Solar azimuth/elevation, not merely daylight hours, determine potential facade exposure. Horizontal irradiance cannot be applied unchanged to every window; UV index is not a substitute for solar irradiance.

## Two views of the same underlying method

1. **Without equipment:** evaluate room characteristics without credit for heating or air conditioning.
2. **With equipment:** retain the same underlying method but treat rooms with relevant operating equipment as optimal: air conditioning in cooling periods, heating in heating periods. This is a priority/override rule, not a second physical model or equipment-power simulation.

Assume installed equipment works, per user decision. Ask the school for operating periods/hours and differences by room/building; those facts are currently unavailable. Do not invent season dates or activation thresholds. A room may be optimal by equipment assumption without having a known indoor temperature.

The user expects this distinction to be most useful in summer because cooling is less widespread than heating; actual equipment inventory is pending.

## Scientific boundaries / recurring traps

- The original T_ext + P_solaire / H_total is a historical sketch, not the approved final equation. Do not implement it blindly or attach Celsius labels to it.
- Adding the same outdoor temperature term to every room changes values but not ordering. Weather-dependent reordering requires justified room-specific responses.
- Whether/how ordering should change with weather remains undecided; the user asked for clarification, not approval of a particular model.
- Construction year alone does not establish insulation performance, thermal inertia or summer overheating quality.
- Without-equipment behavior may be counterfactual when heating actually operates; measured indoor temperature is not automatically a valid observation of that scenario.

## Decisions still required

- Exact criteria, score meanings, normalization, formula, coefficients and their justification.
- Quantitative role of current outdoor temperature and response of each room category.
- Mapping from scores to colors, contrast, handling near-ties and uncertain/missing data.
- How optimal equipment rooms appear in both warm-seeking and cool-seeking recommendations without implying a temperature or an intra-group ranking not calculated.
- Validation protocol and acceptable ranking error: see [data and validation](data-validation.md).

Evidence: current user decisions/corrections in brainstorming; historical equation in [formula sketch](../../formule%20de%20la%20température%20intérieur.md) and [original proposal](../../idée_de_Projet.md). [Current demo model](../../src/model.ts) colors rooms using stored scores; it is not the physical temperature model.
