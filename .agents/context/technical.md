# Technical architecture decisions

Purpose / keywords: React, TypeScript, Vite, CSS, Vitest, SVG, CSV, JSON, API météo, fallback, hébergement gratuit.

Evidence: user-approved technical brainstorming after the initial context bootstrap. All items describe intended design, not implemented code. No package manifest, application source, executable tests or deployment was found in the inspected root inventory. Do not invent source owners/symbols; add targeted routes when implementation exists.

## Selected stack and boundaries

- React + TypeScript + Vite; user explicitly approved the proposed stack.
- SVG floor plans, JSON application data, responsive CSS and Vitest for calculation tests.
- Initial release: publicly viewable phone/desktop webapp, no accounts, database or application server required. Free hosting is a requirement, not a verified deployment.
- Open-Meteo is selected as primary weather API; SunCalc is selected for local solar-position calculation. See the weather contract below.
- Exact package versions, host, backup weather provider, mobile pan/zoom library and build/deployment configuration remain unselected.
- Agent-assisted development is intended; user skill level is not a reason to avoid the selected stack. Maintainability still matters.

## Plans: photos to schematic SVG

Confirmed: the team supplies photos of reference plans; an AI agent reproduces them as SVGs. Visual geometry may simplify actual proportions and is based on the plans, not a survey-grade reconstruction. Actual dimensions are being collected independently.

Boundary: visual room geometry must not be treated as measured physical area or an input from which to infer real dimensions.

Recommended workflow, not yet separately approved:
1. Identify room labels, boundaries and circulation; flag unreadable/ambiguous content instead of inventing it.
2. Produce one SVG per floor with stable room identifiers matching data identifiers.
3. Have the team check the reconstruction before integration; label diagrams as schematic/not to scale.
4. Apply computed colors by identifier and validate missing/duplicate mappings.

Building A reference photos in `resources/images des batiments/Batiment A/` are legible enough for schematic tracing. The user confirmed that `Etage 4.jpg` shows floor 3 and that `01` and `02` on floor 0 are distinct rooms; keep them as separate SVG zones. The physical partition is not confirmed. For building A, the user confirmed that every distinct space labeled in blue is included in the heatmap inventory, regardless of its function. Other spaces may be shown for orientation but do not receive heatmap colors. Floor 1 (labels `101`–`112`) is the pilot, rendered as an inline interactive SVG in `src/FloorPlan.tsx`, with synthetic thermal data in `src/data/demo.json`. `src/model.test.ts` checks that the two inventories match. Floors 0, 2 and 3 are traced in `src/data/building-a-plans.ts` and rendered by the same SVG component. They have no thermal data yet and render in neutral colors. Visual validation on mobile remains pending.

Building D reference photos in `resources/images des batiments/Batiment D/` cover floors 0–3. Use red labels as the room inclusion cue. At floor 2, the smaller of the two adjacent spaces annotated `289` is a storage room; do not assign the same selectable identifier twice. Keep WCs, stairs, server rooms, printer-type service rooms and excluded reserves visible as neutral reference spaces where identifiable, but outside the heatmap and selectable inventory. The four D drawings are implemented in `src/data/building-d-plans.ts`, rendered without thermal data. Reference spaces are rendered separately from selectable rooms, including `051`, `053`, the small reserve next to `289`, the crossed `267-1` and `283-2`, and the `351` server room. The ground-floor annex with `014`–`018` is removed entirely; Curium is a selectable ground-floor room below Epsilon Lab. On floors 0–3, draw the exterior front steps at the left as a decorative line pattern only, without a label or interactive zone.

The user confirmed the school buildings are A, C and D (no B). Building C photos in `resources/images des batiments/Batiment C/` cover floors 0–3. Use non-crossed blue room numbers, excluding service rooms such as `02`, `03` and `18` on the ground floor. Service spaces remain neutral, non-selectable visual references. The unnumbered space on floor 1 is the canteen, shown as a neutral reference. Floors 0–3 are implemented in `src/data/building-c-plans.ts` and currently have no thermal data.

## Collection and application data

Confirmed: the team is preparing CSVs for AI-assisted processing; columns have not yet been defined. JSON was approved as the application data format. Do not invent a schema or claim the CSVs already exist in the repository.

Recommended, pending approval: preserve source CSVs; use AI to help specify/write a deterministic conversion and validation script, rather than reinterpreting data on every update. Proposed chain: CSV -> validation/conversion -> JSON -> application.

Proposed checks: identifier uniqueness, units/ranges, missing values, and SVG/data correspondence. Unknowns must not be fabricated. Detailed data requirements and scientific validation: [data and validation](data-validation.md).

Proposed separation of concerns: building/floor inventory, room characteristics, SVG assets, model configuration, pure calculation functions, weather adapters and React presentation. File/folder structure and module names are not yet selected.

## Approved weather behavior

- Shared school-level inputs: outdoor temperature plus solar irradiance from Open-Meteo. Date/time and school coordinates drive local SunCalc solar azimuth/elevation calculations. No per-room/building weather requests are needed.
- This supersedes the earlier temperature-only / solar-deferred scope. Solar inputs are now approved design inputs, not an implemented or validated model.
- Open-Meteo fields: temperature_2m (Celsius), shortwave_radiation (W/m²); sunrise/sunset are available but do not replace solar-position calculations. Direct/diffuse radiation variables may support facade exposure; exact fields and projection method remain to choose.
- Weather values are model-based estimates for the location, not on-site real-time sensor observations. Radiation interval/reference timestamps matter; do not assume instantaneous irradiance or fresh observations on every client refresh.
- Use a primary provider, falling back to a secondary if the primary fails. The user accepted the discussed failure behavior: request failure, timeout or invalid data triggers fallback.
- If both fail, retain the last known temperature and visibly show its age.
- If no previous value exists, explicitly mark the weather-dependent indicator unavailable; never invent a temperature.
- No manual-temperature simulation mode was approved.

Recommended adapter output: temperature, reference timestamp and provider. Distinguish observation/reference time from retrieval time when selecting APIs. Both providers should offer comparable data for the school's location.

Still open: backup provider, coordinates, refresh cadence, timeout/retry policy, validation/freshness limits, cache persistence and expiry, and treatment of recommendations when weather is unavailable or old. Do not assume an indefinitely usable stale value or infer a silent default.

The backup must be assessed for both temperature and radiation. Temperature-only degraded operation was suggested, not separately approved; do not silently fabricate radiation or claim full equivalence between providers.

Reference documentation: [Open-Meteo API](https://open-meteo.com/en/docs), [usage terms](https://open-meteo.com/en/terms). Free no-key access is subject to non-commercial terms, quotas and attribution; confirm institutional eligibility before deployment. Exact quota/cadence is not frozen in this context.

Before integration, verify free-tier conditions, browser CORS support and credentials: a static client must not expose provider secrets. If a provider requires a secret, revisit the provider or architecture rather than adding an unapproved server implicitly.

## Implementation tests to design, not existing coverage

Vitest is selected. Candidate tests: model rules and equipment overrides, primary/backup weather paths, malformed responses, no-history and stale-data states, CSV validation and SVG/data identity consistency. Exact protocol, fixtures and source/test owners remain to create. Passing software tests would not establish scientific validity of the thermal ranking.
