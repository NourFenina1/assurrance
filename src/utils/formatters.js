export const formatCurrency = (value) =>
  new Intl.NumberFormat('fr-TN', {
    style: 'currency',
    currency: 'TND',
    maximumFractionDigits: 0
  }).format(Number(value || 0));

export const formatCompactCurrency = (value) =>
  new Intl.NumberFormat('fr-TN', {
    style: 'currency',
    currency: 'TND',
    notation: 'compact',
    maximumFractionDigits: 1
  }).format(Number(value || 0));

export const formatNumber = (value) =>
  new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 0 }).format(Number(value || 0));

export const formatPercent = (value) =>
  new Intl.NumberFormat('fr-FR', {
    style: 'percent',
    maximumFractionDigits: 1
  }).format(Number(value || 0));

export const formatOneDecimal = (value) =>
  new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 1 }).format(Number(value || 0));

export const monthLabel = (year, month) => `${String(month).padStart(2, '0')}/${year}`;
