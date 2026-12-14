# Webapp, navigation and delivery

Intent: heatmap, plans 2D, mobile/PC, badge, fiche salle, couleurs, repérer du frais/chaud, mode Expert, compte. Runtime claims below refer to source, not a deployed site or physical-device validation.

## Map and room interaction

- [`App.tsx`](../../src/App.tsx) owns building/floor navigation, overview thumbnails, zoom, hover/touch selection, and the shared campus color scale. The scale uses the minimum/maximum of current calculated temperatures campus-wide, not a fixed absolute scale or independent floor scales. No averages replace per-room values.
- [`FloorPlan.tsx`](../../src/FloorPlan.tsx) renders selectable room polygons and separate reference-only spaces. On mouse hover, a fine outline and one custom room card appear; touch/pen toggles selection on tap. Keyboard Enter/Space can select and Escape clears selection. Do not add a native SVG `title` tooltip over the custom card; accessible labels/descriptions are separate.
- The card displays the room, floor and simulated temperature or blocker. Gray zones show a clock when their inputs are ready but weather is unavailable, or a dash when the calculation is blocked. Estimates are passive, not measured. See [runtime thermal design](thermal-model-5r1c.md#browser-runtime).
- C's plan is rotated 90° counterclockwise in the renderer so the bridge points left; labels stay upright and C has reduced padding for a larger default view. This is display-only, unrelated to solar bearings. [`styles.css`](../../src/styles.css) owns the responsive ENSEA styling, map and card layout.

## Campus-wide finder

- [`findCampusRooms`](../../src/campus-finder.ts) ranks currently simulated, mapped rooms across all displayed buildings and floors, not the current floor. Includes temperatures within 0.2 °C of the best in the requested direction. Selecting a result opens its exact building/floor and selects the room. [`campus-finder.test.ts`](../../src/campus-finder.test.ts) checks cross-floor rankings and exclusions.
- [`room-usage.ts`](../../src/room-usage.ts) requires CSV `Exploitable` and no explicit restricted-access type; missing statuses stay out of recommendations, including when searching without a profile or using the optional equipment branch. Eligible rooms can be filtered by solo/group work and an on-site workstation before thermal ranking. Excluded rooms can still have estimates. No occupancy, schedules or reservations are checked.
- Selecting a recommendation puts the exact plan into a focus view: the target keeps its thermal color, other rooms are muted, and **Revenir à la heatmap** restores normal exploration. Normal map interaction does not activate this view.

## Expert and method views

- `expertMode` in [`App.tsx`](../../src/App.tsx) persists a local browser preference. Expert mode exposes extra selected-room parameters from `thermalZoneDetails` and a methodology tab; it does not change calculation inputs or require accounts.
- The expert card writes facade bearings as full compass directions (e.g. “Est-nord-est”), while the numerical bearings remain internal. [`TechnicalView.tsx`](../../src/TechnicalView.tsx) owns methodology, equations, hypotheses and bibliography copy. Its current projection copy still mentions eight 45° bins; the runtime projects the numeric bearings present in generated data instead. Treat view copy as explanatory, not runtime authority.

## Delivery

The React/Vite app and finder run without an account or database. The GitHub Pages workflow builds `dist/`; it does not provision Supabase or confirm a deployment. See [configuration](../../README.md) and [technical architecture](technical.md).

## Optional saved preferences

[`RoomProfilePanel.tsx`](../../src/RoomProfilePanel.tsx) holds the optional needs form. [`room-profile.ts`](../../src/room-profile.ts) connects to Supabase with a public key when configured: code by email, explicit save, load and deletion of preferences. The [migration](../../supabase/migrations/20260101000000_room_profiles.sql) restricts each account to its own profile. Guest preferences are session-only. No institutional SSO, role filtering or door access control.
