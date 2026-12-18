## De l’indicateur initial au modèle 5R1C

### Ce que permettait le premier indicateur

Nous avons d’abord cherché à classer les salles à partir des informations que nous pouvions recueillir : orientation, importance du vitrage, protections solaires, volume ou caractéristiques du bâtiment. Notre [première approche](../bibliographie/REFERENCES.md#historique-indicateur) consistait à attribuer un poids à ces facteurs pour produire un score relatif. Cela permettait de mettre à plat les informations utiles et de discuter de leur importance. Le résultat n’était toutefois pas une température : un poids plus élevé pour le vitrage exprimait un choix de classement, sans dire quelle quantité de chaleur entrait réellement dans la salle ni à quel moment.

Les échanges avec notre enseignant nous ont amenés à chercher un lien plus explicite entre les données et le comportement thermique des pièces. Nous avons examiné des jeux de données externes pour voir s’ils permettaient d’étudier ces écarts. Leur intérêt dépendait de ce qu’ils contenaient réellement : mesures ou simulations, informations à l’échelle de la pièce ou du bâtiment, état connu ou non du chauffage et de la climatisation. Des mesures effectuées dans d’autres bâtiments ne permettent pas, à elles seules, de calibrer un modèle pour l’ENSEA. Nous avons donc choisi une méthode qui s’appuie sur des bilans de chaleur et rend visibles les hypothèses que nous devons faire sur nos propres salles.

### Pourquoi un modèle horaire simplifié ?

Une même température extérieure ne produit pas nécessairement les mêmes conditions à l’intérieur. Une façade vitrée peut recevoir du soleil le matin alors qu’une autre en reçoit plus tard. Deux pièces peuvent aussi réagir différemment après plusieurs heures chaudes, selon la chaleur que leurs parois ont stockée. Une estimation fondée uniquement sur la météo du moment ne rendrait pas compte de cet effet de l’heure de la journée et des conditions précédentes.

Nous avons retenu le modèle horaire simplifié **5R1C**, en prenant l’[EN ISO 13790:2008](../bibliographie/REFERENCES.md#iso-13790) comme référence de calcul. Son nom désigne cinq résistances thermiques et une capacité thermique. Une résistance traduit l’opposition à un échange de chaleur ; son inverse, la conductance, indique à quel point cet échange est facile. La capacité thermique représente la quantité de chaleur qu’une masse peut stocker pour une variation donnée de sa température.

Le modèle ne décrit pas séparément chaque matériau ou chaque paroi. Il représente une zone par trois températures : celle de l’air, celle d’un ensemble de surfaces intérieures et celle d’une masse thermique équivalente. Les cinq branches représentent les échanges de l’air intérieur avec l’air extérieur, ceux par les vitrages, ceux par les parois opaques et deux échanges internes, entre l’air et les surfaces puis entre les surfaces et la masse. La capacité est associée à la masse thermique : sa température évolue d’une heure à l’autre au lieu de suivre instantanément celle de l’extérieur.

### Ce que nous avons adapté à l’ENSEA

L’adaptation porte principalement sur les entrées : identifier les zones, estimer leur géométrie, orienter les vitrages, représenter les protections solaires et choisir des hypothèses pour les propriétés non mesurées. Le 5R1C nous permet de formuler ces choix dans des unités physiques plutôt que sous forme de poids arbitraires. Il ne rend pas les hypothèses exactes et ne constitue pas une attestation de conformité à la norme. Une estimation en degrés Celsius est plus concrète qu’un score, mais le fait de pouvoir l’afficher en degrés ne suffit pas à en établir la précision.

Enfin, le choix du modèle ne change pas la question posée par l’enquête. Le calcul sert à comparer des zones du point de vue de la température estimée. La possibilité d’y travailler dépend également de critères d’accès et d’usage traités par le Localisateur. Nous présentons maintenant le trajet d’une donnée météo jusqu’à cette estimation horaire.
