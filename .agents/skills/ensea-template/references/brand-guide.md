# Identité visuelle ENSEA — référence sourcée

Sources : `../assets/charte-ensea-2021.pdf` (mars 2021) et `../assets/template-ensea-16x9.pptx`. La charte prévaut pour l'identité ; les positions et dimensions proviennent du PPTX. Les conseils de présentation ajoutés sont explicitement distingués des prescriptions officielles.

## Logo (PDF, pages 2, 4–8)

- Garantir l'intégrité formelle du logo et de sa déclinaison « Beyond Engineering ». Ne pas altérer la composition, déformer les proportions, recomposer la signature avec du texte ou dessiner un epsilon approximatif.
- Réutiliser les éléments officiels déjà présents dans le PPTX : logo, visuels et habillage. Ne pas substituer un logo trouvé sur le Web sans demande ni validation.
- Page 7, logo ENSEA : réserve minimum calculée avec la première lettre E **et ses espaces avant et après**, reportée tout autour du logo.
- Page 8, déclinaison Beyond Engineering : réserve minimum égale à **une lettre E**, reportée tout autour.
- Taille minimum : **25 mm de large en impression** ; **50 pixels de large sur le Web** (pages 7–8). Pour une projection, juger également la lisibilité réelle ; ces minima ne garantissent pas à eux seuls la lisibilité à distance.
- Choisir une version monochrome officielle si le fond ne permet pas une bonne lecture. Le monochrome blanc est réservé aux fonds ne pouvant accepter la déclinaison courante ; les variantes grises sont prévues pour l'impossibilité d'imprimer en couleur (page 6).
- L'epsilon décoratif peut être utilisé ponctuellement en blanc ou noir à 6 % (pages 4–5). Ce n'est pas une autorisation de recolorer le logo complet.

## Palette numérique (RVB)

Valeurs écrites dans la charte, pages 4–5 et 15, et reprises dans la diapositive 6 du PPTX. Utiliser les valeurs RVB pour les présentations numériques ; ne pas déduire les hexadécimaux d'une conversion CMJN ou d'une capture d'écran.

| Rôle / couleur | Hexadécimal | RVB | CMJN indiqué dans le PDF |
|---|---|---|---|
| Rouge ENSEA, couleur d'identité | `#A6004C` | 166, 0, 76 | 0, 100, 40, 20 |
| Gris ENSEA | `#9C9B9B` | 156, 155, 155 | 0, 0, 0, 50 |
| Cyan | `#00AAD0` | 0, 170, 208 | 85, 0, 16, 0 |
| Vert | `#95C41F` | 149, 196, 31 | 50, 0, 100, 0 |
| Gris foncé | `#706F6F` | 112, 111, 111 | 0, 0, 0, 70 |
| Orange | `#E9511B` | 233, 81, 27 | 0, 79, 95, 0 |
| Jaune | `#DEDC00` | 222, 220, 0 | 20, 0, 100, 0 |
| Noir ENSEA | `#1D1D1B` | 29, 29, 27 | 0, 0, 0, 100 |

Tons directs : **Pantone 207** pour le rouge (page 4), **Pantone 423** pour le gris (page 5). Ces correspondances de la charte ne sont pas des conversions écran universelles.

Conseils d'application, non prescriptions supplémentaires : privilégier le blanc et le noir ENSEA pour la lecture, le rouge pour la hiérarchie ; réserver les couleurs secondaires aux graphiques, catégories et accents. Ne pas employer le jaune ou le vert clair comme petit texte sur blanc. Ne pas distinguer des séries uniquement par la couleur : ajouter des légendes ou étiquettes.

## Typographie (PDF, page 14)

- Le logo est construit avec **Verdana Bold** et **Myriad Pro**, mais il doit rester un élément officiel intact.
- **Verdana** et **Myriad Pro** : signatures mail, présentations PowerPoint corporate et courriers.
- **Verdana** est particulièrement recommandée pour faciliter la lecture.
- Les variantes de graisse peuvent distinguer un mot ou une phrase.
- **Geogrotesque** et Verdana sont citées pour les brochures institutionnelles ; ne pas présenter Geogrotesque comme la police obligatoire des slides.

## Structure du modèle PowerPoint

Format extrait : **13,333333 × 7,5 pouces**, soit environ **33,867 × 19,05 cm**. Huit diapositives, cinq masques comportant chacun une seule mise en page (cinq mises en page au total), aucun placeholder dans ces mises en page. La collection `presentation.slide_layouts` de python-pptx ne représente que le premier masque ; les cinq mises en page distinctes portent le même nom.

L'aperçu de la page 11 illustre les huit usages : couverture, contenu mixte, chapitre, trois colonnes, liste, pleine largeur, palette et conclusion. Voir `applications-powerpoint.png`.

Valeurs typographiques observées, non imposées par la charte :

| Élément | Police / corps observés |
|---|---|
| Titre de couverture | Myriad Pro 34 pt |
| Sous-titre de couverture | Myriad Pro 23 pt |
| Titre de chapitre | Myriad Pro 22 pt |
| Titre de contenu | Myriad Pro 20 pt |
| Libellé du camembert exemple | Myriad Pro 18 pt |
| Corps | Myriad Pro 14 pt |
| Pied de page auteur/date | Myriad Pro 9 pt |

L'habillage comprend un fond blanc, des motifs géométriques cyan très clairs, le logo et des bandeaux rouges selon le type de slide. Préserver les éléments du fichier plutôt que les redessiner approximativement.

## Réserves

La disponibilité de Myriad Pro et sa licence ne sont pas garanties par la présence de son nom dans le PPTX. Aucune police n'est distribuée par ce skill. Les documents sources restent ceux de 2021 fournis par l'utilisateur : ne pas les présenter comme une vérification d'une éventuelle charte ENSEA plus récente.
