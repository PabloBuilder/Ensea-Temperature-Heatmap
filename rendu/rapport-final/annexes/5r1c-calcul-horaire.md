## Calcul horaire du modèle 5R1C

Cette annexe détaille le scénario passif implémenté dans la [simulation de l’application](../bibliographie/REFERENCES.md#simulation-5r1c). Les conductances sont exprimées en W/K, la capacité thermique en J/K, le volume en m³ et les surfaces en m². Les températures utilisées dans le bilan sont en °C ; leurs écarts ont la même valeur numérique en K.

### Paramètres et échanges

On note $A_f$ la surface au sol, $V$ le volume, $A_g$ la surface vitrée et $A_o$ la surface de mur extérieur opaque. L’aire agrégée des surfaces intérieures vaut $A_t=4{,}5A_f$ et l’aire de masse équivalente $A_m=2{,}5A_f$. La capacité thermique équivalente est $C_m=165\,000A_f$. Ces coefficients décrivent le scénario choisi, pas des propriétés mesurées pour chaque salle.

| Symbole | Calcul | Rôle |
|---|---|---|
| $H_{ve}$ | $1200\times 0{,}25V/3600$ | Échanges d’air avec l’extérieur, avec un renouvellement supposé de 0,25 h⁻¹ |
| $H_w$ | $2{,}90A_g$ | Transmission par les vitrages |
| $H_{op}$ | $U_{mur}A_o$, auquel on ajoute $0{,}36A_f$ si la zone est sous toiture selon les données du modèle | Transmission opaque équivalente |
| $H_{is}$ | $3{,}45A_t$ | Échanges entre l’air et les surfaces intérieures |
| $H_{ms}$ | $9{,}1A_m$ | Échanges entre les surfaces et la masse |
| $H_{em}$ | $H_{op}H_{ms}/(H_{ms}-H_{op})$ | Conductance de la branche extérieure vers la masse, en tenant compte de son montage en série avec $H_{ms}$ |

: Paramètres dérivés pour le scénario de l’application. Source : implémentation TypeScript, révision `3d80130`. {#parametres-5r1c}

Le calcul exige notamment une surface et un volume positifs ainsi que $0\leq H_{op}<H_{ms}$. Pour un flux moyen reçu par les vitrages $I$ en W/m², l’apport solaire vaut $Q_{sol}=0{,}57A_g I f_p$, avec $f_p=1$ lorsque la protection n’est pas déployée et $f_p=0{,}70^n$ lorsqu’elle l’est, $n$ étant le nombre de couches renseignées. Les coefficients sont des hypothèses du scénario, pas des mesures sur les vitrages et les protections du campus.

### Mise à jour pour un pas d’une heure

On note $T_e$ la température extérieure représentative de l’heure et $T_{m,0}$ la température de la masse en début d’heure. Le calcul utilise les termes intermédiaires suivants :

$$
\begin{aligned}
H_1 &= \frac{H_{ve}H_{is}}{H_{ve}+H_{is}}, & H_2 &= H_1+H_w, & D &= H_{ms}+H_2,\\
B &= \left(1-\frac{A_m}{A_t}-\frac{H_w}{9{,}1 A_t}\right)Q_{sol}+(H_w+H_1)T_e,\\
K &= H_{em}+\frac{H_{ms}H_2}{D}, & F &= \frac{A_m}{A_t}Q_{sol}+H_{em}T_e+\frac{H_{ms}B}{D}, & S &= \frac{C_m}{3600}.
\end{aligned}
$$

La température de masse en fin d’heure $T_{m,1}$, la température représentative des surfaces $T_s$ et la température d’air estimée $T_{air}$ sont alors :

$$
T_{m,1}=\frac{(S-K/2)T_{m,0}+F}{S+K/2},\qquad
T_s=\frac{H_{ms}(T_{m,0}+T_{m,1})/2+B}{D},\qquad
T_{air}=\frac{H_{is}T_s+H_{ve}T_e}{H_{is}+H_{ve}}.
$$

Seule la température $T_{m,1}$ est reportée d’une heure à la suivante. Le calcul ne comporte pas de terme de chauffage, de climatisation ou d’apport interne dans ce scénario. Ces équations décrivent l’implémentation du projet ; elles ne constituent pas une transcription normative ni une calibration du bâtiment.
