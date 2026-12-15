### **Cahier des charges pour la rédaction du rendu final (Brief Agent)**
#### **1. Contexte et mission principale**
Tu dois produire le **rendu écrit final** d'un projet ENSEA portant sur une application web de cartographie thermique des bâtiments (React/Vite).

- **Document de base obligatoire :** Tu dois partir du fichier **rendu V1** (fourni en pièce jointe) et l'améliorer en profondeur, sans perdre le travail déjà réalisé.

- **Respect strict du sujet :** Lis attentivement les consignes du sujet et l'ensemble des documents fournis avant de rédiger afin que chaque partie réponde précisément aux attentes académiques et techniques.
#### **2. Gestion des visuels et du protocole capteur**
- **Intégration exhaustive des images :** Tu dois obligatoirement inclure et légender **toutes les images** déjà présentes dans la V1 ainsi que **toutes les captures d'écran fournies pour le protocole expérimental** :

  - L'organisation des fichiers dans VS Code / PlatformIO (Code-orga(capteur protocole).png).

  - Le code complet d'acquisition dans main.cpp (code(main).png).

  - Les résultats affichés dans le moniteur série (relevé de température .png).

- **Rédaction du protocole capteur TMP36 :** Intègre le protocole complet de validation terrain avec carte Arduino Uno et capteur TMP36 sous PlatformIO. Explique clairement que ce dispositif sert à vérifier sur le terrain, en période de forte chaleur, la fiabilité du classement thermique établi par la carte interactive (la hiérarchie entre les salles), plutôt que la validité mathématique de la formule physique en elle-même.
#### **3. Parties techniques à rédiger et approfondir (manquantes ou incomplètes dans la V1)**
- **Partie Code et architecture de la Webapp :** La V1 manque de détails sur l'implémentation logicielle. Rédige une explication claire et structurée du fonctionnement technique de l'application (architecture React/Vite, logique de traitement des données, affichage dynamique des états des salles et rendu visuel de la heatmap).

- **Partie Indicateur thermique et modèle 5R1C :** Développe et explique rigoureusement la construction de l'indicateur thermique basé sur le modèle 5R1C. Justifie les choix de paramètres, la manière dont l'indicateur permet de hiérarchiser le confort ou l'exposition thermique des pièces, ainsi que la distinction entre les salles exploitables (accessibles pour les usages ou réaménagements) et les salles non exploitables ou restreintes.
#### **4. Ancrage théorique, vision sociale et vision artistique**
- **Vision sociale et gouvernance des espaces :** Appuie-toi sur l'étude de l'I4CE (*Végétaliser la ville*, 2016) pour relier l'analyse thermique aux enjeux d'adaptation climatique, de lutte contre les îlots de chaleur urbains (ICU), de confort des usagers et d'aide à la décision pour la réorganisation des espaces (usages immédiats vs. aménagement à long terme).

- **Vision artistique et approche anthropologique :** Mobilise le cours d'anthropologie de la nature (Joffrey Becker) et les travaux de Philippe Descola (*Par-delà nature et culture*) et Eduardo Kohn (*Comment pensent les forêts*) pour dépasser une lecture purement techniciste du bâtiment. Explique comment la carte thermique et la visualisation des flux de chaleur rendent perceptibles des phénomènes invisibles (microclimats, inertie des matériaux, cohabitation entre humains et milieu ambiant) et nourrissent une dimension esthétique et sensible (choix des gammes chromatiques de la heatmap, lisibilité visuelle, mise en scène des données environnementales).
#### **5. Contraintes de style et de mise en forme**
- **Ton naturel et académique :** Écris dans un français fluide, clair, précis et naturel, sans tics de langage robotiques ni formulations creuses.

- **Mise en page propre :** Structure le document avec des titres hiérarchisés, des paragraphes rédigés et des transitions logiques entre la théorie, l'enquête de terrain, l'architecture logicielle et le protocole capteur. Limite l'usage abusif des listes à puces et des parenthèses superflues afin que le texte soit directement exploitable dans un document Word professionnel.


