# Relations Power BI - Tunisia Insurance DW

Modèle recommandé: schéma en étoile, avec relations de type `1:*` et filtrage à sens unique depuis les dimensions vers les tables de faits.

## Règles générales
- Cardinalité: `1:*`
- Direction du filtre: `Single` de la dimension vers la table de faits
- Relations actives: oui, sauf cas particulier de dates alternatives
- Éviter les relations bidirectionnelles sauf besoin très précis
- Utiliser `DimDate` comme table de dates principale

## Relations à créer

### DimDate
- `DimDate[DateKey]` -> `FactPaiements[DateKey]`
- `DimDate[DateValue]` -> `FactContrats[DateSouscription]` si vous utilisez une date date-only au lieu d'un key
- `DimDate[DateValue]` -> `FactSinistres[DateDeclaration]`
- `DimDate[DateValue]` -> `FactSinistres[DateCloture]` avec relation inactive si vous voulez garder une seule relation active par table
- `DimDate[DateValue]` -> `FactRenouvellement[DateRenouvellement]`

Recommandation pratique:
- Garder `DimDate[DateKey]` vers les faits quand une colonne `DateKey` est présente.
- Si la table de faits ne possède qu'une date texte/DATE, créer une colonne `DateKey` calculée pour uniformiser le modèle.

### DimClient
- `DimClient[ClientKey]` -> `FactContrats[ClientKey]`
- `DimClient[ClientKey]` -> `FactPaiements[ClientKey]`
- `DimClient[ClientKey]` -> `FactSinistres[ClientKey]`

### DimAgence
- `DimAgence[AgenceKey]` -> `FactContrats[AgenceKey]`
- `DimAgence[AgenceKey]` -> `FactSinistres[AgenceKey]`
- `DimAgence[AgenceKey]` -> `DimAgent[AgenceKey]` n'est pas recommandé ici, car `DimAgent` contient déjà `AgenceKey` comme attribut; gardez la relation logique via mesures ou remplacez par une vraie `DimAgence` dans l'agent si besoin.

### DimProduit
- `DimProduit[ProduitKey]` -> `FactContrats[ProduitKey]`
- `DimProduit[ProduitKey]` -> `FactSinistres[ProduitKey]`

### DimAgent
- `DimAgent[AgentKey]` -> `FactContrats[AgentKey]`

### DimModePaiement
- `DimModePaiement[ModePaiementKey]` -> `FactPaiements[ModePaiementKey]`

### DimCanalVente
- `DimCanalVente[CanalVenteKey]` -> `FactContrats[CanalVenteKey]`

### DimTypeSinistre
- `DimTypeSinistre[TypeSinistreKey]` -> `FactSinistres[TypeSinistreKey]`

### DimStatutContrat
- `DimStatutContrat[StatutContratKey]` -> `FactContrats[StatutContratKey]`

### DimStatutPaiement
- `DimStatutPaiement[StatutPaiementKey]` -> `FactPaiements[StatutPaiementKey]`

### DimStatutSinistre
- `DimStatutSinistre[StatutSinistreKey]` -> `FactSinistres[StatutSinistreKey]`

### DimStatutRenouvellement
- `DimStatutRenouvellement[StatutRenouvellementKey]` -> `FactRenouvellement[StatutRenouvellementKey]`

## Modèle cible résumé

### Dimensions
- `DimDate`
- `DimClient`
- `DimAgence`
- `DimProduit`
- `DimAgent`
- `DimModePaiement`
- `DimCanalVente`
- `DimTypeSinistre`
- `DimStatutContrat`
- `DimStatutPaiement`
- `DimStatutSinistre`
- `DimStatutRenouvellement`

### Faits
- `FactContrats`
- `FactPaiements`
- `FactSinistres`
- `FactRenouvellement`

## Conseils de modélisation
- Conserver une seule table de dates active pour les mesures principales.
- Pour les dates secondaires, utiliser des relations inactives et `USERELATIONSHIP()` dans DAX.
- Garder les colonnes texte métier dans les dimensions, pas dans les faits.
- Les faits doivent rester centrés sur les mesures: montants, primes, délais, compteurs, flags.

## Ordre recommandé de création dans Power BI
1. Importer toutes les dimensions.
2. Importer toutes les tables de faits.
3. Créer les relations `1:*`.
4. Vérifier les types de données des clés.
5. Marquer `DimDate` comme table de dates.
6. Tester les mesures de base: primes, paiements, sinistres, renouvellements.
