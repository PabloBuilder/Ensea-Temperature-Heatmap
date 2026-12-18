# Règles et méthodes du rapport final

Ce document s’adresse aux personnes et agents qui rédigent le rapport. Il ne fait pas partie du rendu académique. [Le sommaire annoté](SOMMAIRE.md) fixe le rôle et l’ordre des modules.

## Objectif et livrables

Raconter comment l’équipe est partie d’un problème de chaleur à l’ENSEA pour concevoir une carte des températures intérieures estimées, et expliquer ce que cette carte permet ou non de décider. Le lecteur doit pouvoir suivre l’enquête, la collecte, la modélisation, la réalisation, les résultats et les perspectives sans consulter le dépôt.

Chaque chapitre visible dans le PDF correspond à un sous-dossier ; les fichiers qu’il contient sont des sous-sections de rédaction, pas des rapports autonomes. La racine de ce dossier accueillera, après assemblage, `rapport-final.md` (texte complet), `rapport-final.docx` (version Word mise en page) et `rapport-final.pdf` (version remise). Les modules Markdown restent la référence jusqu’au gel du texte. Les exports ne sont pas des sources de rédaction parallèles.

## Démarrage d’une mission de rédaction

1. Lire ce fichier, le [sommaire](SOMMAIRE.md) et le module attribué. Repérer le rôle des modules voisins pour ne pas répéter leur contenu.
2. Ouvrir seulement les sources utiles à ce module. Le [contexte du projet](../../.agents/context/index.md) sert à trouver les sources, pas à remplacer leur vérification. Pour le résultat final, identifier la version de référence de l’application et des données ; tant qu’elle n’est pas fixée, ne présenter aucun chiffre de couverture ou résultat comparatif comme définitif.
3. Vérifier les affirmations importantes, les unités, les visuels et les citations. Signaler les éléments manquants ou contradictoires dans un commentaire Markdown ou dans le retour de mission ; ne pas combler les trous par une invention.
4. Rédiger dans le fichier attribué, sauf demande explicite d’éditer ailleurs. Terminer sur une transition utile ou un renvoi, pas sur une nouvelle conclusion générale. Signaler les décisions transversales au responsable d’assemblage.

## Sources et niveau de preuve

- **Exigences académiques** : retrouver le sujet et les consignes officielles pour confirmer longueur, mise en page, citation et règles d’annexes. Le [brief de rédaction](../Info%20rendu/Indication%20rendu.md) indique les éléments à reprendre ; les [axes de travail](../Info%20rendu/axe%20a%20travaill%C3%A9%20pour%20l%27agent.md) orientent la discussion. Ne pas traiter ces notes comme un substitut au sujet officiel.
- **Historique** : partir de la [V1 principale](../V1%20rendu.md) pour préserver le travail initial. Une autre copie existe dans `Info rendu/` : comparer les passages utiles plutôt que supposer les deux textes identiques. Une intention dans la V1 n’est pas une fonctionnalité livrée.
- **État livré** : le [README](../../README.md) et les [documents de contexte](../../.agents/context/index.md) orientent vers les sources et les données de la version de référence. Les tests logiciels, analyses de scénarios et validations par mesures répondent à des questions différentes.
- **Mesures** : le [protocole Arduino/TMP36](../Protocole%20capteur%20temp%C3%A9rture.md) prépare une comparaison du classement thermique en période chaude. Une capture du moniteur série illustre l’acquisition, pas une validation du classement. N’affirmer qu’une campagne a été réalisée ou a confirmé le classement que si des relevés comparables et leurs conditions sont disponibles.
- **Comparaisons simulées** : dater les épisodes et préciser le périmètre, la version, les scénarios, les critères et les limites. Les anciens tableaux d’épisodes ne représentent pas automatiquement la version finale ni le Localisateur en direct.

Dans le texte, distinguer explicitement ce qui est **observé, mesuré, calculé, supposé ou proposé**. Employer « température intérieure estimée » pour la sortie du modèle et préciser les conditions du scénario. Ne pas assimiler cette estimation au confort ressenti. Distinguer une salle affichée, une salle avec estimation et une salle recommandable selon l’accès et l’usage.

## Équipe et répartition du travail

Le groupe de départ réunissait Pablo Cantini, Ilan Hagege et William (nom complet à confirmer). William a quitté l’école un mois avant la fin du projet. C’est une information de contexte interne : ne la mentionner dans le rapport que si elle aide à comprendre un changement dans l’organisation du projet, et rester factuel.

Ne pas prévoir de section « Répartition du travail » ni détailler les contributions individuelles, sauf si l’école l’exige. Raconter la démarche au « nous ». Si cela éclaire le déroulement du projet, une phrase dans l’introduction suffit : « Nous avons avancé en parallèle sur plusieurs aspects du projet, en prenant ensemble les décisions principales. » La couverture porte les noms confirmés de Pablo Cantini et Ilan Hagege. William peut être remercié pour sa participation aux premières étapes sans ajouter de nom de famille non confirmé.

## Style, format et visuels

- Écrire dans un français naturel, au niveau d’un rapport scientifique de Bac+3 : phrases directes, mots courants et pas de vocabulaire recherché pour faire savant. Ne pas utiliser de tiret cadratin. Employer « nous » pour les choix et les actions de l’équipe, et des formulations factuelles pour les résultats. Faire ressortir la voix du groupe par ses observations, ses hésitations et ses choix réels. Si l’équipe désigne un texte de référence, s’inspirer de son ton sans reprendre ses formulations mot pour mot.
- Simplifier les phrases, pas la méthode. Garder les termes techniques nécessaires et les définir au premier emploi. Préciser les sources, les hypothèses, les conditions, les unités et les critères de comparaison quand ils sont nécessaires pour comprendre ou vérifier un résultat. Expliquer ce que les résultats permettent de conclure et ce qu’ils ne permettent pas d’affirmer.
- Un module commence au niveau `##` ; ses subdivisions utilisent `###`. Les titres `#` de chapitres sont insérés lors de l’assemblage ; ne pas numéroter manuellement les titres, figures et tableaux dans les modules.
- Ajouter une image, un plan, un schéma ou une capture quand ce visuel explique mieux un choix, une méthode ou un résultat que le texte seul. Chaque figure ou tableau doit avoir un identifiant stable, une légende autonome et un renvoi dans le texte. Indiquer la source ou le crédit, les unités utiles, et la date ou la version lorsqu’elles éclairent le visuel. Employer des chemins relatifs et consigner les visuels prévus dans [le registre des visuels](visuels/REGISTRE.md). Ne pas déplacer ni dupliquer les originaux par défaut.
- Si un visuel utile manque, le signaler dans le registre et le demander à l’équipe en précisant ce qu’il doit montrer, où il sera placé et pourquoi il est utile. Par exemple : demander une capture du Localisateur où les filtres choisis et la salle mise en évidence sont visibles, pour illustrer le parcours de démonstration. Ne pas remplacer un visuel manquant par une image qui ferait croire à un résultat non documenté.
- Recenser tous les visuels demandés par la V1 et le brief, notamment les captures PlatformIO, le code d’acquisition et le moniteur série. Garder les figures de démonstration dans le corps ; placer les détails techniques en annexe lorsque les consignes le permettent. Ne pas coller de tableaux bruts si une synthèse lisible suffit.
- Citer les sources là où elles soutiennent une affirmation et centraliser leurs notices dans [la bibliographie de travail](bibliographie/REFERENCES.md). Ajouter un lien direct quand il aide à retrouver un document, une donnée ou un visuel. Un lien ne remplace pas une référence identifiable : vérifier auteurs ou organismes, titres, dates et pages avant export. Relier les références sociales ou anthropologiques à un fait, un usage ou un choix de représentation.

## Assemblage et contrôle final

Tester tôt un petit export Markdown → Word → PDF, par exemple avec Pandoc et un document Word de référence. Le test doit couvrir les chemins d’images depuis le fichier consolidé, les styles de titres, un tableau, la numérotation et les renvois, une équation et le sommaire. L’outil et le gabarit restent à confirmer ; aucun export n’est supposé automatique.

Assembler dans l’ordre du sommaire et exclure ce guide, le registre des visuels et les notes internes. Depuis la racine du dépôt, `python scripts/assemble-final-report.py` régénère le Markdown consolidé et `--check` vérifie qu’il correspond aux modules. Harmoniser le vocabulaire, supprimer les redites, relire les transitions et vérifier les preuves. Une fois le texte gelé, réserver Word à la mise en page ; toute correction de fond doit aussi être reportée dans la source Markdown. Avant remise, rouvrir le PDF et vérifier sommaire, pagination, figures, légendes, renvois, annexes et absence de marqueurs de rédaction.
