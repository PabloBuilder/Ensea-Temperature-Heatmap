# Ensea Temperature Heatmap

**Cartographier les températures intérieures estimées pour mieux utiliser les salles en période de forte chaleur**

Rapport de projet de semestre 5 · Bachelor Humanités

Pablo Cantini et Ilan Hagege

ENSEA · Campus de Cergy

## Résumé

Comment rendre les fortes chaleurs plus supportables à l’ENSEA ? Plutôt que de chercher d’emblée à refroidir le bâtiment, nous avons étudié ce que l’on peut améliorer en changeant la manière dont on utilise les salles. Les visites du campus et les entretiens menés auprès de 25 personnes au troisième étage du bâtiment D ont mis en évidence une difficulté : pouvoir changer de lieu ne dépend pas seulement de la température, mais aussi de l’accès aux espaces et des conditions nécessaires pour y travailler.

Nous avons conçu une carte interactive des bâtiments A, C et D. À partir des plans, des inventaires des salles et de la météo horaire, un modèle thermique simplifié 5R1C estime la température de l’air intérieur dans un scénario sans chauffage ni climatisation. Le Localisateur combine ces estimations avec les règles d’accès et les préférences d’usage. L’essai contrôlé montre que l’exigence d’un poste informatique réduit le nombre de salles admissibles avant classement. Les comparaisons historiques montrent que l’ordre thermique peut varier selon les hypothèses du modèle.

La carte peut aider à repérer des salles à examiner, sans garantir leur disponibilité ou le confort des occupants. Un protocole Arduino/TMP36 a été préparé pour comparer le classement à des mesures en période chaude, mais la campagne n’a pas été réalisée. La fiabilité du classement sur le terrain reste donc à établir.

**Mots-clés :** fortes chaleurs, usages des espaces, cartographie thermique, modèle 5R1C, ENSEA.

## Remerciements

Nous remercions les personnes qui ont accepté de nous parler de leurs conditions de travail, le service du patrimoine de l’ENSEA pour les plans et les informations sur les bâtiments, et Salma Husseini pour ses conseils. Nous remercions également William pour sa participation aux premières étapes du projet.

## Sommaire

- [1. Introduction](#chapitre-1)
- [2. Enquête et choix du projet](#chapitre-2)
- [3. Données du campus](#chapitre-3)
- [4. Modèle thermique](#chapitre-4)
- [5. Fabrication de la carte](#chapitre-5)
- [6. Résultats](#chapitre-6)
- [7. Vérification sur le terrain](#chapitre-7)
- [8. Discussion](#chapitre-8)
- [9. Conclusion](#chapitre-9)
- [Bibliographie](#references)
- [Annexes](#annexes)

<a id="chapitre-1"></a>

# 1. Introduction

<a id="01-problematique-et-perimetre"></a>

## Problématique et périmètre

### Partir de la question, pas de la solution

Au début de notre projet de semestre 5, nous sommes partis d’une question : « Comment rendre les fortes chaleurs plus supportables à l’ENSEA ? » La première réponse qui venait à l’esprit était de faire baisser la température dans les salles. C’était une piste légitime, mais elle supposait déjà de savoir sur quoi agir : les bâtiments, leurs équipements ou les conditions de ventilation. Or la question posée ne demandait pas de refroidir l’école. Elle demandait comment faire pour que les personnes qui y étudient ou y travaillent puissent mieux y vivre les périodes de forte chaleur.

Nous avons repris une démarche pratiquée dans nos projets de Bachelor Humanités : partir d’une question concrète et examiner ce que sa première lecture laisse de côté. Dans ce cas, nous avons distingué le but, améliorer les conditions de travail et d’étude, d’un moyen possible, abaisser la température. Nous avons alors posé la question autrement : **si nous ne changeons pas la température des locaux, que pouvons-nous améliorer en changeant la manière dont ils sont utilisés ?** Cette reformulation nous a permis d’explorer une piste adaptée aux moyens du projet, sans écarter pour autant l’intérêt de travaux ou d’équipements à plus long terme.

Les entretiens ont donné du contenu à cette question. Des occupants nous ont expliqué qu’ils changeaient parfois de salle lorsque la chaleur rendait le travail difficile. Mais trouver une autre salle ne dépend pas seulement de sa température. Il faut aussi pouvoir y accéder, y trouver de la place et y poursuivre son activité. La question est donc devenue à la fois thermique et sociale : les salles ne chauffent pas toutes de la même façon, et tout le monde ne dispose pas des mêmes possibilités pour changer de lieu.

### Un outil pour comparer les salles, pas une mesure du confort

À partir de ce constat, nous avons conçu **Ensea Temperature Heatmap**, une carte interactive des bâtiments A, C et D. Elle indique une température intérieure estimée lorsque les données disponibles permettent le calcul. Son Localisateur aide à repérer des salles selon leur température estimée, leur usage et les règles d’accès documentées. Le périmètre de l’application est plus large que celui des entretiens, qui ont porté sur un seul étage du bâtiment D. L’usage visé concerne plus largement les personnes présentes sur le campus pendant les fortes chaleurs, notamment sur la période de fin mai à début août retenue pendant le projet.

La carte n’indique ni une température relevée par un capteur ni ce qu’une personne ressentira dans une pièce. Elle ne confirme pas non plus qu’une salle est libre au moment où on la consulte. Son rôle est d’orienter une recherche ou d’ouvrir une discussion sur l’affectation des espaces, pas de décider à la place des occupants ou de l’établissement. Nous avons préparé une méthode pour vérifier sur le terrain si l’ordre des salles estimé par la carte correspond à celui des températures mesurées pendant un épisode chaud. Faute de temps, nous n’avons pas pu réaliser cette comparaison.

Pour expliquer pourquoi nous avons retenu cet outil plutôt qu’une autre piste, nous revenons d’abord sur ce que nous avons observé sur place, sur les retours des occupants et sur les solutions déjà envisagées ailleurs.

<a id="chapitre-2"></a>

# 2. Enquête et choix du projet

<a id="02-enquete-et-observations"></a>

## Enquête et observations

### Observer les bâtiments et les activités

Nous avons visité les bâtiments A, C et D pour examiner à la fois la configuration des lieux et la manière dont ils étaient utilisés. Les surfaces vitrées et les protections solaires ont retenu notre attention, de même que les différences entre bureaux, salles de cours et espaces communs. Un plan situe les pièces et permet de relever certaines caractéristiques du bâtiment. Il ne dit pas, à lui seul, si un espace peut accueillir une nouvelle activité, ni ce qui oblige une personne à rester dans son bureau. Nous avions donc besoin de compléter l’observation des lieux par des entretiens.

### Écouter les occupants du bâtiment D

Nous avons mené des entretiens approfondis auprès de 25 personnes au troisième étage du bâtiment D, dont des chercheurs présents à l’école en période estivale. Nos questions portaient sur trois sujets : comment les personnes avaient vécu les fortes chaleurs, ce qu’elles avaient fait pour s’y adapter et ce qu’elles souhaiteraient changer. Nous restituons ici ces thèmes, et non le texte exact du guide d’entretien. Les [diapositives de synthèse](#enquete-ensea) conservent les principaux retours, mais les éléments dont nous disposons ne permettent ni de chiffrer la fréquence de chaque réponse ni de reconstituer des témoignages mot pour mot.

Les personnes interrogées ont notamment décrit des bureaux difficiles à occuper quand il faisait chaud. Dans les retours résumés, l’absence de stores dans certains locaux, le manque d’efficacité perçu des ventilateurs et le partage des bureaux reviennent parmi les difficultés évoquées. Le contraste entre des bureaux très chauds en été et très froids en hiver apparaît aussi dans les témoignages. Ces récits nous renseignent sur la façon dont les occupants vivent leur lieu de travail. Ils ne constituent pas une mesure de la température ou de l’isolation des bureaux.

### Comprendre pourquoi il ne suffit pas de changer de salle

Certaines personnes nous ont expliqué qu’elles se déplaçaient ou changeaient de salle quand la chaleur rendait le travail difficile. Ce retour a compté dans notre réflexion : changer de pièce n’était pas seulement une possibilité imaginée par le groupe, mais une manière de s’adapter que des occupants utilisaient déjà. Les entretiens ont aussi fait apparaître des contraintes de travail et une capacité d’accueil limitée dans les espaces perçus comme plus frais. Il ne suffit donc pas qu’un autre local soit moins chaud : il faut encore qu’il soit utilisable pour ce que la personne a besoin de faire.

Cette distinction a orienté la conception de la carte. Par exemple, un bureau individuel peut être intéressant à représenter pour comprendre les différences entre pièces, sans être une solution de repli pour une personne qui n’y a pas accès. Il s’agit d’un exemple de règle de conception, pas d’un témoignage attribué à une personne interrogée. Du point de vue des usages, la possibilité de se déplacer dépend aussi de la façon dont les salles sont attribuées et partagées. Une carte peut rendre des options plus visibles, mais elle ne peut pas à elle seule élargir l’accès aux espaces.

Nous avons préparé un formulaire en ligne pour mieux définir les usages des salles, mais nous ne l’avons pas diffusé. Les résultats d’enquête reposent donc sur les entretiens et les visites, pas sur un questionnaire à l’échelle de l’établissement. Le terrain d’entretien est situé : il aide à comprendre les difficultés et les adaptations au troisième étage du bâtiment D, sans permettre de conclure que les mêmes situations se rencontrent partout sur le campus. Ces constats nous ont donné des critères pour examiner les pistes d’action : leur coût et les modifications qu’elles exigent, mais aussi la possibilité, pour les occupants, d’en bénéficier dans les conditions ordinaires de travail.

<a id="03-etat-de-l-art-et-choix"></a>

## État de l’art et choix de la carte

### Trois manières d’agir face à la chaleur

Notre recherche exploratoire a porté sur trois familles de réponses : la conception du bâtiment, les dispositifs que l’on peut ajouter à un bâtiment existant et l’organisation des usages. La [figure sur les pistes de rafraîchissement](#pistes-rafraichissement) montre les premiers sujets que nous avons examinés : le rayonnement solaire, la ventilation et l’humidité. Elle retrace une étape de la recherche. Elle ne classe pas les causes de surchauffe à l’ENSEA et n’indique pas les paramètres effectivement retenus dans le modèle.

<a id="pistes-rafraichissement"></a>

![Pistes de rafraîchissement examinées lors de la recherche préliminaire : limitation des apports solaires, ventilation naturelle et rôle de l’humidité ou des aménagements extérieurs. Source : support de recherche du groupe.](../facteur%20cl%C3%A9%20de%20la%20surchauffe.png)

**Figure 1.** Pistes de rafraîchissement examinées lors de la recherche préliminaire : limitation des apports solaires, ventilation naturelle et rôle de l’humidité ou des aménagements extérieurs. Source : support de recherche du groupe.

La première famille regroupe les choix d’architecture bioclimatique, c’est-à-dire la manière de concevoir un bâtiment en tenant compte de son climat. L’orientation, la surface des vitrages, les protections contre le soleil et la capacité du bâtiment à emmagasiner puis à restituer de la chaleur influencent le comportement des pièces au fil de la journée. Cette piste permettait de mieux comprendre les différences entre salles. Elle ne se traduisait pas pour autant par une intervention à notre portée sur l’orientation ou l’enveloppe de bâtiments déjà construits.

La deuxième famille concerne les adaptations ciblées : créer de l’ombre, ajouter des protections solaires ou utiliser des brasseurs d’air. Ces dispositifs n’agissent pas de la même façon. Une protection extérieure limite une partie du rayonnement qui atteint le vitrage, alors qu’un ventilateur modifie le mouvement de l’air et peut améliorer le ressenti sans faire baisser la température de la pièce. La ventilation nocturne est une autre piste lorsque l’air extérieur est plus frais et que l’ouverture des locaux est possible. Nous n’avons pas testé ces solutions sur le campus et ne leur attribuons pas de gain chiffré.

La troisième famille concerne la manière d’occuper les lieux. Elle consiste par exemple à déplacer une activité vers une salle moins exposée ou à revoir l’affectation de certains espaces pendant les fortes chaleurs. Elle ne refroidit pas le bâtiment : elle cherche à tirer parti des différences entre ses pièces. Sa mise en œuvre dépend toutefois de la disponibilité des salles, des règles d’accès et du matériel nécessaire à chaque activité.

### Des exemples extérieurs et un regard professionnel

Deux réalisations ont servi de points de comparaison dans notre [recherche préliminaire](#cas-architecturaux) : le bâtiment Lumen et l’école maternelle de Grabels. Le premier, présenté dans la [photographie du bâtiment Lumen](#batiment-lumen), nous a servi de référence à l’échelle d’un bâtiment. Le second nous a permis d’observer une intervention plus localisée : le support de recherche montre des toiles tendues qui créent des zones d’ombre dans une cour. Ces exemples illustrent deux échelles possibles d’intervention. Ils ne constituent pas une comparaison de performances mesurées, et une solution observée dans une cour d’école ne se transpose pas directement à un bureau de l’ENSEA.

<a id="batiment-lumen"></a>

![Bâtiment Lumen, l’une des références architecturales consultées pendant la recherche préliminaire. Photographie : © Vladimir de Mollerat du Jeu.](../%C2%A9-Vladimir-de-Mollerat-du-Jeu-Lumen-23.jpg)

**Figure 2.** Bâtiment Lumen, l’une des références architecturales consultées pendant la recherche préliminaire. Photographie : © Vladimir de Mollerat du Jeu.

Nous avons également contacté des professionnels du confort thermique, de l’architecture et de la rénovation. Dans un [premier retour](#conseil-thermique), l’architecte et ingénieure Salma Husseini nous a invités à considérer ensemble l’exposition solaire, l’isolation, la ventilation et l’occupation des pièces. Elle a évoqué les protections solaires extérieures et la ventilation nocturne, ainsi que deux outils pour explorer le comportement du bâti : Pléiades pour la simulation thermique dynamique et ArchiWIZARD pour visualiser notamment les apports solaires et l’ombrage en trois dimensions. Cette contribution a élargi les pistes étudiées. Ces logiciels n’ont pas servi à produire les estimations de température de l’application.

### Pourquoi une carte interactive ?

Modifier les façades ou déployer des équipements n’entrait pas dans les moyens du projet. En revanche, la comparaison des salles pouvait s’appuyer sur les plans, les informations disponibles sur le bâti et l’expérience des personnes déjà amenées à se déplacer. Nous avons choisi une carte plutôt qu’une simple liste classée parce que le classement ne suffit pas lorsqu’une personne doit effectivement rejoindre une salle : elle doit savoir dans quel bâtiment et à quel étage elle se trouve. À l’inverse, un plan seul ne permet pas de comparer les conditions thermiques estimées ni de savoir quelles pièces correspondent à l’activité recherchée.

Nous avons donc retenu deux fonctions complémentaires. La carte montre où se trouvent les pièces et permet de lire leurs différences thermiques estimées. Le Localisateur réduit la recherche aux options pertinentes selon l’accès et l’usage. À court terme, l’outil peut aider à repérer une salle de repli ; à plus long terme, il peut aider l’école à identifier des espaces dont l’affectation mérite d’être discutée. Il ne remplace ni la vérification terrain ni une décision d’aménagement. Pour passer de cette idée à un outil utilisable, il fallait d’abord savoir quelles salles figuraient sur les plans et quelles informations étaient disponibles pour chacune.

<a id="chapitre-3"></a>

# 3. Données du campus

<a id="04-plans-et-inventaire"></a>

## Plans et inventaire

### Des documents du campus à un inventaire exploitable

Pour passer de l’idée d’une carte à la comparaison des salles, il fallait d’abord savoir où se trouvait chaque local et quelles informations pouvaient lui être associées. Nous sommes partis des [plans transmis par le service du patrimoine et des inventaires des bâtiments A, C et D](#plans-inventaires). Les plans nous ont permis de repérer les étages, les numéros de salle et, lorsqu’elles étaient indiquées, les surfaces. Les inventaires complètent ces informations par des indications d’usage et des caractéristiques utiles au calcul. Les visites et les relevés sur plan ont servi à compléter certains champs, par exemple la hauteur, le vitrage ou les protections solaires, sans que les mêmes informations soient disponibles pour toutes les pièces.

Nous avons rapproché ces sources par bâtiment, niveau et identifiant de salle. Ce travail était nécessaire parce qu’une ligne d’inventaire ne correspond pas toujours à un seul contour sur le plan. Certaines entrées regroupent plusieurs espaces. Inversement, des espaces visibles sur les plans n’ont pas de fiche associée ou servent seulement de repères. Dans ces cas, nous n’avons pas supposé de correspondance à partir de la seule proximité des libellés. La table de correspondance conserve les écarts entre les sources afin qu’ils puissent être vérifiés ou complétés plus tard.

### Distinguer une salle représentée d’une zone calculée

Les plans interactifs couvrent les bâtiments A, C et D, du rez-de-chaussée au troisième étage. Les contours redessinés en SVG servent à reconnaître une salle, à la sélectionner et à lui associer ses données. Ils sont schématiques : une longueur mesurée sur le dessin ne donne pas une dimension réelle. Aux dimensions explicites des documents, il ne faut donc pas substituer une mesure prise sur la carte.

Le rez-de-chaussée du bâtiment A illustre le lien entre représentation et calcul. A01 et A02 ont deux identifiants et deux contours dans l’application. Le [relevé du plan](#geometrie-campus) indique toutefois « pas de mur » à leur séparation. Nous les avons conservées comme deux repères pour la navigation, mais nous leur avons associé une seule **zone thermique**, c’est-à-dire un espace pour lequel le modèle calcule une température d’air commune. Les deux contours affichent donc la même estimation quand le calcul est disponible. À l’inverse, A09 est repérable sur la carte, mais le calcul y est différé ou exclu dans les données sources. Une absence d’estimation ne signifie pas que la salle est fraîche ou chaude : elle indique que l’application ne produit pas de valeur pour cette salle.

### Lire les décomptes sans confondre les périmètres

La première synthèse de l’inventaire comptait 239 entrées pour les trois bâtiments. Ce total portait sur des lignes d’inventaire, y compris des regroupements, et non sur les contours de la carte. Le [tableau de couverture](#couverture-inventaire) porte sur les identifiants de carte recensés dans le fichier de données de l’application et distingue ceux auxquels un jeu d’entrées thermiques est associé. Il ne garantit pas qu’une température soit affichée à un instant donné : il faut encore disposer de la météo nécessaire au calcul. Il ne compte pas non plus les salles recommandables, qui dépendent notamment de l’accès et de l’usage.

<a id="couverture-inventaire"></a>

| Bâtiment | Identifiants de carte dans les données | Identifiants associés à des entrées thermiques | Zones thermiques distinctes avec entrées |
|---|---:|---:|---:|
| A | 53 | 49 | 48 |
| C | 45 | 43 | 43 |
| D | 146 | 135 | 135 |
| **Total** | **244** | **227** | **226** |

**Tableau 1.** Couverture des données thermiques par bâtiment dans la version examinée. Les entrées d’une même zone peuvent être associées à plusieurs identifiants, comme pour A01 et A02. Source : données embarquées dans l’application, révision `3d80130`.

Ce rapprochement indique pour quels espaces nous pouvons préparer un calcul. Il ne suffit pas à juger la qualité des données : derrière chaque valeur se trouvent un relevé, une opération de calcul ou une hypothèse. La section suivante explique comment nous avons distingué ces trois cas.

<a id="05-entrees-et-hypotheses"></a>

## Entrées et hypothèses

### Ce qui vient des documents, ce que nous calculons, ce que nous supposons

Une valeur inscrite dans le fichier de simulation n’est pas nécessairement une mesure. Elle peut venir d’une cote lue sur un plan, d’un calcul effectué à partir de plusieurs cotes ou d’une hypothèse retenue faute d’information locale. Cette distinction permet de savoir ce qu’il faudrait revoir si une nouvelle donnée devenait disponible. Elle évite aussi de considérer deux températures estimées comme également bien renseignées alors que leurs entrées ne le sont pas.

La géométrie d’une zone commence par la surface au sol et la hauteur sous plafond. Quand ces deux valeurs sont disponibles, leur produit donne un volume géométrique. Pour les façades, il faut distinguer la surface vitrée de la partie opaque, car elles ne laissent pas passer la chaleur et le rayonnement de la même façon. Si la surface totale du mur extérieur et la fraction vitrée sont connues sur le même périmètre, la surface du vitrage est estimée en multipliant ces deux valeurs. La surface opaque s’obtient par différence. Lorsque les dimensions du mur ne sont pas connues, une approximation géométrique peut être utilisée si les informations disponibles l’autorisent. Cette valeur reste une estimation, même si le calcul donne plusieurs décimales.

À l’échelle de la façade, l’orientation sert à estimer à quels moments le vitrage reçoit le soleil. Nous la distinguons du sens dans lequel un étage est affiché à l’écran. Nous séparons aussi les protections fixées au bâtiment ou mobiles, telles que les stores et les volets, de l’ombre éventuellement portée par d’autres bâtiments. Une protection non renseignée n’est pas une protection absente, et l’absence d’un masque dans le modèle ne prouve pas l’absence d’ombre sur le site.

### Exemple : une chaîne de données pour A01 et A02

Le [relevé de géométrie](#geometrie-campus) indique 118,17 m² pour A01 et 142,37 m² pour A02, avec une hauteur de 2,60 m annotée sur le plan. Les deux espaces formant une seule zone thermique, nous additionnons leurs surfaces, soit 260,54 m². Le volume approché est le produit de cette surface par la hauteur, soit environ 677,40 m³. Les surfaces et la hauteur sont transcrites ; le volume est calculé. Il ne constitue pas un relevé volumétrique indépendant.

Le modèle a également besoin d’une valeur pour représenter la transmission de chaleur à travers les murs extérieurs opaques. Pour cette zone, le fichier d’entrées utilise un coefficient de 0,47 W/(m²·K), cohérent avec le repère retenu pour les bâtiments A et C dans la [table d’hypothèses](#hypotheses-campus). Ce coefficient indique la chaleur transmise, en watts, par mètre carré de paroi et par degré d’écart de température. Contrairement à la surface au sol, il n’a pas été relevé sur le plan ; contrairement au volume, il ne se déduit pas de la géométrie. C’est une hypothèse, pas une mesure de la performance de ces murs.

### Hypothèses sur le bâti et l’usage des salles

Les échanges avec le service du patrimoine ont aidé à préciser le contexte des bâtiments sans permettre de reconstituer la composition exacte des parois. L’équipe a retenu un contraste entre le bâtiment D et les bâtiments A et C pour la transmission à travers les murs extérieurs opaques. Ce contraste représente une hypothèse de calcul : il ne permet pas de chiffrer un écart réel de performance entre les bâtiments. De même, la classe d’inertie, qui représente la capacité des matériaux à stocker puis restituer de la chaleur, et la part du renouvellement d’air liée aux fuites ne résultent pas de mesures réalisées dans chaque salle.

Dans le scénario de référence, les fenêtres sont considérées fermées. Cela ne signifie pas que les pièces sont étanches : un renouvellement d’air par les fuites est représenté par une hypothèse. Le chauffage, la climatisation et les apports liés aux personnes et à leurs activités ne sont pas simulés. Ces conventions décrivent un scénario commun de comparaison, et non le fonctionnement réel des salles au moment de la consultation. Enfin, lorsque les informations indispensables ne permettent pas de construire les entrées d’une zone, celle-ci peut rester représentée sans être simulée. La température absente n’est pas remplacée par une valeur arbitraire.

Une fois ces entrées distinguées et leurs limites précisées, l’étape suivante consiste à expliquer comment nous sommes passés d’un indicateur initial à un modèle capable de suivre l’évolution de la température intérieure heure par heure.

<a id="chapitre-4"></a>

# 4. Modèle thermique

<a id="06-choix-du-5r1c"></a>

## De l’indicateur initial au modèle 5R1C

### Ce que permettait le premier indicateur

Nous avons d’abord cherché à classer les salles à partir des informations que nous pouvions recueillir : orientation, importance du vitrage, protections solaires, volume ou caractéristiques du bâtiment. Notre [première approche](#historique-indicateur) consistait à attribuer un poids à ces facteurs pour produire un score relatif. Cela permettait de mettre à plat les informations utiles et de discuter de leur importance. Le résultat n’était toutefois pas une température : un poids plus élevé pour le vitrage exprimait un choix de classement, sans dire quelle quantité de chaleur entrait réellement dans la salle ni à quel moment.

Les échanges avec notre enseignant nous ont amenés à chercher un lien plus explicite entre les données et le comportement thermique des pièces. Nous avons examiné des jeux de données externes pour voir s’ils permettaient d’étudier ces écarts. Leur intérêt dépendait de ce qu’ils contenaient réellement : mesures ou simulations, informations à l’échelle de la pièce ou du bâtiment, état connu ou non du chauffage et de la climatisation. Des mesures effectuées dans d’autres bâtiments ne permettent pas, à elles seules, de calibrer un modèle pour l’ENSEA. Nous avons donc choisi une méthode qui s’appuie sur des bilans de chaleur et rend visibles les hypothèses que nous devons faire sur nos propres salles.

### Pourquoi un modèle horaire simplifié ?

Une même température extérieure ne produit pas nécessairement les mêmes conditions à l’intérieur. Une façade vitrée peut recevoir du soleil le matin alors qu’une autre en reçoit plus tard. Deux pièces peuvent aussi réagir différemment après plusieurs heures chaudes, selon la chaleur que leurs parois ont stockée. Une estimation fondée uniquement sur la météo du moment ne rendrait pas compte de cet effet de l’heure de la journée et des conditions précédentes.

Nous avons retenu le modèle horaire simplifié **5R1C**, en prenant l’[EN ISO 13790:2008](#iso-13790) comme référence de calcul. Son nom désigne cinq résistances thermiques et une capacité thermique. Une résistance traduit l’opposition à un échange de chaleur ; son inverse, la conductance, indique à quel point cet échange est facile. La capacité thermique représente la quantité de chaleur qu’une masse peut stocker pour une variation donnée de sa température.

Le modèle ne décrit pas séparément chaque matériau ou chaque paroi. Il représente une zone par trois températures : celle de l’air, celle d’un ensemble de surfaces intérieures et celle d’une masse thermique équivalente. Les cinq branches représentent les échanges de l’air intérieur avec l’air extérieur, ceux par les vitrages, ceux par les parois opaques et deux échanges internes, entre l’air et les surfaces puis entre les surfaces et la masse. La capacité est associée à la masse thermique : sa température évolue d’une heure à l’autre au lieu de suivre instantanément celle de l’extérieur.

### Ce que nous avons adapté à l’ENSEA

L’adaptation porte principalement sur les entrées : identifier les zones, estimer leur géométrie, orienter les vitrages, représenter les protections solaires et choisir des hypothèses pour les propriétés non mesurées. Le 5R1C nous permet de formuler ces choix dans des unités physiques plutôt que sous forme de poids arbitraires. Il ne rend pas les hypothèses exactes et ne constitue pas une attestation de conformité à la norme. Une estimation en degrés Celsius est plus concrète qu’un score, mais le fait de pouvoir l’afficher en degrés ne suffit pas à en établir la précision.

Enfin, le choix du modèle ne change pas la question posée par l’enquête. Le calcul sert à comparer des zones du point de vue de la température estimée. La possibilité d’y travailler dépend également de critères d’accès et d’usage traités par le Localisateur. Nous présentons maintenant le trajet d’une donnée météo jusqu’à cette estimation horaire.

<a id="07-simulation-horaire"></a>

## Simulation horaire

### Partir de la météo et la ramener à chaque façade

L’application récupère des séries horaires auprès d’[Open-Meteo](#open-meteo). Elles fournissent la température de l’air extérieur et des informations sur le rayonnement solaire direct, diffus et global. La température extérieure sert à représenter les échanges de chaleur avec le dehors. Pour le soleil, une valeur météo commune ne suffit pas : une façade tournée vers le soleil ne reçoit pas le même rayonnement direct qu’une façade orientée dans l’autre sens.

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

C’est $T_{air}$ qui est affichée sur la carte, mais c’est $T_{m,1}$ qui est transmise à l’heure suivante. Une zone peut ainsi rester chaude quand la température extérieure baisse, parce que la masse conserve une partie de la chaleur accumulée. L’[annexe de calcul](#5r1c-calcul-horaire) donne les expressions complètes de $K$, $F$ et $T_s$ ainsi que les valeurs des coefficients.

### Exemple chiffré : une heure pour la zone A01/A02

Nous prenons les entrées de la zone commune A01/A02 dans les [données embarquées](#geometrie-campus) : une surface au sol de 260,54 m² issue du relevé des plans, un volume calculé de 677,40 m³ et une surface vitrée estimée d’environ 70,03 m². Le coefficient de transmission du mur opaque (0,47 W/(m²·K)) et le facteur solaire du vitrage (0,57) sont des hypothèses, pas des mesures. Pour illustrer un seul pas de calcul, nous posons une température extérieure de 32 °C, une température de masse de 27 °C en début d’heure et un rayonnement moyen de 300 W/m² sur les vitrages. Ces trois valeurs sont choisies pour l’exemple, et non tirées de mesures ou d’une consultation de la carte. Nous supposons les protections déployées, ce qui donne $f_p=0{,}70$ pour la couche renseignée dans la zone.

L’apport solaire vaut alors $300\times70{,}03\times0{,}57\times0{,}70$, soit **environ 8,38 kW** pendant le pas de calcul. Avec les autres entrées de la zone, les équations donnent une température de masse de **27,78 °C** en fin d’heure, une température représentative des surfaces de **28,16 °C** et une température d’air estimée de **28,21 °C**. Les deux décimales permettent de suivre le calcul, sans exprimer sa précision réelle. Dans l’application, la température de masse initiale n’est pas choisie pour chaque heure comme dans cet exemple : elle provient des heures calculées précédemment.

### Initialiser le modèle et interpréter la valeur affichée

Au moment de la consultation, nous ne mesurons pas la température initiale des parois. L’application rejoue donc les heures précédentes jusqu’au dernier intervalle achevé. Elle demande quatorze jours d’historique à Open-Meteo, ainsi que des données de prévision pour compléter les maxima journaliers nécessaires à la règle des protections. Les heures futures ne sont pas intégrées dans le calcul de la température affichée. Un historique continu d’au moins sept jours est exigé pour lancer le calcul.

Pour vérifier que l’état initial ne détermine pas encore trop fortement le résultat final, le calcul est répété avec des températures initiales de masse décalées de 5 °C en dessous et au-dessus de la valeur de départ. Si l’écart entre les deux températures d’air obtenues à la dernière heure dépasse 0,2 °C, l’estimation n’est pas affichée pour la zone. Ce seuil est un contrôle de sensibilité à l’initialisation, **pas** une marge d’erreur par rapport à la température réelle. De même, la comparaison automatisée avec le solveur hors ligne, à paramètres et apports solaires identiques, vérifie la cohérence du calcul logiciel. Elle ne remplace pas la comparaison avec des températures mesurées à l’ENSEA.

La valeur affichée correspond donc à une **température estimée de l’air intérieur pour une zone, une heure et un scénario donnés**, et non à une mesure instantanée ni à un indicateur du confort ressenti. La fabrication de la carte consiste ensuite à rendre cette estimation lisible et à montrer ce qu’elle permet de comparer, y compris lorsque certaines zones ne sont pas calculables.

<a id="chapitre-5"></a>

# 5. Fabrication de la carte

<a id="08-architecture-web"></a>

## Architecture et spécifications techniques

### Une application qui calcule dans le navigateur

Nous avons conçu Ensea Temperature Heatmap pour que la consultation ne dépende ni d’un compte ni d’un serveur chargé de faire tourner le modèle. Une fois la page chargée, le navigateur possède les contours des salles et les données nécessaires aux zones calculables. Il récupère la météo auprès d’un service externe, exécute la simulation et transforme ses résultats en couleurs et en suggestions. L’hébergement est dit **statique** parce qu’il distribue les fichiers de l’application sans exécuter le calcul thermique pour chaque visite. Cela ne signifie pas que la carte fonctionne hors connexion : les températures à jour dépendent toujours de la disponibilité des séries météo.

Nous avons utilisé **TypeScript** pour le code qui s’exécute dans le navigateur, **React** pour organiser les composants et mettre à jour l’interface, et **CSS** pour présenter la carte, les fiches et les commandes selon la taille de l’écran. Les plans sont dessinés en **SVG**, un format vectoriel qui permet de zoomer et d’associer chaque contour à un identifiant de salle. **Vite** assemble ces éléments dans le site statique. **Python** intervient en amont : les scripts de préparation construisent les fichiers utilisés par le navigateur, et un solveur séparé permet de vérifier le calcul hors ligne. Le navigateur n’appelle pas ce solveur Python.

### Du fichier source aux deux usages de la carte

Le trajet des informations se divise en deux temps. À la préparation du site, les inventaires sous forme de tableaux CSV sont rapprochés des contours et des relevés décrits au chapitre sur les données. Les scripts produisent des fichiers JSON : l’un associe les identifiants de carte aux zones avec leurs paramètres thermiques ou les motifs qui bloquent le calcul, l’autre renseigne notamment les types de salles et leurs statuts d’usage. Ils ne contiennent pas de températures précalculées. Si l’on corrige un inventaire ou un contour, il faut régénérer les données correspondantes ; la construction du site par Vite ne fait pas cette opération à elle seule.

À la consultation, le navigateur combine les paramètres des zones avec les séries [Open-Meteo](#open-meteo) et la position du soleil calculée avec SunCalc. La simulation produit une estimation par zone. La carte l’associe au bon contour et lui donne une couleur. Le Localisateur utilise les mêmes estimations, mais les rapproche aussi du catalogue des salles et des préférences d’usage. Cette séparation permet de conserver sur la carte une pièce utile pour comprendre le bâtiment, même si ce n’est pas un lieu où l’on peut aller travailler.

### Météo, hébergement et fonctions facultatives

Le navigateur vérifie la continuité des heures, la présence des séries et leurs unités avant de lancer le calcul. Il demande une actualisation toutes les quinze minutes lorsque la page reste ouverte. Si la requête échoue, un résultat antérieur peut être conservé tant que moins de deux heures se sont écoulées depuis la fin de l’intervalle estimé. Passé ce délai, les valeurs ne sont plus affichées. Le panneau de météo courante consulté dans l’interface est distinct : une température extérieure instantanée ne peut pas remplacer les séries horaires et le rayonnement nécessaires au modèle. Il n’y a pas de fournisseur météo de secours dans la version étudiée.

La [carte en ligne](https://pablobuilder.github.io/Ensea-Temperature-Heatmap/) est consultable sans compte. Le [dépôt public GitHub](https://github.com/PabloBuilder/Ensea-Temperature-Heatmap) donne accès séparément au code, à la documentation et aux scripts de préparation des données. Le code est publié sous [licence MIT](https://github.com/PabloBuilder/Ensea-Temperature-Heatmap/blob/main/LICENSE), qui autorise notamment sa réutilisation et sa modification sous réserve de conserver les notices prévues. Les plans, le logo et les autres éléments tiers conservent leurs droits respectifs.

Le dépôt contient un [processus de publication sur GitHub Pages](#architecture-web). Avant de produire les fichiers à publier, il vérifie que les données générées sont à jour, lance les tests et construit le site. Les tests de recherche vérifient par exemple que seules les salles admissibles entrent dans le classement, tandis que les tests de simulation couvrent des entrées météo invalides et un cas numérique de référence. Ces vérifications portent sur le comportement du logiciel, pas sur sa capacité à reproduire les températures du campus.

Le site propose aussi des fonctions reliées à **Supabase** : la synchronisation des préférences entre appareils et les déclarations facultatives de présence. Ce sont des fonctions distinctes du cœur de l’application. Les ignorer ou ne pas pouvoir joindre ce service ne supprime ni la carte ni le classement thermique, pourvu que la météo soit disponible. La présence du code et des migrations dans le dépôt ne suffit pas à confirmer que l’authentification, l’envoi de courriels et les compteurs fonctionnent sur un déploiement donné. Nous séparons donc les fonctions prévues par le code de ce qui sera effectivement montré dans la démonstration de la version finale.

Cette architecture décrit ce que fait l’application. La section suivante explique comment nous avons organisé sa construction et le suivi de ses spécifications.

<a id="08-bis-developpement-agentique"></a>

## Méthode de développement agentique

### Donner aux agents un contexte plutôt qu’une consigne isolée

Nous avons utilisé une méthode de développement dite **agentique** : pendant la réalisation, un modèle de langage équipé d’outils peut consulter les fichiers du projet, analyser une tâche, proposer des changements et, lorsque le cadre le permet, les mettre en œuvre ou lancer des vérifications. Ces agents ne font pas partie de l’application livrée : aucun modèle de langage n’intervient dans le calcul des températures, l’affichage de la carte ou le classement des salles.

La méthode repose sur une [documentation de travail structurée](#developpement-agentique), conçue au sein du groupe avec l’aide de modèles de langage. Le point d’entrée `AGENTS.md` renvoie à un index, puis à des fiches thématiques sur le périmètre, la géométrie, le modèle, l’interface ou l’infrastructure. Un agent chargé de la couleur des salles n’a pas besoin de relire toutes les hypothèses thermiques ; un agent chargé de modifier une orientation de façade doit au contraire retrouver les observations, la convention géographique et les tests concernés. Ce découpage sert à orienter la recherche et à conserver les raisons d’un choix au-delà d’une conversation. Le [graphe de l’environnement agentique](#graphe-agentique) illustre cette navigation : on part des consignes et de l’index, puis on suit les fiches jusqu’au code, aux données ou aux tests concernés.

<a id="graphe-agentique"></a>

![Graphe de l’environnement agentique du projet. Les consignes et l’index à gauche orientent vers les fiches de contexte, puis vers le code, les données, les scripts et les vérifications. Le graphe représente l’organisation du travail, pas le fonctionnement de la carte. Source : capture du projet.](../Graphe%20agentique.png)

**Figure 3.** Graphe de l’environnement agentique du projet. Les consignes et l’index à gauche orientent vers les fiches de contexte, puis vers le code, les données, les scripts et les vérifications. Le graphe représente l’organisation du travail, pas le fonctionnement de la carte. Source : capture du projet.

### Passer d’une idée à une spécification vérifiable

La documentation ne se limite pas à lister des fonctionnalités. Elle distingue une décision prise, une proposition, une hypothèse et un comportement effectivement vérifié. Par exemple, « si la météo manque, conserver temporairement la dernière estimation » ne suffit pas pour modifier l’application : il faut préciser à partir de quel instant on mesure l’ancienneté, au bout de combien de temps on cesse d’afficher la valeur et ce qui reste visible quand le calcul n’est plus possible. Une spécification de ce type donne à la fois une règle à implémenter et un moyen de vérifier le résultat.

Pour structurer le dialogue, nous avons utilisé **Pi Agent**, l’environnement qui relie le modèle aux fichiers et aux outils de travail, ainsi que des *skills*, c’est-à-dire des consignes réutilisables pour un type de tâche. Des skills personnalisés ont notamment servi à clarifier une idée par des questions, à formaliser une spécification et à organiser la documentation. Le modèle pouvait aider à identifier les ambiguïtés ou à traduire les choix en tâches de développement. Les arbitrages restaient à la charge de l’équipe, en particulier lorsqu’une décision changeait l’usage de la carte ou le sens scientifique d’un résultat.

### Déléguer sans déléguer la validation

Sur certaines tâches du début du projet, nous avons aussi utilisé plusieurs agents. Un agent principal cadrait le travail, confiait des recherches ou des tâches indépendantes à des sous-agents et rassemblait leurs conclusions. L’intérêt était de faire avancer des travaux séparés sans perdre la vue d’ensemble du projet. Les résultats d’un sous-agent restaient à vérifier : deux agents peuvent reprendre la même hypothèse erronée s’ils se fient à la même fiche sans revenir aux données. Nous n’avons pas mesuré de gain de temps ni de fiabilité attribuable à cette organisation.

Le traitement d’A01 et A02 donne un exemple vérifiable du lien entre une observation, une spécification et le résultat logiciel. Le relevé du plan indique l’absence de mur ; la documentation distingue donc deux contours et une seule zone thermique. Le fichier livré au navigateur associe effectivement les deux identifiants à `A01+A02`. On peut vérifier la décision en revenant au relevé, puis vérifier sa mise en œuvre en lisant les données embarquées. Cet exemple montre comment la méthode rend la décision traçable, sans attribuer chaque étape à un agent précis.

L’intérêt de cette organisation est de pouvoir retrouver pourquoi une règle existe et où elle intervient. Sa limite est qu’une fiche peut vieillir ou rester incomplète. Les documents orientent le travail ; ils ne prouvent ni qu’une fonction est active sur le site publié ni qu’un résultat thermique est juste. La lecture de la carte doit à son tour faire apparaître cette différence entre ce que l’application sait afficher et ce qu’elle ne peut pas établir.

<a id="09-design-et-lecture"></a>

## Design et lecture de la carte

### Garder des repères que l’on peut retrouver sur place

La carte associe les estimations à des plans d’étage. Nous avons conservé les numéros de salle et des repères tels que les halls, les escaliers ou les passerelles pour qu’une pièce repérée à l’écran puisse ensuite être retrouvée dans le bâtiment. L’utilisateur peut choisir un bâtiment, changer d’étage et zoomer sans perdre ces repères. L’orientation du plan à l’écran répond à ce besoin de lecture. Dans le bâtiment C, le plan est tourné pour présenter la passerelle du côté retenu pour la navigation, sans modifier l’orientation géographique utilisée dans le calcul solaire.

La [capture du bâtiment A](#carte-etat-attente) montre cette organisation dans un état où l’estimation n’est pas encore affichée. Les commandes de navigation et de recherche restent visibles, le plan garde ses numéros, et le gris signale l’absence de valeur à cet instant. La capture documente l’interface et cet état d’attente ; elle ne permet pas de comparer les températures de l’étage.

<a id="carte-etat-attente"></a>

![Bâtiment A, niveau 1, pendant l’attente du calcul. Les salles grisées avec une horloge n’affichent pas encore de température. À gauche, les commandes permettent de changer de bâtiment ou de niveau et d’ouvrir la recherche. Source : capture du projet conservée dans le dépôt.](../../docs/images/atlas-apercu.jpg)

**Figure 4.** Bâtiment A, niveau 1, pendant l’attente du calcul. Les salles grisées avec une horloge n’affichent pas encore de température. À gauche, les commandes permettent de changer de bâtiment ou de niveau et d’ouvrir la recherche. Source : capture du projet conservée dans le dépôt.

### Comprendre la couleur sans lui donner un sens qu’elle n’a pas

La couleur situe chaque estimation sur une échelle commune aux salles calculées du campus. À un même instant, il est donc possible de changer de bâtiment ou d’étage sans que l’échelle se recalcule à partir des seules pièces visibles. En revanche, ses bornes suivent les valeurs minimales et maximales disponibles. Une même couleur à deux heures différentes peut correspondre à deux températures différentes. Pour comparer une pièce dans le temps ou comprendre un faible écart, il faut lire la valeur en degrés et l’heure du calcul. L’extrémité fraîche de l’échelle n’est pas un seuil de confort : lors d’un épisode chaud, même la salle estimée la plus fraîche peut rester trop chaude pour un occupant.

La couleur n’est pas le seul niveau d’information. La fiche de la salle indique sa température estimée ou le motif pour lequel elle n’est pas calculée. Un contour est mis en évidence lorsqu’on sélectionne une salle et les autres restent visibles en retrait. La sélection est possible à la souris, au toucher et au clavier. Le mode Expert approfondit la lecture en montrant des paramètres de la salle et des éléments de méthode. Il ne modifie pas les hypothèses du calcul : les modes normal et Expert présentent la même estimation avec des niveaux de détail différents.

La représentation sert ainsi à situer des différences calculées dans un espace connu. Elle ne restitue pas l’ensemble de la chaleur ressentie, qui dépend aussi des conditions de la pièce et de l’activité de ses occupants. Pour passer de la lecture du plan au choix d’une salle, le Localisateur ajoute les critères que la couleur ne peut pas représenter : l’accès et l’usage.

<a id="10-localisateur"></a>

## Localisateur et règles de recommandation

### Filtrer avant de comparer les températures

Le Localisateur prolonge un constat de l’enquête : changer de pièce n’est une solution que si l’on peut y poursuivre son activité. Une personne peut chercher un lieu où travailler seule ou en groupe, avec ou sans poste informatique sur place. Elle choisit ensuite **Frais** ou **Chaud**, selon ce qu’elle recherche. Le Localisateur examine les salles des bâtiments A, C et D représentées par l’application, pas seulement celles de l’étage ouvert à l’écran.

La [règle de recherche](#localisateur-code) applique d’abord les restrictions d’accès documentées et les préférences d’usage. Une pièce dont l’accès n’est pas établi n’est pas recommandée par défaut. Un bureau réservé peut donc rester coloré sur la carte sans apparaître dans les résultats. À l’inverse, une salle ouverte à l’usage recherché mais dépourvue d’estimation ne peut pas être classée par température. Les règles décrivent les usages et les accès connus ; elles ne vérifient ni les emplois du temps, ni les réservations, ni l’ouverture réelle des portes.

### Proposer plusieurs options thermiquement proches

Le Localisateur classe les salles admissibles par température estimée, de la plus fraîche à la plus chaude ou dans l’ordre inverse, selon la préférence choisie. Il retient les salles situées dans une **marge thermique** autour du meilleur résultat admissible, à 0,5 °C par défaut. Par exemple, si la meilleure estimation en mode Frais est de 25,0 °C, une marge de 0,5 °C inclut les salles admissibles jusqu’à 25,5 °C. Cet exemple illustre la règle ; il ne s’agit pas d’un résultat mesuré ou observé dans l’application. La marge sert à élargir le choix, pas à indiquer la précision du modèle.

Dans cet ensemble de salles proches, lorsqu’un compteur est disponible, les résultats dont la surface individuelle est connue peuvent être réordonnés selon le nombre de présences déclarées par mètre carré. À densité déclarée égale, l’ordre thermique est conservé. Sans compteur, le classement reste thermique ; une salle sans surface individuelle conserve sa place dans l’ordre thermique. Les déclarations sont facultatives et expirent à minuit, heure de Paris. Elles ne couvrent que les personnes qui se sont signalées : zéro déclaration ne veut pas dire que la salle est vide.

L’affichage des équipements connus distingue les salles indiquées comme chauffées ou climatisées selon le besoin choisi. Il n’augmente pas la priorité d’une salle dans le classement thermique. Les salles admissibles équipées mais sans estimation peuvent être affichées à part, sans être classées. Un repère d’équipement ne confirme ni que l’équipement fonctionne à ce moment, ni qu’il est intégré à la température affichée. Comme l’inventaire est incomplet, l’absence de repère ne confirme pas non plus l’absence d’équipement.

### Passer de la liste à la salle

Sélectionner un résultat ouvre le bâtiment et le niveau correspondants. La salle proposée est entourée et les autres restent visibles en retrait, pour qu’on puisse la situer par rapport aux circulations et aux pièces voisines. Un retour à la carte permet de reprendre l’exploration. Le Localisateur ne choisit donc pas une salle à la place de l’utilisateur : il réduit un ensemble d’options selon des critères explicites, puis montre où aller vérifier si l’une d’elles convient réellement. Le chapitre suivant mettra ces règles à l’épreuve dans un parcours de démonstration daté, distinct des comparaisons de scénarios thermiques.

<a id="chapitre-6"></a>

# 6. Résultats

<a id="11-demonstration"></a>

## Démonstration de la version finale

### Un cas d’usage : travailler en groupe avec un poste informatique

Pour examiner ce que le Localisateur apporte par rapport à la seule lecture de la carte, nous avons pris le cas d’un groupe qui cherche une salle plus fraîche et a besoin d’un poste informatique sur place. Nous avons exécuté les fonctions de simulation, de filtrage et de classement du code de référence (`3d80130`), puis vérifié que le premier résultat correspondait à une salle du plan renvoyé. Cet essai contrôlé ne passe pas par le site publié : il vérifie la chaîne de calcul et de repérage, pas le parcours visuel dans le navigateur, ni les services facultatifs liés à un compte.

Nous avons utilisé une série météo **synthétique**, datée du 1ᵉʳ juillet 2025 à 16 h, heure locale, pour fixer le moment de la simulation et conserver des conditions reproductibles. Chaque journée de la série suit le même cycle extérieur, de 20 à 34 °C, avec un maximum à 16 h. Le rayonnement suit un profil de jour simplifié. Ces valeurs ne décrivent pas la météo effectivement observée ce jour-là. Le scénario thermique reste passif, et l’essai ne tient compte ni de déclarations de présence ni d’équipements actifs.

### Ce que le critère informatique change

Nous avons comparé deux recherches à température et heure de simulation identiques : d’abord le travail en groupe sans exigence de poste, puis le même besoin avec un poste informatique. Les deux utilisent la préférence **Frais** et une marge de 0,5 °C autour de la meilleure estimation admissible. Le [tableau de démonstration](#demonstration-localisateur) distingue les salles filtrées sur l’usage et l’accès, avant marge, et la suggestion conservée après application de la marge.

<a id="demonstration-localisateur"></a>

| Besoin déclaré | Salles admissibles avec une estimation, avant marge | Salle proposée dans la marge | Estimation | Localisation |
|---|---:|---|---:|---|
| Travail en groupe, poste non exigé | 9 | D374 | 31,6 °C | Bâtiment D, niveau 3 |
| Travail en groupe, poste exigé | 3 | D374 | 31,6 °C | Bâtiment D, niveau 3 |

**Tableau 2.** Essai contrôlé du Localisateur dans la version `3d80130`. Heure simulée : 1ᵉʳ juillet 2025, 16 h à Paris. Météo synthétique, marge de 0,5 °C, sans données de présence.

Dans cet essai, le critère informatique réduit les options admissibles sans changer la salle proposée : D374 figure déjà parmi les salles de travail en groupe admissibles et le catalogue la classe comme salle informatique. Le classement renvoie le troisième étage du bâtiment D et le plan contient bien le contour D374. L’interface est conçue pour ouvrir ce niveau et mettre ce contour en évidence quand on sélectionne le résultat. Cette dernière étape reste à illustrer par une capture de l’application avec les filtres visibles.

Le résultat illustre aussi une limite utile pour la lecture : **la meilleure option dans une recherche « Frais » n’est pas nécessairement fraîche**. Ici, 31,6 °C est la plus basse estimation parmi les salles qui répondent aux critères dans le scénario de test. Cela ne garantit ni un confort satisfaisant ni une place libre. La section suivante traite une autre question : la stabilité des écarts simulés lorsque les épisodes météo et les hypothèses du modèle changent.

<a id="12-comparaisons-simulees"></a>

## Comparaisons simulées

### Tester la sensibilité du classement, pas vérifier les températures

Lors d’une étape antérieure du projet, nous avons utilisé le solveur Python hors ligne pour explorer une question différente de celle du Localisateur : une pièce relativement fraîche dans un scénario le reste-t-elle si l’on change certaines hypothèses du modèle ? Les [tableaux d’épisodes](#comparaison-episodes) correspondent à un état des données et du calcul conservé à la révision `26f580b`. Nous les présentons comme une analyse historique. Ils n’ont pas été régénérés avec la version de référence de l’application et ne donnent pas son classement actuel.

Le script a retenu, entre juin et septembre 2025, les journées dont le maximum de température extérieure atteignait 30 °C dans les données d’archive Open-Meteo. Les journées consécutives formaient un même épisode. Pour chacun des sept épisodes obtenus, deux heures ont été étudiées : 15 h et 18 h, heure locale, le jour où la température extérieure maximale de l’épisode était la plus élevée. L’épisode du 30 juin au 2 juillet, par exemple, a été analysé le 1ᵉʳ juillet, dont le maximum extérieur dans l’archive était de 37,0 °C. Cette valeur est une entrée météo, pas une mesure de température intérieure.

À chacun des 14 instants, le solveur a exécuté un scénario de référence et neuf variantes, soit 140 combinaisons heure-scénario. Les variantes modifiaient l’hypothèse sur les murs extérieurs, le renouvellement d’air par les fuites, l’inertie, la part du rayonnement traversant le vitrage ou l’effet des volets. La comparaison était menée **par étage**, sur les zones pour lesquelles une valeur était disponible dans tous les scénarios à l’instant considéré. Le « groupe frais » correspondait au quart des valeurs les plus basses avec inclusion des valeurs proches, jusqu’à 0,2 °C au-dessus du seuil du quart inférieur. Le script ne départageait pas un étage s’il comptait moins de trois zones comparables ou si l’écart entre ses températures extrêmes ne dépassait pas 0,2 °C.

### Des résultats stables pour certaines pièces seulement

Dans les 244 lignes de synthèse par identifiant de carte, 27 figuraient dans le groupe frais de leur étage à chacune des 140 combinaisons, 109 avaient au moins une comparaison exploitable sans satisfaire ce critère et 108 n’avaient aucune comparaison exploitable selon la méthode. Cette dernière catégorie mêle notamment des paramètres manquants et des étages ne pouvant pas être départagés ; elle ne signifie pas que les salles concernées étaient plus chaudes. Le [tableau d’exemples](#exemples-comparaisons) montre trois situations distinctes.

<a id="exemples-comparaisons"></a>

| Identifiant | Cas dans le groupe frais de l’étage | Cas comparables | Lecture du résultat historique |
|---|---:|---:|---|
| A102 | 140 | 140 | Appartenance au groupe frais dans tous les cas testés |
| A104 | 54 | 140 | Appartenance variable selon l’heure ou les paramètres |
| A01 | 0 | 0 | Pas de classement interprétable dans cette analyse : données directionnelles de la zone commune non résolues dans cet état du projet |

**Tableau 3.** Exemples tirés de la synthèse historique des comparaisons par étage, pour les épisodes de juin à août 2025. Les 140 cas correspondent à 14 instants et 10 scénarios. Source : tableaux hors ligne conservés à la révision `26f580b`.

Le cas d’A104 montre comment lire cette sensibilité : la synthèse relève des passages hors du groupe frais par rapport au scénario de référence lors de variantes avec fuites plus fortes, inertie plus légère, vitrage transmettant davantage de rayonnement ou volets moins efficaces. Cela désigne les hypothèses pour lesquelles l’appartenance au groupe change dans les cas testés. Cela ne permet pas de dire laquelle décrit le mieux la salle réelle, ni d’isoler l’effet d’un dispositif installé à l’ENSEA.

### Pourquoi ces résultats ne sont pas ceux du Localisateur

Cette analyse classe des zones à l’échelle de leur étage et ne reprend pas les filtres d’accès et d’usage du Localisateur. Un résultat stable dans le tableau n’est donc pas une recommandation pour un occupant. Réciproquement, le tableau historique ne place jamais D374 dans le groupe frais de son étage, alors que le test contrôlé de la version actuelle la propose pour un groupe ayant besoin d’un poste informatique. Les deux résultats ne se contredisent pas : ils ne comparent ni les mêmes ensembles de salles, ni les mêmes données météo, ni le même état du calcul.

La stabilité observée dans certaines simulations indique des zones intéressantes à examiner. La variabilité du classement et les valeurs manquantes indiquent au contraire où une recommandation demande davantage de prudence ou de meilleures entrées. Dans les deux cas, l’analyse reste une comparaison entre sorties d’un modèle. Pour savoir si l’ordre thermique se retrouve dans les locaux, il faudrait mesurer plusieurs salles dans des conditions comparables. C’est l’objet du protocole présenté au chapitre suivant.

<a id="chapitre-7"></a>

# 7. Vérification sur le terrain

<a id="13-dispositif-arduino"></a>

## Dispositif Arduino/TMP36 et essais documentés

### Un montage pour enregistrer la température de l’air

Pour préparer la vérification sur le terrain, nous avons conçu un dispositif simple à transporter : un capteur analogique TMP36, une carte Arduino Uno et un ordinateur relié en USB. Le capteur fournit une tension qui dépend de la température. L’Arduino lit cette tension sur son entrée analogique A0, puis transmet à l’ordinateur la tension et la température calculée. Le montage est indépendant de la carte interactive : il n’alimente ni la simulation horaire ni le Localisateur.

Le programme a été préparé dans Visual Studio Code avec l’extension PlatformIO. Le fichier `platformio.ini` porte la configuration du projet et le programme est placé dans `src/main.cpp`. L’[annexe d’acquisition](#acquisition-tmp36) présente le montage, l’arborescence et le code utilisé. La liaison série fonctionne à 9 600 bauds et le programme imprime environ une ligne par seconde. Chaque ligne affiche une tension et sa conversion en température. Le code montré ne fournit ni horodatage ni identifiant de salle : la personne qui réalise la campagne devra associer ces informations aux relevés.

### De la lecture numérique à l’estimation de température

Le convertisseur analogique-numérique de l’Arduino Uno fournit une lecture comprise entre 0 et 1 023. Le programme convertit cette lecture en tension en utilisant une référence nominale de 5 V, puis applique la relation du TMP36 : il retranche 0,50 V et divise par 0,010 V/°C. Dans cette configuration, un pas du convertisseur correspond à environ 4,9 mV, soit **0,49 °C** après conversion. Ce pas indique l’écart entre deux niveaux de lecture du programme ; ce n’est ni la précision du capteur ni une marge d’erreur établie pour le montage. La tension de référence réelle et les conditions du relevé peuvent affecter la valeur obtenue. Afficher deux décimales ne rend donc pas la mesure précise au centième de degré.

### Ce que montre le moniteur série

La [capture du moniteur série](#dispositif-serie) comporte notamment les valeurs de 21,85 °C et de 22,34 °C. Leur écart est voisin d’un pas du convertisseur ; la tension affichée reste arrondie à 0,72 V dans les deux cas. Cette trace montre que le programme produit des lignes lisibles dans le moniteur série. Elle n’est pas accompagnée d’une salle, d’un horaire ni de conditions de mesure permettant une comparaison avec la carte. Elle ne prouve pas l’exactitude des valeurs et ne montre pas que deux salles ont été comparées.

<a id="dispositif-serie"></a>

![Moniteur série PlatformIO affichant la tension lue et la température convertie par le programme. Extrait d’acquisition sans référence de salle ni horodatage dans la trace. Source : capture du projet.](../relev%C3%A9%20de%20temp%C3%A9rature%20.png)

**Figure 5.** Moniteur série PlatformIO affichant la tension lue et la température convertie par le programme. Extrait d’acquisition sans référence de salle ni horodatage dans la trace. Source : capture du projet.

Faute de temps, nous n’avons pas réalisé de campagne comparative en période chaude. Le dispositif documente donc une méthode d’acquisition ; le protocole suivant indique comment l’utiliser pour vérifier le classement sur le terrain.

<a id="14-protocole-comparatif"></a>

## Protocole de comparaison du classement

### Ce que la campagne chercherait à vérifier

La question n’est pas de savoir si chaque valeur affichée correspond exactement au thermomètre. Elle est d’abord de savoir si, pour une même heure et dans des conditions comparables, une salle que la carte estime plus fraîche qu’une autre est effectivement plus fraîche au point de mesure. Le test porte donc sur le sens des écarts de température d’air entre salles. Il ne valide ni le confort ressenti, ni une recommandation du Localisateur qui dépend aussi des accès et des usages, ni la méthode 5R1C dans toutes ses applications.

La première version du projet proposait de comparer une salle exposée comme A307 avec la zone A01/A02. Ce sont des points de départ, pas des salles déjà mesurées. A01 et A02 comptent comme une seule zone dans la simulation : deux capteurs placés de part et d’autre pourraient renseigner la variation à l’intérieur de cet espace, mais pas fournir deux vérifications indépendantes du classement. A307 n’est pas recommandée par le Localisateur ; elle ne pourrait être incluse dans l’expérience qu’avec l’accord de l’école. Avant la campagne, il faudra retenir plusieurs zones accessibles pour la mesure, présentant des orientations ou des expositions différentes, et inclure au moins une paire pour laquelle le modèle annonce un écart assez net pour pouvoir être distingué de l’incertitude du dispositif.

### Préparer et réaliser des mesures comparables

L’expérience est à programmer pendant un épisode chaud, à des heures où la simulation fournit une valeur et où l’accès aux locaux peut être organisé. Chaque relevé doit être associé à la version des données, au bâtiment, à l’identifiant de salle, à l’heure locale et à l’intervalle correspondant dans la carte. Pour comparer le scénario passif à la situation observée, relever l’état des fenêtres, des portes et des protections solaires, noter la présence de personnes et d’équipements, et vérifier si le chauffage ou la climatisation est en service. Les créneaux les plus proches du scénario modélisé sont ceux où les ouvrants sont fermés, où les équipements thermiques sont arrêtés et où les apports liés à l’activité sont faibles. Si ces conditions ne peuvent pas être réunies, il faut consigner l’écart plutôt que traiter la mesure comme un test direct du scénario passif. Les consignes d’accès et de sécurité de l’école restent prioritaires.

Le relevé doit viser la température de l’air, pas celle d’une surface chauffée. Placer les capteurs à une hauteur et à une position comparables dans les pièces, hors du soleil direct, à distance des vitrages, des parois et des sources de chaleur ou de courant d’air. Après la pose ou un déplacement, laisser la lecture se stabiliser avant de retenir un intervalle. Conserver les lignes brutes, les horaires de début et de fin et les observations sur les conditions. Il vaut mieux comparer des valeurs résumées sur une fenêtre commune, idéalement l’heure simulée, que comparer une lecture instantanée à une valeur représentative de toute une heure. Si la fenêtre mesurée est plus courte, il faut l’indiquer.

La mesure simultanée est préférable : avec plusieurs montages, placer d’abord les capteurs côte à côte, vérifier leur écart, puis les répartir dans les salles pour des relevés synchronisés. Si un seul capteur est disponible, un passage A–B–A est possible : mesurer une salle de référence, mesurer la seconde puis revenir à la première. Ce retour aide à repérer une dérive pendant le déplacement, sans rendre les mesures simultanées. Si la salle de référence ou les conditions extérieures ont nettement évolué, ne pas utiliser la séquence pour départager les deux salles. Répéter les comparaisons à plusieurs heures ou sur plusieurs journées chaudes évite de conclure à partir d’un seul passage.

### Comparer les écarts et signaler les cas indécis

Pour chaque paire et chaque fenêtre retenue, calculer l’écart mesuré entre les salles dans le même ordre que l’écart estimé. Si la différence est suffisamment nette et de même signe, le classement concorde sur ce cas. Si les signes sont opposés et que les écarts sont assez nets, il y a désaccord. Si l’un des écarts est trop faible pour être interprété ou si les conditions diffèrent trop, noter le cas comme **indécis ou non comparable**. Le seuil de décision doit être fixé avant l’interprétation en tenant compte des écarts observés entre capteurs, de leur stabilité et de la quantification du montage. La marge de 0,5 °C du Localisateur n’est pas un seuil de validation expérimentale.

Le bilan doit présenter le nombre de concordances, de désaccords et de cas indécis, avec leurs conditions de mesure, sans écarter après coup les cas défavorables. Même en cas de concordance répétée, la conclusion resterait limitée aux zones, aux heures et aux conditions étudiées. Comme cette campagne n’a pas été réalisée, le rapport ne tire aucune conclusion de terrain sur le classement. Cette absence de vérification est l’une des limites à prendre en compte avant d’utiliser la carte pour orienter une décision importante sur l’affectation des salles.

<a id="chapitre-8"></a>

# 8. Discussion

<a id="15-limites-et-ameliorations"></a>

## Limites et améliorations

### Ce que la carte permet de décider aujourd’hui

La carte peut servir de premier repère lorsqu’on cherche où travailler pendant une période chaude. Elle met en relation une estimation thermique, un lieu et des conditions d’accès documentées. Elle ne permet pas de confirmer que la salle est libre, qu’elle sera confortable ou que la température indiquée correspond à celle que l’on y mesurerait. Pour un choix ponctuel, elle aide à réduire la recherche avant de vérifier sur place. Pour déplacer durablement une activité ou décider d’un aménagement, elle sert surtout à identifier des situations qui méritent une étude plus poussée.

Il faut également distinguer une salle non calculée d’une salle à écarter. La première peut se trouver en gris parce qu’une caractéristique manque ou que la météo est indisponible. Elle peut être intéressante, mais la carte ne permet pas de la classer. Une salle calculée peut au contraire être écartée du Localisateur parce qu’elle n’est pas accessible pour l’usage recherché. Confondre ces deux situations reviendrait soit à masquer une lacune de nos données, soit à suggérer un déplacement que l’occupant ne peut pas faire.

### Les incertitudes qui peuvent changer le classement

Le modèle applique une méthode commune, mais les zones ne sont pas toutes documentées de la même façon. Certaines dimensions proviennent de plans, tandis que des surfaces vitrées, des propriétés de parois et des taux de renouvellement d’air sont estimés ou supposés. Le modèle représente aussi un scénario passif qui ne prend pas en compte le fonctionnement réel des équipements, les apports liés aux activités ou toutes les particularités des échanges entre locaux. Une pièce très occupée ou une pièce climatisée peut donc se comporter autrement que dans la simulation. Les exclusions de calcul évitent de donner une valeur là où des entrées indispensables manquent ; elles n’éliminent pas l’incertitude là où une valeur est affichée.

L’analyse historique a montré que l’appartenance au groupe des pièces les plus fraîches pouvait changer selon les paramètres retenus. Le nombre de scénarios dans lesquels une salle figure dans ce groupe n’est pas une probabilité qu’elle soit fraîche en réalité. La marge de 0,5 °C du Localisateur n’est pas non plus un intervalle d’incertitude. Elle permet de retenir plusieurs options proches au lieu de privilégier automatiquement le premier résultat. Tant que les écarts n’ont pas été comparés à des mesures, un faible écart simulé constitue une raison d’examiner plusieurs salles, pas une preuve que leur ordre est correct.

### Priorités pour une suite du projet

La première priorité est de mener la campagne comparative préparée pour les fortes chaleurs. Nous commencerions par un petit ensemble de salles bien identifiées, avec des relevés simultanés si possible. L’intérêt est de savoir si les rangs concordent dans des situations précises et, lorsqu’ils divergent, de disposer de conditions suffisamment documentées pour chercher une cause. Comparer les relevés à une version fixée du calcul avant de modifier les paramètres évite de confondre une première évaluation avec un réglage sur les mêmes données.

La deuxième priorité est d’améliorer les entrées en fonction des écarts observés et des lacunes déjà repérées : géométrie des façades, vitrage, protections et état des équipements pour les zones où ces informations sont incertaines. Des échanges avec le service du patrimoine peuvent permettre de remplacer des valeurs supposées par des caractéristiques documentées. En parallèle, refaire l’analyse de sensibilité sur la version de référence montrerait quelles conclusions résistent aux variantes actuelles. Étendre la couverture est utile, mais attribuer des températures à davantage de salles sans améliorer la qualité de leurs données rendrait la carte plus complète visuellement, pas nécessairement plus fiable.

Enfin, l’utilité pratique de l’outil doit être évaluée séparément de la qualité du calcul. Un essai avec des occupants permettrait de vérifier s’ils comprennent le caractère estimé des valeurs, trouvent le bon étage et peuvent effectivement utiliser les salles proposées. Les services de l’école pourraient alors examiner la mise à jour des accès et les conditions d’un éventuel usage collectif de la carte. Cette suite relève autant de l’organisation des espaces que des performances du logiciel ; elle ne suppose ni réservation automatique ni suivi réel de l’occupation.

<a id="16-portee-sociale-et-artistique"></a>

## Portée sociale, artistique et anthropologique

### Relire le déplacement de la question

Au début du projet, nous aurions pu comprendre « rendre les fortes chaleurs plus supportables » comme une demande de refroidissement. Nous avons choisi de ne pas confondre l’objectif avec ce premier moyen d’action. Les entretiens ont ensuite donné du poids à une autre manière de poser la question : quand une personne change de salle pour continuer à travailler, elle ne modifie pas la température de la salle qu’elle quitte. Elle agit sur les conditions dans lesquelles elle exerce son activité. Cette possibilité dépend pourtant des espaces disponibles et de la liberté qu’elle a de se déplacer.

Avec le recul, le [*Traité de l’efficacité* de François Jullien](#jullien-efficacite) offre une manière de lire ce choix. Au lieu d’imposer directement un résultat à la situation, il s’agit de repérer ce que la situation rend déjà possible. Dans notre projet, cela revient à examiner les écarts entre pièces et les possibilités de déplacement avant de supposer qu’il faut transformer le bâtiment. Ce rapprochement a été fait après coup : il éclaire le raisonnement, mais ne constitue pas le cadre théorique à partir duquel nous avons conduit les entretiens. Il ne conduit pas non plus à opposer la carte aux travaux. Si aucune salle adaptée ne reste utilisable pendant un épisode chaud, l’organisation des usages ne suffit pas.

### Habiter les mêmes bâtiments sans avoir les mêmes possibilités

Nos entretiens apportent un point de vue situé sur la chaleur. Derrière une appréciation comme « il fait trop chaud pour travailler », il y a une pièce, un moment et une activité. Un bureau peut être difficile à quitter quand le travail dépend d’un poste ou de documents qui s’y trouvent. Un local plus frais peut être réservé, trop petit ou déjà occupé. Ces exemples aident à comprendre pourquoi une température estimée ne décrit pas à elle seule une situation de travail. Ils n’impliquent pas que tous les profils de l’ENSEA ont été rencontrés ni que nous connaissons la fréquence de chaque difficulté à l’échelle de l’école.

La lecture sociotechnique proposée par [Bruno Latour](#latour-sciences) aide à comprendre pourquoi nous avons traité ensemble des éléments que l’on pourrait séparer : des vitrages, des protections solaires, des activités, des règles d’accès et des personnes qui doivent trouver un lieu où travailler. Le modèle thermique ne simule pas ces relations sociales. C’est la conception de l’application qui met en regard deux informations différentes : le comportement thermique estimé d’une pièce et les usages possibles de cette pièce. La distinction entre une salle affichée et une salle recommandable traduit cette articulation dans l’interface. Elle évite par exemple qu’un bureau réservé apparaisse comme une solution de repli au seul motif qu’il est mieux classé thermiquement.

Ce choix a aussi une portée collective. Ouvrir la consultation sans compte limite un obstacle à l’usage, mais n’égalise ni le droit d’accès aux salles ni la possibilité de quitter un poste de travail. Les personnes qui déclarent leur présence ne représentent pas non plus l’ensemble des occupants. À court terme, la carte peut aider à mieux repérer des possibilités déjà permises par l’organisation. À plus long terme, une discussion avec les occupants et l’établissement peut examiner si des salles pourraient être mises à disposition lors de fortes chaleurs, et pour quels usages. La température est un élément de cet arbitrage, au même titre que la capacité d’accueil, le matériel ou les contraintes pédagogiques. Des aménagements physiques peuvent aussi être nécessaires, mais la carte ne mesure pas l’effet qu’auraient des travaux ou une intervention sur les espaces extérieurs.

### Ouvrir le projet pour que d’autres puissent le discuter et le reprendre

Nous avons choisi de rendre le [code public sur GitHub](https://github.com/PabloBuilder/Ensea-Temperature-Heatmap), sous licence MIT, en plus de donner accès à la carte sans compte. Les deux ouvertures ne répondent pas au même besoin. L’accès à la carte permet de chercher une salle sans s’inscrire. L’accès au code et à la documentation permet à une autre équipe de comprendre d’où vient une valeur, d’examiner les hypothèses, de corriger un traitement ou d’adapter l’outil. Le protocole de mesure décrit dans ce rapport donne, de son côté, un point de départ pour confronter le classement au terrain.

Cette possibilité de reprise correspond à notre démarche : proposer un outil dont les choix peuvent être discutés plutôt qu’un classement à accepter tel quel. Mais publier le code ne résout pas la question de l’accès aux pièces ni celle du partage des espaces. Reprendre le projet dans un autre établissement demanderait aussi de recueillir ses propres données, de connaître ses usages et d’y vérifier les estimations. Ce qui est réutilisable, c’est la méthode et le logiciel, pas un classement des salles indépendant du lieu.

### Ce que la représentation rend visible et ce qu’elle laisse de côté

Nous n’avons pas conçu d’œuvre ni fixé d’intention artistique particulière pour la carte. Sa dimension visuelle tient à un choix de représentation : faire apparaître sur les plans un phénomène qui varie dans l’espace et dans le temps, mais que l’on saisit d’ordinaire depuis une seule pièce. En associant une couleur à chaque estimation, la carte rend des écarts visibles d’un coup d’œil. Cette simplification a un coût : elle donne la même apparence à des pièces dont les conditions de travail, l’accès ou la sensation de chaleur peuvent être très différents. Une couleur peut aussi paraître rassurante alors qu’elle indique seulement une position relative sur l’échelle du campus.

La légende, l’heure et la distinction entre valeur estimée et absence de valeur font donc partie du sens de la carte. Le modèle fournit une manière de comparer des lieux ; les témoignages en fournissent une autre, centrée sur la façon de les occuper. Les faire dialoguer ne consiste pas à remplacer l’un par l’autre. C’est reconnaître qu’une carte peut rendre des écarts discutables en commun sans résumer, à elle seule, ce que les personnes vivent dans le bâtiment.

<a id="chapitre-9"></a>

# 9. Conclusion

<a id="17-bilan-et-suite"></a>

## Bilan et suite du projet

Au début du projet, nous nous demandions comment rendre les fortes chaleurs plus supportables à l’ENSEA. Les entretiens nous ont aidés à comprendre qu’une partie du problème se joue dans la manière dont on peut utiliser les lieux. Une personne peut chercher à quitter une salle trop chaude, mais encore faut-il qu’elle trouve un autre espace accessible et compatible avec son activité. Nous avons choisi d’agir sur cette possibilité de déplacement plutôt que de proposer d’emblée de modifier le bâtiment.

Avec **Ensea Temperature Heatmap**, nous avons réuni les plans, les inventaires et la simulation horaire au sein d’une carte des bâtiments A, C et D. Le Localisateur rapproche les températures estimées des contraintes d’accès et d’usage. L’essai contrôlé montre que l’exigence d’un poste informatique change les salles admissibles, même lorsque la première suggestion ne change pas. Les comparaisons historiques montrent aussi que des classements obtenus en simulation peuvent varier avec les hypothèses. Le projet fournit ainsi un moyen de repérer des options et de discuter de leur pertinence ; il ne montre pas que l’on a déjà amélioré les conditions de travail à l’école.

La prochaine étape est de réaliser le protocole comparatif préparé avec l’Arduino et le TMP36 pendant un épisode chaud. Comparer plusieurs zones aux mêmes heures permettrait d’évaluer si l’ordre estimé se retrouve dans les relevés. Un essai avec les occupants permettrait ensuite de vérifier une autre chose : si les salles repérées constituent réellement des solutions de repli. La carte ne remplace ni ces vérifications ni d’éventuels aménagements. Elle ouvre une voie complémentaire : mieux connaître les différences entre les salles pour pouvoir discuter, avec les personnes qui les utilisent, de ce qui peut changer dans leur usage.

<a id="references"></a>

# Bibliographie

## Documents du projet

- <a id="enquete-ensea"></a> Équipe du projet Ensea Temperature Heatmap, *Enquête au sein de l’ENSEA*, support interne non daté, [diapositive 7](../Info%20rendu/Slide7.jpg), [diapositive 8](../Info%20rendu/Slide8.jpg), [diapositive 9](../Info%20rendu/Slide9.jpg) et [diapositive 10](../Info%20rendu/Slide10.jpg). Présentation du terrain et synthèse des retours, sans transcription des entretiens.
- <a id="cas-architecturaux"></a> Équipe du projet Ensea Temperature Heatmap, *Solutions déjà existantes*, support interne non daté, [diapositive 6](../Info%20rendu/Slide6.jpg). Repérage initial du bâtiment Lumen et de l’école maternelle de Grabels.
- <a id="conseil-thermique"></a> Équipe du projet Ensea Temperature Heatmap, *Un premier retour*, support interne non daté, [diapositive 14](../Info%20rendu/Slide14.jpg). Synthèse de l’échange avec Salma Husseini.

- <a id="plans-inventaires"></a> Service du patrimoine de l’ENSEA, [*Plans ENSEA*](../../Plans%20ENSEA.pdf), document de travail non daté ; équipe du projet, inventaires des [bâtiments A](../../agregaded%20data/bat%20A%20tab.csv), [C](../../agregaded%20data/Batiment_C_44_salles.csv) et [D](../../agregaded%20data/bat%20D%20tab.csv), et [table de correspondance avec la carte](../../agregaded%20data/correspondance-salles-carte.csv).
- <a id="geometrie-campus"></a> Équipe du projet Ensea Temperature Heatmap, [relevés transcrits des plans](../../agregaded%20data/releves-geometrie-plans.csv), [table de géométrie par salle](../../agregaded%20data/geometrie-par-salle.csv) et [données thermiques embarquées](../../src/data/thermal-zones.json), révision `3d80130`.
- <a id="hypotheses-campus"></a> Équipe du projet Ensea Temperature Heatmap, [table des hypothèses thermiques](../../agregaded%20data/hypotheses-thermiques.csv), révision `3d80130`. Les repères et variantes ne sont pas des mesures sur le campus.

- <a id="historique-indicateur"></a> Équipe du projet Ensea Temperature Heatmap, [*Rendu de projet*, première version](../V1%20rendu.md), section 3.3, et [récit interne du projet](../Info%20rendu/storytelling.md), étapes 3 et 4. Sources historiques sur l’indicateur initial et les échanges pédagogiques.
- <a id="simulation-5r1c"></a> Équipe du projet Ensea Temperature Heatmap, [simulation horaire TypeScript](../../src/thermal-simulation.ts) et [tests associés](../../src/thermal-simulation.test.ts), révision `3d80130`.

- <a id="architecture-web"></a> Équipe du projet Ensea Temperature Heatmap, [documentation du dépôt](../../README.md), [workflow de publication GitHub Pages](../../.github/workflows/pages.yml) et [gestion des requêtes de simulation](../../src/use-thermal-simulation.ts).
- <a id="developpement-agentique"></a> Équipe du projet Ensea Temperature Heatmap, [*Notre approche de développement agentique*](../../.agents/context/agentic-development.md), fiche interne ; [point d’entrée pour les agents](../../AGENTS.md) et [index du contexte](../../.agents/context/index.md).
- <a id="localisateur-code"></a> Équipe du projet Ensea Temperature Heatmap, [classement des salles](../../src/campus-finder.ts), [règles d’accès et d’usage](../../src/room-usage.ts) et [migration pour les déclarations de présence](../../supabase/migrations/20260103000000_room_presence.sql), révision `3d80130`.

- <a id="comparaison-episodes"></a> Équipe du projet Ensea Temperature Heatmap, [script de comparaison hors ligne](../../scripts/compare-5r1c-episodes.py), [synthèse par identifiant de carte](../../agregaded%20data/comparaison-episodes-salles.csv) et [détail par heure et variante](../../agregaded%20data/comparaison-episodes-detail.csv). Tableaux historiques déposés à la révision `26f580b`, épisodes de l’été 2025.

- <a id="acquisition-arduino"></a> Équipe du projet Ensea Temperature Heatmap, [*Protocole de mesure et de validation de l’indicateur thermique par capteur TMP36*](../Protocole%20capteur%20temp%C3%A9rture.md), document interne non daté, et [code d’acquisition](../Info%20rendu/code.c). Documents de préparation, sans relevé comparatif de terrain.

## Références techniques externes

- <a id="iso-13790"></a> Comité européen de normalisation, *EN ISO 13790:2008. Performance énergétique des bâtiments. Calcul des besoins d’énergie pour le chauffage et le refroidissement des locaux*, 2008. Référence de la méthode horaire simplifiée ; [projet final ISO/FDIS accessible en ligne](https://www.sysecol2.ethz.ch/OptiControl/LiteratureOC/ISO_07_FDIS_13790_ApprovalDraft.pdf), distinct de l’édition normative publiée.
- <a id="open-meteo"></a> Open-Meteo, [*Weather Forecast API*](https://open-meteo.com/en/docs), documentation des séries météorologiques horaires.

## Références philosophiques et sociales

- <a id="jullien-efficacite"></a> Jullien, François, *Traité de l’efficacité*, Grasset, 1996. Référence mobilisée dans la discussion pour relire après coup le choix d’agir à partir des possibilités existantes.
- <a id="latour-sciences"></a> Latour, Bruno, *Petites leçons de sociologie des sciences*, La Découverte, 1993. Référence mobilisée dans la discussion pour rapprocher les conditions matérielles et les usages.

<a id="annexes"></a>

# Annexes

<a id="5r1c-calcul-horaire"></a>

## Calcul horaire du modèle 5R1C

Cette annexe détaille le scénario passif implémenté dans la [simulation de l’application](#simulation-5r1c). Les conductances sont exprimées en W/K, la capacité thermique en J/K, le volume en m³ et les surfaces en m². Les températures utilisées dans le bilan sont en °C ; leurs écarts ont la même valeur numérique en K.

### Paramètres et échanges

On note $A_f$ la surface au sol, $V$ le volume, $A_g$ la surface vitrée et $A_o$ la surface de mur extérieur opaque. L’aire agrégée des surfaces intérieures vaut $A_t=4{,}5A_f$ et l’aire de masse équivalente $A_m=2{,}5A_f$. La capacité thermique équivalente est $C_m=165\,000A_f$. Ces coefficients décrivent le scénario choisi, pas des propriétés mesurées pour chaque salle.

<a id="parametres-5r1c"></a>

| Symbole | Calcul | Rôle |
|---|---|---|
| $H_{ve}$ | $1200\times 0{,}25V/3600$ | Échanges d’air avec l’extérieur, avec un renouvellement supposé de 0,25 h⁻¹ |
| $H_w$ | $2{,}90A_g$ | Transmission par les vitrages |
| $H_{op}$ | $U_{mur}A_o$, auquel on ajoute $0{,}36A_f$ si la zone est sous toiture selon les données du modèle | Transmission opaque équivalente |
| $H_{is}$ | $3{,}45A_t$ | Échanges entre l’air et les surfaces intérieures |
| $H_{ms}$ | $9{,}1A_m$ | Échanges entre les surfaces et la masse |
| $H_{em}$ | $H_{op}H_{ms}/(H_{ms}-H_{op})$ | Conductance de la branche extérieure vers la masse, en tenant compte de son montage en série avec $H_{ms}$ |

**Tableau 4.** Paramètres dérivés pour le scénario de l’application. Source : implémentation TypeScript, révision `3d80130`.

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

<a id="acquisition-tmp36"></a>

## Montage et acquisition avec l’Arduino Uno et le TMP36

Cette annexe détaille le dispositif décrit au chapitre « Vérification sur le terrain ». Elle s’appuie sur le [protocole d’acquisition et le code du projet](#acquisition-arduino). Le montage est destiné à constituer des relevés indépendants de la carte. Les captures n’attestent pas d’une campagne entre plusieurs salles.

### Matériel et raccordement

Le montage utilise une carte Arduino Uno, un capteur TMP36 à trois broches, une plaque d’essai, trois fils, un câble USB et un ordinateur avec Visual Studio Code et l’extension PlatformIO IDE. Effectuer le câblage carte débranchée. Pour le TMP36 utilisé, face plate tournée vers soi et pattes vers le bas, les raccordements de gauche à droite sont les suivants :

<a id="dispositif-raccordements"></a>

| Broche du TMP36 | Broche Arduino Uno | Fonction |
|---|---|---|
| Gauche | `5V` | Alimentation du capteur |
| Centrale | `A0` | Signal analogique vers la carte |
| Droite | `GND` | Masse commune |

**Tableau 5.** Raccordements du TMP36 dans le montage du projet. Vérifier le sens et le brochage du composant avant la mise sous tension.

### Projet PlatformIO et programme

Dans PlatformIO, créer un projet pour la carte Arduino Uno avec le framework Arduino. La [capture de l’arborescence](#dispositif-orga) situe le fichier de configuration `platformio.ini` et le programme `src/main.cpp` dans le projet « Capteur T ». Elle montre l’organisation du code, sans montrer la mise en place physique du capteur.

<a id="dispositif-orga"></a>

![Arborescence du projet « Capteur T » dans Visual Studio Code avec PlatformIO : fichier de configuration `platformio.ini` et programme d’acquisition `src/main.cpp`. Source : capture du projet.](../Code-orga%28capteur%20protocole%29.png)

**Figure 6.** Arborescence du projet « Capteur T » dans Visual Studio Code avec PlatformIO : fichier de configuration `platformio.ini` et programme d’acquisition `src/main.cpp`. Source : capture du projet.

La [capture du programme](#dispositif-code) montre les opérations réellement effectuées. Si $N$ désigne le résultat de la lecture de l’entrée analogique, les calculs écrits dans le programme sont :

$$
V_{sortie}=N\times\frac{5{,}0}{1023},\qquad
T_{affichée}=\frac{V_{sortie}-0{,}50}{0{,}010}.
$$

La tension est exprimée en volts et la température affichée en °C. Le programme ouvre le port série à 9 600 bauds, attend deux secondes à l’initialisation, puis lit A0, convertit la valeur, imprime une ligne et attend une seconde avant de recommencer. Le délai fixe la cadence approximative ; il ne constitue pas un horodatage.

<a id="dispositif-code"></a>

![Code complet d’acquisition dans `src/main.cpp` : lecture du TMP36 sur A0, conversion en volts puis en degrés Celsius, et envoi au moniteur série. Source : capture du projet.](../code%28main%29.png)

**Figure 7.** Code complet d’acquisition dans `src/main.cpp` : lecture du TMP36 sur A0, conversion en volts puis en degrés Celsius, et envoi au moniteur série. Source : capture du projet.

### Téléversement et conservation des relevés

Une fois le câblage vérifié, relier la carte à l’ordinateur par USB, sélectionner le port correspondant, puis compiler et téléverser le programme avec la commande *Upload* de PlatformIO. Ouvrir le moniteur série à 9 600 bauds et vérifier que les lignes s’affichent comme dans la [trace d’acquisition](#dispositif-serie). Pour une future campagne, enregistrer le journal en associant une heure et un identifiant de salle à chaque série, ou ajouter un enregistrement horodaté. Conserver les lignes brutes, y compris les périodes de stabilisation, et indiquer les fenêtres qui seront retenues pour la comparaison. Le simple affichage dans le terminal ne produit pas à lui seul un jeu de données exploitable.
