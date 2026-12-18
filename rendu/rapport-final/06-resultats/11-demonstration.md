## Démonstration de la version finale

### Un cas d’usage : travailler en groupe avec un poste informatique

Pour examiner ce que le Localisateur apporte par rapport à la seule lecture de la carte, nous avons pris le cas d’un groupe qui cherche une salle plus fraîche et a besoin d’un poste informatique sur place. Nous avons exécuté les fonctions de simulation, de filtrage et de classement du code de référence (`3d80130`), puis vérifié que le premier résultat correspondait à une salle du plan renvoyé. Cet essai contrôlé ne passe pas par le site publié : il vérifie la chaîne de calcul et de repérage, pas le parcours visuel dans le navigateur, ni les services facultatifs liés à un compte.

Nous avons utilisé une série météo **synthétique**, datée du 1ᵉʳ juillet 2025 à 16 h, heure locale, pour fixer le moment de la simulation et conserver des conditions reproductibles. Chaque journée de la série suit le même cycle extérieur, de 20 à 34 °C, avec un maximum à 16 h. Le rayonnement suit un profil de jour simplifié. Ces valeurs ne décrivent pas la météo effectivement observée ce jour-là. Le scénario thermique reste passif, et l’essai ne tient compte ni de déclarations de présence ni d’équipements actifs.

### Ce que le critère informatique change

Nous avons comparé deux recherches à température et heure de simulation identiques : d’abord le travail en groupe sans exigence de poste, puis le même besoin avec un poste informatique. Les deux utilisent la préférence **Frais** et une marge de 0,5 °C autour de la meilleure estimation admissible. Le [tableau de démonstration](#demonstration-localisateur) distingue les salles filtrées sur l’usage et l’accès, avant marge, et la suggestion conservée après application de la marge.

| Besoin déclaré | Salles admissibles avec une estimation, avant marge | Salle proposée dans la marge | Estimation | Localisation |
|---|---:|---|---:|---|
| Travail en groupe, poste non exigé | 9 | D374 | 31,6 °C | Bâtiment D, niveau 3 |
| Travail en groupe, poste exigé | 3 | D374 | 31,6 °C | Bâtiment D, niveau 3 |

: Essai contrôlé du Localisateur dans la version `3d80130`. Heure simulée : 1ᵉʳ juillet 2025, 16 h à Paris. Météo synthétique, marge de 0,5 °C, sans données de présence. {#demonstration-localisateur}

Dans cet essai, le critère informatique réduit les options admissibles sans changer la salle proposée : D374 figure déjà parmi les salles de travail en groupe admissibles et le catalogue la classe comme salle informatique. Le classement renvoie le troisième étage du bâtiment D et le plan contient bien le contour D374. L’interface est conçue pour ouvrir ce niveau et mettre ce contour en évidence quand on sélectionne le résultat. Cette dernière étape reste à illustrer par une capture de l’application avec les filtres visibles.

Le résultat illustre aussi une limite utile pour la lecture : **la meilleure option dans une recherche « Frais » n’est pas nécessairement fraîche**. Ici, 31,6 °C est la plus basse estimation parmi les salles qui répondent aux critères dans le scénario de test. Cela ne garantit ni un confort satisfaisant ni une place libre. La section suivante traite une autre question : la stabilité des écarts simulés lorsque les épisodes météo et les hypothèses du modèle changent.

<!-- Paramètres pour rejouer l’essai sur les fonctions TypeScript : heure de fin 2025-07-01T14:00:00Z, consultation 25 minutes après ; 384 pas horaires à partir de la fin moins 336 heures. Pour l’heure locale h en juillet, température 27 + 7*cos(pi*(h-16)/12) ; profil solaire s = max(0, sin(pi*(h-6)/14)) ; rayonnements direct normal, diffus et global respectivement 650*s, 110*s et 550*s en W/m². Utiliser les exclusions de simulation, le filtre groupe, delta 0,5 et aucun compteur, en variant uniquement l’exigence d’un poste. Capture du parcours graphique à produire avec le même jeu synthétique ou à documenter séparément si elle est réalisée en météo réelle. -->
