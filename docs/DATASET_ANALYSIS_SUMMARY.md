# Synthèse analytique du dataset fourni

## Volumétrie vérifiée
- Clients: **20 000**
- Contrats: **35 000**
- Paiements: **254 667**
- Sinistres: **3 888**
- Renouvellements: **35 000**

## Agrégats vérifiés
- Prime annuelle totale: **97 223 520 TND**
- Paiements encaissés: **97 027 584,52 TND**
- Sinistres remboursés: **5 353 284,48 TND**

## Répartition observée
### Statuts contrat
- Renouvelé: **21 556**
- Actif: **6 791**
- Expiré: **3 704**
- Résilié: **2 949**

### Statuts sinistres
- Accepté: **2 986**
- Rejeté: **821**
- Suspect: **81**

### Renouvellements
- Oui: **27 394**
- Non: **7 606**

## Observations métier utiles
1. Le portefeuille est fortement orienté renouvellement.
2. Les statuts de paiement ne permettent pas, seuls, d'identifier les retards; la colonne `RetardPaiement` doit être exploitée.
3. Les produits les plus contributifs en prime sont:
   - Assurance Vie
   - Assurance Auto
   - Assurance Professionnelle
   - Assurance Multirisque
4. L'agence la plus contributive en prime sur le dataset fourni est **Agence Tunis Centre**.
