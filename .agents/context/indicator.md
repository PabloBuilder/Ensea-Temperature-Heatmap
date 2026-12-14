# Thermal indicator contract

Purpose / keywords: formule custom, hiérarchie, météo, température extérieure, chauffage, climatisation, indice.

## Confirmed requirements

- Ranking remains the heatmap use case. The new modeling goal is a scientifically grounded approximation of indoor air temperature per room without active heating/cooling. The experimental webapp displays explicitly labeled simulations on selection, not validated temperatures; see [browser runtime](thermal-model-5r1c.md#browser-runtime).
- Approved inputs: fixed room characteristics, shared outdoor temperature and solar irradiance, plus solar position calculated from date/time and school coordinates. Open-Meteo + SunCalc are selected. No live indoor measurements or occupancy inputs. Primary/backup API and last-known-value behavior: [technical weather contract](technical.md#approved-weather-behavior).
- The indicator must work year-round; no separate user-facing winter/summer comfort profile is required.
- A room's color may change with outdoor weather even when its ranking stays the same.
- Solar weather is in scope. Static facade/window orientation, glazing and protections connect room characteristics to solar exposure. Recent hourly weather initializes inertia in the [whole-map 5R1C implementation](thermal-model-5r1c.md).
- Solar azimuth/elevation, not merely daylight hours, determine potential facade exposure. Horizontal irradiance cannot be applied unchanged to every window; UV index is not a substitute for solar irradiance.

## Active scenario vs deferred equipment priority

1. **Implemented passive view:** windows closed, no activity gains or active heating/cooling; estimates use common weather plus room inputs.
2. **Deferred equipment view:** previous design treated relevant operating equipment as a priority/override, not a second temperature model. The live app does not expose this switch.

Assume installed equipment works, per user decision. Ask the school for operating periods/hours and differences by room/building; those facts are currently unavailable. Do not invent season dates or activation thresholds. A room may be optimal by equipment assumption without having a known indoor temperature.

The user expects this distinction to be most useful in summer because cooling is less widespread than heating; actual equipment inventory is pending.

## Scientific boundaries / recurring traps

- The original T_ext + P_solaire / H_total is a historical sketch, not the approved final equation. Do not implement it blindly or attach Celsius labels to it.
- Adding the same outdoor temperature term to every room changes values but not ordering. Weather-dependent reordering requires justified room-specific responses.
- Ordering changes with the simulated room response and weather. Campus-wide results are not a validated or necessarily stable ordering.
- Construction year alone does not establish insulation performance, thermal inertia or summer overheating quality.
- Without-equipment behavior may be counterfactual when heating actually operates; measured indoor temperature is not automatically a valid observation of that scenario.

## Decisions still required

- The runtime uses a common dynamic campus scale and a 0.2 °C finder tie tolerance; test whether the presentation and recommendation criteria work in practice. Do not equate this tolerance with scientific precision.
- Refine/verify room properties, facade registration, coverage and uncertainty; see [assumptions](thermal-model-assumptions.md).
- How optimal equipment rooms appear in both warm-seeking and cool-seeking recommendations without implying a temperature or an intra-group ranking not calculated.
- Validation protocol and acceptable ranking error: see [data and validation](data-validation.md).

Evidence: current user decisions/corrections in brainstorming; historical equation in [formula sketch](../../formule%20de%20la%20température%20intérieur.md) and [original proposal](../../idée_de_Projet.md). The legacy demo score fixtures in [model.ts](../../src/model.ts) are not used to color the live map.
