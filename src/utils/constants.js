export const DATA_FILES = {
  agencies: '/data/DimAgence.csv',
  agents: '/data/DimAgent.csv',
  channels: '/data/DimCanalVente.csv',
  clients: '/data/DimClient.csv',
  dates: '/data/DimDate.csv',
  paymentModes: '/data/DimModePaiement.csv',
  products: '/data/DimProduit.csv',
  contractStatus: '/data/DimStatutContrat.csv',
  paymentStatus: '/data/DimStatutPaiement.csv',
  renewalStatus: '/data/DimStatutRenouvellement.csv',
  claimStatus: '/data/DimStatutSinistre.csv',
  claimTypes: '/data/DimTypeSinistre.csv',
  contracts: '/data/FactContrats.csv',
  payments: '/data/FactPaiements.csv',
  renewals: '/data/FactRenouvellement.csv',
  claims: '/data/FactSinistres.csv'
};

export const NAV_ITEMS = [
  { label: 'Accueil', to: '/' },
  { label: 'Exécutif', to: '/executive' },
  { label: 'Commercial', to: '/commercial' },
  { label: 'Sinistres', to: '/sinistres' },
  { label: 'Paiements', to: '/paiements' },
  { label: 'Machine learning', to: '/modeles' },
  { label: 'Power BI', to: '/power-bi' }
];

export const COLOR_PALETTE = ['#0f4c81', '#00a6a6', '#f4b400', '#ef6c57', '#6f42c1', '#1f8ef1', '#32c48d', '#ff8f3d'];
