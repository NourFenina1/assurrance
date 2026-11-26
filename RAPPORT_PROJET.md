# Rapport de synthèse du projet : Tunisia Insurance Analytics Hub

## 1. Contexte du projet

Le projet consiste à concevoir une plateforme d’analyse et de visualisation pour une compagnie d’assurance en Tunisie. Il a pour objectif de centraliser les données métier, d’analyser les performances de l’activité et de proposer des tableaux de bord exploitable par les décideurs.

Le système s’appuie sur une approche de data warehouse orientée décisionnel, en combinant des données structurées de type dimension/fait, des indicateurs de performance et des visualisations interactives.

---

## 2. Objectif général

L’objectif principal du projet est de :

- transformer les données d’assurance en informations utiles pour la gestion ;
- présenter des tableaux de bord de pilotage pour la direction ;
- analyser les performances commerciales, financières et opérationnelles ;
- faciliter la prise de décision à travers des indicateurs clés ;
- proposer une base exploitable pour une intégration Power BI ou une exploitation plus avancée.

---

## 3. Description du projet

Le projet est une application web développée en React, destinée à présenter un ensemble de dashboards métier autour des activités d’assurance. Il contient :

- une page d’accueil qui présente le périmètre du projet ;
- plusieurs dashboards spécialisés :
  - exécutif ;
  - commercial ;
  - sinistres ;
  - paiements et renouvellements ;
- une page dédiée à Power BI avec recommandations de visualisation et composants d’intégration ;
- des données structurées dans un modèle de type étoile (star schema).

Le projet a été pensé comme un outil de démonstration et de pilotage, tout en restant facilement extensible pour des usages réels de reporting et d’analyse.

---

## 4. Modèle de données et structure du projet

Le projet exploite des fichiers CSV représentant un entrepôt de données (data warehouse) avec plusieurs dimensions et faits.

### 4.1 Dimensions principales

Les dimensions incluent notamment :

- Agence ;
- Agent ;
- Canal de vente ;
- Client ;
- Date ;
- Mode de paiement ;
- Produit ;
- Statut du contrat ;
- Statut de paiement ;
- Statut de renouvellement ;
- Statut du sinistre ;
- Type de sinistre.

### 4.2 Faits principaux

Les tables de faits du projet comprennent :

- FactContrats ;
- FactPaiements ;
- FactRenouvellement ;
- FactSinistres.

Cette organisation permet de relier les indicateurs d’activité aux dimensions contextuelles (temps, produit, client, canal, agence, etc.), ce qui est essentiel pour les analyses décisionnelles.

---

## 5. Technologies utilisées

### 5.1 Front-end

- React : bibliothèque JavaScript pour la construction de l’interface utilisateur.
- Vite : outil de développement rapide pour lancer et construire l’application.
- React Router DOM : gestion des routes et navigation entre les pages du tableau de bord.
- Context API : gestion des filtres et des états globaux de l’application.

### 5.2 Visualisation et analyse des données

- Recharts : bibliothèque utilisée pour construire les graphiques et indicateurs visuels.
- Lucide React : icônes modernes pour améliorer l’ergonomie de l’interface.
- PapaParse : parsing des fichiers CSV pour l’import des données.

### 5.3 Intégration Power BI

- powerbi-client
- powerbi-client-react

Ces bibliothèques permettent d’intégrer des rapports Power BI dans l’application et de préparer un environnement de reporting visuel moderne.

### 5.4 Données et architecture de traitement

- Fichiers CSV sources
- Modèle de données analytique de type star schema
- Données préalablement structurées pour l’exploitation dans les tableaux de bord

---

## 6. Outils utilisés

Les outils majeurs utilisés pour la réalisation du projet sont :

- VS Code : environnement de développement principal ;
- Node.js et npm : gestion des dépendances et exécution de l’application ;
- Git / GitHub : gestion du versionnement du projet ;
- Power BI : visualisation avancée et reporting analytique ;
- Navigateur web : test et validation des interfaces ;
- CSV / Excel : préparation et vérification des données.

---

## 7. Applications et logiciels utilisés

Le projet a été développé et exploité avec plusieurs applications :

1. Visual Studio Code
   - écriture du code ;
   - organisation des composants ;
   - navigation entre fichiers ;
   - debug et test.

2. Node.js / npm
   - installation des dépendances ;
   - lancement du projet en mode développement ;
   - génération du build de production.

3. Power BI
   - création de visualisations avancées ;
   - analyses de performances ;
   - préparation de recommandations de rapport.

4. GitHub / gestion de projet
   - sauvegarde du code ;
   - suivi des évolutions ;
   - travail collaboratif ou historique de développement.

5. Navigateur web
   - validation de l’interface ;
   - test des routes, filtres et composants de dashboard.

---

## 8. Tâches réalisées dans le projet

Les tâches effectuées pour la mise en place du projet comprennent plusieurs étapes :

### 8.1 Analyse du besoin

- identification des besoins métiers liés à la performance commerciale et opérationnelle ;
- détermination des indicateurs clés à suivre ;
- définition des dimensions et des mesures d’analyse.

### 8.2 Étude des données

- analyse des fichiers CSV de référence ;
- vérification de la qualité des données ;
- identification des tables de faits et des dimensions ;
- compréhension des relations entre les entités.

### 8.3 Conception du système analytique

- mise en place d’un modèle de données analytique de type étoile ;
- structuration des dimensions et des faits ;
- préparation des éléments nécessaires à l’analyse décisionnelle.

### 8.4 Développement de l’application web

- création de l’architecture React du projet ;
- mise en place de la navigation entre les pages ;
- développement des composants de dashboard ;
- intégration de cartes KPI, filtres et graphiques ;
- conception d’une interface claire et professionnelle.

### 8.5 Implémentation des fonctionnalités

- affichage des KPI ;
- filtrage des données par période, produit, canal ou autre critère ;
- visualisation sous forme de graphiques ;
- organisation des tableaux de bord par thématique métier ;
- préparation d’une page dédiée à l’intégration Power BI.

### 8.6 Documentation technique

- rédaction de la documentation du projet ;
- préparation des guides de mise en route ;
- description des variables d’environnement Power BI ;
- élaboration de recommandations de mesures DAX et visuels.

---

## 9. Fonctionnalités principales du projet

Le système offre plusieurs fonctionnalités majeures :

- tableau de bord exécutif ;
- tableau de bord commercial ;
- tableau de bord des sinistres ;
- tableau de bord des paiements et renouvellements ;
- vue d’accueil du périmètre du système ;
- intégration d’éléments Power BI ;
- filtres interactifs pour faciliter l’analyse ;
- visualisation dynamique des tendances et performances.

---

## 10. Points forts du projet

- architecture moderne basée sur React ;
- utilisation d’un modèle analytique structuré ;
- interface utilisateur professionnelle et claire ;
- intégration de plusieurs dimensions analytiques ;
- compatibilité avec des outils de reporting modernes comme Power BI ;
- documentation bien organisée pour la compréhension et la maintenance.

---

## 11. Conclusion

Le projet Tunisia Insurance Analytics Hub représente une solution complète de pilotage et de visualisation des données d’assurance. Il allie les compétences de développement front-end, d’analyse de données, de modélisation analytique et de reporting décisionnel.

Ce projet montre une démarche professionnelle allant de la collecte des données à la conception d’outils de décision, en passant par la visualisation, le filtrage et l’intégration du reporting Power BI. Il constitue ainsi un bon exemple de projet d’analyse de données appliquée à un contexte métier réel.

---

## 12. Synthèse courte pour le rapport

Le projet a été réalisé à l’aide de React, Vite, Recharts, Power BI, Node.js et des fichiers CSV d’un data warehouse métier. Il a permis de concevoir un ensemble de dashboards d’analyse pour les domaines exécutif, commercial, sinistres et paiements. Les tâches réalisées incluent l’analyse des données, la modélisation des dimensions et faits, le développement de l’interface utilisateur, la mise en place des filtres, la création des graphiques, l’intégration Power BI et la rédaction de la documentation technique. Ce projet démontre la capacité à transformer des données brutes en outils d’aide à la décision.
