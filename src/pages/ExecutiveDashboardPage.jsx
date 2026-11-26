import { useOutletContext } from 'react-router-dom';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Legend,
  Line,
  Pie,
  PieChart,
  RadialBar,
  RadialBarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts';
import { SectionHeader } from '../components/SectionHeader';
import { LoadingState } from '../components/LoadingState';
import { EmptyState } from '../components/EmptyState';
import { KpiCard } from '../components/KpiCard';
import { ChartCard } from '../components/ChartCard';
import { FilterPanel } from '../components/FilterPanel';
import { DashboardNavigation } from '../components/DashboardNavigation';
import { COLOR_PALETTE } from '../utils/constants';
import { formatCompactCurrency, formatCurrency, formatNumber, formatPercent } from '../utils/formatters';

export function ExecutiveDashboardPage() {
  const { data, loading, error, executive } = useOutletContext();

  if (loading) return <LoadingState />;
  if (error) return <div className="state-card muted">{error}</div>;
  if (!executive) return <EmptyState />;
  if (!executive.monthlyTrend.length) return <EmptyState />;

  const gaugeData = [
    { name: 'Renouvellement', value: executive.kpis.renewalRate * 100, fill: '#0f4c81' },
    { name: 'Acceptation', value: executive.kpis.acceptanceRate * 100, fill: '#00a6a6' },
    { name: 'Marge', value: executive.kpis.technicalMarginPct * 100, fill: '#f4b400' }
  ];

  return (
    <div className="page-stack">
      <SectionHeader
        eyebrow="Dashboard exécutif"
        title="Vue consolidée direction générale"
        description="KPI financiers, pilotage du portefeuille, marge technique et rentabilité globale avec filtres transverses."
      />

      <FilterPanel options={data?.filterOptions} loading={loading} resetOnMount fields={['years', 'governorats', 'agencies', 'contractStatuses']} />

      <div className="kpi-grid">
        <KpiCard label="Prime annuelle totale" value={formatCompactCurrency(executive.kpis.totalPrime)} hint={formatCurrency(executive.kpis.totalPrime)} tone="primary" />
        <KpiCard label="Paiements encaissés" value={formatCompactCurrency(executive.kpis.totalPayments)} hint={formatCurrency(executive.kpis.totalPayments)} />
        <KpiCard label="Sinistres remboursés" value={formatCompactCurrency(executive.kpis.totalReimbursed)} hint={formatCurrency(executive.kpis.totalReimbursed)} tone="danger" />
        <KpiCard label="Marge technique" value={formatCompactCurrency(executive.kpis.technicalMargin)} hint={formatPercent(executive.kpis.technicalMarginPct)} tone="success" />
        <KpiCard label="Contrats" value={formatNumber(executive.kpis.contractCount)} />
        <KpiCard label="Clients uniques" value={formatNumber(executive.kpis.clientCount)} />
      </div>

      <div className="dashboard-grid two-thirds">
        <ChartCard title="Tendance primes, encaissements et remboursements" subtitle="Choix recommandé: graphique combiné pour suivre l'équilibre production / cash / charge sinistres.">
          <ResponsiveContainer width="100%" height={320}>
            <ComposedChart data={executive.monthlyTrend}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="label" minTickGap={24} />
              <YAxis yAxisId="left" />
              <YAxis yAxisId="right" orientation="right" />
              <Tooltip />
              <Legend />
              <Bar yAxisId="left" dataKey="primes" fill="#0f4c81" name="Primes" radius={[6, 6, 0, 0]} />
              <Line yAxisId="left" type="monotone" dataKey="payments" stroke="#00a6a6" strokeWidth={3} name="Paiements" />
              <Line yAxisId="right" type="monotone" dataKey="claims" stroke="#ef6c57" strokeWidth={3} name="Sinistres remboursés" />
            </ComposedChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Jauges de pilotage" subtitle="Visuel conseillé pour des objectifs de niveau comité de direction.">
          <ResponsiveContainer width="100%" height={320}>
            <RadialBarChart innerRadius="25%" outerRadius="95%" data={gaugeData} startAngle={180} endAngle={0}>
              <RadialBar minAngle={15} background clockWise dataKey="value" />
              <Legend iconSize={10} layout="vertical" verticalAlign="middle" wrapperStyle={{ top: 48, right: 0 }} />
              <Tooltip formatter={(value) => `${Number(value).toFixed(1)}%`} />
            </RadialBarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <div className="dashboard-grid equal">
        <ChartCard title="Répartition des statuts contrat" subtitle="Camembert pertinent pour la composition du portefeuille.">
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={executive.contractStatus} dataKey="value" nameKey="name" innerRadius={70} outerRadius={110} paddingAngle={3}>
                {executive.contractStatus.map((entry, index) => (
                  <Cell key={entry.name} fill={COLOR_PALETTE[index % COLOR_PALETTE.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Top agences par prime" subtitle="Barres horizontales pour comparer rapidement les meilleures agences.">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={executive.topAgencies} layout="vertical" margin={{ left: 30 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis type="category" dataKey="agency" width={140} />
              <Tooltip />
              <Bar dataKey="prime" fill="#1f8ef1" radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <ChartCard title="Rentabilité par produit" subtitle="Barres pour la prime et ligne de rentabilité: visuel adapté à l'arbitrage portefeuille.">
        <ResponsiveContainer width="100%" height={340}>
          <ComposedChart data={executive.productPerformance}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="product" angle={-18} textAnchor="end" height={70} />
            <YAxis yAxisId="left" />
            <YAxis yAxisId="right" orientation="right" domain={[0, 1]} tickFormatter={(value) => `${Math.round(value * 100)}%`} />
            <Tooltip formatter={(value, name) => (name === 'profitability' ? formatPercent(value) : formatCurrency(value))} />
            <Legend />
            <Bar yAxisId="left" dataKey="prime" fill="#0f4c81" name="Primes" radius={[6, 6, 0, 0]} />
            <Bar yAxisId="left" dataKey="reimbursed" fill="#ef6c57" name="Remboursé" radius={[6, 6, 0, 0]} />
            <Line yAxisId="right" type="monotone" dataKey="profitability" stroke="#32c48d" strokeWidth={3} name="Rentabilité" />
          </ComposedChart>
        </ResponsiveContainer>
      </ChartCard>
      <DashboardNavigation previous={{ to: '/', label: 'Accueil' }} next={{ to: '/commercial', label: 'Dashboard commercial' }} />
    </div>
  );
}
