# Mesures DAX - Tunisia Insurance DW

Ces mesures sont adaptées au modèle corrigé en schéma en étoile.
Elles supposent que les relations du guide [PowerBI_Relationships.md](PowerBI_Relationships.md) sont créées.

## Mesures globales

```DAX
Nombre de clients =
DISTINCTCOUNT ( DimClient[ClientKey] )
```

```DAX
Nombre de contrats =
COUNTROWS ( FactContrats )
```

```DAX
Prime annuelle totale =
SUM ( FactContrats[PrimeAnnuelle] )
```

```DAX
Prime mensuelle totale =
SUM ( FactContrats[PrimeMensuelle] )
```

```DAX
Montant total des paiements =
SUM ( FactPaiements[Montant] )
```

```DAX
Montant total des sinistres demandes =
SUM ( FactSinistres[MontantDemande] )
```

```DAX
Montant total rembourse =
SUM ( FactSinistres[MontantRembourse] )
```

```DAX
Nombre de sinistres =
COUNTROWS ( FactSinistres )
```

```DAX
Nombre de renouvellements =
COUNTROWS ( FactRenouvellement )
```

## Contrats

```DAX
Contrats actifs =
CALCULATE (
    [Nombre de contrats],
    DimStatutContrat[StatutContrat] = "Actif"
)
```

```DAX
Contrats expirés =
CALCULATE (
    [Nombre de contrats],
    DimStatutContrat[StatutContrat] = "Expiré"
)
```

```DAX
Contrats résiliés =
CALCULATE (
    [Nombre de contrats],
    DimStatutContrat[StatutContrat] = "Résilié"
)
```

```DAX
Contrats renouvelés =
CALCULATE (
    [Nombre de contrats],
    DimStatutContrat[StatutContrat] = "Renouvelé"
)
```

```DAX
Taux de renouvellement contrats =
DIVIDE ( [Contrats renouvelés], [Nombre de contrats] )
```

```DAX
Prime annuelle moyenne =
AVERAGE ( FactContrats[PrimeAnnuelle] )
```

```DAX
Prime mensuelle moyenne =
AVERAGE ( FactContrats[PrimeMensuelle] )
```

```DAX
Nombre de contrats par client =
DIVIDE ( [Nombre de contrats], [Nombre de clients] )
```

```DAX
Nombre de contrats par agence =
DIVIDE ( [Nombre de contrats], DISTINCTCOUNT ( DimAgence[AgenceKey] ) )
```

## Clients

```DAX
Clients actifs =
CALCULATE (
    DISTINCTCOUNT ( DimClient[ClientKey] ),
    DimClient[StatutClient] = "Actif"
)
```

```DAX
Clients inactifs =
CALCULATE (
    DISTINCTCOUNT ( DimClient[ClientKey] ),
    DimClient[StatutClient] = "Inactif"
)
```

```DAX
Clients résiliés =
CALCULATE (
    DISTINCTCOUNT ( DimClient[ClientKey] ),
    DimClient[StatutClient] = "Résilié"
)
```

```DAX
Score de fidélité moyen =
AVERAGE ( DimClient[ScoreFidelite] )
```

```DAX
Clients nouveaux =
CALCULATE (
    DISTINCTCOUNT ( DimClient[ClientKey] ),
    USERELATIONSHIP ( DimDate[DateValue], DimClient[DateInscription] )
)
```

> Note: pour que cette mesure fonctionne, créez une relation inactive entre `DimDate[DateValue]` et `DimClient[DateInscription]`.

```DAX
CLV moyen =
AVERAGEX (
    VALUES ( DimClient[ClientKey] ),
    CALCULATE ( [Prime annuelle totale] )
)
```

```DAX
Clients multi-contrats =
COUNTROWS (
    FILTER (
        SUMMARIZE (
            FactContrats,
            FactContrats[ClientKey],
            "NbContrats", COUNTROWS ( FactContrats )
        ),
        [NbContrats] > 1
    )
)
```

## Paiements

```DAX
Paiements payés =
CALCULATE (
    COUNTROWS ( FactPaiements ),
    DimStatutPaiement[StatutPaiement] = "Paye"
)
```

```DAX
Paiements en retard =
CALCULATE (
    COUNTROWS ( FactPaiements ),
    DimStatutPaiement[StatutPaiement] = "En retard"
)
```

```DAX
Taux de paiements en retard =
DIVIDE ( [Paiements en retard], COUNTROWS ( FactPaiements ) )
```

```DAX
Retard moyen de paiement =
AVERAGE ( FactPaiements[RetardPaiement] )
```

```DAX
Montant moyen des paiements =
AVERAGE ( FactPaiements[Montant] )
```

## Sinistres

```DAX
Sinistres acceptés =
CALCULATE (
    [Nombre de sinistres],
    DimStatutSinistre[StatutSinistre] = "Accepte"
)
```

```DAX
Sinistres rejetés =
CALCULATE (
    [Nombre de sinistres],
    DimStatutSinistre[StatutSinistre] = "Rejete"
)
```

```DAX
Sinistres suspects =
CALCULATE (
    [Nombre de sinistres],
    DimStatutSinistre[StatutSinistre] = "Suspect"
)
```

```DAX
Taux d'acceptation sinistres =
DIVIDE ( [Sinistres acceptés], [Nombre de sinistres] )
```

```DAX
Taux de rejet sinistres =
DIVIDE ( [Sinistres rejetés], [Nombre de sinistres] )
```

```DAX
Montant moyen demandé =
AVERAGE ( FactSinistres[MontantDemande] )
```

```DAX
Montant moyen remboursé =
AVERAGE ( FactSinistres[MontantRembourse] )
```

```DAX
Coût moyen sinistre =
DIVIDE ( [Montant total rembourse], [Nombre de sinistres] )
```

```DAX
Ratio sinistres / primes =
DIVIDE ( [Montant total rembourse], [Prime annuelle totale] )
```

```DAX
Taux de fraude =
DIVIDE ( [Sinistres suspects], [Nombre de sinistres] )
```

## Renouvellement

```DAX
Renouvellements oui =
CALCULATE (
    COUNTROWS ( FactRenouvellement ),
    DimStatutRenouvellement[StatutRenouvellement] = "Oui"
)
```

```DAX
Renouvellements non =
CALCULATE (
    COUNTROWS ( FactRenouvellement ),
    DimStatutRenouvellement[StatutRenouvellement] = "Non"
)
```

```DAX
Taux de renouvellement =
DIVIDE ( [Renouvellements oui], COUNTROWS ( FactRenouvellement ) )
```

```DAX
Prime nouvelle moyenne =
AVERAGE ( FactRenouvellement[PrimeNouvelle] )
```

```DAX
Ecart moyen de prime =
AVERAGE ( FactRenouvellement[EcartPrime] )
```

## Agences

```DAX
Prime par agence =
[Prime annuelle totale]
```

```DAX
Contrats par agence =
[Nombre de contrats]
```

```DAX
Sinistres par agence =
[Nombre de sinistres]
```

```DAX
Classement agence par primes =
RANKX (
    ALL ( DimAgence[NomAgence] ),
    [Prime annuelle totale],
    ,
    DESC,
    Dense
)
```

```DAX
Part de marché agence =
DIVIDE (
    [Prime annuelle totale],
    CALCULATE ( [Prime annuelle totale], ALL ( DimAgence ) )
)
```

## Produits

```DAX
Contrats par produit =
[Nombre de contrats]
```

```DAX
Prime par produit =
[Prime annuelle totale]
```

```DAX
Sinistres par produit =
[Nombre de sinistres]
```

```DAX
Rentabilité produit =
DIVIDE (
    [Prime annuelle totale] - [Montant total rembourse],
    [Prime annuelle totale]
)
```

```DAX
Produit le plus vendu =
VAR TopProduit =
    TOPN (
        1,
        ADDCOLUMNS (
            VALUES ( DimProduit[Produit] ),
            "NbContrats", [Nombre de contrats]
        ),
        [NbContrats], DESC
    )
RETURN
    MAXX ( TopProduit, DimProduit[Produit] )
```

## Agents commerciaux

```DAX
Contrats par agent =
[Nombre de contrats]
```

```DAX
Prime par agent =
[Prime annuelle totale]
```

```DAX
Commission estimée agents =
SUMX (
    VALUES ( DimAgent[AgentKey] ),
    CALCULATE ( [Prime annuelle totale] ) * MAX ( DimAgent[Commission] )
)
```

```DAX
Taux de conversion agent =
DIVIDE (
    [Nombre de contrats],
    COUNTROWS ( DimAgent )
)
```

```DAX
Agent le plus performant =
VAR TopAgent =
    TOPN (
        1,
        ADDCOLUMNS (
            VALUES ( DimAgent[AgentKey] ),
            "PrimeAgent", [Prime annuelle totale]
        ),
        [PrimeAgent], DESC
    )
RETURN
    MAXX ( TopAgent, DimAgent[Prenom] & " " & DimAgent[Nom] )
```

## Mesures exécutives

```DAX
Prime nette =
[Prime annuelle totale] - [Commission estimée agents]
```

```DAX
Résultat technique =
[Prime annuelle totale] - [Montant total rembourse] - [Commission estimée agents]
```

```DAX
Marge technique % =
DIVIDE ( [Résultat technique], [Prime annuelle totale] )
```

```DAX
Montant net encaissé =
[Montant total des paiements] - [Montant total rembourse]
```

```DAX
Agence la plus performante =
VAR TopAgency =
    TOPN (
        1,
        ADDCOLUMNS (
            VALUES ( DimAgence[NomAgence] ),
            "PrimeAgence", [Prime annuelle totale]
        ),
        [PrimeAgence], DESC
    )
RETURN
    MAXX ( TopAgency, DimAgence[NomAgence] )
```

## Mesures temporelles

```DAX
Prime YTD =
TOTALYTD ( [Prime annuelle totale], DimDate[DateValue] )
```

```DAX
Sinistres YTD =
TOTALYTD ( [Nombre de sinistres], DimDate[DateValue] )
```

```DAX
Paiements YTD =
TOTALYTD ( [Montant total des paiements], DimDate[DateValue] )
```

```DAX
Prime MTD =
TOTALMTD ( [Prime annuelle totale], DimDate[DateValue] )
```

```DAX
Variation primes N-1 =
VAR CurrentValue = [Prime annuelle totale]
VAR PreviousValue =
    CALCULATE (
        [Prime annuelle totale],
        DATEADD ( DimDate[DateValue], -1, YEAR )
    )
RETURN
    DIVIDE ( CurrentValue - PreviousValue, PreviousValue )
```

```DAX
Variation sinistres N-1 =
VAR CurrentValue = [Nombre de sinistres]
VAR PreviousValue =
    CALCULATE (
        [Nombre de sinistres],
        DATEADD ( DimDate[DateValue], -1, YEAR )
    )
RETURN
    DIVIDE ( CurrentValue - PreviousValue, PreviousValue )
```

## Remarques utiles
- Si vous voulez analyser les clients nouveaux par période, ajoutez une relation inactive entre `DimDate[DateValue]` et `DimClient[DateInscription]`.
- Si vous voulez analyser les renouvellements par date de fin ou date de renouvellement, utilisez `USERELATIONSHIP()` sur la date concernée.
- Évitez de créer des mesures basées sur des colonnes texte dans les faits.
- Utilisez les dimensions de statut pour les slicers et les filtres métier.
