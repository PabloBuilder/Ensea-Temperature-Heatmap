Protocole de mesure et de validation de l’indicateur thermique par capteur TMP36

1. Objectif du protocole

Ce protocole présente la mise en place d’un dispositif expérimental destiné à vérifier la fiabilité de notre indicateur thermique et de notre carte interactive durant les périodes de forte chaleur. L’enjeu n’est pas de remettre en cause la validité physique de la formule du modèle 5R1C, mais de tester sur le terrain si la hiérarchie établie entre les salles sur la heatmap correspond bien aux écarts thermiques réellement observés dans les bâtiments. Le montage s’appuie sur une carte Arduino Uno associée à un capteur analogique TMP36 et pilotée depuis Visual Studio Code via l’extension PlatformIO.

2. Matériel nécessaire

- Une carte microcontrôleur Arduino Uno et son câble USB

- Un capteur de température analogique TMP36 à trois broches

- Une plaque d’essai et trois fils de liaison mâle-mâle

- Un ordinateur équipé de Visual Studio Code

3. Câblage du capteur TMP36 sur l’Arduino Uno

Le capteur TMP36 dispose de trois broches. Lorsqu’on le place avec sa face plate tournée vers soi et les pattes dirigées vers le bas, le raccordement à la carte Arduino Uno s’effectue de gauche à droite.

- Broche gauche reliée à la sortie 5V de l’Arduino pour alimenter le capteur

- Broche centrale reliée à l’entrée analogique A0 de l’Arduino pour transmettre le signal de mesure

- Broche droite reliée à une broche GND de l’Arduino pour assurer la masse commune

Il est indispensable de contrôler le sens du composant avant de brancher le câble USB sur l’ordinateur. Une inversion entre l’alimentation 5V et la masse GND entraîne un court-circuit immédiat et provoque la coupure de sécurité du port USB.

4. Installation et configuration de PlatformIO sur VS Code

La programmation du microcontrôleur s’effectue dans Visual Studio Code grâce à l’environnement PlatformIO.

- Ouvrir Visual Studio Code, accéder à l’onglet Extensions, rechercher PlatformIO IDE et installer l’extension.

- Cliquer sur l’icône PlatformIO dans la barre latérale gauche puis ouvrir l’accueil PIO Home.

- Créer un nouveau projet nommé Capteur T en sélectionnant la carte Arduino Uno et le framework Arduino.

- PlatformIO génère l’arborescence du projet avec les dossiers include, lib, src, test ainsi que le fichier platformio.ini.

- Ouvrir le dossier src et sélectionner le fichier main.cpp afin d’y écrire le programme d’acquisition.

5. Code d’acquisition dans main.cpp

Le programme d’acquisition est présenté ci-dessous à partir du fichier src/main.cpp.

6. Explication du code et des fonctions utilisées

- #include <Arduino.h> charge la bibliothèque principale permettant d’utiliser les fonctions standard du langage Arduino dans PlatformIO.

- const int capteurPin = A0 déclare une constante qui associe le capteur à l’entrée analogique A0 de la carte.

- void setup() regroupe les instructions d’initialisation exécutées une seule fois au démarrage ou après un appui sur le bouton reset.

- Serial.begin(9600) démarre la liaison série entre la carte Arduino et l’ordinateur à une vitesse de 9600 bauds.

- delay(2000) introduit une pause de deux secondes pour laisser au port série le temps de s’initialiser avant l’envoi des premières données.

- void loop() constitue la boucle principale qui tourne en continu tant que la carte reste alimentée.

- analogRead(capteurPin) lit le signal analogique sur la broche A0 et le convertit en une valeur entière comprise entre 0 et 1023 grâce au convertisseur 10 bits de l’Arduino.

- float tension = valeurBrute * (5.0 / 1023.0) traduit cette valeur numérique brute en une tension réelle exprimée en volts sur la plage d’alimentation de 5 volts.

- float temperatureC = (tension - 0.5) / 0.01 applique la relation linéaire caractéristique du TMP36, qui délivre 0,5 volt à 0 degré Celsius et augmente de 0,01 volt par degré.

- Serial.print() et Serial.println() transmettent et affichent sur une même ligne les valeurs mesurées dans le moniteur série de l’ordinateur.

- delay(1000) impose une attente d’une seconde entre deux acquisitions afin d’obtenir un relevé régulier à chaque seconde.

7. Téléversement et relevé des mesures sur le terrain

Une fois le code enregistré dans main.cpp, il faut le transférer sur la carte Arduino pour procéder aux relevés comparatifs dans les différentes salles.

- Brancher l’Arduino Uno en USB et vérifier dans la barre inférieure de VS Code que le port série de la carte est bien reconnu.

- Cliquer sur la flèche Upload dans la barre inférieure de PlatformIO pour compiler le programme et le téléverser vers le microcontrôleur.

- Ouvrir le moniteur série depuis l’icône de prise électrique en bas de la fenêtre ou via la tâche Monitor de PlatformIO.

- Relever les valeurs qui s’affichent en continu dans le terminal pour chaque salle testée afin de confronter les écarts mesurés sur place au classement établi par notre carte thermique.


