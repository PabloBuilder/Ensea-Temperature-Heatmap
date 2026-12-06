# Data collection and experimental validation

Purpose / keywords: fiche salle, patrimoine, matériaux, isolation, construction, ventilation, ombrage, capteur, fiabilité.

## Confirmed constraints and decisions

- Exact wall materials, construction assemblies and ventilation rates are not known. Do not fabricate physical parameters.
- Consult the school's estate/facilities service (patrimoine) to establish useful constructive categories, renovations and known defects. Do not infer insulation quality from short room-temperature tests.
- Known period labels: approximately 1995, 2009–2010, 2011. Keep these as descriptive categories until patrimoine evidence supports differences in scoring; do not assume chronological thermal ordering.
- A critical-insulation/thermal-defect zone is a separate attribute, not necessarily a fourth construction period. Record the reason for that designation and avoid double-counting the same defect.
- No real-time occupant counts or activity-dependent equipment loads. A fixed exception for substantial permanent heat sources is accepted where relevant.
- Ventilation capacity is unknown. Observable openable windows and potential cross-ventilation are acceptable descriptors, not measured airflow rates.
- Simplify external shading: record only important exceptions if observed. Keep window protections distinct from shadows cast by surrounding buildings. Negligible mutual shading is an assumption to check, not a verified site fact.
- Inventory air-conditioned/heated spaces and obtain their operating periods from the school; operation is assumed functional, not measured live.

## Working collection fields, not a finalized schema

Room/building/floor identifiers; construction period and evidence; renovations; known defects; direct roof exposure; floor area; glazing area by orientation; solar protections; equipment presence; window-opening/cross-ventilation potential; important permanent heat sources; exceptional shading.

These fields were discussed as a collection baseline, not all guaranteed available or approved as weighted inputs. Define units or consistent observation categories before collection. Record unknowns explicitly, never silently as zero or absence. Track source/estimate/uncertainty to support defensible school decisions.

## Validation, not operation

- No indoor sensor data are available for the current model calibration or validation. Winter readings with active heating do not validate the proposed HVAC-off scenario. External measured validation is evidence for its test conditions, not for ENSEA accuracy. See [physical room-temperature estimation](thermal-model-research.md).
- No multi-room continuous logging deployment was committed. Sensor count, timing, comparison design and equipment conditions remain open.
- Experiments should assess the hierarchy; do not confuse them with measuring wall insulation or directly supplying map values.
- Sequential room measurements can be confounded by changing weather, time and usage. Protocol must account for those differences before claiming room-to-room ranking accuracy.
- Assess both scenarios honestly: a measurement under heating/cooling does not directly validate the counterfactual without equipment.

## Evidence and next owners

Local evidence inspected: `agregaded data/bat A tab.csv` (50 inventory records) and `bat D tab.csv` (145 inventory records), excluding summary rows. These describe rooms/groups, not paired indoor/weather time series; check orientation ambiguities, missing heights, spreadsheet errors and estimated glazing/protection fields before reuse. Existing A risk notes are not measurements. Files were untracked at review; no shared checkout availability or converter is implied. JSON remains the selected app data format; see [technical architecture](technical.md).

Identity reconciliation (step 1): [map-room crosswalk](../../agregaded%20data/correspondance-salles-carte.csv) covers the 244 room polygons returned by `getFloorDrawing` (A 53, C 45, D 146), not all buildings or physical spaces. 181 have individual CSV rows; A01 and A02 share a grouped row; 45 C zones have plans but no local CSV; 16 A/D zones have no accepted CSV match. [Inventory exceptions](../../agregaded%20data/inventaire-sans-zone-carte.csv) records the 13 CSV rows without room polygons, including five reference-only labels. Keep usage restrictions distinct from ID matches and physical-input readiness. The crosswalk is a data artifact, not runtime input.

Geometry reconciliation (step 2): [room geometry](../../agregaded%20data/geometrie-par-salle.csv) records 214 individual floor areas (34 transcribed from plans) and 171 geometric volumes computed as area × height. [Plan observations](../../agregaded%20data/releves-geometrie-plans.csv) record manual transcriptions; source photo paths come from the crosswalk. A01/A02 have labeled areas of 118.17/142.37 m² and annotated heights of 2.60 m; the plan annotation « pas de mur » means the two map zones must not be assumed to be independent thermal zones. D379 remains explicitly excluded in the source inventory. No C height was established.

[Facade observations](../../agregaded%20data/facades-reperees.csv) record visible contacts and glazing annotations, not a directional envelope inventory. The C floor-2 photo supports ten **indicative** lengths along the two long sides. Method: rotate the source photo 90° counterclockwise, downscale to 1800 × 1350 for picking points, rectify the apparent exterior rectangle from corners `(399,579) (1454,543) (1482,920) (393,893)` to a unit rectangle, then calibrate its horizontal axis against the printed 10 m bar with endpoints `(1188,405) (1468,390)`. Estimate straight contact lengths from rectified horizontal segments, rounded to 0.5 m. No gable-length calibration, survey verification, or numeric facade azimuth was performed. Keep photo-length estimates as historical evidence only, not project inputs. Use directly supplied gross wall area or dimensioned wall length × applicable height. The user confirmed that `Taux vitrage (%)` is the glazed fraction of the gross exterior wall: glazing = gross area × fraction, opaque wall = gross area × (1 − fraction). If there are multiple facades, apply the percentage only where its scope is known; do not copy grouped rates to separate zones. The regenerated table normalizes the percentage and marks level 3 as directly under roof by project rule; no wall areas were invented. The CSV's exterior-wall fraction lacks a verified area basis; its estimated/effective glazing fields remain separate and must not be inverted into measured facade area or shaded twice.

Regenerate both outputs with `python scripts/build-room-geometry.py` from the local data, or use `--check` to compare them without writing. External evidence still to obtain: reliable facade dimensions/azimuths, glazing by facade, facilities records, equipment inventory and operating calendars. Never take metre measurements directly from schematic SVG coordinates. Historical visual A–D/1–4 insulation descriptions are not the current evidence-backed classification method.
