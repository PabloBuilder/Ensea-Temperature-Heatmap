## Montage et acquisition avec l’Arduino Uno et le TMP36

Cette annexe détaille le dispositif décrit au chapitre « Vérification sur le terrain ». Elle s’appuie sur le [protocole d’acquisition et le code du projet](../bibliographie/REFERENCES.md#acquisition-arduino). Le montage est destiné à constituer des relevés indépendants de la carte. Les captures n’attestent pas d’une campagne entre plusieurs salles.

### Matériel et raccordement

Le montage utilise une carte Arduino Uno, un capteur TMP36 à trois broches, une plaque d’essai, trois fils, un câble USB et un ordinateur avec Visual Studio Code et l’extension PlatformIO IDE. Effectuer le câblage carte débranchée. Pour le TMP36 utilisé, face plate tournée vers soi et pattes vers le bas, les raccordements de gauche à droite sont les suivants :

| Broche du TMP36 | Broche Arduino Uno | Fonction |
|---|---|---|
| Gauche | `5V` | Alimentation du capteur |
| Centrale | `A0` | Signal analogique vers la carte |
| Droite | `GND` | Masse commune |

: Raccordements du TMP36 dans le montage du projet. Vérifier le sens et le brochage du composant avant la mise sous tension. {#dispositif-raccordements}

### Projet PlatformIO et programme

Dans PlatformIO, créer un projet pour la carte Arduino Uno avec le framework Arduino. La [capture de l’arborescence](#dispositif-orga) situe le fichier de configuration `platformio.ini` et le programme `src/main.cpp` dans le projet « Capteur T ». Elle montre l’organisation du code, sans montrer la mise en place physique du capteur.

![Arborescence du projet « Capteur T » dans Visual Studio Code avec PlatformIO : fichier de configuration `platformio.ini` et programme d’acquisition `src/main.cpp`. Source : capture du projet.](../../Code-orga%28capteur%20protocole%29.png){#dispositif-orga}

La [capture du programme](#dispositif-code) montre les opérations réellement effectuées. Si $N$ désigne le résultat de la lecture de l’entrée analogique, les calculs écrits dans le programme sont :

$$
V_{sortie}=N\times\frac{5{,}0}{1023},\qquad
T_{affichée}=\frac{V_{sortie}-0{,}50}{0{,}010}.
$$

La tension est exprimée en volts et la température affichée en °C. Le programme ouvre le port série à 9 600 bauds, attend deux secondes à l’initialisation, puis lit A0, convertit la valeur, imprime une ligne et attend une seconde avant de recommencer. Le délai fixe la cadence approximative ; il ne constitue pas un horodatage.

![Code complet d’acquisition dans `src/main.cpp` : lecture du TMP36 sur A0, conversion en volts puis en degrés Celsius, et envoi au moniteur série. Source : capture du projet.](../../code%28main%29.png){#dispositif-code}

### Téléversement et conservation des relevés

Une fois le câblage vérifié, relier la carte à l’ordinateur par USB, sélectionner le port correspondant, puis compiler et téléverser le programme avec la commande *Upload* de PlatformIO. Ouvrir le moniteur série à 9 600 bauds et vérifier que les lignes s’affichent comme dans la [trace d’acquisition](../07-verification-terrain/13-dispositif-arduino.md#dispositif-serie). Pour une future campagne, enregistrer le journal en associant une heure et un identifiant de salle à chaque série, ou ajouter un enregistrement horodaté. Conserver les lignes brutes, y compris les périodes de stabilisation, et indiquer les fenêtres qui seront retenues pour la comparaison. Le simple affichage dans le terminal ne produit pas à lui seul un jeu de données exploitable.
