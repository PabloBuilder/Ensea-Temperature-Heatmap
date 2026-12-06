# EN ISO 13790 5R1C: project design

Status: agreed design direction, not implemented or locally validated. For study results and limits, see [thermal-model research](thermal-model-research.md).

## What the model computes

The simple hourly 5R1C method represents a room or thermal zone using indoor air, aggregate internal surfaces and effective thermal mass. Five conductances describe heat transfer: ventilation to the air node, windows to the surface node, opaque envelope to the mass node, air to surfaces, and surfaces to mass. One effective capacity stores heat in the mass node. Each hour uses the weather and gains for that step and carries the mass state forward; the output is **indoor air temperature**, not operative temperature or occupant comfort. This is a physical network, not an additive weighted score.

Keep the published EN ISO 13790:2008 hourly equations as the calculation reference; adapt the **inputs**, not the equations. See the [hourly calculation reference](thermal-model-5r1c-equations.md) for the sourced equations, conventions and reference differences. This is not a claim of conformity with the licensed final EN edition.

## Passive scenario and scope

- Apply one method across the whole heatmap from the first integration, not just two rooms. Check representative rooms manually; do not silently assign a temperature to rooms lacking defensible inputs. [Map/CSV identity coverage](data-validation.md#evidence-and-next-owners) is reconciled; physical-input coverage is not yet verified.
- Reference scenario: windows closed; no active heating/cooling or activity gains from people, lighting or equipment. Keep outdoor weather, solar gains, envelope exchanges and heat stored from prior hours. The result is a **counterfactual simulation**, not current measured temperature. Equipment recommendations remain separate.
- Closed windows do not imply airtightness. Exterior infiltration and any permanent ventilation must be identified or bounded separately. Corridors are potential exchange paths **between zones**, not outdoor-air sources; plans cannot establish flow rates. Door state, corridor coupling and other adjacent-zone boundaries remain open.
- No separate simplified or AI formula now. Compare documented input scenarios within the same 5R1C first; revisit a second temperature model only if a concrete need emerges.

## Map available evidence to physical inputs

Tag each input as **recorded**, **derived**, or **assumed**, with source, units and applicability. An estimated CSV field remains an estimate; a sourced range assigned to a room is not a measurement of that room.

| Input | Mapping and remaining limits |
|---|---|
| Exposed geometry | Join room IDs across [inventory](data-validation.md), plans and map. Use exposed wall length from a dimensioned or reliably scaled plan times height; split by facade and derive glazing where the ratio is applicable. Verify ambiguous orientations, missing heights, spreadsheet errors and corner rooms. Separate opaque area from glazing. |
| Envelope transmission and floor boundaries | Project working classification: **D poorer insulation than A/C**; no ordering between A and C and no measured U-values implied. Use traceable U-value ranges by element and class. Project rule: level 3 (300-series rooms) has direct roof exposure; no per-room roof survey is required for this scenario. Roof type and U-value are not inferred. Ground and adjacent boundaries remain to resolve. Do not double-count roof exposure as an extra insulation penalty. |
| Glazing and solar gains | Derive irradiance incident on each facade from hourly weather and orientation; use glazing area (gross exterior wall area × the CSV glazing fraction when applicable), solar transmittance and the assumed protection/obstruction states. Window U-value and solar transmittance are separate properties. A common glazing property is a possible assumption, not a verified fact. Do not combine already-reduced effective glazing with the same shade or shutter reduction again. |
| Air exchange and inertia | Room volume can convert a documented air-change assumption to airflow; neither volume nor corridors determine that rate. Use documented ventilation/infiltration ranges and construction-based effective mass or a documented mass class. Do not infer mass directly from insulation quality. |
| Weather and initial state | Current weather and solar position are available in the prototype; the solver needs aligned **hourly weather history** and sensor-free warm-up. Verify radiation types, timestamps and units. Choose warm-up length by checking sensitivity to the starting mass state, not by using measured indoor temperature. |

## Proposed implementation sequence

1. Build a provenance-aware room parameter table using the [hourly calculation reference](thermal-model-5r1c-equations.md). The local inventory contains 50 A and 145 D records, including grouped or restricted spaces, and no C CSV. `src/data/building-c-plans.ts` covers C levels 0–3, but map geometry is not a validated physical inventory; `src/data/building-d-plans.ts` explicitly labels its drawings as not dimensioned. Do not derive metre-based wall lengths from unscaled map coordinates. [Input hypotheses and sources](thermal-model-assumptions.md) separates project sensitivity values from published benchmarks and flags unresolved shading and adjacent boundaries. It does not establish room-temperature readiness.
2. Add hourly weather and facade solar conversion, then a solver separate from UI and equipment rules. Check units, bounds and simple limiting cases against the reference before wiring results to the map.
3. Run the same weather across rooms for multiple documented parameter scenarios. Inspect the temperature spread and rank reversals; flag unstable or uncomputable results. Scenario spread is not a statistical accuracy guarantee, and stable ordering is not measured validation. Public °C display and uncertainty policy remain open.
