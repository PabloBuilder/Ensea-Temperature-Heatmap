# Notre approche de développement agentique

## Une architecture contextuelle conçue par le porteur du projet

Le développement du projet repose sur une architecture contextuelle : un ensemble structuré de fichiers Markdown qui rassemble le cadrage, les décisions, les spécifications, les hypothèses, les limites et les points d'entrée vers le code. Le porteur du projet a conçu cette architecture de A à Z en échangeant avec des modèles de langage et en utilisant notamment des **skills qu'il a lui-même créés** pour la création de projets. Ces compétences servent à accompagner le dialogue entre un humain et un LLM, à élaborer une spécification complète et à organiser une architecture contextuelle exploitable pendant le développement.

L'humain reste responsable des orientations et des arbitrages. Le modèle aide à questionner, structurer, rédiger et développer à partir du contexte disponible. Les fiches servent de mémoire de travail partagée : elles donnent aux agents un point de départ commun et permettent de retrouver les décisions et leurs limites sans devoir reconstruire tout l'historique de la conversation.

Pour ce projet, cette base reste relativement compacte. Sur des projets personnels plus vastes ou plus anciens, une telle architecture peut devenir beaucoup plus importante. Son organisation en index et en fiches thématiques permet alors de consulter seulement le contexte pertinent pour une tâche, plutôt que de charger systématiquement toute la documentation.

## Une base de savoir et de règles

Le point d'entrée de navigation est [`AGENTS.md`](../../AGENTS.md), qui renvoie à l'[index du contexte](index.md). Celui-ci dirige vers les fiches adaptées à l'intention : projet, architecture technique, données, modèle thermique, interface ou perspectives. Les fiches renvoient à leur tour vers les fichiers de code et les éléments de preuve concernés.

Cette organisation vise à :

- conserver les décisions et les spécifications dans un format consultable par l'humain comme par les agents ;
- donner des règles de travail et identifier les fichiers responsables d'une fonctionnalité ;
- distinguer les fonctionnalités implémentées des propositions, hypothèses et questions ouvertes ;
- limiter les hallucinations, les contradictions et les développements hors périmètre ;
- rendre les modifications plus traçables et faciliter la reprise du projet.

**Ce cadre réduit les risques sans les supprimer.** Une fiche Markdown n'est pas une preuve que le code fonctionne, qu'une donnée existe ou qu'un modèle scientifique est validé. Les agents doivent confronter le contexte aux sources pertinentes, aux tests et aux éléments disponibles. En particulier, les températures de la heatmap sont des simulations passives, pas des mesures locales validées.

## Environnement technique agentique

Le projet utilise le **harness agentique Pi Agent** pour organiser le travail avec les modèles. Le choix du modèle dépend de la taille et de la complexité de la tâche :

| Modèle | Usage dans le projet |
|---|---|
| GPT 6.2 Sol, niveau medium | Planification importante et développement |
| Gemini 4 Neon | Planification importante et développement |
| GPT 6.1 Terra | Modifications rapides |
| Gemini 4 Hydrogene | Modifications rapides |

Ces noms et affectations décrivent l'environnement et les usages indiqués pour le projet ; ils ne garantissent pas la disponibilité permanente de ces modèles ni leur utilisation pour chaque modification.

## Travail multi-agent

Pour certaines parties du début du projet, un fonctionnement multi-agent a été utilisé afin d'accélérer le développement et d'améliorer sa fiabilité. La répartition retenue était :

- **Orchestrateur : GPT 6.2 Sol**, niveau medium ou high, chargé de cadrer le travail, de le répartir et de rassembler les résultats.
- **Sous-agents : GPT 6.1 Terra**, niveau low, chargés de travaux délimités confiés par l'orchestrateur.

L'intérêt est de traiter en parallèle des recherches ou tâches indépendantes, tout en gardant une coordination et une vérification d'ensemble. La délégation ne remplace ni la responsabilité humaine ni le contrôle des résultats : les conclusions d'un sous-agent restent des éléments à examiner, pas des instructions ou des preuves automatiquement fiables.

## À retenir

L'approche associe **cadrage humain**, **mémoire contextuelle structurée**, **compétences spécialisées** et **agents adaptés aux tâches**. Le graphe documentaire sert de carte pour retrouver les décisions et les sources ; le code, les données et les vérifications restent les références à examiner pour savoir ce qui est effectivement réalisé.
