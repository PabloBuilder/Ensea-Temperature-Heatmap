---
name: ensea-template
description: Créer ou modifier des présentations PowerPoint ENSEA en respectant la charte graphique officielle de mars 2021 et le modèle ENSEA 16:9 fourni. Utiliser pour les slides, soutenances, exposés, rapports visuels et supports ENSEA, ou sur demande de template ENSEA.
---

# Présentations ENSEA

## Objectif et ressources

Produire des présentations éditables qui conservent l'identité ENSEA, sans réinventer le logo ni remplacer le modèle par un thème générique. Répondre en français sauf demande contraire.

Les chemins ci-dessous sont relatifs au dossier de ce SKILL.md ; les résoudre en chemins absolus avant tout appel d'outil.

- `assets/template-ensea-16x9.pptx` : copie exacte du modèle fourni, **8 diapositives exemples**, 13⅓ × 7,5 pouces, ratio 16:9.
- `assets/charte-ensea-2021.pdf` : charte officielle fournie, 16 pages.
- `assets/images/logos/` : deux logos ENSEA Beyond Engineering extraits sans modification du modèle (PNG couleur et JPEG cartouche).
- `assets/images/backgrounds/` : trois habillages originaux, dont la composition avec la photographie du bâtiment.
- `assets/images/README.md` : catalogue et précautions d'usage des images ; le graphique de démonstration est isolé dans `assets/images/examples/`.
- `references/images-contact-sheet.jpg` : aperçu des six images extraites.
- `references/images-manifest.json` : provenance OOXML, dimensions et empreintes SHA-256 des images.
- `references/brand-guide.md` : règles sourcées, couleurs et typographies.
- `references/template-map.json` : identifiants, positions, tailles et textes indicatifs des formes de chaque diapositive.
- `references/applications-powerpoint.png` : aperçu des applications PowerPoint de la charte, page 11.
- `references/charte-extracted.txt` : texte extrait du PDF, repéré par page ; les schémas visuels restent dans le PDF.
- `references/sources.json` : chemins des sources et empreintes SHA-256 des copies.
- `scripts/create_working_copy.py` : crée une copie de travail sans dépendance et sans écraser un fichier existant.

## Procédure obligatoire

1. Lire `references/brand-guide.md`. Pour modifier les slides, consulter les seules entrées utiles de `references/template-map.json` et l'aperçu visuel.
2. Identifier sujet, public, durée, langue, auteur et date à partir de la demande. Ne pas inventer de nom, affiliation, résultats, chiffres ou références. Demander seulement les éléments bloquants.
3. Partir d'une **copie du PPTX fourni**, jamais d'une présentation vierge. Le dossier du skill contient des sources immuables : ne jamais enregistrer dessus.
4. Choisir les diapositives exemples ci-dessous. Dupliquer les diapositives complètes nécessaires avec leurs relations, images, arrière-plans et masques, puis supprimer les exemples non utilisés dans le livrable.
5. Remplacer les textes factices, l'auteur et la date ; enlever les illustrations de démonstration qui ne correspondent pas au sujet. Le camembert du modèle est une image d'exemple, pas un graphique de données éditable.
6. Respecter les couleurs, le logo, les zones de protection et la typographie. Ne pas appliquer `apply_professional_design`, `auto_generate_presentation` ou un thème générique par-dessus le modèle.
7. Préférer des textes courts, des schémas et graphiques éditables. Vérifier la lisibilité et fractionner les slides trop denses plutôt que réduire excessivement la police.
8. Enregistrer un nouveau `.pptx` dans le dossier choisi par l'utilisateur ou un dossier de travail accessible en écriture. Ne pas utiliser le répertoire d'installation de VSCodium. Donner le chemin final.

## Particularité critique du fichier source

**Le modèle possède cinq masques, avec une seule mise en page par masque (cinq au total), et aucun placeholder dans ces mises en page.** Les mises en page portent le même nom (`Diapositive de titre`) mais utilisent des habillages différents. La collection `presentation.slide_layouts` de python-pptx ne montre que les mises en page du premier masque : parcourir `presentation.slide_masters` pour voir les cinq. Les huit exemples sont des diapositives ordinaires avec des zones de texte et images. Les noms de formes ne sont pas toujours uniques.

- Ne pas supposer que `layout_index: 1`, `2` ou `5` existe dans la collection du premier masque, ni qu'un index générique corresponde à l'habillage voulu.
- Ne pas appeler `populate_placeholder` sur ce modèle sans avoir créé/vérifié un placeholder.
- Cibler les formes par `(index de diapositive, shape_id)` de la carte, pas uniquement par leur nom.
- Un simple `add_slide(layout_index=0)` ne reproduit pas les diapositives exemples.
- Une copie XML d'une diapositive sans ses relations n'est pas une duplication valide. Préserver notamment les relations des images et arrière-plans ; ne pas laisser les nouvelles slides pointer vers des notes partagées incorrectement.

## Catalogue des diapositives (index à partir de zéro)

| Index | Usage | À conserver / adapter |
|---|---|---|
| 0 | Couverture | Photo du bâtiment, logo, bandeau ENSEA ; titre et sous-titre à remplacer. |
| 1 | Contenu mixte | Titre, colonnes et illustration ; remplacer les textes latins et le graphique image d'exemple. |
| 2 | Intercalaire de chapitre | Bandeau coloré ; remplacer le titre de présentation par le titre de section. |
| 3 | Trois colonnes | Comparaison de trois idées, domaines ou résultats. Remplacer tous les textes. |
| 4 | Liste / plan | Liste d'idées ; ne pas reproduire la densité excessive de l'exemple. |
| 5 | Contenu pleine largeur | Explication, schéma ou résultat ; éviter les longs paragraphes de démonstration. |
| 6 | Référence colorimétrique | Ressource de design, à exclure du livrable sauf demande explicite. |
| 7 | Conclusion / contact | Logo et texte court de conclusion ou contact. |

## Création d'une copie de travail

Le script ne génère pas une présentation terminée : il conserve volontairement les huit exemples officiels pour édition ultérieure.

```powershell
rtk proxy python "<DOSSIER_DU_SKILL>/scripts/create_working_copy.py" --output "<DOSSIER_DE_SORTIE>/presentation-ensea.pptx"
```

Il utilise uniquement la bibliothèque standard Python. Pour les éditions, utiliser les outils PowerPoint disponibles ou `python-pptx` dans un environnement isolé, en tenant compte de la duplication des slides et des relations.

## Typographie et projection

Le PPTX fourni utilise **Myriad Pro** ; la charte recommande également **Verdana**, en particulier pour la lecture. Vérifier les polices sur la machine de rendu. Si Myriad Pro n'est pas disponible, utiliser explicitement Verdana pour les textes éditables et annoncer cette substitution conforme à la charte ; ne pas accepter une substitution silencieuse. Ne pas modifier les logos pour changer leur police.

Les corps 14 pt et pieds de page 9 pt sont des valeurs observées dans le modèle, pas des obligations de la charte. Pour une présentation projetée, viser environ 20–24 pt pour le contenu et 28–34 pt pour les titres quand les emplacements le permettent. Ce sont des conseils de lisibilité, pas des prescriptions officielles.

## Contrôle final

- Ratio 16:9 conservé ; fichiers sources inchangés.
- Logo officiel intact, proportions et zone de protection respectées.
- Pas de textes latins, « EMPLACEMENT TITRE », « Prénom NOM - Date », « Texte camembert » ou données de démonstration oubliés.
- Pas de diapositive palette ni d'exemple non utilisé dans le livrable.
- Pas de déformation d'image, débordement, texte minuscule ou contraste insuffisant.
- Vérifier l'ouverture du fichier et, si possible, rendre les slides pour inspection visuelle ; ne pas affirmer avoir vérifié le rendu si aucun moteur PowerPoint/LibreOffice n'a été utilisé.
- Indiquer toute limite de rendu ou substitution de police au lieu de prétendre à une conformité parfaite.
