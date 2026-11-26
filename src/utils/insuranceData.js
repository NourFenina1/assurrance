import Papa from 'papaparse';
import { DATA_FILES } from './constants';

const parseCsv = async (url) => {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Impossible de charger ${url} (${response.status})`);
  }

  const text = await response.text();
  return new Promise((resolve, reject) => {
    Papa.parse(text, {
      header: true,
      skipEmptyLines: true,
      dynamicTyping: true,
      complete: ({ data, errors }) => {
        if (errors.length) {
          reject(new Error(`Erreur de lecture du fichier ${url} : ${errors[0].message}`));
          return;
        }
        resolve(data);
      },
      error: (error) => reject(new Error(`Erreur de lecture du fichier ${url} : ${error.message}`))
    });
  });
};

const toMonthKey = (value) => {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  return {
    year: date.getFullYear(),
    month: date.getMonth() + 1,
    sortKey: `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
  };
};

const safeDivide = (a, b) => (b ? a / b : 0);

const applyFilters = (rows, filters, dateField = 'year') =>
  rows.filter((row) => {
    const yearMatch = !filters.years.length || filters.years.includes(String(row[dateField]));
    const govMatch = !filters.governorats.length || filters.governorats.includes(row.governorat || row.gouvernorat || row.clientGovernorate);
    const agencyMatch = !filters.agencies.length || filters.agencies.includes(row.agencyName);
    const agentMatch = !filters.agents.length || !('agentName' in row) || filters.agents.includes(row.agentName);
    const familyMatch = !filters.families.length || filters.families.includes(row.productFamily);
    const productMatch = !filters.products.length || filters.products.includes(row.productName);
    const channelMatch = !filters.channels.length || filters.channels.includes(row.channelName);
    const statusMatch = !filters.contractStatuses.length || filters.contractStatuses.includes(row.contractStatus);
    const claimStatusMatch = !filters.claimStatuses.length || !('claimStatus' in row) || filters.claimStatuses.includes(row.claimStatus);
    const claimTypeMatch = !filters.claimTypes.length || !('claimType' in row) || filters.claimTypes.includes(row.claimType);
    const paymentModeMatch = !filters.paymentModes.length || !('paymentMode' in row) || filters.paymentModes.includes(row.paymentMode);
    const paymentStatusMatch = !filters.paymentStatuses.length || !('paymentStatus' in row) || filters.paymentStatuses.includes(row.paymentStatus);
    return yearMatch && govMatch && agencyMatch && agentMatch && familyMatch && productMatch && channelMatch && statusMatch && claimStatusMatch && claimTypeMatch && paymentModeMatch && paymentStatusMatch;
  });

const groupBy = (rows, keyGetter, aggregateFactory, reducer) => {
  const map = new Map();
  rows.forEach((row) => {
    const key = keyGetter(row);
    if (!map.has(key)) map.set(key, aggregateFactory(row));
    reducer(map.get(key), row);
  });
  return [...map.values()];
};

export async function loadInsuranceData() {
  const [
    agencies,
    agents,
    channels,
    clients,
    dates,
    paymentModes,
    products,
    contractStatus,
    paymentStatus,
    renewalStatus,
    claimStatus,
    claimTypes,
    contractsRaw,
    paymentsRaw,
    renewalsRaw,
    claimsRaw
  ] = await Promise.all(Object.values(DATA_FILES).map(parseCsv));

  const agencyMap = new Map(agencies.map((item) => [item.AgenceKey, item]));
  const agentMap = new Map(agents.map((item) => [item.AgentKey, item]));
  const channelMap = new Map(channels.map((item) => [item.CanalVenteKey, item]));
  const clientMap = new Map(clients.map((item) => [item.ClientKey, item]));
  const productMap = new Map(products.map((item) => [item.ProduitKey, item]));
  const contractStatusMap = new Map(contractStatus.map((item) => [item.StatutContratKey, item]));
  const paymentModeMap = new Map(paymentModes.map((item) => [item.ModePaiementKey, item]));
  const paymentStatusMap = new Map(paymentStatus.map((item) => [item.StatutPaiementKey, item]));
  const renewalStatusMap = new Map(renewalStatus.map((item) => [item.StatutRenouvellementKey, item]));
  const claimStatusMap = new Map(claimStatus.map((item) => [item.StatutSinistreKey, item]));
  const claimTypeMap = new Map(claimTypes.map((item) => [item.TypeSinistreKey, item]));

  const contracts = contractsRaw.map((row) => {
    const agency = agencyMap.get(row.AgenceKey) || {};
    const agent = agentMap.get(row.AgentKey) || {};
    const channel = channelMap.get(row.CanalVenteKey) || {};
    const product = productMap.get(row.ProduitKey) || {};
    const client = clientMap.get(row.ClientKey) || {};
    const status = contractStatusMap.get(row.StatutContratKey) || {};
    const period = toMonthKey(row.DateSouscription) || {};
    return {
      ...row,
      ...period,
      agencyName: agency.NomAgence,
      governorat: agency.Gouvernorat,
      agencyPerformance: agency.ScorePerformance,
      agentName: `${agent.Prenom || ''} ${agent.Nom || ''}`.trim(),
      agentCommission: Number(agent.Commission || 0),
      annualObjective: Number(agent.ObjectifMensuel || 0) * 12,
      productName: product.Produit,
      productFamily: product.Famille,
      channelName: channel.CanalVente,
      contractStatus: status.StatutContrat,
      clientGovernorate: client.Gouvernorat,
      clientStatus: client.StatutClient
    };
  });

  const contractMap = new Map(contracts.map((row) => [row.ContratKey, row]));

  const payments = paymentsRaw.map((row) => {
    const contract = contractMap.get(row.ContratKey) || {};
    const mode = paymentModeMap.get(row.ModePaiementKey) || {};
    const status = paymentStatusMap.get(row.StatutPaiementKey) || {};
    const period = toMonthKey(row.DatePaiement) || {};
    return {
      ...row,
      ...contract,
      ...period,
      paymentMode: mode.ModePaiement,
      paymentChannel: mode.Canal,
      paymentStatus: status.StatutPaiement,
      delayedFlag: Number(row.RetardPaiement || 0) > 0 ? 1 : 0
    };
  });

  const claims = claimsRaw.map((row) => {
    const contract = contractMap.get(row.ContratKey) || {};
    const status = claimStatusMap.get(row.StatutSinistreKey) || {};
    const type = claimTypeMap.get(row.TypeSinistreKey) || {};
    const period = toMonthKey(row.DateDeclaration) || {};
    return {
      ...row,
      ...contract,
      ...period,
      claimStatus: status.StatutSinistre,
      claimAccepted: status.EstAccepte,
      claimType: type.TypeSinistre,
      claimCategory: type.Categorie,
      suspectedFlag: Number(row.FraudeFlag || 0) > 0 ? 1 : 0,
      reimbursementRate: safeDivide(Number(row.MontantRembourse || 0), Number(row.MontantDemande || 0))
    };
  });

  const renewals = renewalsRaw.map((row) => {
    const contract = contractMap.get(row.ContratKey) || {};
    const status = renewalStatusMap.get(row.StatutRenouvellementKey) || {};
    const period = toMonthKey(row.DateRenouvellement) || {};
    return {
      ...row,
      ...contract,
      ...period,
      renewalStatus: status.StatutRenouvellement,
      renewedFlag: status.EstRenouvele
    };
  });

  const filterOptions = {
    years: [...new Set(contracts.map((row) => row.year).filter(Boolean))].sort().map(String),
    governorats: [...new Set(agencies.map((row) => row.Gouvernorat).filter(Boolean))].sort(),
    agencies: [...new Set(agencies.map((row) => row.NomAgence).filter(Boolean))].sort(),
    agents: [...new Set(agents.map((row) => `${row.Prenom || ''} ${row.Nom || ''}`.trim()).filter(Boolean))].sort(),
    families: [...new Set(products.map((row) => row.Famille).filter(Boolean))].sort(),
    products: [...new Set(products.map((row) => row.Produit).filter(Boolean))].sort(),
    channels: [...new Set(channels.map((row) => row.CanalVente).filter(Boolean))].sort(),
    contractStatuses: [...new Set(contractStatus.map((row) => row.StatutContrat).filter(Boolean))].sort(),
    claimStatuses: [...new Set(claimStatus.map((row) => row.StatutSinistre).filter(Boolean))].sort(),
    claimTypes: [...new Set(claimTypes.map((row) => row.TypeSinistre).filter(Boolean))].sort(),
    paymentModes: [...new Set(paymentModes.map((row) => row.ModePaiement).filter(Boolean))].sort(),
    paymentStatuses: [...new Set(paymentStatus.map((row) => row.StatutPaiement).filter(Boolean))].sort()
  };

  const datasetProfile = {
    clients: clients.length,
    agencies: agencies.length,
    agents: agents.length,
    contracts: contracts.length,
    payments: payments.length,
    claims: claims.length,
    renewals: renewals.length,
    yearsCovered: `${Math.min(...dates.map((d) => d.Annee))} - ${Math.max(...dates.map((d) => d.Annee))}`
  };

  return {
    contracts,
    payments,
    claims,
    renewals,
    filterOptions,
    datasetProfile,
    metadata: { agencies, agents, products, channels, clients }
  };
}

export function buildExecutiveView(data, filters) {
  const contracts = applyFilters(data.contracts, filters);
  const payments = applyFilters(data.payments, filters);
  const claims = applyFilters(data.claims, filters);
  const renewals = applyFilters(data.renewals, filters);

  const totalPrime = contracts.reduce((sum, row) => sum + Number(row.PrimeAnnuelle || 0), 0);
  const totalPayments = payments.reduce((sum, row) => sum + Number(row.Montant || 0), 0);
  const totalReimbursed = claims.reduce((sum, row) => sum + Number(row.MontantRembourse || 0), 0);
  const commissionEstimate = contracts.reduce((sum, row) => sum + Number(row.PrimeAnnuelle || 0) * Number(row.agentCommission || 0), 0);
  const renewedCount = renewals.filter((row) => row.renewedFlag === 1).length;
  const acceptanceCount = claims.filter((row) => row.claimAccepted === 1).length;
  const fraudCount = claims.filter((row) => row.suspectedFlag === 1).length;

  const kpis = {
    totalPrime,
    totalPayments,
    totalReimbursed,
    contractCount: contracts.length,
    clientCount: new Set(contracts.map((row) => row.ClientKey)).size,
    renewalRate: safeDivide(renewedCount, renewals.length),
    acceptanceRate: safeDivide(acceptanceCount, claims.length),
    fraudRate: safeDivide(fraudCount, claims.length),
    technicalMargin: totalPrime - totalReimbursed - commissionEstimate,
    technicalMarginPct: safeDivide(totalPrime - totalReimbursed - commissionEstimate, totalPrime)
  };

  const byMonthMap = new Map();
  const pushMonthValue = (key, init) => {
    if (!byMonthMap.has(key)) byMonthMap.set(key, { ...init, primes: 0, payments: 0, claims: 0, contracts: 0 });
    return byMonthMap.get(key);
  };

  contracts.forEach((row) => {
    if (!row.sortKey) return;
    const item = pushMonthValue(row.sortKey, { label: `${String(row.month).padStart(2, '0')}/${row.year}`, sortKey: row.sortKey });
    item.primes += Number(row.PrimeAnnuelle || 0);
    item.contracts += 1;
  });
  payments.forEach((row) => {
    if (!row.sortKey) return;
    const item = pushMonthValue(row.sortKey, { label: `${String(row.month).padStart(2, '0')}/${row.year}`, sortKey: row.sortKey });
    item.payments += Number(row.Montant || 0);
  });
  claims.forEach((row) => {
    if (!row.sortKey) return;
    const item = pushMonthValue(row.sortKey, { label: `${String(row.month).padStart(2, '0')}/${row.year}`, sortKey: row.sortKey });
    item.claims += Number(row.MontantRembourse || 0);
  });
  const monthlyTrend = [...byMonthMap.values()].sort((a, b) => a.sortKey.localeCompare(b.sortKey));

  const contractStatus = groupBy(
    contracts,
    (row) => row.contractStatus,
    (row) => ({ name: row.contractStatus, value: 0 }),
    (acc) => {
      acc.value += 1;
    }
  ).sort((a, b) => b.value - a.value);

  const topAgencies = groupBy(
    contracts,
    (row) => row.agencyName,
    (row) => ({
      agency: row.agencyName,
      prime: 0,
      contracts: 0,
      governorat: row.governorat
    }),
    (acc, row) => {
      acc.prime += Number(row.PrimeAnnuelle || 0);
      acc.contracts += 1;
    }
  )
    .sort((a, b) => b.prime - a.prime)
    .slice(0, 8);

  const productPerformance = groupBy(
    contracts,
    (row) => row.productName,
    (row) => ({ product: row.productName, prime: 0, contracts: 0, family: row.productFamily }),
    (acc, row) => {
      acc.prime += Number(row.PrimeAnnuelle || 0);
      acc.contracts += 1;
    }
  )
    .map((item) => {
      const claimsForProduct = claims.filter((claim) => claim.productName === item.product);
      const reimbursed = claimsForProduct.reduce((sum, claim) => sum + Number(claim.MontantRembourse || 0), 0);
      return {
        ...item,
        reimbursed,
        profitability: safeDivide(item.prime - reimbursed, item.prime)
      };
    })
    .sort((a, b) => b.prime - a.prime);

  return { kpis, monthlyTrend, contractStatus, topAgencies, productPerformance };
}

export function buildCommercialView(data, filters) {
  const contracts = applyFilters(data.contracts, filters);
  const channelMix = groupBy(
    contracts,
    (row) => row.channelName,
    (row) => ({ name: row.channelName, value: 0, prime: 0 }),
    (acc, row) => {
      acc.value += 1;
      acc.prime += Number(row.PrimeAnnuelle || 0);
    }
  );

  const familyMix = groupBy(
    contracts,
    (row) => row.productFamily,
    (row) => ({ family: row.productFamily, contracts: 0, prime: 0 }),
    (acc, row) => {
      acc.contracts += 1;
      acc.prime += Number(row.PrimeAnnuelle || 0);
    }
  ).sort((a, b) => b.prime - a.prime);

  const topAgents = groupBy(
    contracts,
    (row) => row.AgentKey,
    (row) => ({
      agent: row.agentName,
      agency: row.agencyName,
      prime: 0,
      contracts: 0,
      annualObjective: Number(row.annualObjective || 0)
    }),
    (acc, row) => {
      acc.prime += Number(row.PrimeAnnuelle || 0);
      acc.contracts += 1;
    }
  )
    .map((item) => ({ ...item, attainment: safeDivide(item.prime, item.annualObjective) }))
    .sort((a, b) => b.prime - a.prime)
    .slice(0, 15);

  const agencies = groupBy(
    contracts,
    (row) => row.agencyName,
    (row) => ({ agency: row.agencyName, governorat: row.governorat, prime: 0, contracts: 0, score: row.agencyPerformance }),
    (acc, row) => {
      acc.prime += Number(row.PrimeAnnuelle || 0);
      acc.contracts += 1;
    }
  ).sort((a, b) => b.prime - a.prime);

  return { channelMix, familyMix, topAgents, agencies };
}

export function buildClaimsView(data, filters) {
  const claims = applyFilters(data.claims, filters);
  const contracts = applyFilters(data.contracts, filters);

  const statusBreakdown = groupBy(
    claims,
    (row) => row.claimStatus,
    (row) => ({ name: row.claimStatus, value: 0 }),
    (acc) => {
      acc.value += 1;
    }
  );

  const typeBreakdown = groupBy(
    claims,
    (row) => row.claimType,
    (row) => ({ type: row.claimType, count: 0, reimbursed: 0, requested: 0 }),
    (acc, row) => {
      acc.count += 1;
      acc.reimbursed += Number(row.MontantRembourse || 0);
      acc.requested += Number(row.MontantDemande || 0);
    }
  ).sort((a, b) => b.reimbursed - a.reimbursed);

  const monthlySeverity = groupBy(
    claims,
    (row) => row.sortKey,
    (row) => ({ label: `${String(row.month).padStart(2, '0')}/${row.year}`, sortKey: row.sortKey, claims: 0, reimbursed: 0, requested: 0 }),
    (acc, row) => {
      acc.claims += 1;
      acc.reimbursed += Number(row.MontantRembourse || 0);
      acc.requested += Number(row.MontantDemande || 0);
    }
  ).sort((a, b) => a.sortKey.localeCompare(b.sortKey));

  const lossRatioByProduct = groupBy(
    contracts,
    (row) => row.productName,
    (row) => ({ product: row.productName, prime: 0, reimbursed: 0 }),
    (acc, row) => {
      acc.prime += Number(row.PrimeAnnuelle || 0);
    }
  ).map((item) => {
    const related = claims.filter((row) => row.productName === item.product);
    const reimbursed = related.reduce((sum, row) => sum + Number(row.MontantRembourse || 0), 0);
    return { ...item, reimbursed, lossRatio: safeDivide(reimbursed, item.prime) };
  }).sort((a, b) => b.lossRatio - a.lossRatio);

  const gauges = {
    acceptanceRate: safeDivide(claims.filter((row) => row.claimAccepted === 1).length, claims.length),
    fraudRate: safeDivide(claims.filter((row) => row.suspectedFlag === 1).length, claims.length),
    reimbursementRate: safeDivide(
      claims.reduce((sum, row) => sum + Number(row.MontantRembourse || 0), 0),
      claims.reduce((sum, row) => sum + Number(row.MontantDemande || 0), 0)
    )
  };

  return { statusBreakdown, typeBreakdown, monthlySeverity, lossRatioByProduct, gauges };
}

export function buildPaymentsView(data, filters) {
  const payments = applyFilters(data.payments, filters);
  const renewals = applyFilters(data.renewals, filters);

  const monthlyCollections = groupBy(
    payments,
    (row) => row.sortKey,
    (row) => ({ label: `${String(row.month).padStart(2, '0')}/${row.year}`, sortKey: row.sortKey, amount: 0, delays: 0, count: 0, delayedCount: 0 }),
    (acc, row) => {
      acc.amount += Number(row.Montant || 0);
      acc.delays += Number(row.RetardPaiement || 0);
      acc.count += 1;
      acc.delayedCount += row.delayedFlag;
    }
  ).map((item) => ({ ...item, avgDelay: safeDivide(item.delays, item.count), delayRate: safeDivide(item.delayedCount, item.count) }))
   .sort((a, b) => a.sortKey.localeCompare(b.sortKey));

  const paymentModes = groupBy(
    payments,
    (row) => row.paymentMode,
    (row) => ({ name: row.paymentMode, value: 0, amount: 0 }),
    (acc, row) => {
      acc.value += 1;
      acc.amount += Number(row.Montant || 0);
    }
  ).sort((a, b) => b.amount - a.amount);

  const delayByGovernorate = groupBy(
    payments,
    (row) => row.governorat,
    (row) => ({ governorat: row.governorat, count: 0, delayedCount: 0, avgDelay: 0, totalDelay: 0 }),
    (acc, row) => {
      acc.count += 1;
      acc.delayedCount += row.delayedFlag;
      acc.totalDelay += Number(row.RetardPaiement || 0);
    }
  )
    .map((item) => ({ ...item, avgDelay: safeDivide(item.totalDelay, item.count), delayRate: safeDivide(item.delayedCount, item.count) }))
    .sort((a, b) => b.delayRate - a.delayRate)
    .slice(0, 10);

  const renewalTrend = groupBy(
    renewals,
    (row) => row.sortKey,
    (row) => ({ label: `${String(row.month).padStart(2, '0')}/${row.year}`, sortKey: row.sortKey, total: 0, renewed: 0, primeDelta: 0 }),
    (acc, row) => {
      acc.total += 1;
      acc.renewed += row.renewedFlag === 1 ? 1 : 0;
      acc.primeDelta += Number(row.EcartPrime || 0);
    }
  )
    .map((item) => ({ ...item, renewalRate: safeDivide(item.renewed, item.total) }))
    .sort((a, b) => a.sortKey.localeCompare(b.sortKey));

  const gauges = {
    onTimeRate: safeDivide(payments.filter((row) => row.delayedFlag === 0).length, payments.length),
    delayRate: safeDivide(payments.filter((row) => row.delayedFlag === 1).length, payments.length),
    renewalRate: safeDivide(renewals.filter((row) => row.renewedFlag === 1).length, renewals.length)
  };

  return { monthlyCollections, paymentModes, delayByGovernorate, renewalTrend, gauges };
}
