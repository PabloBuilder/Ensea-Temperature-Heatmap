## Design et lecture de la carte

### Garder des repères que l’on peut retrouver sur place

La carte associe les estimations à des plans d’étage. Nous avons conservé les numéros de salle et des repères tels que les halls, les escaliers ou les passerelles pour qu’une pièce repérée à l’écran puisse ensuite être retrouvée dans le bâtiment. L’utilisateur peut choisir un bâtiment, changer d’étage et zoomer sans perdre ces repères. L’orientation du plan à l’écran répond à ce besoin de lecture. Dans le bâtiment C, le plan est tourné pour présenter la passerelle du côté retenu pour la navigation, sans modifier l’orientation géographique utilisée dans le calcul solaire.

La [capture du bâtiment A](#carte-etat-attente) montre cette organisation dans un état où l’estimation n’est pas encore affichée. Les commandes de navigation et de recherche restent visibles, le plan garde ses numéros, et le gris signale l’absence de valeur à cet instant. La capture documente l’interface et cet état d’attente ; elle ne permet pas de comparer les températures de l’étage.

![Bâtiment A, niveau 1, pendant l’attente du calcul. Les salles grisées avec une horloge n’affichent pas encore de température. À gauche, les commandes permettent de changer de bâtiment ou de niveau et d’ouvrir la recherche. Source : capture du projet conservée dans le dépôt.](../../../docs/images/atlas-apercu.jpg){#carte-etat-attente}

### Comprendre la couleur sans lui donner un sens qu’elle n’a pas

La couleur situe chaque estimation sur une échelle commune aux salles calculées du campus. À un même instant, il est donc possible de changer de bâtiment ou d’étage sans que l’échelle se recalcule à partir des seules pièces visibles. En revanche, ses bornes suivent les valeurs minimales et maximales disponibles. Une même couleur à deux heures différentes peut correspondre à deux températures différentes. Pour comparer une pièce dans le temps ou comprendre un faible écart, il faut lire la valeur en degrés et l’heure du calcul. L’extrémité fraîche de l’échelle n’est pas un seuil de confort : lors d’un épisode chaud, même la salle estimée la plus fraîche peut rester trop chaude pour un occupant.

La couleur n’est pas le seul niveau d’information. La fiche de la salle indique sa température estimée ou le motif pour lequel elle n’est pas calculée. Un contour est mis en évidence lorsqu’on sélectionne une salle et les autres restent visibles en retrait. La sélection est possible à la souris, au toucher et au clavier. Le mode Expert approfondit la lecture en montrant des paramètres de la salle et des éléments de méthode. Il ne modifie pas les hypothèses du calcul : les modes normal et Expert présentent la même estimation avec des niveaux de détail différents.

La représentation sert ainsi à situer des différences calculées dans un espace connu. Elle ne restitue pas l’ensemble de la chaleur ressentie, qui dépend aussi des conditions de la pièce et de l’activité de ses occupants. Pour passer de la lecture du plan au choix d’une salle, le Localisateur ajoute les critères que la couleur ne peut pas représenter : l’accès et l’usage.
