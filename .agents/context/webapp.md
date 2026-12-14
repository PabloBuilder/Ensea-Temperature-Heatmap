# Webapp, navigation and delivery

Intent: heatmap, plans 2D, mobile/PC, badge, fiche salle, couleurs, repérer du frais/chaud, mode Expert, compte. Runtime claims below refer to source, not a deployed site or physical-device validation.

## Map and room interaction

- [`App.tsx`](../../src/App.tsx) owns building/floor navigation, overview thumbnails, zoom, hover/touch selection, and the shared campus color scale. The scale uses the minimum/maximum of current calculated temperatures campus-wide, not a fixed absolute scale or independent floor scales. No averages replace per-room values.
- [`FloorPlan.tsx`](../../src/FloorPlan.tsx) renders selectable polygons and reference-only spaces. Hover opens a custom card; click/tap or Enter/Space selects a room, with a full outline and other rooms attenuated while retaining thermal colors. Click the selected room again or press Escape to clear. Do not add a native SVG `title` tooltip over the custom card; accessible labels/descriptions are separate.
- The card displays the room, floor and simulated temperature or blocker. Gray zones show a clock when their inputs are ready but weather is unavailable, or a dash when the calculation is blocked. Estimates are passive, not measured. See [runtime thermal design](thermal-model-5r1c.md#browser-runtime).
- C's plan is rotated 90° counterclockwise in the renderer so the bridge points left; labels stay upright and C has reduced padding for a larger default view. This is display-only, unrelated to solar bearings. [`styles.css`](../../src/styles.css) owns the responsive ENSEA styling, map and card layout.

## Campus-wide finder

- [`findCampusRooms`](../../src/campus-finder.ts) ranks currently simulated, mapped rooms across all displayed buildings and floors, not the current floor. Includes temperatures within 0.2 °C of the best in the requested direction. Selecting a result opens its exact building/floor and selects the room. [`campus-finder.test.ts`](../../src/campus-finder.test.ts) checks cross-floor rankings and exclusions.
- [`room-usage.ts`](../../src/room-usage.ts) applies explicit restrictions first, then CSV `Exploitable` or a confirmed room exception. The A exceptions are inline; additional confirmed IDs live in [`room-access-overrides.ts`](../../src/room-access-overrides.ts). An unknown room is not recommended by default. Both finder branches apply access and usage filters; excluded rooms can still have estimates. See [`room-usage.test.ts`](../../src/room-usage.test.ts). No occupancy, schedules or reservations are checked.
- Selecting a recommendation opens its floor in a focus view with an outlined target and attenuated surrounding colors; **Revenir à la heatmap** restores exploration. Manual selection shares the visual effect but remains interactive. [`styles.css`](../../src/styles.css) owns the visual treatment.
- The equipment switch adds mapped, accessible, preference-matching rooms with relevant confirmed equipment ahead of passive results, even without a thermal estimate; the group has no calculated internal temperature ranking. [`equipment.ts`](../../src/equipment.ts) owns the reported inventory; [`findEquipmentRooms`](../../src/campus-finder.ts) applies map/access filters. The plan marks known equipment independently of recommendation eligibility. Colors and displayed temperatures remain passive. [`equipment.test.ts`](../../src/equipment.test.ts) and [`room-usage.test.ts`](../../src/room-usage.test.ts) cover priority and filtering; no real-time equipment status is known.
- User corrections mark A01–A09, A101–A112, A201–A212 and A301–A304 usable; A305–A317 are excluded. Reported D office-classification corrections are applied via `room-access-overrides.ts` to both eligibility and generated finder exclusions. D041's accessibility was explicitly asked but not subsequently clarified; its current override assumes usable, not verified access. These rules do not imply real-time availability.

## Expert and method views

- `expertMode` in [`App.tsx`](../../src/App.tsx) persists a local browser preference. Expert mode exposes extra selected-room parameters from `thermalZoneDetails` and a methodology tab; it does not change calculation inputs or require accounts.
- The expert card writes facade bearings as full compass directions (e.g. “Est-nord-est”), while the numerical bearings remain internal. [`TechnicalView.tsx`](../../src/TechnicalView.tsx) owns methodology, equations, hypotheses and bibliography copy. Its current projection copy still mentions eight 45° bins; the runtime projects the numeric bearings present in generated data instead. Treat view copy as explanatory, not runtime authority.

## Delivery

The React/Vite app and finder run without an account or database. The [GitHub Pages site](https://pablobuilder.github.io/Ensea-Temperature-Heatmap/) served the README capture; this does not verify production authentication. [README](../../README.md) presents the science and data pipeline first, with optional deployment configuration collapsed. See [technical architecture](technical.md).

## Optional saved preferences

[`RoomProfilePanel.tsx`](../../src/RoomProfilePanel.tsx) holds the account dialog and two-question form, opened from the header or first finder search. Continue without an account goes to the same questions; returning profiles skip the form. [`room-profile.ts`](../../src/room-profile.ts) uses Supabase for email codes and Google OAuth (PKCE). `googleReturn` restores the pending cool/warm search; the header avatar uses Google metadata with an icon fallback. Preferences are saved on form completion and can be loaded or deleted. The [migration](../../supabase/migrations/20260101000000_room_profiles.sql) restricts each account to its own profile. Guest preferences are session-only. No institutional SSO, role filtering or door access control.
