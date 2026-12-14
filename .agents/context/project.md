# Project scope

Purpose / keywords: idée globale, école, confort thermique, réorganisation, déploiement progressif.

## Confirmed user decisions

- Build a serious, documented thermal hierarchy of ENSEA spaces that the school can use for future activity/room reorganization.
- Support all three uses from the same foundation: building diagnosis, guidance for occupants, and organizational decisions. The heatmap is a presentation tool, not the entire research contribution.
- Operate year-round; strongest value during hot weather. Users may seek cooler or warmer places, rather than a single seasonal comfort ranking.
- Target the whole school. A, C and D floors 0–3 are mapped; simulation coverage is partial and weather-dependent.
- User-described scale: three buildings, four floors per building, approximately 17–40 rooms per floor. Coverage and actual inventory still require confirmation from school records.
- Calculate at room level and browse at floor level. Do not replace room scores with building/floor averages.
- Publish a free-hostable webapp usable on phones and computers, initially without accounts or a database.

## Initial release boundaries

- Static room inputs, hourly Open-Meteo history and SunCalc drive the [passive 5R1C implementation](thermal-model-5r1c.md).
- Colors represent the current source model’s temperature scale; room cards show simulated °C, not measurements or local accuracy guarantees.
- Browse by floor or search the whole campus for the coolest/warmest calculated rooms. Active heating/cooling is not modeled; an optional equipment-priority switch affects recommendations and markers, not simulated temperatures. See [webapp](webapp.md).
- No indoor sensor feed, real-time occupancy tracking, reservation system or physical access control.
- Measurements are for experimental validation only.

## Deferred evolution

Optional profile-based personalization remains deferred. Hourly outdoor history, inertia and actual weather forcing are implemented as model inputs. Whole-school coverage grows with available data. See [future directions](future.md) for goals, prerequisites, boundaries and unapproved possibilities; no schedule or implementation order is agreed.

## Quality and open work

Record provenance, assumptions and uncertainty; justify model choices and test rankings before claiming reliability. The experimental webapp displays passive 5R1C estimates with documented hypotheses. No locally validated coefficient set or accuracy claim. See [physical room-temperature estimation](thermal-model-research.md). School decisions also need pedagogical, equipment, capacity and access constraints; thermal ranking alone cannot settle allocation.

Evidence: user decisions in the project brainstorming conversation; historical motivation in [original proposal](../../idée_de_Projet.md). That proposal's implementation-like language is not proof of delivered features. Verified owners and tests are routed through [technical architecture](technical.md).
