# Technical architecture decisions

Intent: React, TypeScript, Vite, CSS, Vitest, SVG, CSV, JSON, Open-Meteo, SunCalc, fallback, hébergement gratuit. Sources below describe the implementation. A public Pages build was observed; production identity and email configuration were not verified.

## Stack and runtime owners

- [`package.json`](../../package.json) and [`vite.config.ts`](../../vite.config.ts): client-side React + TypeScript + Vite, CSS, relative build base and Vitest. Use `npm run dev`, `npm run build`, `npm test`. The map and finder need no application server or database. Optional synchronization uses Supabase with a public key; the GitHub Pages workflow and SMTP setup require configuration. See [delivery and profile boundaries](webapp.md#delivery).
- [`App.tsx`](../../src/App.tsx) orchestrates the map and views; [webapp context](webapp.md) routes interaction, finder and Expert features. [`thermal-simulation.ts`](../../src/thermal-simulation.ts) is the browser model/weather normalization; [`use-thermal-simulation.ts`](../../src/use-thermal-simulation.ts) owns the hourly request lifecycle. [`simulate-5r1c.py`](../../scripts/simulate-5r1c.py) is the independent offline calculation/reference tooling; it is not called by the browser.

## Plans: photos to schematic SVG

[`getFloorDrawing`](../../src/FloorPlan.tsx) dispatches three buildings, floors 0–3. Owners: [A drawings](../../src/data/building-a-plans.ts) plus A1 inline in `FloorPlan.tsx`, [C drawings](../../src/data/building-c-plans.ts), and [D drawings](../../src/data/building-d-plans.ts). Keep room IDs stable and reference-only spaces out of the selectable inventory. Photos under `resources/images des batiments/` are evidence, not metric geometry; SVG paths are schematic. [Facade registration](thermal-model-5r1c.md) uses SVG contact proportions, not pixels converted to metres.

- A: `Etage 4.jpg` is floor 3. Include distinct blue-labeled polygons. A01/A02 are separate map polygons but **one thermal zone**. Floor 1 retains old score fixtures in `src/data/demo.json` for legacy tests; these do not color the live map.
- C: use non-crossed blue room numbers. Ground-level 02, 03 and 18 and the unnumbered floor-1 canteen are reference-only. C rotates left in the renderer; underlying geometry is unrotated for input generation.
- D: use red-label cues. Do not duplicate `289`: the adjacent smaller reserve is a reference. Other excluded service/utility spaces are reference-only, including 051, 053, crossed 267-1/283-2 and the server room 351. Ground-floor 014–018 are omitted; Curium is a selectable zone below Epsilon Lab. The front steps at the left are decorative.

## Collection and application data

1. Source CSVs + [room crosswalk and plan observations](data-validation.md#evidence-and-next-owners) → [`scripts/build-room-geometry.py`](../../scripts/build-room-geometry.py) → `agregaded data/geometrie-par-salle.csv` and `facades-reperees.csv`.
2. Geometry + SVG outline contacts from [`read-svg-facades.cjs`](../../scripts/read-svg-facades.cjs) → [`build-web-thermal-data.py`](../../scripts/build-web-thermal-data.py) → [`thermal-zones.json`](../../src/data/thermal-zones.json). This bundles inputs, room-to-zone IDs, blockers and finder exclusions, **not precomputed temperatures**. The same build emits [`room-catalog.json`](../../src/data/room-catalog.json) with CSV types and statuses keyed by map ID. Run `python -B scripts/build-room-geometry.py` then `python -B scripts/build-web-thermal-data.py` after input changes; both accept `--check`. Keep generated data synchronized with the sources; the Vite build consumes JSON, it does not regenerate it. Python `zoneinfo` must resolve `Europe/Paris` for the offline tools.
3. Historical scenario reports from [`compare-5r1c-episodes.py`](../../scripts/compare-5r1c-episodes.py) are analysis only. Do not substitute them for current weather-driven results.

## Approved weather behavior

- **Implemented hourly simulation:** Open-Meteo `temperature_2m`, `direct_normal_irradiance`, `diffuse_radiation`, `shortwave_radiation`; Unix/UTC timestamps, Paris dates for shutters. 14 past days plus two forecast days, latest complete hour, refresh every 15 minutes, request timeout 12 seconds. The hook keeps a recent result (<2 h from the hour end) on failure and then clears it. No hourly persistence or secondary provider integrated. See [runtime thermal design](thermal-model-5r1c.md#browser-runtime) for solar projection and model restrictions.
- **Separate current weather panel:** [`weather.ts`](../../src/weather.ts) and [`WeatherPanel.tsx`](../../src/WeatherPanel.tsx) fetch current conditions and may use their own recent `localStorage` sample. That sample does not drive the heatmap or replace missing hourly data.
- **Approved direction, not implemented:** suitable secondary weather provider and visibly dated failure fallback. Backup needs compatible temperature **and radiation**; no manual temperature or temperature-only substitution approved. Never invent missing radiation or keep stale data indefinitely.
- [Open-Meteo API](https://open-meteo.com/en/docs) and [usage terms](https://open-meteo.com/en/terms): verify quota/eligibility and attribution before institutional deployment. Browser-only architecture must not expose provider secrets.

## Verification owners

- `model.test.ts` checks SVG inventories and legacy fixtures; `weather.test.ts` covers current samples and SunCalc; `thermal-simulation.test.ts` covers map IDs, weather/solver rules, numerical parity fixture and orientation regressions; `campus-finder.test.ts` covers campus-wide selection and restrictions. [`test-simulate-5r1c.py`](../../scripts/test-simulate-5r1c.py) checks offline solver cases. Passing software tests are not measured thermal validation.
