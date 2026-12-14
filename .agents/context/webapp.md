# Webapp, navigation and delivery

Intent: heatmap, plans 2D, mobile/PC, badge, fiche salle, couleurs, repérer du frais/chaud, mode Expert, compte. Runtime claims below refer to source, not a deployed site or physical-device validation.

## Map and room interaction

- [`App.tsx`](../../src/App.tsx) owns building/floor navigation, overview thumbnails, zoom, hover/touch selection, and the shared campus color scale. The scale uses the minimum/maximum of current calculated temperatures campus-wide, not a fixed absolute scale or independent floor scales. No averages replace per-room values.
- [`FloorPlan.tsx`](../../src/FloorPlan.tsx) renders selectable room polygons and separate reference-only spaces. On mouse hover, a fine outline and one custom room card appear; touch/pen toggles selection on tap. Keyboard Enter/Space can select and Escape clears selection. Do not add a native SVG `title` tooltip over the custom card; accessible labels/descriptions are separate.
- The card displays the room, floor and simulated temperature or blocker. Gray zones show a clock when their inputs are ready but weather is unavailable, or a dash when the calculation is blocked. Estimates are passive, not measured. See [runtime thermal design](thermal-model-5r1c.md#browser-runtime).
- C's plan is rotated 90° counterclockwise in the renderer so the bridge points left; labels stay upright and C has reduced padding for a larger default view. This is display-only, unrelated to solar bearings. [`styles.css`](../../src/styles.css) owns the responsive ENSEA styling, map and card layout.

## Campus-wide finder

- [`findCampusRooms`](../../src/campus-finder.ts) ranks currently simulated, mapped rooms across all displayed buildings and floors, not the current floor. Includes temperatures within 0.2 °C of the best in the requested direction. Selecting a result opens its exact building/floor and selects the room. [`campus-finder.test.ts`](../../src/campus-finder.test.ts) checks cross-floor rankings and exclusions.
- Known inventory restrictions remove rooms from recommendations without necessarily removing their heatmap estimate. Missing access data is not authorization. No live occupancy, availability or reservations are displayed. Historical summer scenario rankings are not finder inputs. No active-equipment switch in the live view.

## Expert and method views

- `expertMode` in [`App.tsx`](../../src/App.tsx) persists a local browser preference. Expert mode exposes extra selected-room parameters from `thermalZoneDetails` and a methodology tab; it does not change calculation inputs or require accounts.
- The expert card writes facade bearings as full compass directions (e.g. “Est-nord-est”), while the numerical bearings remain internal. [`TechnicalView.tsx`](../../src/TechnicalView.tsx) owns methodology, equations, hypotheses and bibliography copy. Its current projection copy still mentions eight 45° bins; the runtime projects the numeric bearings present in generated data instead. Treat view copy as explanatory, not runtime authority.

## Delivery

The React/Vite app runs without an application server, account system or database. Free static hosting is the target, not a deployment claim. See [technical architecture](technical.md) for builds, weather and data generation.

## Deferred personalization

Optional future self-declared profiles may filter advice without changing common thermal meaning. No school identity validation, door control, profile storage or role-filtering implementation selected. Compatibility advice is not live occupancy or access control. See [future directions](future.md).
