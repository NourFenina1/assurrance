# Tunisia Insurance Analytics Hub

Application React professionnelle construite à partir du projet **Tunisia_Insurance_DW_Professional_StarSchema**.

## Ce que contient le projet
- Une **page d'accueil** présentant le périmètre du data warehouse.
- 4 **dashboards métier** : exécutif, commercial, sinistres, paiements & renouvellements.
- Une **page Power BI** avec recommandations de visuels + composants d'embarquement prêts à brancher.
- Les **données sources** livrées dans `source-data/original/`.
- Une revue des mesures DAX et un guide de visuels dans `docs/`.

## Démarrage
```bash
npm install
npm run dev
```

## Build de production
```bash
npm run build
```

## Variables d'environnement Power BI
Copiez `.env.example` en `.env` puis renseignez vos paramètres d'embed :
- `VITE_POWERBI_EXECUTIVE_EMBED_URL`
- `VITE_POWERBI_EXECUTIVE_REPORT_ID`
- `VITE_POWERBI_EXECUTIVE_ACCESS_TOKEN`
- `VITE_POWERBI_CLAIMS_EMBED_URL`
- `VITE_POWERBI_CLAIMS_REPORT_ID`
- `VITE_POWERBI_CLAIMS_ACCESS_TOKEN`
- `VITE_POWERBI_COLLECTIONS_EMBED_URL`
- `VITE_POWERBI_COLLECTIONS_REPORT_ID`
- `VITE_POWERBI_COLLECTIONS_ACCESS_TOKEN`

## Hypothèses clés
- Les dashboards React sont **immédiatement exploitables** avec les CSV fournis.
- L'embarquement Power BI nécessite la publication de rapports dans Power BI Service.
- Les améliorations DAX proposées sont documentées dans `docs/PowerBI_Measures_DAX_Improved.md`.
