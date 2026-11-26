# Revue DAX et améliorations recommandées

Base d'analyse :
- `PowerBI_Measures_DAX.md`
- `PowerBI_Relationships.md`
- schéma SQL `create_dw.sql`
- vérification des données CSV livrées

## 1) Constats vérifiés sur le dataset fourni

### 1.1 Mesures de retard de paiement
Dans les données fournies, tous les enregistrements de `FactPaiements` sont rattachés au statut `Paye`.
La mesure actuelle :

```DAX
Paiements en retard =
CALCULATE (
    COUNTROWS ( FactPaiements ),
    DimStatutPaiement[StatutPaiement] = "En retard"
)
```

retournera donc **0** sur ce dataset, alors que la colonne `FactPaiements[RetardPaiement]` contient bien des retards.

### 1.2 Taux de conversion agent
Le modèle ne contient **aucune table de prospects / leads / opportunités**. Le `Taux de conversion agent` n'est donc pas calculable de manière fiable.

### 1.3 Clé de date harmonisée
`FactPaiements` possède `DateKey`, mais `FactContrats`, `FactSinistres` et `FactRenouvellement` s'appuient surtout sur des colonnes DATE (`DateSouscription`, `DateDeclaration`, `DateRenouvellement`).
Pour une intelligence temporelle plus robuste, il est préférable d'uniformiser sur `DateKey`.

### 1.4 Fraude
Le modèle contient déjà `FactSinistres[FraudeFlag]`, plus fiable pour un taux de fraude que le seul statut `Suspect`.

---

## 2) Mesures DAX corrigées / ajoutées

### Base paiements
```DAX
Nombre de paiements =
COUNTROWS ( FactPaiements )
```

```DAX
Paiements en retard =
CALCULATE (
    [Nombre de paiements],
    FILTER ( FactPaiements, FactPaiements[RetardPaiement] > 0 )
)
```

```DAX
Paiements à temps =
[Nombre de paiements] - [Paiements en retard]
```

```DAX
Taux de paiements en retard =
DIVIDE ( [Paiements en retard], [Nombre de paiements] )
```

```DAX
Retard moyen de paiement (retards seuls) =
AVERAGEX (
    FILTER ( FactPaiements, FactPaiements[RetardPaiement] > 0 ),
    FactPaiements[RetardPaiement]
)
```

### Fraude et sinistres
```DAX
Sinistres frauduleux =
CALCULATE (
    COUNTROWS ( FactSinistres ),
    FILTER ( FactSinistres, FactSinistres[FraudeFlag] = TRUE () )
)
```

```DAX
Taux de fraude =
DIVIDE ( [Sinistres frauduleux], [Nombre de sinistres] )
```

```DAX
Taux de remboursement sinistres =
DIVIDE ( [Montant total rembourse], [Montant total des sinistres demandes] )
```

### Renouvellements
```DAX
Contrats renouvelés (fact) =
CALCULATE (
    COUNTROWS ( FactRenouvellement ),
    DimStatutRenouvellement[StatutRenouvellement] = "Oui"
)
```

```DAX
Taux de renouvellement fiable =
DIVIDE ( [Contrats renouvelés (fact)], COUNTROWS ( FactRenouvellement ) )
```

### Performance agents
À la place du taux de conversion :

```DAX
Objectif annuel agents =
SUMX (
    VALUES ( DimAgent[AgentKey] ),
    MAX ( DimAgent[ObjectifMensuel] ) * 12
)
```

```DAX
Taux d'atteinte objectif agents =
DIVIDE ( [Prime annuelle totale], [Objectif annuel agents] )
```

### Temps
```DAX
Prime N-1 =
CALCULATE (
    [Prime annuelle totale],
    DATEADD ( DimDate[DateValue], -1, YEAR )
)
```

```DAX
Variation primes N-1 % =
DIVIDE ( [Prime annuelle totale] - [Prime N-1], [Prime N-1] )
```

---

## 3) Recommandations de modélisation Power BI
1. Ajouter une `DateKey` calculée sur `FactContrats`, `FactSinistres` et `FactRenouvellement`.
2. Marquer `DimDate` comme table de dates.
3. Garder les relations `1:*` en sens unique dimension -> fait.
4. Utiliser `USERELATIONSHIP()` pour les dates secondaires (`DateCloture`, `DateInscription`, etc.).
5. Créer une table de prospects si vous voulez mesurer une vraie conversion commerciale.
