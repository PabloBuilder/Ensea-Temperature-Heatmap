## Dispositif Arduino/TMP36 et essais documentés

### Un montage pour enregistrer la température de l’air

Pour préparer la vérification sur le terrain, nous avons conçu un dispositif simple à transporter : un capteur analogique TMP36, une carte Arduino Uno et un ordinateur relié en USB. Le capteur fournit une tension qui dépend de la température. L’Arduino lit cette tension sur son entrée analogique A0, puis transmet à l’ordinateur la tension et la température calculée. Le montage est indépendant de la carte interactive : il n’alimente ni la simulation horaire ni le Localisateur.

Le programme a été préparé dans Visual Studio Code avec l’extension PlatformIO. Le fichier `platformio.ini` porte la configuration du projet et le programme est placé dans `src/main.cpp`. L’[annexe d’acquisition](../annexes/acquisition-tmp36.md) présente le montage, l’arborescence et le code utilisé. La liaison série fonctionne à 9 600 bauds et le programme imprime environ une ligne par seconde. Chaque ligne affiche une tension et sa conversion en température. Le code montré ne fournit ni horodatage ni identifiant de salle : la personne qui réalise la campagne devra associer ces informations aux relevés.

### De la lecture numérique à l’estimation de température

Le convertisseur analogique-numérique de l’Arduino Uno fournit une lecture comprise entre 0 et 1 023. Le programme convertit cette lecture en tension en utilisant une référence nominale de 5 V, puis applique la relation du TMP36 : il retranche 0,50 V et divise par 0,010 V/°C. Dans cette configuration, un pas du convertisseur correspond à environ 4,9 mV, soit **0,49 °C** après conversion. Ce pas indique l’écart entre deux niveaux de lecture du programme ; ce n’est ni la précision du capteur ni une marge d’erreur établie pour le montage. La tension de référence réelle et les conditions du relevé peuvent affecter la valeur obtenue. Afficher deux décimales ne rend donc pas la mesure précise au centième de degré.

### Ce que montre le moniteur série

La [capture du moniteur série](#dispositif-serie) comporte notamment les valeurs de 21,85 °C et de 22,34 °C. Leur écart est voisin d’un pas du convertisseur ; la tension affichée reste arrondie à 0,72 V dans les deux cas. Cette trace montre que le programme produit des lignes lisibles dans le moniteur série. Elle n’est pas accompagnée d’une salle, d’un horaire ni de conditions de mesure permettant une comparaison avec la carte. Elle ne prouve pas l’exactitude des valeurs et ne montre pas que deux salles ont été comparées.

![Moniteur série PlatformIO affichant la tension lue et la température convertie par le programme. Extrait d’acquisition sans référence de salle ni horodatage dans la trace. Source : capture du projet.](../../relev%C3%A9%20de%20temp%C3%A9rature%20.png){#dispositif-serie}

Faute de temps, nous n’avons pas réalisé de campagne comparative en période chaude. Le dispositif documente donc une méthode d’acquisition ; le protocole suivant indique comment l’utiliser pour vérifier le classement sur le terrain.
