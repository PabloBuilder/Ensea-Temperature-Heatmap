# Predicting Room-Level Indoor Air Temperature Without HVAC, Sensors, or Local Calibration

## Bottom line

I did **not** find a published study that cleanly validates the entire method you are asking for in a non-residential room: starting only from sparse observable information such as building age/archetype, room geometry, glazing/orientation and weather; inferring the missing envelope thermal properties and ventilation/infiltration from published defaults; running a free-floating thermal model; and then testing the resulting **room air-temperature predictions against measurements in previously unseen buildings, without any target-building calibration or indoor-temperature initialization**.

The closest full-chain validation I found is **Symonds et al. (2017)** for 823 English dwellings. It is important because it genuinely tested models generated from limited survey information against measured indoor temperatures, without tuning the individual dwellings to those measurements. Building age and fabric type were used with the UK Standard Assessment Procedure (SAP) to infer U-values and permeability, while archetype geometry and assumed occupant/window-opening behavior filled other gaps. For daily maximum living-room temperature, individual-dwelling performance was only moderate: mean correlation about 0.52 and mean RMSE **2.66 °C**; aggregation by dwelling type and region improved RMSE to **1.37 °C**. citeturn992179view0turn372843view2 This is therefore strong evidence that the *full sparse-information inference chain* can be tested, but also that individual-room accuracy degrades substantially when the unknown building and behavioral parameters are replaced by stock defaults.

For offices, classrooms and test rooms, I found several useful validations of 5R1C or related physics models. Those studies show what accuracy can be achieved when the envelope, ventilation, boundary conditions or neighboring-zone heat transfer are known, but they **do not validate archetype-based inference of the missing parameters**. The best non-residential examples include Prada et al. on a university classroom, Michalak on a mechanically ventilated room, Panão et al. on a free-running test cell, and Kalmár on educational-office spaces. citeturn459373view0turn132985view0turn550401search8turn962950search2

The practical implication is that there are two separately well-documented pieces of the problem: physics models such as 5R1C, and archetype/default databases such as RdSAP, TABULA/EPISCOPE, and DOE Commercial Reference Buildings. What is largely missing is empirical validation of their **composition** for room-level free-running temperature prediction. citeturn657939search1turn550401search0turn622110search1

## Closest validation of the full sparse-information method

### Symonds et al.: 823 English dwellings

The strongest match I found is P. Symonds et al., *Overheating in English dwellings: comparing modelled and monitored large-scale datasets*, *Building Research & Information*; DOI **10.1080/09613218.2016.1224675**. The open accepted manuscript is available through UCL Discovery. citeturn915306view0turn992179view0

This study explicitly states that its purpose was to evaluate a modelling framework that predicts indoor temperature using **limited available building-stock information**. It generated an EnergyPlus model for each of 823 dwellings in the English Housing Survey/Energy Follow-Up Survey and compared simulations with monitored room temperatures over May–September 2011. The modelled dwellings were the same dwellings being monitored, but the measured indoor temperatures were **not used to identify or tune their thermal parameters**; the temperature data were used only for evaluation. citeturn992179view0

The inputs are unusually close to the situation you describe. Known survey variables included dwelling type, solid versus cavity wall, glazing fraction, ceiling height, usable floor area and some fabric information. **Building fabric type plus building age were converted into U-values and permeability using the UK SAP procedure.** Archetype layouts were then held fixed by dwelling type. Orientation was not available and was therefore sampled uniformly over 0–360°. citeturn992179view0

This distinction matters: the thermal properties were not individually measured, and the individual models were not calibrated using indoor temperature. However, this was not an entirely blind archetype assignment either; EHS contained a physical survey, and the model used more information than your proposed inputs may contain, including wall construction type. citeturn992179view0

The measurements were actual **indoor air temperature**, not operative temperature. TinyTag Transit loggers were installed on internal walls away from direct sun and heat sources; readings were recorded every 20 minutes and averaged hourly. The usable sample after quality control comprised 768 living rooms and 772 bedrooms. citeturn992179view0turn679193view0

The reported validation target was not hourly air temperature itself but the **daily maximum air temperature**. For each dwelling the researchers computed Pearson correlation and RMSE over the 153-day summer period. They also examined the mean response for dwelling-type/region groups. citeturn372843view0

For living rooms, mean individual-dwelling correlation was approximately **0.52** and mean RMSE **2.66 °C**. When prediction was evaluated on the mean daily maximum temperature aggregated over a dwelling type and region, correlation improved to **0.82** and RMSE to **1.37 °C**. citeturn372843view2 The authors explicitly concluded that missing orientation, local weather, shading, occupancy behavior and inferred building characteristics were major sources of disagreement. citeturn679193view2turn372843view2

The outdoor-temperature range for the validation period is **not reported as a minimum/maximum in the paper**, so I would not infer one from the figures. The authors did stratify performance by daily outdoor maximum-temperature thresholds from 10 to 30 °C and observed that prediction performance worsened on hotter days. citeturn372843view0turn372843view2

The paper does not document a systematic HVAC-off verification for every dwelling. It is a UK summertime overheating study with window-opening behavior modelled explicitly, but the article does not establish that every monitored dwelling was free of active cooling. Therefore its HVAC status should be marked **not rigorously verified**, rather than assumed to be “HVAC off.” citeturn992179view0turn213901view0

This paper is nevertheless the clearest published evidence I found for the proposition that **stock-derived thermal defaults can be applied to individual real buildings and tested out-of-sample against measured room air temperatures**. Its roughly 2.7 °C individual-room RMSE is also a useful warning about the likely error floor when infiltration, occupant behavior, shading and exact construction are unknown. citeturn372843view2

## Non-residential studies that validate the thermal model but not the archetype inference

### Prada et al.: university classroom and EN ISO 13790 5R1C

Alessandro Prada, Marco Baratieri, Paolo Baggio and Andrea Gasparella, *Dynamic simulation of buildings: comparison between different approaches* (2010), tested the EN ISO 13790 simple hourly method against measured indoor air temperature in a **109.17 m² classroom at the University of Trento**. I did not locate a DOI in the primary publication. The paper itself is openly available through the Polish building-physics proceedings archive. citeturn459373view0

The test is valuable because the cooling fan-coils did not operate: throughout the monitoring period the room temperature stayed below the cooling set point. However, **mechanical ventilation remained on**, from 05:30 to 19:00, at a design flow of 1 air change per hour, with measured mean supply-air temperature of 20.1 °C. Thus it is not a fully free-running/no-HVAC case. citeturn459373view0

The measured quantity was **air temperature**, using a platinum resistance thermometer. The room was locked during August to suppress occupancy uncertainty, with only the logging computer contributing internal heat. Solar gains were also intentionally limited by orientation and shading. citeturn459373view0

The model is the standard 5R1C formulation. Prada et al. give the thermal-capacity expression explicitly as

\[
C_m=\sum_j \kappa_j A_j ,
\]

where \(A_j\) is the element area facing the zone and \(\kappa_j\) is its internal areal heat capacity calculated according to EN ISO 13786. The formula appears in section 3.2 of the paper. citeturn459373view0

This is **not** a sparse-information validation. The external-wall layer description was already known from earlier experimental work, and the authors used the detailed EN ISO 13786 method to calculate thermal capacity from the actual construction. citeturn459373view0

The 5R1C air-temperature error was reported graphically as a relative difference reaching approximately **±13%**; no RMSE or MAE was reported. The authors attributed much of the discrepancy to inadequate representation of thermal capacity. TRNSYS performed substantially better, with temperature errors below about 5%. citeturn459373view0

The exact tested outdoor-air-temperature minimum and maximum are **not reported numerically**, so they should not be reconstructed visually from the plotted trace. The validation therefore demonstrates that the 5R1C equations can be tested against air temperature in a classroom, but it does **not** establish that thermal capacity or U-values can be inferred reliably from age/archetype.

### Michalak: room-level 5R1C in a real multistory building

Piotr Michalak, *Simulation and Experimental Study on the Use of Ventilation Air for Space Heating of a Room in a Low-Energy Building*, *Energies* 16, 3456 (2023), DOI **10.3390/en16083456**, is another useful room-scale validation. citeturn132985view0

It uses the EN ISO 13790 5R1C network explicitly. Internal and solar gains are divided among the air, surface and mass nodes using

\[
\phi_{ia}=0.5\phi_{int},
\]

\[
\phi_m=\frac{A_m}{A_t}(0.5\phi_{int}+\phi_{sol}),
\]

and

\[
\phi_{st}=
\left(
1-\frac{A_m}{A_t}-\frac{H_{tr,w}}{9.1A_t}
\right)
(0.5\phi_{int}+\phi_{sol}),
\]

given as equations (1)–(3). citeturn132985view0

The paper is especially reproducible because Table 2 reports the fitted-from-construction network elements directly: \(H_{tr,w}=2.61\) W/K, \(H_{tr,is}=193.48\) W/K, \(H_{tr,ms}=264.32\) W/K, \(H_{tr,em}=0.84\) W/K, \(H_{ve}=16.67\) W/K and \(C_m=2.63\) MJ/K. citeturn132985view0

But these are **not archetype defaults**. Material properties came from manufacturers and EN ISO 10456, thermal resistances were calculated under ISO 6946, and capacitance was calculated from the actual construction using ISO 13786. citeturn132985view0

The measured output was indoor **air temperature**. The radiator was off, but the room had mechanically supplied ventilation air, which was intentionally used as the heat source. Thus it is not an HVAC-off case in the sense of zero imposed heating. citeturn132985view0

The baseline 5R1C result had MAE **2.37 °C** and RMSE **2.45 °C**. Adding heat transfer through the floor reduced these to **1.28 °C** and **1.38 °C**. Artificially increasing that heat flux further reduced the errors to 0.50 and 0.62 °C, but that last step is effectively a sensitivity/tuning exercise and should not be treated as untuned validation. citeturn132985view0

The paper does not give the full outdoor-temperature range as a numeric minimum/maximum; it reports only that performance was better during the later part of the experiment when outdoor temperature became positive. Therefore the range should be recorded as **not reported**. citeturn132985view0

This study strongly illustrates why unknown adjacent-zone conditions matter at room scale: a very small neglected floor heat flux changed RMSE by more than 1 °C. citeturn132985view0

### Panão et al.: free-running test cell

Panão et al., *Validation of a lumped RC model for thermal simulation of a double skin natural and mechanical ventilated test cell*, *Energy and Buildings* 121 (2016), 92–103, DOI **10.1016/j.enbuild.2016.03.054**, extended the EN ISO 13790 RC network for a double-skin façade and compared predictions with measurements in a **free-running** test cell. citeturn550401search8turn550401search11

The reported mean absolute error in room air temperature was approximately **1 °C**, comparable to an EnergyPlus model at about 1.2 °C. citeturn550401search8

This is useful evidence that low-order RC models can reproduce free-running indoor air temperatures, but it is not evidence for your parameter-inference problem. The physical properties of the test cell and façade were known, and the model was constructed from those properties. The paper itself states that the thermal resistances and capacitances have physical meaning and can be calculated from the thermal properties of the building elements. citeturn550401search11

Thus it validates **model structure**, not “archetype → missing R/C values → unseen room temperature.”

### Kalmár: educational building, but operative temperature

Ferenc Kalmár, *Summer operative temperatures in free running existing buildings with high glazed ratio of the facades*, *Journal of Building Engineering* 6 (2016), 236–242, DOI **10.1016/j.jobe.2016.04.003**, studied east- and west-oriented office-type rooms in an educational building using EN ISO 13790. citeturn962950search2

Its relevance is limited because the principal measured quantity was **operative temperature**, not air temperature. The paper reports substantial discrepancies in highly solar-exposed conditions; a later 5R1C review notes differences approaching 10 °C during one high-direct-solar-radiation day. citeturn962950search0turn962950search2

It therefore provides a warning about solar and measurement-position sensitivity but is not a direct validation target for room air temperature.

## Published sources for inferring missing thermal properties

### UK RdSAP: age- and construction-based thermal defaults

The most directly usable published source I found for estimating unknown U-values from limited information is the UK **Reduced Data Standard Assessment Procedure (RdSAP)**. The government explicitly describes RdSAP as a simplified method for existing dwellings that uses assumptions where the complete SAP dataset is unavailable. citeturn657939search1turn657939search2

Appendix S of the SAP/RdSAP documentation includes age-banded defaults for walls, roofs and floors. The documented locations include Table S7 for wall U-values, Table S9 for roofs where insulation thickness is known, Table S10 for roofs where it is unknown, and Table S11 for assumed floor insulation. Wall defaults depend on both construction class—such as solid brick, cavity, stone or timber frame—and age band. citeturn657939search0turn657939search6

For ground floors where detailed data are unavailable, RdSAP uses ISO 13370 with specified fallback assumptions including soil conductivity, surface resistances and floor-insulation defaults. citeturn657939search6

This is reproducible and is exactly the kind of “construction period + observable fabric → thermal property” mapping you asked for. The important limitation is that RdSAP was designed for **energy-rating calculations**, not validated as a room-level transient temperature inference system. The Symonds study provides the rare empirical test of using SAP-type inferred characteristics in dynamic temperature modelling, and its individual-dwelling RMSE of 2.66 °C shows that those defaults do not resolve all the uncertainty. citeturn992179view0turn372843view2

### TABULA/EPISCOPE: European archetypes

TABULA/EPISCOPE provides national building typologies and a common calculation procedure based on standard building types. It associates archetypes with geometry and envelope thermal characteristics and uses standardized assumptions for air exchange, internal gains and solar-reduction factors. citeturn550401search0turn550401search1

This is potentially useful for choosing U-values, thermal-mass classes or other envelope assumptions by construction period, but TABULA is primarily **residential** and its common reference procedure was designed for energy-demand assessment. Its calibration is to typical measured **energy consumption**, not measured room air temperature. citeturn550401search0turn550401search1

Therefore, TABULA values can be cited as documented defaults, but adopting them for free-running room temperature constitutes an **untested extrapolation** unless independently validated.

### DOE Commercial Reference Buildings: schools and offices

For your preferred building types, the most useful archetype source is the U.S. DOE Commercial Reference Building set. DOE publishes complete EnergyPlus models for small, medium and large offices, primary and secondary schools and other commercial categories, divided into **pre-1980, post-1980, and new-construction vintages**, across U.S. climate zones. citeturn622110search1turn622110search2turn622110search3

The underlying construction assumptions were developed from surveys such as CBECS and other datasets. For example, PNNL's envelope-analysis report maps post-1980 primary and secondary schools and medium offices to steel-frame walls and schools/offices to “insulation entirely above deck” roofs. citeturn622110search6

DOE also supplies scorecards containing zone internal loads, schedules and other model inputs. citeturn622110search0 NIST has subsequently developed infiltration correlations for subsets of these commercial archetypes, using CONTAM simulations for different building vintages, airtightness levels and climates. citeturn622110search4

These sources are attractive because they cover the school/office archetypes you prefer and because the files are sufficiently explicit to make parameter extraction reproducible. However, I found **no primary study validating the assignment “building looks like DOE archetype X/vintage Y → predicted free-running room air temperature” against unseen real rooms without calibration**. Their validation history is primarily concerned with building-energy benchmarking and model consistency, not that inference task. citeturn622110search1turn622110search6

## Reproducible modelling route and where the unvalidated assumptions enter

The most defensible reproducible workflow from your available inputs would be to use a standard RC formulation, preferably EN ISO 13790 5R1C or the successor ISO 52016 family, and keep the distinction between observed inputs and archetype-derived assumptions explicit. The standard 5R1C network contains transmission paths for light elements, opaque/heavy envelope elements and ventilation, plus one lumped thermal capacitance. citeturn132985view0turn459373view0

Your measured geometry can determine \(A_f\), wall/window areas, orientation and solar exposure. For a chosen envelope archetype, transmission can be constructed approximately from

\[
H_{tr,w}=\sum_{\text{windows}}U_iA_i,
\]

and

\[
H_{tr,op}=\sum_{\text{opaque}}U_iA_i,
\]

with thermal-bridge terms added if the chosen archetype database provides them. The 5R1C method then decomposes the opaque transmission into the mass/surface branches according to the standard formulation. The effective capacitance can either be calculated element-by-element,

\[
C_m=\sum_j\kappa_j A_j,
\]

as Prada et al. did, or approximated from a mass class if only archetype information is available. citeturn459373view0turn132985view0

Ventilation remains the most problematic unknown. In the 5R1C network,

\[
H_{ve}=\rho_ac_a\dot V,
\]

so uncertainty in air-change rate maps directly into a thermal conductance. Michalak used \(\rho_ac_a=1200\) J m\(^{-3}\)K following EN ISO 13790. citeturn132985view0

This is precisely where “documented default” must not be confused with “validated prediction.” RdSAP can give permeability-related assumptions for dwellings, DOE/NIST can supply archetype infiltration assumptions or correlations for commercial buildings, and TABULA supplies standard air-exchange conditions, but none of those sources establishes that a single default ACH or infiltration coefficient is sufficiently accurate for an individual unknown room's free-running temperature. citeturn657939search2turn622110search4turn550401search0

Likewise, thermal mass can be assigned from construction-era archetypes, but Prada's classroom experiment is direct evidence that errors in effective thermal capacitance can materially distort the amplitude of free-running temperature variation even when the rest of the model is well specified. citeturn459373view0

Initialization is another hidden issue. A truly sensor-free application should not initialize the model with the measured indoor temperature at the beginning of the validation period. None of the non-residential validations above establishes a general sensor-free initialization rule. A reproducible implementation should instead use a sufficiently long warm-up period with outdoor weather and assumed occupancy/ventilation, or solve for a periodic steady state. Using measured indoor temperature at \(t_0\) should be reported separately because it gives the model information unavailable in your intended deployment.

## Evidence matrix and recommendation

The published evidence can be summarized as follows:

| Study / source | Building | Missing thermal properties inferred from archetype/age? | Target-building indoor-temp calibration? | Measured target | HVAC / ventilation condition | Outdoor range | Error | Does it validate the full method? |
|---|---|---:|---:|---|---|---|---|---|
| Symonds et al., DOI 10.1080/09613218.2016.1224675 | 823 dwellings | **Yes, partly**: SAP age/fabric defaults + archetype geometry | **No** individual temperature tuning | Air temperature; validation uses daily maxima | Summer; window behavior modelled; absence of active cooling not rigorously established for every dwelling | **Not reported**; thresholds 10–30 °C examined | Individual RMSE **2.66 °C**; aggregate RMSE **1.37 °C** | **Closest match**, but residential and daily-max target citeturn992179view0turn372843view0turn372843view2 |
| Prada et al. 2010 | University classroom | **No**; actual construction known | No reported parameter tuning to indoor T | Air temperature | Cooling fan-coils inactive; mechanical ventilation 1 ACH remains active | **Not reported** | 5R1C relative error up to **±13%** | **No**; validates model, not property inference citeturn459373view0 |
| Michalak 2023, DOI 10.3390/en16083456 | Room in multistory building | **No**; material/construction data used | Baseline no; later heat-flux adjustment is effectively tuning/sensitivity | Air temperature | Radiator off, but ventilation air provides heating | **Not reported** | MAE/RMSE **2.37/2.45 °C**; with floor heat flow **1.28/1.38 °C** | **No** citeturn132985view0 |
| Panão et al. 2016, DOI 10.1016/j.enbuild.2016.03.054 | Free-running DSF test cell | **No** | No temperature calibration reported | Room air temperature | Free-running | **Not reported in source retrieved** | MAE ≈ **1 °C** | **No**; physics-model validation only citeturn550401search8turn550401search11 |
| Kalmár 2016, DOI 10.1016/j.jobe.2016.04.003 | Educational-building offices | No archetype inference | No evidence of target-temp calibration | **Operative temperature**, not air temperature | Free-running | **Not reported in source retrieved** | large solar-exposed discrepancies, up to ~10 °C on one day | **No**, and wrong temperature target citeturn962950search2turn962950search0 |
| RdSAP Appendix S | Residential stock | **Yes**, age/construction defaults | N/A | No room-temperature validation | N/A | N/A | N/A | **Parameter source only** citeturn657939search0turn657939search6 |
| TABULA/EPISCOPE | European residential archetypes | **Yes** | N/A | Energy-demand framework | Standardized air exchange | N/A | N/A for room temperature | **Parameter source only** citeturn550401search0turn550401search1 |
| DOE Commercial Reference Buildings | Offices, schools, other commercial | **Yes**, vintage/type archetypes | N/A | Mainly energy-model benchmarks | Archetype schedules/infiltration | N/A | N/A for unseen-room free-running T | **Parameter source only** citeturn622110search1turn622110search6 |

For your application, the most scientifically defensible method would therefore be described not as an already validated room-temperature predictor, but as a **physics-based prediction with archetype-imputed parameters whose full end-to-end accuracy remains incompletely validated**.

A reproducible implementation could combine your observed geometry, glazing, orientation, floor level, exterior-wall fraction, irradiance and shading with a 5R1C model; obtain U-values and thermal-mass classes from a country-appropriate age/type database; and use either a documented commercial archetype infiltration model or a physically bounded ACH range rather than a single unsupported value. The result should ideally be propagated as an **ensemble or uncertainty interval**, because the available validation evidence shows that envelope uncertainty, ventilation/window opening, local shading, adjacent-zone heat transfer and thermal capacitance can each materially affect room temperature. citeturn679193view2turn132985view0turn459373view0

The strongest quantitative prior for likely performance under genuinely sparse information is currently the Symonds result: roughly **2.7 °C RMSE for individual dwellings** when a rich national stock survey was already available. That number should not be transferred mechanically to schools or offices, but it is much better evidence than citing 0.5–1.0 °C errors from studies where the true envelope, airflow or indoor measurements were used to construct or calibrate the model. citeturn372843view2turn550401search8

The central evidence gap is therefore quite specific: **I found no published school/office study that simultaneously uses sparse externally observable inputs, assigns unknown U-values/capacitance/ventilation from an independent archetype or construction-period database, performs no target-building temperature calibration or sensor-based initialization, disables heating and cooling, and then reports room-air-temperature error on unseen real buildings.** The literature supports each component separately, but not yet the complete chain.