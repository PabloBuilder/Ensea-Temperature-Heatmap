# Published formulas for estimating free-running indoor air temperature from outdoor weather

## Executive finding

I did **not** find a published formula that satisfies all of the requested criteria simultaneously: actual **room air temperature** in °C; heating and air conditioning demonstrably off; no target-room indoor measurements or retraining; outdoor air temperature as the only mandatory input; coefficients fully published; validation against measured temperatures; and preferably validation in buildings excluded from calibration, with a reported outdoor-temperature test range and prediction error in °C.

The closest studies expose a recurring trade-off. Simple, fully published outdoor-temperature formulas generally require **building-specific calibration from indoor measurements**. Population-level formulas that do not require local calibration either include homes where heating or cooling operated, require additional weather variables, or were evaluated in-sample rather than on genuinely unseen buildings. A recent large Latvian study comes closest to a transportable outdoor-temperature-only relationship during its free-running warm-weather segment, but it does not distinguish rooms, its validation randomly mixes observations from the same building population rather than withholding buildings, six dwellings had atypical HVAC including air-conditioning, and the paper warns that extreme hot-weather observations were sparse. citeturn352499view0turn352499view1turn352499view2

The best evidence therefore supports **not adopting any of these formulas as a validated universal room-temperature estimator**. If a formula must be implemented today without site calibration, the Latvian piecewise model is the closest conceptual match for *aggregate residential living-room conditions in its measured climate*, but its published evidence is insufficient for the room-level, HVAC-off use case requested here. The Brazilian test-cell formula is highly accurate and completely explicit, but is unsuitable because its coefficients are calibrated using measured indoor temperature from the same cell. citeturn391360view0

| Candidate | Outdoor temperature only mandatory? | No target-site indoor calibration? | HVAC demonstrably off? | Independent measured-building validation? | Published °C error? | Room differentiation? | Meets all criteria? |
|---|---|---|---|---|---|---|---|
| Palcikovskis et al. 2026, Latvia | Yes for temperature relationship | Yes | **No / uncertain**; heating active below 7.86°C; six dwellings had atypical HVAC including AC | **No**; random half-splits of observations | 90% interval ±2.09°C in warm segment; MAE/RMSE values discussed but exact selected-model values not exposed in accessible text | No | **No** |
| Aguilera et al. 2019, Denmark | No; best model also uses solar, RH, occupancy etc. | Model intended to generalize | **No**; radiators existed and thermostat setting was an input; no mechanical cooling | Yes, leave-one-dwelling-out measured test | Not conventional MAE/RMSE; 2°C classes and ~30% F1 on unseen dwellings | Limited: floor area plus occupant/building variables | **No** |
| White-Newsome et al. 2012, Detroit | No; reduced models require dew point, optionally solar | Yes | **No**; sample deliberately included AC homes | **No**; coefficients and predictions fitted to same summer data | No MAE/RMSE in °C reported | Residence categories, not room geometry | **No** |
| Krüger et al./Papst-style method, Brazil | Yes after calibration | **No**; indoor data needed to derive coefficients | Yes for the test cell / unconditioned passive case | Separate time period, but same cell | MAE 0.52°C for explicit running-mean model; 0.28°C for dynamic calibrated model | No transportability between rooms | **No** |

## The strongest outdoor-temperature-only candidate

Palcikovskis, Borodinecs and Gendelis published a 2026 *Indoor Air* study based on **2,195,785 measurements from 36 Latvian dwellings in seven cities**, collected from January 11, 2023 to March 4, 2025. One logger was normally located in each dwelling's living room, at about 1.5 m height. Their principal temperature model uses only outdoor air temperature and is a **piecewise linear regression with a breakpoint at \(T_{out}=7.86^\circ\mathrm C\)**. Below that point, indoor temperature is almost invariant at about \(21.7^\circ\mathrm C\), which the authors explicitly attribute to heating-system operation; above the breakpoint, indoor temperature increases with outdoor temperature and the authors describe that segment as free-running. citeturn951575view0turn813013view0

This is important because the warm segment is conceptually very close to the requested use case: it predicts measured indoor **air temperature**, not adaptive comfort temperature or operative temperature, and it does so using only contemporaneous outdoor air temperature. Above the 7.86°C breakpoint the reported \(R^2\) is 0.334, Pearson \(r=0.58\), and the **90% prediction interval is ±2.09°C**. In the heating-controlled lower segment, \(R^2=0.003\) and the 90% interval is ±1.76°C. Those lower-segment statistics must not be interpreted as evidence for a free-running model: the authors explicitly say heating is responsible for the near-constant indoor temperature there. citeturn813013view0turn813013view1

The measured outdoor conditions genuinely spanned **−28.9°C to +33.0°C**. That is the range of the underlying measurements, not a climate normal or simulation weather file. However, it would be unsafe to treat that entire span as equally validated: approximately 85% of records occurred between −3.9°C and +21.1°C; only **0.47%** were above +26.1°C, while 1.36% were below −13.9°C. The authors specifically warn that the scarcity of extreme-temperature data limits precision there. Thus, although +33°C occurred in the observations, the high-temperature tail is weakly supported. citeturn352499view2turn352499view1

There are three decisive problems for the requested application. First, HVAC status was not controlled sufficiently. The authors identified six apartments with atypical systems including mechanical ventilation, humidifiers or **air-conditioning units**, but did not separate them because the subgroup was small. They also did not collect heating settings, ventilation rates or window-opening behavior. Consequently, “above 7.86°C” is best interpreted as a statistically identified free-running regime at population level, **not proof that heating and AC were off at every observation**. citeturn352499view1 Second, validation was performed by repeatedly dividing the measurement observations randomly into equal halves and comparing regressions. Buildings themselves were not held out, so this is **not independent-building validation**. citeturn352499view0 Third, the model has no orientation, glazing, floor level, solar shading, wall fraction, floor area or volume variables. It therefore **cannot distinguish one room from another** at the same outdoor temperature. The authors themselves characterize it as representative of the investigated sample, especially apartment buildings, rather than all Latvian housing. citeturn352499view1

One reproducibility caveat is material. The article states that the selected model is a one-breakpoint linear equation and displays it in the published article, but in the publisher's machine-readable text available for this review the equation itself is represented only by a blank equation placeholder; the accessible prose gives the breakpoint and segment statistics but not the numerical warm-segment slope and intercept. I therefore will **not reconstruct those coefficients from the graph or from the stated averages**. Doing so would violate the requirement not to guess. citeturn813013view0

**Assessment:** promising evidence for an outdoor-temperature-only *population relationship*, but not presently sufficient as a reproducible, room-specific, confirmed-HVAC-off predictive formula under the stated criteria.

## The best formula using recent outdoor-temperature history

A Brazilian experimental paper, *Proposition of a simplified method for predicting hourly indoor temperatures in test cells*, provides perhaps the cleanest published equation based only on recent outdoor temperatures. The reference method attributed to Papst is

\[
T_{in}^{t}
=
a\left(
\frac{1}{n}
\sum_{i=0}^{n-1}T_{out}^{t-i}
\right)+b .
\]

For the monitored 12 m³ masonry test cell, the highest correlation was obtained with the preceding **seven hours**, and the authors published the fitted equation as

\[
\boxed{
T_{in}^{t}
=
0.8001
\left(
\frac{1}{7}\sum_{i=0}^{6}T_{out}^{t-i}
\right)
+
5.0915
}
\]

with temperatures in °C. The test cell had 5 m² floor area, 2.4 m ceiling height, a roughly 0.7 m² north-facing single-glazed window, a roughly 1.3 m² east-facing wooden door, ceramic-brick walls and a tiled roof. Door and window were shut and measurements were conducted with little or no airflow. citeturn391360view0

It was calibrated on the first six monitored days and then tested over a **different 19-day period in the same cell**. On that temporal validation period, the published errors for the seven-hour running-mean equation were **MAE 0.52°C, RMSE 0.61°C, maximum bias 1.40°C**, with \(r=0.979\) and \(R^2=0.959\). Those are genuine comparisons with measured indoor air temperature, not simulations. citeturn391360view0

The same paper proposed a dynamic recurrence,

\[
T_{in}^{t}
=
T_{in}^{t-1}
+
\alpha\left(T_{out}^{t}-T_{in}^{t-1}\right),
\]

using \(\alpha=0.23\) for warming and \(\alpha=0.17\) for cooling in that cell. It yielded MAE **0.28°C** and RMSE **0.35°C** over the validation period. For initialization, the authors use the preceding outdoor temperature as a crude first estimate of \(T_{in}^{t-1}\) and discard the first 24 hours as stabilization. citeturn391360view0

Despite its excellent apparent accuracy, this family of formulas fails a central requirement. Both the running-mean coefficients and the dynamic \(\alpha\) values were derived from **measured indoor temperatures in the target cell**. The paper explicitly says the first six days were used to generate the coefficients, and Equation 3 defines \(\alpha\) using \(T_{in}^{t}\) and \(T_{in}^{t-1}\). The authors also stress that the approach represents a building-specific “thermal signature” and is intended for test cells with medium-to-high thermal mass, minimal ventilation and limited direct solar gain. citeturn391360view0 There is no published mapping from your available descriptors—orientation, room volume, wall/glazing fractions, shading, floor level, etc.—to \(a\), \(b\), \(n\) or \(\alpha\). Therefore the very coefficients that make it accurate cannot be transferred to a new room without precisely the indoor measurements the requirement excludes.

The paper does not state a numerical minimum/maximum **outdoor temperature range** for its 19-day validation period in the machine-readable results. The monitoring dates were February 27 through March 23, 2013, at Itirapina, Brazil, but substituting climatological temperatures for the actual recorded test range would be inappropriate. The verified test range must therefore be marked **unknown from the published numeric text reviewed**, rather than inferred. citeturn391360view0

**Assessment:** the strongest fully explicit recent-outdoor-history equation found, and experimentally accurate, but **disqualified because it requires target-building indoor-temperature calibration**.

## Formulas incorporating solar radiation or building characteristics

White-Newsome et al. monitored 30 Detroit residences in summer 2009 and published several mixed-effects formulas for **actual indoor air temperature**. Their reduced Model 3, which avoids previous indoor temperature, is directly reproducible:

\[
\boxed{
T_{in}
=
17.85
+
0.21T_{out}
+
0.06S
+
0.14T_{dew}
}
\]

where \(T_{out}\) and dew-point temperature are in °C and \(S\) is daily-average solar radiation in MJ/m². Model 4 removes solar radiation:

\[
\boxed{
T_{in}
=
18.82
+
0.23T_{out}
+
0.12T_{dew}
}
\]

The reported squared correlations between measured and predicted temperatures were 0.38 and 0.36 respectively. Models containing the previous hour's indoor temperature reached \(R^2=0.98\), but those are ineligible because an indoor-temperature measurement is required. citeturn986857view0

The study is useful because its weather range is unusually well documented. The **actual outdoor air temperature measured at Detroit Metropolitan Airport during the study ranged from 7.2°C to 34.3°C**. That is the test-period meteorological range, not a climate average. Solar daily averages ranged from 8.6 to 29.7 MJ/m². citeturn617688view1

It also demonstrates that housing characteristics change temperature sensitivity. The authors published Model-3 coefficient sets by exterior construction, high-rise/non-high-rise occupancy, construction era, neighborhood surroundings, and central-air-conditioning status. For example, the “no central air” subgroup had coefficients approximately

\[
T_{in}
=
15.59
+
0.27T_{out}
+
0.06S
+
0.17T_{dew}.
\]

That subgroup contained 14 residences. The broader study also recorded number of floors and AC status. citeturn617688view1 This is closer than most papers to the requested idea of adapting a formula using known building characteristics, although it does **not** parameterize orientation, glazing ratio, exterior wall area, shading, floor area or room volume.

It nevertheless fails several requirements. The study deliberately recruited homes **with and without air conditioning**; 53% had central AC. “No central air” is not equivalent to “all cooling switched off,” and the study design does not establish that cooling equipment was off during each modeled observation. citeturn986857view2turn617688view0 The two room loggers in each residence were averaged to produce a single “residence temperature,” so the model is not a room-level predictor. citeturn986857view2 Moreover, the published coefficients were fitted to the **entire summer's data and predictions were generated from that same fitted dataset**; there was no held-out building validation. citeturn986857view0 The paper gives \(R^2\), but does **not report MAE or RMSE in °C** for Models 3 or 4. And both reduced formulas require dew point, while Model 3 additionally requires solar radiation, so outdoor dry-bulb temperature is not their only mandatory input.

**Assessment:** useful as a reproducible empirical benchmark and as evidence that solar/building type matters, but not a compliant deployable formula.

Aguilera, Andersen and Toftum provide another particularly relevant study because they explicitly combined weather history, solar radiation and a simple room descriptor. Seven Copenhagen dwellings were monitored from March through August 2008. Their outdoor-history variable is

\[
TRM_t=(1-\alpha)
\left[
\overline T_{out,t-1}
+\alpha\overline T_{out,t-2}
+\alpha^2\overline T_{out,t-3}
+\cdots
\right],
\]

and they used the previous three hourly temperatures with \(\alpha=0.9\). Their candidate predictors included global solar irradiance, outdoor RH, room floor area, construction year, nominal occupants, window state and radiator-thermostat setting. citeturn836236view0turn836236view1

This study did something especially valuable: it evaluated the method on a **dwelling omitted from training**, rather than merely shuffling observations. Indoor air temperatures were discretized into seven 2°C intervals from 16–30°C, and the model used a C4.5 decision tree. Random validation under familiar conditions gave a reported 92% F1 score for classifying temperatures within 2°C-wide classes, but performance under “completely new conditions” in leave-one-dwelling-out application dropped to about **30% overall F1**. The model could not correctly predict the lowest 16–18°C or highest 28–30°C classes in that application. citeturn836236view2turn836236view3turn836236view4 This is an important warning against interpreting a high within-sample score as evidence of transferability to a new building.

It is still not suitable here. All seven residences used water radiators connected to district heating; the thermostat position was explicitly measured and offered as a model input. None had mechanical cooling, but the required condition is **heating and air conditioning switched off**, so the measured data do not establish the desired free-running operation. citeturn836236view0turn836236view1 The trained decision tree and its complete branch thresholds are not published as a standalone set of coefficients/rules, so the paper's method cannot be reproduced for deployment merely from the equation for \(TRM\). Finally, the measured outdoor min/max range for the Copenhagen field test is not explicitly reported in the paper's accessible numeric results; the weather ranges given elsewhere for simulated climates must not be substituted for the measured test range. Its reported ±1°C wording refers to the half-width of its **temperature classes**, not a conventional measured MAE or RMSE on unseen dwellings. citeturn836236view2turn836236view4

## Why adaptive-comfort equations are not substitutes

A tempting alternative is an adaptive-comfort formula such as

\[
T_{comfort}=18.8+0.33T_{rm},
\]

or related ASHRAE/European adaptive relationships. Those equations are often derived from naturally ventilated or free-running field studies and require only a running mean outdoor temperature. They therefore look superficially ideal for this task.

They are **not eligible**. Their dependent variable is a neutral, preferred or acceptable **comfort/operative temperature**, not the physical indoor air temperature that a room will attain. A comfort equation answers “what temperature occupants tend to find neutral under these outdoor conditions,” whereas the present requirement is “what will this room's air temperature actually be?” The two quantities can differ materially because actual room temperature is governed by envelope heat transfer, solar gains, ventilation, thermal mass, internal gains and occupant operation. Substituting an adaptive-comfort equation would therefore produce a category error even in a naturally ventilated building.

Likewise, standards that prescribe indoor temperature as a function of outdoor temperature for hygrothermal analysis are boundary-condition conventions, not measured predictive laws for a specific room. The 2026 Latvian study found systematic differences between its measured indoor temperatures and standardized EN/DIN indoor-climate curves, illustrating why such standard curves should not be treated as verified room-temperature estimators. citeturn352499view1turn253654search0

## What is still missing for a formula that meets the requirement

The evidence points to a fairly precise missing piece in the literature: a **transportable, measured-data-derived free-running room model whose thermal coefficients are inferred from observable room/building descriptors rather than calibrated from indoor temperature**.

For the requested deployment, such a study would need to train on multiple buildings and then withhold whole buildings or rooms during validation. During the validation observations, heating and mechanical cooling would have to be explicitly confirmed off—not merely absent from the model or inferred from outdoor temperature. It would need to publish either fixed coefficients or deterministic equations mapping available descriptors such as floor area, volume, exterior wall area/fraction, glazing ratio, orientation, floor level and shading to the model's thermal-response parameters. None of the reviewed candidates establishes that chain.

A physically interpretable form could, for example, resemble a first-order thermal model,

\[
T_{in,t}
=
T_{in,t-1}
+
k_1\left(T_{out,t}-T_{in,t-1}\right)
+
k_2 Q_{solar,t},
\]

but a genuinely transferable version must somehow determine \(k_1\), \(k_2\), and the initial state without indoor calibration. The Brazilian study shows that such recurrence equations can work extremely well **once the room-specific response coefficient is measured**, but it does not provide a way to derive that coefficient from geometry or materials. citeturn391360view0 A conventional RC model could calculate analogous parameters from construction data, but it normally needs thermal resistance, effective thermal capacitance, ventilation/infiltration, glazing solar transmittance, internal gains and an initial indoor state—several of which are not among the available inputs. Using generic values for those parameters would cease to be a reproducible empirically validated formula for the actual room.

Solar treatment is another unresolved gap. Aguilera et al. found solar irradiation among the most influential predictors, and White-Newsome et al. found it statistically significant across housing categories. citeturn836236view4turn986857view0 Yet neither study supplies a transferable equation that converts orientation, glazing, external shading and shading-device state into room-level solar heat gain while retaining independent-building validation. That is exactly where the room descriptors listed in the request could add useful differentiation, but I found no qualifying empirical formula that publishes those coefficients.

Initialization is also often hidden. The Brazilian dynamic model requires an indoor state but works around it by initializing with outdoor temperature and discarding 24 hours. citeturn391360view0 Any proposed recurrent formula should therefore state explicitly whether it needs \(T_{in,0}\), how that value is obtained without an indoor sensor, and how long a spin-up period is required. A static regression avoids initialization but, as the Latvian and Detroit studies show, loses substantial room-to-room and behavioral information. citeturn813013view0turn986857view0

## Recommended interpretation of the evidence

For a production method under the stated constraints, **no candidate should presently be claimed as scientifically validated for arbitrary rooms**. The evidence is strong enough to narrow the options, however.

The Palcikovskis et al. 2026 model is the closest **no-local-training, outdoor-temperature-only empirical population model**, and the warm/free-running observations span outdoor temperatures from above 7.86°C up to a measured maximum of 33.0°C. Its defensible reported uncertainty for that segment is a **90% prediction interval of ±2.09°C**, not a room-specific MAE. But the upper tail is sparsely sampled, AC cannot be ruled out in six dwellings, whole buildings were not held out, and the model cannot distinguish rooms. It should therefore be treated as evidence for the scale of a population-level relationship, not a validated room estimator. citeturn813013view0turn352499view0turn352499view1

The explicit seven-hour formula

\[
T_{in}^{t}
=
0.8001\,\overline T_{out,7h}+5.0915
\]

is the most reproducible outdoor-history formula identified and achieved **0.52°C MAE / 0.61°C RMSE** on a later measured period, but those coefficients belong to one 12 m³ Brazilian test cell and were generated using its indoor-temperature measurements. Applying them to a different room would be an unsupported extrapolation. citeturn391360view0

The Detroit equations are useful when a published coefficient set involving solar radiation is required, and their meteorological data genuinely covered **7.2–34.3°C**, but they require dew point, mix conditioned and unconditioned residences, lack independent-building validation, and provide no prediction error in °C. citeturn617688view1turn986857view0 Aguilera et al. are the strongest warning about transferability: their model incorporates recent outdoor temperature, solar radiation and room floor area, yet performance fell to roughly **30% F1 on unseen dwellings**, despite much higher familiar-condition validation performance. citeturn836236view3turn836236view4

Accordingly, the scientifically supportable conclusion is: **a qualifying formula was not found**. What is missing is not merely another coefficient or a wider climate range; it is a measured, independently validated mapping from readily available room descriptors plus outdoor/weather history to free-running indoor **air** temperature, with HVAC-off status controlled and all parameters published. Until such evidence exists, using one of the above equations outside its tested building population should be labeled an extrapolation rather than a validated prediction.