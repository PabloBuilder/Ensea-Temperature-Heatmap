# 5R1C hourly calculation reference

For room inputs and selected conditional parameter scenarios, see [project design](thermal-model-5r1c.md) and [input hypotheses](thermal-model-assumptions.md). This is a working specification for free-floating operation, not a normative transcription or a local accuracy claim.

## Source checks

- [Public ISO/FDIS draft](https://www.sysecol2.ethz.ch/OptiControl/LiteratureOC/ISO_07_FDIS_13790_ApprovalDraft.pdf): §7.2.2, §12 and Annex C reference. Public draft, not the licensed final EN edition; retrieved text did not expose all Annex C equations.
- [RC_BuildingSimulator hourly source](https://github.com/architecture-building-systems/RC_BuildingSimulator/blob/master/rc_simulator/building_physics.py): corroborates gain splitting and hourly mass recurrence. Do not copy all parameters: this implementation assigns `h_tr_em = U × A`, whereas the draft and Modelica account for the envelope branch being in series with the mass/surface conductance. It also customizes HVAC gain placement, irrelevant here.
- [Modelica Buildings 5R1C](https://build.openmodelica.org/Documentation/Buildings.ThermalZones.ISO13790.Zone5R1C.Zone.html): corroborates the physical network and conductances; not the source for the hourly discretization.

## Parameters and gain split

Use one consistent temperature scale; differences in K and °C are numerically identical. Conductances `H` are W/K, flow `Vdot` is m³/s, gains `Q` are W, and effective capacity `Cm` is J/K. `At` is the area of all surfaces facing the zone; `Am` is effective mass area, not exposed facade area. `Af` is floor area.

```text
Hve = rho_air * cp_air * Vdot       # Vdot = ACH * volume / 3600 if using h^-1
Hw  = sum(U_window * A_window)
His = 3.45 * At
Hms = 9.1 * Am
Hem = Hop * Hms / (Hms - Hop)       # Hop: effective opaque transmission

Cm = sum(Aj * kappa_j)
Am = Cm^2 / sum(Aj * kappa_j^2)     # effective areas and areal heat capacities

Qia = 0.5 * Qint
G   = 0.5 * Qint + Qsol
Qm  = (Am / At) * G
Qst = (1 - Am / At - Hw / (9.1 * At)) * G
```

Use a documented mass class if construction layers are unavailable. Require positive `At`, `Am`, `Cm` and `0 <= Hop < Hms` for this network; do not silently clamp invalid inputs. `Hop` must reflect the modeled thermal boundaries: ground or adjacent rooms are not necessarily at outdoor temperature. `Qsol` is a zone heat gain, not horizontal irradiance: account for facade projection, glazing transmittance and shading, and document treatment of opaque solar effects and sky radiation. Set `Qint = 0` and HVAC power to zero for the agreed passive scenario.

## Hourly update

The following is an algebraic rearrangement of the free-floating node balances and hourly Crank–Nicolson step. It avoids division by `Hve` when testing a zero-airflow limiting case. `Te` is the outdoor boundary in the base network; `Tsup = Te` for untempered outdoor air, not for unknown corridor air. Inputs are held at representative values for each hour.

```text
H1 = Hve * His / (Hve + His)
H2 = H1 + Hw
D  = Hms + H2
B  = Qst + Hw * Te + H1 * Tsup + His / (Hve + His) * Qia
K  = Hem + Hms * H2 / D
F  = Qm + Hem * Te + Hms / D * B
S  = Cm / 3600

Tm_next = ((S - 0.5 * K) * Tm_prev + F) / (S + 0.5 * K)
Tm_mean = 0.5 * (Tm_prev + Tm_next)
Tsurf   = (Hms * Tm_mean + B) / D
Tair    = (His * Tsurf + Hve * Tsup + Qia) / (His + Hve)
```

Carry `Tm_next`, not `Tm_mean` or `Tair`, into the next hour. `Tair` is the representative hourly air temperature. Specify warm-up from prior weather and check sensitivity to initial mass temperature. Implementation checks to add: uniform temperature with no gains stays unchanged; zero airflow does not divide by zero; comparison against a traceable hourly reference with identical conductances and inputs. These are software checks, not building validation.
