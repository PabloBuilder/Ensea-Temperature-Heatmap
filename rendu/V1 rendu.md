Sommaire : 

 

1. Introduction

2. État de l’art et enquête préliminaire

2.1. Objectifs de la démarche exploratoire

2.2. Facteurs clés de la surchauffe

2.3. Pistes et exemples de solutions existantes

2.4. Analyse préliminaire des bâtiments de l’ENSEA et retours terrain

2.5. Synthèse de l’enquête et émergence de notre orientation de projet

3. Méthode

3.1. Définition de la solution retenue

3.2. Identification des besoins et collecte des données sur les bâtiments A, C et D

3.3. Création de la formule d’estimation et évolution de l’idée

3.4. Protocole expérimental avec capteurs et Arduino

3.5. Conception et programmation de l’outil heatmap open source

4. Réalisation et résultats

4.1. Traitement des données et hiérarchisation des salles

4.2. Mise en œuvre du protocole Arduino et confrontation au modèle

4.3. Résultat final du site heatmap et adaptations nécessaires

5. Améliorations et conclusion

5.1. Limites et pistes d’amélioration

5.2. Conclusion et portée sociale du projet

# 
# **Rendu de projet**
## **1. Introduction**
Dans le cadre de notre projet de semestre 5, nous avons pour objectif de répondre à la problématique suivante, « Comment rendre la canicule plus supportable à l’ENSEA ? ». Face à l’intensification des épisodes de forte chaleur, l’enjeu est de comprendre le comportement thermique des locaux de l’école afin de proposer des solutions concrètes, adaptées aux contraintes du site et réalisables à moindre coût.
## **2. État de l’art et enquête préliminaire**
### **2.1. Objectifs de la démarche exploratoire**
Pour lancer le projet sur des bases solides et ne pas partir d’idées préconçues, nous avons mené une enquête préliminaire afin de comprendre les causes de la surchauffe dans les bâtiments, découvrir des solutions déjà expérimentées, identifier des pistes adaptées à un établissement existant et obtenir des conseils pour orienter la suite du projet. Nous avons aussi cherché à analyser les caractéristiques des bâtiments de l’ENSEA, en particulier les bâtiments A, C et D, et à nous renseigner auprès des personnes sur place et de professionnels du domaine.
### **2.2. Facteurs clés de la surchauffe**
Nous avons d’abord cherché à identifier les principaux paramètres physiques responsables de l’inconfort thermique en été. Bien qu’il existe d’autres éléments à prendre en compte, comme l’inertie thermique, les apports internes liés aux occupants et aux équipements ou la qualité de l’isolation, nous en avons retenu trois majeurs, le contrôle du rayonnement solaire, lié à l’exposition des façades, à l’orientation et aux surfaces vitrées, la ventilation naturelle avec l’air frais et le rafraîchissement nocturne, ainsi que la gestion de l’humidité et la présence éventuelle de plans d’eau ou de végétation aux abords du bâti.

### **2.3. Pistes et exemples de solutions existantes**
La problématique du confort d’été étant déjà largement étudiée, nous avons exploré les approches existantes selon trois grands axes d’action, l’architecture bioclimatique, les objets low-tech et le comportement et l’usage des lieux. L’architecture bioclimatique regroupe la conception du bâti, l’inertie, l’orientation et les masques solaires. Les objets low-tech correspondent aux protections solaires passives, aux brasseurs d’air ou aux occultations. Enfin, le comportement et l’usage des lieux regroupent la gestion de l’ouverture des fenêtres et des volets selon les heures de la journée et la réorganisation de l’occupation des salles.

Afin de nous projeter concrètement sur différents niveaux de budget et d’ambition, nous avons relevé plusieurs réalisations de référence, notamment le bâtiment Lumen et l’école maternelle de Grabels. Ces études de cas nous ont permis d’observer des réponses architecturales et techniques éprouvées face aux fortes chaleurs, tout en mesurant l’écart entre des constructions neuves très performantes et un parc immobilier existant.

Image du bâtiment Lumen : 


Image école de Grabels : 


Au-delà de leur efficacité thermique, ces approches bioclimatiques et low-tech s'accompagnent d'une dimension esthétique et architecturale propre, où le traitement des façades, les brise-soleil, les occultations et le jeu des ombres portées dessinent l'identité visuelle d'un bâtiment et son rapport à la lumière d'été. Cette lecture sensible rejoint la manière dont nous avons observé les façades très vitrées de l'ENSEA

### **2.4. Analyse préliminaire des bâtiments de l’ENSEA et retours terrain**
La suite de cette phase exploratoire a consisté à analyser les bâtiments de l’ENSEA, en ciblant principalement les bâtiments A, C et D, avec une visite des lieux, l’analyse de l’architecture et l’analyse de l’utilisation des espaces. L’objectif était de comprendre le fonctionnement et les spécificités de chaque espace pour entrer directement dans le vif du sujet et repérer les leviers les plus pertinents, les réponses n’étant pas les mêmes selon l’orientation, le vitrage ou la configuration des salles.

En parallèle, nous avons questionné des personnes de l’ENSEA ayant occupé l’école durant la période de forte canicule pendant l’été, notamment des chercheurs présents au 3e étage du bâtiment D avec une forte exposition à la canicule. L’enquête a fait ressortir plusieurs points concrets :

- beaucoup de professeurs disaient que leurs salles étaient particulièrement chaudes, avec des retours marqués au 3e étage du bâtiment D, qui s’est révélé par la suite être le moins bien isolé ;

- il arrivait que des personnes se déplacent ou changent de salle parce que les conditions n’étaient clairement pas bonnes pour travailler ;

- les bureaux étaient touchés par une mauvaise isolation, une absence de stores, des ventilateurs insuffisants, des salles occupées à plusieurs et un froid intense en hiver, avec un contraste fort entre été chaud et hiver froid ;

- l’enquête a aussi montré que les usages posent des contraintes de travail et que les espaces frais ont une capacité limitée.

Image qui met en avant le design très vitré de l’ENSEA :

En complément, nous avons pris contact avec des professionnels par mail et LinkedIn, notamment des experts en confort thermique, architecture et rénovation, afin de demander des conseils et des pistes. Nous avons ainsi eu un premier retour de Salma Husseini, architecte et ingénieure spécialisée dans le bâtiment bas carbone et la construction durable, qui a souligné l’importance de l’exposition solaire, de l’isolation, de la ventilation et de l’occupation, proposé les protections solaires extérieures et la ventilation nocturne, et suggéré les logiciels Pléiades pour la simulation thermique dynamique et ArchiWIZARD pour la visualisation des apports solaires et de l’ombrage en 3D.

Voici une image de ce qu’on peut faire sur ArchiWIZARD, cette capture montre une simulation d’exposition au soleil en 3D sur un bâtiment, avec des couleurs qui indiquent quelles zones reçoivent le plus de soleil : 


### **2.5. Synthèse de l’enquête et émergence de notre orientation de projet**
Cette phase exploratoire a fait émerger plusieurs constats déterminants pour la suite du projet. Tout d’abord, nous avons clairement défini le public et la période concernés : nous avons ciblé toutes les personnes qui occupent l’école entre fin mai et début août. Notre volonté est de proposer une solution équitable qui ne favorise pas un seul groupe ou une seule partie de l’école, mais qui aide au contraire tout le monde en même temps en prenant en compte les dires de chaque personne.

Ensuite, la contrainte budgétaire s’est imposée très rapidement. L’objectif étant d’apporter une réponse efficace à faible coût, l’axe lié à l’usage et aux comportements s’est révélé être le plus pertinent. En parallèle, nos observations sur place et les témoignages recueillis ont montré que plusieurs espaces présentant un risque de surchauffe nettement plus faible restaient peu ou pas exploités durant les périodes de forte chaleur.

De ces constats est née notre idée directrice. Il s’agit de concevoir un outil technique d’aide à la décision permettant de repérer facilement les locaux les plus sensibles à la chaleur et ceux qui restent plus frais, afin de réorganiser intelligemment l’utilisation des salles des bâtiments A, C et D lors des épisodes caniculaires, au bénéfice de l’ensemble de la communauté présente sur le campus.

Sur le plan des sciences sociales, le projet aborde la canicule non seulement comme un phénomène physique de bâtiment, mais aussi comme une question d'équité d'usage et d'organisation collective au sein de l'école. Les retours recueillis auprès des occupants montrent que l'inconfort estival ne touche pas chacun de la même façon selon l'exposition des locaux, les contraintes de travail ou l'occupation de certains espaces frais, ce qui peut conduire à des déplacements ponctuels ou à une sous-utilisation de zones pourtant moins exposées. En proposant un outil lisible et partagé sur la période de fin mai à début août, l'objectif est de soutenir des arbitrages d'usage plus équitables et plus souples, tout en tenant compte des contraintes concrètes des étudiants, enseignants, chercheurs et personnels.

La dimension sociale passe également par l'appropriation de l'outil et la transparence sur ce qu'il représente réellement. Plutôt que d'imposer une règle rigide ou de faire croire à une mesure exacte de la température dans chaque pièce, une heatmap ouverte et documentée permet aux occupants de comprendre les écarts entre locaux, d'adapter leurs pratiques (comme le choix d'une salle, la gestion des occultations ou l'organisation des activités) et de faire vivre le dispositif dans le temps. Cette approche collective donne à un projet technique à budget réduit une utilité concrète pour la vie quotidienne du campus et ouvre la voie à de futures évolutions nourries par les retours d'usage.
## **3. Méthode**
### **3.1. Définition de la solution retenue**
Pour concrétiser cette approche d’optimisation des usages, nous avons choisi de développer une heatmap sous la forme d’un site internet open source. Plutôt que de parler uniquement de carte thermique continue en direct, il s’agit ici d’une carte avec une hiérarchie de couleurs fixes associée à un calcul qui montre quelles salles sont les plus susceptibles d’être chaudes selon la température extérieure. L’objectif est que ce site permette aux gens d’être guidés et de réorganiser l’utilisation de l’école. À long terme, cette heatmap pourrait aussi permettre de revoir l’agencement de l’école, après avoir remarqué que les lieux les moins touchés par la surchauffe sont ceux qui ne sont pas utilisés durant les fortes chaleurs, comme la salle de sport et les bureaux associatifs.

Dans nos tableaux, les locaux sont distingués selon leur statut afin de séparer les espaces réellement mobilisables pour choisir une salle en période de forte chaleur de ceux qui ne le sont pas, pour des raisons d'usage ou de fonction. Les salles dites exploitables correspondent aux espaces accessibles et mobilisables pour l'accueil ou le travail collectif durant les épisodes chauds, comme les salles de cours, d'examen, informatiques, de réunion ou certains espaces communs. À l'inverse, les locaux marqués non utilisables notamment les bureaux personnels ou certains espaces rattachés à un usage individuel ou restreint, particulièrement nombreux dans le bâtiment D ne sont pas pertinents comme choix de repli immédiat : même si un bureau personnel s'avère plus frais qu'une salle exposée, cela ne justifie pas de l'occuper au détriment de la personne à qui il appartient. Quant aux espaces non exploitables tels que les réserves, annexes, circulations, locaux techniques ou autres lieux impropres au travail ils ne constituent pas non plus des salles de travail adaptées.

Pour autant, nous avons conservé le calcul thermique y compris sur des locaux non directement utilisables en routine, comme les bureaux du bâtiment D, afin de garder une vision complète de chaque bâtiment et d'alimenter une réflexion plus large sur le réagencement de l'école. Si l'établissement souhaite un jour revoir la répartition des usages ou des affectations de locaux entre périodes chaudes et périodes plus tempérées, disposer de l'évaluation de ces espaces permet d'anticiper des arbitrages d'organisation sans avoir à reprendre l'inventaire à zéro.

### **3.2. Identification des besoins et collecte des données sur les bâtiments A, C et D**
Une fois le concept défini, il nous a fallu déterminer les éléments nécessaires à son fonctionnement. D’une part, nous avions besoin d’une méthode de calcul ou d’estimation permettant d’évaluer la sensibilité thermique d’une salle à partir de la température extérieure, et d’autre part, d’une base de données la plus complète possible regroupant les caractéristiques physiques de chaque salle des bâtiments A, C et D.

Pour constituer cette base de données, nous avons procédé en plusieurs étapes. D’abord, nous avons exploité les plans architecturaux. Grâce au service du patrimoine de l’ENSEA, nous avons récupéré les plans des différents niveaux, rez-de-chaussée et étages, des bâtiments concernés. Ces documents nous ont fourni une première série d’informations essentielles, à savoir le numéro de chaque salle, sa surface au sol ainsi que son type d’usage comme salle de cours, laboratoire, bureau ou réserve.

Ensuite, nous avons réalisé des relevés complémentaires sur site et sur plans. Afin d’affiner notre modélisation, nous avons complété ces données par nos propres relevés et calculs pour chaque salle, incluant la hauteur sous plafond permettant de déduire le volume de la pièce, l’orientation des façades à partir de la rose des vents, l’estimation du taux de surface vitrée par rapport aux murs extérieurs, ainsi que le recensement précis des protections solaires existantes comme l’absence de protection, les volets intérieurs, les volets extérieurs et leur couleur.

Enfin, nous avons mené une deuxième consultation du service du patrimoine. Certaines caractéristiques structurelles n’étant pas visibles directement sur les plans ou sur place, nous sommes retournés solliciter le service du patrimoine avec une liste ciblée de questions portant sur le type d’isolation des bâtiments et l’identification des salles climatisées. Si la nature exacte des isolants n’a pas pu être déterminée précisément, nous avons obtenu les années de construction des différents bâtiments ainsi qu’une information déterminante sur leur comportement thermique, à savoir que le bâtiment D est le plus mal isolé du campus et présente une faible étanchéité à l’air en raison de l’épaisseur et de la conception de ses parois.

L'ensemble de ce travail de collecte et de vérification sur plans et sur site a permis de constituer une base de données structurée regroupant 239 entrées de salles ou de zones réparties sur les trois bâtiments étudiés, dont 50 entrées pour le bâtiment A (49 exploitables et 1 non utilisable), 44 salles pour le bâtiment C (32 exploitables et 12 non exploitables dans le cadre d'une réorganisation) et 145 entrées pour le bâtiment D (21 exploitables, 117 bureaux personnels calculés mais non utilisables en libre accès et 7 zones non exploitables). Pour chaque local, les tableaux renseignent les paramètres géométriques et d'enveloppe nécessaires à la modélisation, notamment la surface au sol, la hauteur sous plafond, le volume, l'orientation, la part de mur extérieur ou le nombre de façades exposées, le taux de vitrage, la surface vitrée estimée ou effective, les protections solaires existantes ainsi que les éventuels facteurs de réduction ou d'ombrage liés aux bâtiments voisins et les règles d'accès.

Cela nous a donc permis d’obtenir cette liste de salle : 
### **Bâtiment A (50 entrées)**
A01 + A02, A03, A04, A05, A06, A07, A08, A09, A101, A102, A103, A104, A105, A106, A107, A108, A109, A110, A111, A112, 201, 202, A203, 204, 205, 206, 207, 208, 209 (209DV), 210, 211, 212, 213, A301, A302, A303, A304, A305, A306, A307, A308, A309, A310, A311, A312, A313, A314, A315, A316, A317
### **Bâtiment C (44 salles)**
C301, C302, C303, C304, C305, C306, C307, C308, C309, C310, C201, C202, C203, C204, C205, C206, C207, C208, C209, C210, C103, C104, C105, C106, C107, C108, C109, C110, C05, C06, C07, C08, C09, C10, C11, C12, C13, C14, C15, C16, C17, C18, C19, C20
### **Bâtiment D (145 entrées)**
D051, D053, D055, D057, D059, D061, D063, D065, D067, D069, D071, D050, D052, D058, D060, D062, D068, D070, D041, D039, D037, D035, D033, D014–D018 (Logements), D101, D131, D133, D135, D137, D139, D141, D143, D165, D163, D159, D151, D183, D181, D177, D175, D171, D173, D201, D203, D205, D207, D209, D211, D206, D208, D210, D212, D214, D216, D217, D219, D231, D233, D235, D237, D239, D241, D236 (Local copieur), D240 (Circulation), D251, D253, D255, D257, D259, D271, D273, D275, D277, D279, D281, D291, D293, D295, D297, D265, D267, D267-1, D283, D283-1, D283-2, D351, D353, D355, D357, D367, D369, D375, D377, D379, D380, D381, D382, D383, D384, D385, D386, D387, D388, D389, D390, D331, D333, D335, D337, D339, D341, D350, D352, D354, D356, D358, D360, D362, D364, D366, D368, D370, D372, D374, D376, D391, D392, D393, D394, D301, D303, D305, D307, D309, D311, D313, D315, D317, D304, D306, D308, D310, D312, D314, D316

3.3. Création de la formule d’estimation et évolution de l’idée

Pour la formule, nous avons eu différentes visions des choses au fur et à mesure. Au début, après avoir listé nos premiers indicateurs, nous nous sommes rendu compte qu’il nous manquait des informations que nous ne pouvons pas avoir pour mesurer une température exacte. Ensuite, après discussion avec nos professeurs, il nous a été conseillé de faire une formule scientifique qui serait plus exacte en utilisant un dataset comportant nos indicateurs. L’étude de jeux de données externes, comme ceux consultés sur Zenodo, nous a aussi montré les limites de ce type de démarche pour calibrer directement les locaux de l’ENSEA sans mesures locales complètes.

Nous avons donc fait évoluer notre approche en passant d’une prédiction absolue incertaine à un score ou classement relatif plus transparent et cohérent physiquement. Avec notre professeur, nous avons construit une formule linéaire avec des poids et des fonctions associées aux paramètres retenus, tels que l’exposition et l’orientation, le vitrage, les protections solaires, le volume ou la surface et les spécificités des bâtiments. Plutôt que de chercher une fausse précision en degrés, cette logique permet de comparer les salles de manière cohérente à partir des données disponibles et de faire varier la lecture selon la température extérieure afin de voir quelles salles risquent le plus d’être chaudes.

3.3.1. Données récoltées dans les tableaux des bâtiments A, C et D

La collecte sur les plans architecturaux, les relevés sur site et les échanges avec le service du patrimoine a permis de réunir un ensemble de 239 entrées de salles ou de zones réparties sur les bâtiments A (50 entrées), C (44 salles) et D (145 entrées), avec des informations qui varient selon les locaux et les fichiers. Sur l’ensemble des trois bâtiments, les tableaux rassemblent l’identification et l’usage de chaque local (bâtiment, étage, zone ou catégorie, code ou nom de salle, type de salle et statut distinguant les espaces exploitables, non utilisables ou non exploitables), sa géométrie et son exposition (orientation relevée à la boussole ou selon le schéma Nord/Sud, surface au sol en mètres carrés, hauteur sous plafond en mètres et volume en mètres cubes), ainsi que les caractéristiques d’enveloppe et de vitrage (part de mur extérieur ou nombre de façades et d’angles, taux de vitrage en pourcentage, surface vitrée estimée en mètres carrés et protections solaires). Selon les bâtiments, des colonnes complémentaires précisent également les réductions liées aux parois ou marquages particuliers et les remarques de recalcul ou de boussole pour les bâtiments A et C, tandis que le tableau du bâtiment D détaille la réduction liée au volet violet, le facteur de protection, l’ombrage lié aux bâtiments A ou C, le facteur d’ombrage, la surface vitrée effective en mètres carrés ainsi que les remarques et règles d’accès.

3.3.2. Jeux de données externes évalués et adaptation aux données du campus

Pour explorer et vérifier la logique de calcul hors production, plusieurs jeux de données publics ont été examinés afin d’évaluer leur intérêt par rapport au suivi multi-locaux en période chaude, à la météo solaire et à la géométrie par pièce. Le jeu Loughborough IMPROVE, issu de mesures de l’été 2021 et couplé aux plans, élévations, fenêtres et occultations de maisons jumelles expérimentales, représente le candidat le plus pertinent pour observer des écarts thermiques simultanés entre pièces lors d’épisodes chauds et reconstituer les attributs géométriques par local, tout en restant limité à la similarité typologique de deux maisons jumelles. D’autres sources apportent des éclairages complémentaires selon les besoins : ORNL FRP fournit une séquence estivale explicitement en régime libre avec un pas de temps fin mais sans géométrie détaillée par pièce, SMETER Phase 2 propose des mesures pièce par pièce dans des logements habités et des plans avec fenêtres malgré une irradiance limitée au plan vertical sud et un état de climatisation non vérifié pièce par pièce, PLEIAData renseigne des états de fonctionnement CVC détaillés sans géométrie locale complète, et le jeu Zenodo (11911791) sert uniquement de support technique de prototypage à partir de températures intérieures simulées.

L’adaptation de ces références aux données de l’ENSEA impose de ne pas plaquer directement des coefficients externes ni d’assimiler l’ensemble des 239 lignes à des mesures exactes ou à des espaces tous ouverts à la réorganisation. Chaque donnée des tableaux est donc distinguée selon qu’elle est enregistrée, dérivée ou supposée, en écartant les zones non accessibles ou les plans non cotés comme mesures exactes et en laissant ouverts les échanges avec les pièces adjacentes, les couloirs ou le sol, tout en tenant compte de l’exposition directe sous toiture au niveau 3. Les paramètres non mesurés sur place sont traités par scénarios documentés et tests de sensibilité, notamment l’hypothèse d’une isolation murale moins favorable dans le bâtiment D que dans A et C (avec un test témoin à parois égales à *0,47 W/(m2⋅K)*0,47 W/(m2⋅K) suivi d’essais sur D à *0,70*0,70 et *0,94 W/(m2⋅K)*0,94 W/(m2⋅K)), des classes d’inertie légère, moyenne et lourde, des taux d’infiltration ou de ventilation bornés par des références et des volets ouverts par défaut puis déployés autant que possible lors des forts épisodes chauds estivaux.

3.3.3. Données conservées pour l’indicateur et les modes de lecture

Pour le calcul de l’indicateur, sont conservées les variables issues des tableaux qui décrivent la géométrie, l’enveloppe et l’exposition de chaque local — notamment la surface, la hauteur et le volume, l’orientation, la part de mur extérieur ou le nombre de façades, la surface vitrée estimée ou effective, les protections solaires et les facteurs d’ombrage ou de protection — en veillant à ne jamais cumuler deux fois une même réduction de vitrage ou de protection déjà intégrée dans les relevés. Ces descripteurs sont croisés avec les séries horaires de température extérieure et de rayonnement solaire fournies par Open-Meteo ainsi qu’avec l’azimut et l’élévation du soleil calculés avec SunCalc à partir des coordonnées du campus et de l’horodatage, sans capteur intérieur ni calibration locale.

L’indicateur s’appuie sur ces données conservées pour fonctionner toute l’année sur l’ensemble de la carte selon deux modes de lecture distincts. Le mode sans équipement repose directement sur l’estimation thermique passive de la salle en régime libre (*free-floating*), tandis que le mode avec équipement conserve ce même calcul sous-jacent pour les locaux non équipés ou sans système pertinent actif, mais traite comme optimales les salles disposant d’un équipement adapté à la période considérée (climatisation en période chaude, chauffage en période froide), les recommandations d’équipement restant séparées de la simulation thermique.

3.3.4. Formulation retenue : le modèle EN ISO 13790 (5R1C) horaire

La formulation physique retenue pour le calcul thermique en régime passif est le modèle horaire simplifié **EN ISO 13790 (5R1C)**, sans chauffage ni climatisation actifs, fenêtres considérées fermées et apports internes nuls (*Qint=0*Qint =0). Chaque salle ou zone est modélisée par trois nœuds — la température d’air intérieur (*Tair*Tair ), une température de surface intérieure agrégée (*Tsurf*Tsurf ) et la température de masse thermique effective (*Tm*Tm ) — reliés par cinq conductances thermiques (*H*H en *W/K*W/K) et une capacité thermique effective (*Cm*Cm  en *J/K*J/K), avec le débit volumique *V˙=(ACH⋅V)/3600*V˙=(ACH⋅V)/3600 (en *m3/s*m3/s pour un volume *V*V en *m3*m3 et un taux de renouvellement d’air *ACH*ACH en *h−1*h−1), l’aire totale des parois donnant sur la zone *At*At , l’aire de masse effective *Am*Am  et la conductance opaque effective *Hop*Hop  :

*Hve=ρair⋅cair⋅V˙,Hw=∑Ufene^tre⋅Afene^tre,His=3,45⋅At,Hms=9,1⋅Am,Hem=Hop⋅HmsHms−Hop*Hve =ρair ⋅cair ⋅V˙,Hw =∑Ufene^tre ⋅Afene^tre ,His =3,45⋅At ,Hms =9,1⋅Am ,Hem =Hms −Hop Hop ⋅Hms  

Lorsque la composition détaillée des parois n’est pas connue, la capacité thermique effective et l’aire de masse effective peuvent être reliées à des classes d’inertie documentées (légère, moyenne ou lourde, avec par exemple *At=4,5⋅Af*At =4,5⋅Af  rapporté à la surface au sol *Af*Af ) ou calculées à partir des surfaces et capacités calorifiques surfaciques des éléments. Les apports solaires transmis *Qsol*Qsol  (en *W*W), établis à partir de l’irradiance, de la géométrie solaire, des caractéristiques vitrées et des protections ou ombrages, se répartissent ensuite entre la masse et les surfaces intérieures :

*Qia=0,5⋅Qint,G=0,5⋅Qint+Qsol,Qm=AmAt⋅G,Qst=(1−AmAt−Hw9,1⋅At)⋅G*Qia =0,5⋅Qint ,G=0,5⋅Qint +Qsol ,Qm =At Am  ⋅G,Qst =(1−At Am  −9,1⋅At Hw  )⋅G

À chaque pas de temps horaire, un schéma implicite de type Crank–Nicolson met à jour l’état thermique de la masse d’une heure à l’autre en posant *S=Cm/3600*S=Cm /3600, avec la température extérieure *Te*Te  et la température d’air d’amenée *Tsup*Tsup  :

*H1=Hve⋅HisHve+His,H2=H1+Hw,D=Hms+H2*H1 =Hve +His Hve ⋅His  ,H2 =H1 +Hw ,D=Hms +H2 

*B=Qst+Hw⋅Te+H1⋅Tsup+HisHve+His⋅Qia*B=Qst +Hw ⋅Te +H1 ⋅Tsup +Hve +His His  ⋅Qia 

*K=Hem+Hms⋅H2D,F=Qm+Hem⋅Te+HmsD⋅B*K=Hem +DHms ⋅H2  ,F=Qm +Hem ⋅Te +DHms  ⋅B

*Tm,next=(S−0,5⋅K)⋅Tm,prev+FS+0,5⋅K,Tm,mean=Tm,prev+Tm,next2*Tm,next =S+0,5⋅K(S−0,5⋅K)⋅Tm,prev +F ,Tm,mean =2Tm,prev +Tm,next   

*Tsurf=Hms⋅Tm,mean+BD,Tair=His⋅Tsurf+Hve⋅Tsup+QiaHis+Hve*Tsurf =DHms ⋅Tm,mean +B ,Tair =His +Hve His ⋅Tsurf +Hve ⋅Tsup +Qia  

Seule la température de masse suivante *Tm,next*Tm,next  est conservée pour l’heure suivante, après une phase de préchauffage (*warm-up*) sur l’historique météorologique afin d’éviter toute initialisation arbitraire ou dépendance à un capteur intérieur.

### **3.4. Protocole expérimental avec capteurs et Arduino**
Une fois la formule trouvée, il nous fallait expérimenter celle-ci et la tester sur des salles pour voir si notre formule est cohérente et fonctionnelle. Pour cette expérimentation, nous avons prévu de comparer des salles très différentes, comme une salle exposée et sensible de type A307 face à des espaces plus protégés ou particuliers comme A01 et A02. Le principe repose sur l’utilisation d’un capteur de température piloté par Arduino, avec un montage, une durée et un emplacement définis selon les conditions d’ouverture ou de fermeture et d’occupation des pièces.

Nous avons conçu ce protocole pour qu’il soit clair et réutilisable, et qu’il soit pensé pour être testé durant les périodes de forte chaleur. En effet, réaliser ces tests en période d’hiver est compliqué parce que le comportement thermique des salles et notre indicateur ne réagissent pas pareils en période de froid qu’en période de forte chaleur. En hiver, le rayonnement du soleil est plus faible et plus bas dans le ciel, le chauffage est allumé et les fenêtres restent fermées, ce qui fausserait le classement des salles ou le réglage des coefficients si l’on essayait de valider le modèle maintenant. Il faut aussi faire attention aux biais expérimentaux, comme le soleil direct sur le capteur, la présence de personnes ou l’ouverture d’une porte ou d’une fenêtre. Notre travail ouvre ainsi à d’autres travaux sur le plus long terme où d’autres personnes pourront utiliser ce protocole pour tester le modèle quand les fortes chaleurs reviendront. Le détail de la mise en œuvre et de la confrontation au modèle est repris dans la partie réalisation et résultats.
### **3.5. Conception et programmation de l’outil heatmap open source**
La conception de l'interface repose également sur un travail de design d'information et de sémiologie graphique visant à traduire un modèle thermique en une représentation visuelle immédiatement compréhensible par tous. À l'image des démarches de visualisation climatique qui rendent lisibles des gradients de température par un code couleur simple et progressif, le choix d'une échelle chromatique claire permet de matérialiser spatialement la sensibilité thermique des salles sans submerger l'utilisateur de données brutes, transformant ainsi un calcul physique en une cartographie sensible et accessible de l'école.

*(Partie laissée en suspens pour le moment, l’explication détaillée de la programmation et du code étant en cours de finalisation avec mon collègue.)*
## **4. Réalisation et résultats**
### **2. À placer à la fin de 4.1. Traitement des données et hiérarchisation des salles**
Les tableaux établis pour les bâtiments A, C et D regroupent les données issues des plans et relevés — notamment les surfaces, volumes ou hauteurs, orientations, parts de murs extérieurs, taux et surfaces vitrées estimés ou effectifs par rapport aux murs extérieurs, ainsi que les protections solaires et ombrages — en distinguant ce qui est enregistré, dérivé ou supposé, sans traiter les zones non accessibles ou les plans non cotés comme des mesures exactes et en gardant ouverts les échanges avec les locaux adjacents, les couloirs ou le sol (avec le niveau 3 en exposition directe sous toiture). Les paramètres non mesurés sur place sont explorés par scénarios documentés, notamment l'hypothèse d'une isolation murale moins favorable dans le bâtiment D que dans A et C (avec un essai témoin à Umur =0,47 W/(m2⋅K) puis des tests sur D à 0,70 et 0,94 W/(m2⋅K)), des classes d'inertie légère, moyenne et lourde, des taux d'infiltration ou de ventilation bornés par des sources de référence et des volets ouverts par défaut puis déployés autant que possible lors des forts épisodes chauds estivaux.

Pour la vérification hors production et la comparaison avec des données externes, l'analyse des jeux de données publics a retenu Loughborough IMPROVE (été 2021 avec la documentation géométrique des maisons jumelles) comme référence principale pour observer des mesures simultanées dans plusieurs pièces en période chaude et reconstruire la géométrie par local, complétée par ORNL FRP pour une séquence estivale en régime libre sans géométrie détaillée par pièce, SMETER Phase 2 pour des mesures pièce par pièce et plans avec fenêtres malgré une irradiance limitée au plan vertical sud et une absence de climatisation non vérifiée pièce par pièce, PLEIAData pour les états de fonctionnement CVC sans géométrie locale complète, et le jeu Zenodo (11911791) uniquement pour des tests techniques de prototypage à partir de températures intérieures simulées.

### **4.2. Mise en œuvre du protocole Arduino et confrontation au modèle**
Nous avons mis en place un protocole fonctionnel avec un capteur de température piloté par Arduino pour relever l’évolution de la température d’une pièce et vérifier si notre indicateur fonctionne bien. Comme nous l’avons déjà vu, nous avons préféré faire un protocole réutilisable pensé pour les périodes de forte chaleur plutôt que de valider nos résultats sur des essais faits en hiver. En période de froid, les salles ne réagissent pas pareilles qu’en forte chaleur, le soleil est plus bas et moins fort, le chauffage fonctionne et les fenêtres restent fermées, ce qui fausserait le classement des salles et le réglage de nos coefficients. Ce protocole permet donc d’éviter ces erreurs et de relancer les mêmes tests dès qu’il fera vraiment chaud, tout en laissant la place à la comparaison entre les relevés et la logique de notre modèle.
### **4.3. Résultat final du site heatmap et adaptations nécessaires**
*(Partie à compléter une fois l’outil finalisé avec notre collègue et les adaptations définitives arrêtées.)*
## **5. Améliorations et conclusion**
### **5.1. Limites et pistes d’amélioration**
Ce cadre 5R1C et les scénarios d'hypothèses associés constituent une référence de conception et de préparation des données, et non un modèle déjà implémenté en production ni validé par des mesures directes dans les salles de l'ENSEA ; les études externes consultées, comme l'analyse de Symonds et al. sur 823 logements anglais (avec un écart quadratique moyen individuel d'environ *2,66 ∘C*2,66 ∘C sur les maxima journaliers lors d'une inférence par archétypes sans mesures locales) ou les essais sur cellules tests et bâtiments instrumentés, rappellent que l'inférence à partir de données partielles ou l'extrapolation d'une configuration à une autre comportent des limites qu'il faudra continuer à documenter et à tester lors des prochaines campagnes en période chaude.
### **5.2. Conclusion et portée sociale du projet**
Notre objectif était vraiment de trouver une solution qui pourrait aider l’école à avancer face à cette problématique de la canicule entre fin mai et début août, et de faire, avec notre budget et nos moyens, le mieux possible. Ce projet vise une démarche qui ne casse pas tout le monde et qui favorise tout le monde en même temps, en s’adressant à toutes les personnes qui occupent l’école. 

Cette dimension sociale passe également par l'appropriation de l'outil et la transparence sur ce qu'il représente réellement. Plutôt que d'imposer une règle rigide ou de présenter une hiérarchie comme une mesure exacte de la température dans chaque pièce, une heatmap ouverte et documentée permet aux occupants de visualiser les écarts entre locaux, d'adapter leurs pratiques au quotidien — comme le choix d'une salle, la gestion des occultations ou l'organisation des activités — et de faire vivre le dispositif dans le temps. En laissant le protocole et le code disponibles, notre travail ouvre à d'autres travaux sur le plus long terme où d'autres personnes pourront utiliser le protocole pour tester, utiliser la heatmap pour organiser l'école, refaire un travail dessus ou l'améliorer.


