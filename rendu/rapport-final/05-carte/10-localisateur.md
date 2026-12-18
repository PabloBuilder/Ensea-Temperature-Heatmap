## Localisateur et règles de recommandation

### Filtrer avant de comparer les températures

Le Localisateur prolonge un constat de l’enquête : changer de pièce n’est une solution que si l’on peut y poursuivre son activité. Une personne peut chercher un lieu où travailler seule ou en groupe, avec ou sans poste informatique sur place. Elle choisit ensuite **Frais** ou **Chaud**, selon ce qu’elle recherche. Le Localisateur examine les salles des bâtiments A, C et D représentées par l’application, pas seulement celles de l’étage ouvert à l’écran.

La [règle de recherche](../bibliographie/REFERENCES.md#localisateur-code) applique d’abord les restrictions d’accès documentées et les préférences d’usage. Une pièce dont l’accès n’est pas établi n’est pas recommandée par défaut. Un bureau réservé peut donc rester coloré sur la carte sans apparaître dans les résultats. À l’inverse, une salle ouverte à l’usage recherché mais dépourvue d’estimation ne peut pas être classée par température. Les règles décrivent les usages et les accès connus ; elles ne vérifient ni les emplois du temps, ni les réservations, ni l’ouverture réelle des portes.

### Proposer plusieurs options thermiquement proches

Le Localisateur classe les salles admissibles par température estimée, de la plus fraîche à la plus chaude ou dans l’ordre inverse, selon la préférence choisie. Il retient les salles situées dans une **marge thermique** autour du meilleur résultat admissible, à 0,5 °C par défaut. Par exemple, si la meilleure estimation en mode Frais est de 25,0 °C, une marge de 0,5 °C inclut les salles admissibles jusqu’à 25,5 °C. Cet exemple illustre la règle ; il ne s’agit pas d’un résultat mesuré ou observé dans l’application. La marge sert à élargir le choix, pas à indiquer la précision du modèle.

Dans cet ensemble de salles proches, lorsqu’un compteur est disponible, les résultats dont la surface individuelle est connue peuvent être réordonnés selon le nombre de présences déclarées par mètre carré. À densité déclarée égale, l’ordre thermique est conservé. Sans compteur, le classement reste thermique ; une salle sans surface individuelle conserve sa place dans l’ordre thermique. Les déclarations sont facultatives et expirent à minuit, heure de Paris. Elles ne couvrent que les personnes qui se sont signalées : zéro déclaration ne veut pas dire que la salle est vide.

L’affichage des équipements connus distingue les salles indiquées comme chauffées ou climatisées selon le besoin choisi. Il n’augmente pas la priorité d’une salle dans le classement thermique. Les salles admissibles équipées mais sans estimation peuvent être affichées à part, sans être classées. Un repère d’équipement ne confirme ni que l’équipement fonctionne à ce moment, ni qu’il est intégré à la température affichée. Comme l’inventaire est incomplet, l’absence de repère ne confirme pas non plus l’absence d’équipement.

### Passer de la liste à la salle

Sélectionner un résultat ouvre le bâtiment et le niveau correspondants. La salle proposée est entourée et les autres restent visibles en retrait, pour qu’on puisse la situer par rapport aux circulations et aux pièces voisines. Un retour à la carte permet de reprendre l’exploration. Le Localisateur ne choisit donc pas une salle à la place de l’utilisateur : il réduit un ensemble d’options selon des critères explicites, puis montre où aller vérifier si l’une d’elles convient réellement. Le chapitre suivant mettra ces règles à l’épreuve dans un parcours de démonstration daté, distinct des comparaisons de scénarios thermiques.
