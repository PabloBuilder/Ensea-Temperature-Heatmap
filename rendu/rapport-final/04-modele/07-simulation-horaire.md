## Simulation horaire

### Partir de la météo et la ramener à chaque façade

L’application récupère des séries horaires auprès d’[Open-Meteo](../bibliographie/REFERENCES.md#open-meteo). Elles fournissent la température de l’air extérieur et des informations sur le rayonnement solaire direct, diffus et global. La température extérieure sert à représenter les échanges de chaleur avec le dehors. Pour le soleil, une valeur météo commune ne suffit pas : une façade tournée vers le soleil ne reçoit pas le même rayonnement direct qu’une façade orientée dans l’autre sens.

La position du soleil est calculée au milieu de l’intervalle horaire représenté. Pour chaque orientation de façade, l’application projette la composante directe sur une surface verticale. Elle ajoute des contributions estimées liées au rayonnement diffus et au rayonnement réfléchi. Les orientations sont rapportées aux directions géographiques du campus, indépendamment de la rotation des plans à l’écran. Lorsqu’une zone présente plusieurs orientations, les flux sont pondérés selon la répartition disponible du vitrage. Le flux reçu en watts par mètre carré devient un apport de chaleur en watts après prise en compte de la surface vitrée, du facteur solaire du vitrage et de la protection mobile représentée. Ce calcul ne reconstitue pas toutes les ombres portées sur les bâtiments ni tous les apports solaires par les parois opaques.

La règle des protections est une **convention de simulation** : de juin à septembre, l’application les considère déployées pour les journées dont le maximum de température extérieure atteint 30 °C, si des protections sont renseignées. Elle ne suit pas la position réelle des stores ou volets. Une journée est définie à l’heure locale, et la règle utilise le maximum journalier, non le franchissement du seuil à une heure précise. Lorsqu’il faut appliquer cette règle mais que les données de protection manquent pour une zone, le calcul ne fournit pas d’estimation pour celle-ci.

### Calculer l’effet d’une heure et conserver la chaleur stockée

Dans le scénario de référence, les fenêtres sont fermées, mais des échanges d’air par les fuites sont représentés. Le chauffage, la climatisation et les apports de chaleur liés aux personnes, à l’éclairage et aux équipements ne sont pas simulés. Le calcul met donc l’accent sur les échanges avec l’extérieur, les apports solaires par les vitrages et la chaleur déjà stockée. Une salle climatisée peut ainsi recevoir une estimation correspondant au scénario sans climatisation : ce n’est pas sa température attendue lorsque l’équipement fonctionne.

**1. Transformer le rayonnement en apport de chaleur.** Une fois connu le rayonnement moyen $I$ reçu par le vitrage de la zone, en W/m², nous le multiplions par la surface vitrée $A_g$, par le facteur solaire $g$ et par le facteur de protection $f_p$. Le résultat $Q_{sol}$ est une puissance thermique en watts :

$$
Q_{sol}= I\,A_g\,g\,f_p.
$$

**2. Construire les échanges et la capacité à partir des données de la salle.** Une surface seule ne suffit pas à définir un échange de chaleur. Par exemple, la conductance des vitrages $H_w$ est le produit de leur surface par un coefficient de transmission $U_w$. Elle indique combien de watts traversent les vitrages par degré d’écart. De la même façon, le modèle utilise le volume et un taux supposé de renouvellement d’air pour obtenir la conductance des échanges d’air $H_{ve}$. La capacité thermique équivalente $C_m$ est le produit de la surface au sol $A_f$ par une capacité par mètre carré $c_m$, choisie ici dans la classe d’inertie moyenne :

$$
H_w=U_w A_g,\qquad C_m=c_m A_f.
$$

**3. Mettre à jour la masse, puis calculer la température d’air.** À chaque heure, le modèle répartit l’apport solaire entre les surfaces intérieures et la masse thermique. Après regroupement des échanges, $K$ représente la conductance équivalente vue par la masse et $F$ combine les apports et les termes liés à la température extérieure. Avec $S=C_m/3600$ pour un pas de 3 600 secondes, la température de la masse passe de $T_{m,0}$ à $T_{m,1}$ :

$$
T_{m,1}=\frac{(S-K/2)T_{m,0}+F}{S+K/2}.
$$

On utilise la moyenne de $T_{m,0}$ et $T_{m,1}$ pour obtenir la température représentative des surfaces $T_s$. L’air intérieur échange avec ces surfaces et avec l’extérieur à la température $T_e$. Dans notre scénario sans apports directs à l’air, sa température résulte de ces deux échanges, pondérés par les conductances $H_{is}$ et $H_{ve}$ :

$$
T_{air}=\frac{H_{is}T_s+H_{ve}T_e}{H_{is}+H_{ve}}.
$$

C’est $T_{air}$ qui est affichée sur la carte, mais c’est $T_{m,1}$ qui est transmise à l’heure suivante. Une zone peut ainsi rester chaude quand la température extérieure baisse, parce que la masse conserve une partie de la chaleur accumulée. L’[annexe de calcul](../annexes/5r1c-calcul-horaire.md) donne les expressions complètes de $K$, $F$ et $T_s$ ainsi que les valeurs des coefficients.

### Exemple chiffré : une heure pour la zone A01/A02

Nous prenons les entrées de la zone commune A01/A02 dans les [données embarquées](../bibliographie/REFERENCES.md#geometrie-campus) : une surface au sol de 260,54 m² issue du relevé des plans, un volume calculé de 677,40 m³ et une surface vitrée estimée d’environ 70,03 m². Le coefficient de transmission du mur opaque (0,47 W/(m²·K)) et le facteur solaire du vitrage (0,57) sont des hypothèses, pas des mesures. Pour illustrer un seul pas de calcul, nous posons une température extérieure de 32 °C, une température de masse de 27 °C en début d’heure et un rayonnement moyen de 300 W/m² sur les vitrages. Ces trois valeurs sont choisies pour l’exemple, et non tirées de mesures ou d’une consultation de la carte. Nous supposons les protections déployées, ce qui donne $f_p=0{,}70$ pour la couche renseignée dans la zone.

L’apport solaire vaut alors $300\times70{,}03\times0{,}57\times0{,}70$, soit **environ 8,38 kW** pendant le pas de calcul. Avec les autres entrées de la zone, les équations donnent une température de masse de **27,78 °C** en fin d’heure, une température représentative des surfaces de **28,16 °C** et une température d’air estimée de **28,21 °C**. Les deux décimales permettent de suivre le calcul, sans exprimer sa précision réelle. Dans l’application, la température de masse initiale n’est pas choisie pour chaque heure comme dans cet exemple : elle provient des heures calculées précédemment.

### Initialiser le modèle et interpréter la valeur affichée

Au moment de la consultation, nous ne mesurons pas la température initiale des parois. L’application rejoue donc les heures précédentes jusqu’au dernier intervalle achevé. Elle demande quatorze jours d’historique à Open-Meteo, ainsi que des données de prévision pour compléter les maxima journaliers nécessaires à la règle des protections. Les heures futures ne sont pas intégrées dans le calcul de la température affichée. Un historique continu d’au moins sept jours est exigé pour lancer le calcul.

Pour vérifier que l’état initial ne détermine pas encore trop fortement le résultat final, le calcul est répété avec des températures initiales de masse décalées de 5 °C en dessous et au-dessus de la valeur de départ. Si l’écart entre les deux températures d’air obtenues à la dernière heure dépasse 0,2 °C, l’estimation n’est pas affichée pour la zone. Ce seuil est un contrôle de sensibilité à l’initialisation, **pas** une marge d’erreur par rapport à la température réelle. De même, la comparaison automatisée avec le solveur hors ligne, à paramètres et apports solaires identiques, vérifie la cohérence du calcul logiciel. Elle ne remplace pas la comparaison avec des températures mesurées à l’ENSEA.

La valeur affichée correspond donc à une **température estimée de l’air intérieur pour une zone, une heure et un scénario donnés**, et non à une mesure instantanée ni à un indicateur du confort ressenti. La fabrication de la carte consiste ensuite à rendre cette estimation lisible et à montrer ce qu’elle permet de comparer, y compris lorsque certaines zones ne sont pas calculables.
