# Future directions

Purpose / keywords: voies futures, évolution, roadmap, personnalisation, compte, historique météo, inertie, ensoleillement, extension école.

Evidence: user decisions in project and technical brainstorming. These are deferred directions, not implemented features, scheduled milestones or approval to implement them now. No delivery order or dates are agreed.

## Now implemented

Open-Meteo irradiance/temperature, SunCalc facade projection and recent weather history now drive the passive heatmap. See [runtime model](thermal-model-5r1c.md#browser-runtime). Local measured validation, surveyed facade bearings and a secondary hourly provider remain open.

### Recent weather history and thermal accumulation

The [5R1C model](thermal-model-5r1c.md) now carries thermal mass forward from hourly weather. This is not a permanent sensor feed.

- Incorporate recent outdoor temperature history to represent persistent heat/cold and incomplete overnight recovery.
- No permanent indoor sensor network is implied; history can come from weather providers.
- Do not automatically amplify only poorly insulated rooms: insulation, inertia and cooling opportunities are different properties, not all known from construction year.
- Physical characterization and experiment boundaries: [data and validation](data-validation.md).

### Optional profiles and guidance

[Saved preferences](webapp.md#optional-saved-preferences) are implemented. The guest and signed-in paths use the same access rules and thermal estimates; accounts only synchronize needs. Role-based advice and institutional SSO are outside the current scope.

## Incremental school coverage

Whole-school coverage is the confirmed target, not an additional feature beyond the project. The A/C/D plans already cover floors 0–3. Increase model-ready zone coverage by improving identifiable geometry and markings, not by inventing thermal inputs.

Use the same room identity and school-wide color semantics across coverage; do not substitute floor/building averages. Revisit validation as new room types appear. Gray blockers, badges and a common live campus scale are implemented. Fixed absolute color thresholds remain undecided.

## Possible enabling work, not separately approved features

- Model comparison, richer validation and documented uncertainty can support later scientific improvements; methods and acceptance criteria remain open.
- School reorganization is an existing core purpose, not approval for an automated scheduling engine. Any future allocation feature would require separate discussion of pedagogical, capacity, equipment and access constraints.

## Not promised by this roadmap

No agreed live occupancy tracking, reservations, permanent indoor sensor feed, exact indoor-temperature predictions, 3D model or actual access-rights management. These exclusions must not silently turn into backlog commitments.

## Update rule

When an evolution is selected for implementation, explicitly approve its scope and dependencies, revise the relevant current contract, and add verified code/test owners once they exist. Keep deferred ideas separate from current runtime behavior. Architectural choices must be justified by the active release, not speculative future scale.
