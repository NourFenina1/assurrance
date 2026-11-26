# Tunisia Insurance DW Professional Data

Synthetic but coherent insurance data for Tunisia, generated for Power BI analysis.

## Content
- Dimensions: Date, Agency, Product, Client, Agent, Claim Type, Payment Mode, Sales Channel, Contract Status, Payment Status, Claim Status, Renewal Status
- Facts: Contracts, Payments, Claims, Renewals

## Scale
- DimDate: 2021-01-01 to 2026-12-31
- DimClient: 20,000
- DimAgence: 18
- DimAgent: 250
- FactContrats: 35,000
- FactPaiements: ~250,000
- FactSinistres: up to 12,000
- FactRenouvellement: 35,000

## Notes
- Facts keep numeric measures and foreign keys only.
- Descriptive business values live in dedicated dimensions for a cleaner star schema.
- Values are synthetic, tuned to look realistic for Tunisian insurance reporting.
- File names are designed for Power BI import with a star schema.
