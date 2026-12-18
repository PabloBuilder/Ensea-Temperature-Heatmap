## Comparaisons simulées

### Tester la sensibilité du classement, pas vérifier les températures

Lors d’une étape antérieure du projet, nous avons utilisé le solveur Python hors ligne pour explorer une question différente de celle du Localisateur : une pièce relativement fraîche dans un scénario le reste-t-elle si l’on change certaines hypothèses du modèle ? Les [tableaux d’épisodes](../bibliographie/REFERENCES.md#comparaison-episodes) correspondent à un état des données et du calcul conservé à la révision `26f580b`. Nous les présentons comme une analyse historique. Ils n’ont pas été régénérés avec la version de référence de l’application et ne donnent pas son classement actuel.

Le script a retenu, entre juin et septembre 2025, les journées dont le maximum de température extérieure atteignait 30 °C dans les données d’archive Open-Meteo. Les journées consécutives formaient un même épisode. Pour chacun des sept épisodes obtenus, deux heures ont été étudiées : 15 h et 18 h, heure locale, le jour où la température extérieure maximale de l’épisode était la plus élevée. L’épisode du 30 juin au 2 juillet, par exemple, a été analysé le 1ᵉʳ juillet, dont le maximum extérieur dans l’archive était de 37,0 °C. Cette valeur est une entrée météo, pas une mesure de température intérieure.

À chacun des 14 instants, le solveur a exécuté un scénario de référence et neuf variantes, soit 140 combinaisons heure-scénario. Les variantes modifiaient l’hypothèse sur les murs extérieurs, le renouvellement d’air par les fuites, l’inertie, la part du rayonnement traversant le vitrage ou l’effet des volets. La comparaison était menée **par étage**, sur les zones pour lesquelles une valeur était disponible dans tous les scénarios à l’instant considéré. Le « groupe frais » correspondait au quart des valeurs les plus basses avec inclusion des valeurs proches, jusqu’à 0,2 °C au-dessus du seuil du quart inférieur. Le script ne départageait pas un étage s’il comptait moins de trois zones comparables ou si l’écart entre ses températures extrêmes ne dépassait pas 0,2 °C.

### Des résultats stables pour certaines pièces seulement

Dans les 244 lignes de synthèse par identifiant de carte, 27 figuraient dans le groupe frais de leur étage à chacune des 140 combinaisons, 109 avaient au moins une comparaison exploitable sans satisfaire ce critère et 108 n’avaient aucune comparaison exploitable selon la méthode. Cette dernière catégorie mêle notamment des paramètres manquants et des étages ne pouvant pas être départagés ; elle ne signifie pas que les salles concernées étaient plus chaudes. Le [tableau d’exemples](#exemples-comparaisons) montre trois situations distinctes.

| Identifiant | Cas dans le groupe frais de l’étage | Cas comparables | Lecture du résultat historique |
|---|---:|---:|---|
| A102 | 140 | 140 | Appartenance au groupe frais dans tous les cas testés |
| A104 | 54 | 140 | Appartenance variable selon l’heure ou les paramètres |
| A01 | 0 | 0 | Pas de classement interprétable dans cette analyse : données directionnelles de la zone commune non résolues dans cet état du projet |

: Exemples tirés de la synthèse historique des comparaisons par étage, pour les épisodes de juin à août 2025. Les 140 cas correspondent à 14 instants et 10 scénarios. Source : tableaux hors ligne conservés à la révision `26f580b`. {#exemples-comparaisons}

Le cas d’A104 montre comment lire cette sensibilité : la synthèse relève des passages hors du groupe frais par rapport au scénario de référence lors de variantes avec fuites plus fortes, inertie plus légère, vitrage transmettant davantage de rayonnement ou volets moins efficaces. Cela désigne les hypothèses pour lesquelles l’appartenance au groupe change dans les cas testés. Cela ne permet pas de dire laquelle décrit le mieux la salle réelle, ni d’isoler l’effet d’un dispositif installé à l’ENSEA.

### Pourquoi ces résultats ne sont pas ceux du Localisateur

Cette analyse classe des zones à l’échelle de leur étage et ne reprend pas les filtres d’accès et d’usage du Localisateur. Un résultat stable dans le tableau n’est donc pas une recommandation pour un occupant. Réciproquement, le tableau historique ne place jamais D374 dans le groupe frais de son étage, alors que le test contrôlé de la version actuelle la propose pour un groupe ayant besoin d’un poste informatique. Les deux résultats ne se contredisent pas : ils ne comparent ni les mêmes ensembles de salles, ni les mêmes données météo, ni le même état du calcul.

La stabilité observée dans certaines simulations indique des zones intéressantes à examiner. La variabilité du classement et les valeurs manquantes indiquent au contraire où une recommandation demande davantage de prudence ou de meilleures entrées. Dans les deux cas, l’analyse reste une comparaison entre sorties d’un modèle. Pour savoir si l’ordre thermique se retrouve dans les locaux, il faudrait mesurer plusieurs salles dans des conditions comparables. C’est l’objet du protocole présenté au chapitre suivant.
