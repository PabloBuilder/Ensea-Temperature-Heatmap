# Physical room-temperature estimation

Intent: approximation de température intérieure, base scientifique, modèle thermique, ISO 13790, 5R1C, paramètres par typologie, validation externe.

## Decision and boundary

- Move beyond arbitrary thermal weights toward approximate **indoor air temperature per room**, with active heating and cooling excluded from the thermal calculation. Keep equipment recommendations separate; do not model an operating HVAC system or claim its observed temperature. Outdoor temperature is the minimum weather input; solar irradiance, sun position and room descriptors are useful when the model supports them. Standard temperature units are convertible. Look at tested outdoor ranges, not season labels.
- Prefer reproducible published physics and measured validation, ideally on unseen buildings, without local indoor sensors or calibration. Inputs need not match one-to-one; derivations or documented assumptions may fill gaps but do not inherit published accuracy. Weather-only inputs shared by all rooms cannot distinguish rooms.
- **Agreed design reference:** hourly EN ISO 13790 5R1C, not an implemented or validated production model. See [5R1C project design](thermal-model-5r1c.md) for the passive scenario, whole-map scope, input derivation and proposed implementation sequence.

## Evidence and traps

- [Dataset search](../../agregaded%20data/deep-research-report.md) and [published formula search](../../agregaded%20data/deep-research-report%20%281%29.md): measured datasets can support studies but published fitted coefficients did not establish transfer to these rooms under the desired constraints.
- [Physical model search](../../agregaded%20data/deep-research-report%20%283%29.md): PASSOL reported +0.26 to +0.89 K differences in **daily means**, in a small well-characterized test cell. Not hourly accuracy, local accuracy or proof for a whole-year range.
- [Sparse-property inference search](../../agregaded%20data/deep-research-report%20%284%29.md): Symonds et al. report 2.66 °C individual and 1.37 °C aggregate RMSE for **daily maxima** in English dwellings using partly inferred inputs; cooling-off not rigorously established throughout. Neither is an ENSEA error estimate. No reviewed school/office study validated the full sparse-input, sensor-free, HVAC-off workflow end to end. Residential or foreign archetypes can supply scenarios, not local truth.
- [Zenodo 11911791](https://zenodo.org/records/11911791): similar directional geometry and weather fields, but indoor temperatures are simulated. Suitable for a prototype or fixture, not real-building validation. Research reports and inventories were inspected locally; cited study results are report-derived, not an independent replication or source audit. The `agregaded data/` evidence files were untracked at review; local links may not resolve in a clean checkout.
