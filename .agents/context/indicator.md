# Thermal indicator contract

Purpose / keywords: formule custom, hiérarchie, météo, température extérieure, chauffage, climatisation, indice.

## Confirmed requirements

- Ranking remains the heatmap use case. The new modeling goal is a scientifically grounded approximation of indoor air temperature per room without active heating/cooling. The experimental webapp displays explicitly labeled simulations on selection, not validated temperatures; see [browser runtime](thermal-model-5r1c.md#browser-runtime).
- Approved inputs: fixed room characteristics, shared outdoor temperature and solar irradiance, plus solar position calculated from date/time and school coordinates. Open-Meteo + SunCalc are selected. No live indoor measurements or occupancy inputs. Primary/backup API and last-known-value behavior: [technical weather contract](technical.md#approved-weather-behavior).
- The indicator must work year-round; no separate user-facing winter/summer comfort profile is required.
- A room's color may change with outdoor weather even when its ranking stays the same.
- Solar weather is in scope. Static facade/window orientation, glazing and protections connect room characteristics to solar exposure. Recent hourly weather initializes inertia in the [whole-map 5R1C implementation](thermal-model-5r1c.md).
- Solar azimuth/elevation, not merely daylight hours, determine potential facade exposure. Horizontal irradiance cannot be applied unchanged to every window; UV index is not a substitute for solar irradiance.

## Passive simulation and equipment priority

- The hourly simulation and map colors remain passive: closed windows, no activity gains or active heating/cooling. The optional equipment switch prioritizes relevant equipment in recommendations without changing temperatures or inventing a thermal gap. See [finder and map behavior](webapp.md#campus-wide-finder).
- [`equipment.ts`](../../src/equipment.ts) holds user-reported room equipment; missing entries/fields are unknown, not absent. Cooling is relevant to cool searches, heating to warm searches. Assume listed equipment works, but actual operation, schedules and inventory remain unverified; do not invent activation thresholds or seasons. An equipped room can be recommended without a calculated temperature.
- D241 is reported cooled but is not mapped. No heating entries are currently listed. School confirmation of inventory and operating periods remains necessary.

## Scientific boundaries / recurring traps

- The original T_ext + P_solaire / H_total is a historical sketch, not the approved final equation. Do not implement it blindly or attach Celsius labels to it.
- Adding the same outdoor temperature term to every room changes values but not ordering. Weather-dependent reordering requires justified room-specific responses.
- Ordering changes with the simulated room response and weather. Campus-wide results are not a validated or necessarily stable ordering.
- Construction year alone does not establish insulation performance, thermal inertia or summer overheating quality.
- Without-equipment behavior may be counterfactual when heating actually operates; measured indoor temperature is not automatically a valid observation of that scenario.

## Decisions still required

- The runtime uses a common dynamic campus scale and a 0.2 °C finder tie tolerance; test whether the presentation and recommendation criteria work in practice. Do not equate this tolerance with scientific precision.
- Refine/verify room properties, facade registration, coverage and uncertainty; see [assumptions](thermal-model-assumptions.md).
- Validation protocol and acceptable ranking error: see [data and validation](data-validation.md).

Evidence: current user decisions/corrections in brainstorming; historical equation in [formula sketch](../../formule%20de%20la%20température%20intérieur.md) and [original proposal](../../idée_de_Projet.md). The legacy demo score fixtures in [model.ts](../../src/model.ts) are not used to color the live map.
