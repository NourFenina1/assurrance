# Guide de mise en place Power BI

## Dashboards recommandés

### 1. Dashboard exécutif
**Visuels cibles**
- Cartes KPI: primes, paiements, sinistres remboursés, marge technique
- Graphique combiné: primes / paiements / sinistres par mois
- Jauge: marge technique %
- Camembert: statuts contrat
- Barres horizontales: top agences

**Slicers recommandés**
- Année
- Gouvernorat
- Agence
- Produit
- Statut contrat

### 2. Dashboard commercial
**Visuels cibles**
- Camembert: mix canaux de vente
- Barres horizontales: primes par famille produit
- Nuage de points: performance agents
- Barres: top agences

**Slicers recommandés**
- Année
- Canal de vente
- Produit / famille
- Agence
- Gouvernorat

### 3. Dashboard sinistres
**Visuels cibles**
- Jauges: taux d'acceptation, taux de fraude, taux de remboursement
- Graphique combiné: nombre et coût des sinistres dans le temps
- Camembert: statuts sinistres
- Barres: types de sinistres
- Barres + ligne: loss ratio par produit

**Slicers recommandés**
- Année
- Produit
- Type sinistre
- Statut sinistre
- Agence

### 4. Dashboard paiements & renouvellements
**Visuels cibles**
- Aire + ligne: encaissements et taux de retard
- Jauge: part des paiements à temps
- Camembert: modes de paiement
- Barres: gouvernorats à risque
- Ligne / colonnes: taux de renouvellement

**Slicers recommandés**
- Année
- Mode de paiement
- Produit
- Agence
- Canal

## Embarquer les rapports dans l'app React
1. Publier vos rapports dans Power BI Service.
2. Créer un accès d'embed.
3. Renseigner les variables de `.env`.
4. L'app activera automatiquement les blocs d'embarquement sur la page `Power BI`.
