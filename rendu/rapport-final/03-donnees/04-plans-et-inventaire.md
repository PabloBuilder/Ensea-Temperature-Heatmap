## Plans et inventaire

### Des documents du campus à un inventaire exploitable

Pour passer de l’idée d’une carte à la comparaison des salles, il fallait d’abord savoir où se trouvait chaque local et quelles informations pouvaient lui être associées. Nous sommes partis des [plans transmis par le service du patrimoine et des inventaires des bâtiments A, C et D](../bibliographie/REFERENCES.md#plans-inventaires). Les plans nous ont permis de repérer les étages, les numéros de salle et, lorsqu’elles étaient indiquées, les surfaces. Les inventaires complètent ces informations par des indications d’usage et des caractéristiques utiles au calcul. Les visites et les relevés sur plan ont servi à compléter certains champs, par exemple la hauteur, le vitrage ou les protections solaires, sans que les mêmes informations soient disponibles pour toutes les pièces.

Nous avons rapproché ces sources par bâtiment, niveau et identifiant de salle. Ce travail était nécessaire parce qu’une ligne d’inventaire ne correspond pas toujours à un seul contour sur le plan. Certaines entrées regroupent plusieurs espaces. Inversement, des espaces visibles sur les plans n’ont pas de fiche associée ou servent seulement de repères. Dans ces cas, nous n’avons pas supposé de correspondance à partir de la seule proximité des libellés. La table de correspondance conserve les écarts entre les sources afin qu’ils puissent être vérifiés ou complétés plus tard.

### Distinguer une salle représentée d’une zone calculée

Les plans interactifs couvrent les bâtiments A, C et D, du rez-de-chaussée au troisième étage. Les contours redessinés en SVG servent à reconnaître une salle, à la sélectionner et à lui associer ses données. Ils sont schématiques : une longueur mesurée sur le dessin ne donne pas une dimension réelle. Aux dimensions explicites des documents, il ne faut donc pas substituer une mesure prise sur la carte.

Le rez-de-chaussée du bâtiment A illustre le lien entre représentation et calcul. A01 et A02 ont deux identifiants et deux contours dans l’application. Le [relevé du plan](../bibliographie/REFERENCES.md#geometrie-campus) indique toutefois « pas de mur » à leur séparation. Nous les avons conservées comme deux repères pour la navigation, mais nous leur avons associé une seule **zone thermique**, c’est-à-dire un espace pour lequel le modèle calcule une température d’air commune. Les deux contours affichent donc la même estimation quand le calcul est disponible. À l’inverse, A09 est repérable sur la carte, mais le calcul y est différé ou exclu dans les données sources. Une absence d’estimation ne signifie pas que la salle est fraîche ou chaude : elle indique que l’application ne produit pas de valeur pour cette salle.

### Lire les décomptes sans confondre les périmètres

La première synthèse de l’inventaire comptait 239 entrées pour les trois bâtiments. Ce total portait sur des lignes d’inventaire, y compris des regroupements, et non sur les contours de la carte. Le [tableau de couverture](#couverture-inventaire) porte sur les identifiants de carte recensés dans le fichier de données de l’application et distingue ceux auxquels un jeu d’entrées thermiques est associé. Il ne garantit pas qu’une température soit affichée à un instant donné : il faut encore disposer de la météo nécessaire au calcul. Il ne compte pas non plus les salles recommandables, qui dépendent notamment de l’accès et de l’usage.

| Bâtiment | Identifiants de carte dans les données | Identifiants associés à des entrées thermiques | Zones thermiques distinctes avec entrées |
|---|---:|---:|---:|
| A | 53 | 49 | 48 |
| C | 45 | 43 | 43 |
| D | 146 | 135 | 135 |
| **Total** | **244** | **227** | **226** |

: Couverture des données thermiques par bâtiment dans la version examinée. Les entrées d’une même zone peuvent être associées à plusieurs identifiants, comme pour A01 et A02. Source : données embarquées dans l’application, révision `3d80130`. {#couverture-inventaire}

Ce rapprochement indique pour quels espaces nous pouvons préparer un calcul. Il ne suffit pas à juger la qualité des données : derrière chaque valeur se trouvent un relevé, une opération de calcul ou une hypothèse. La section suivante explique comment nous avons distingué ces trois cas.
