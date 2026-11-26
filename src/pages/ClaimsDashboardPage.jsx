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
import { ChartCard } from '../components/ChartCard';
import { FilterPanel } from '../components/FilterPanel';
import { DashboardNavigation } from '../components/DashboardNavigation';
import { COLOR_PALETTE } from '../utils/constants';
import { formatCurrency, formatPercent } from '../utils/formatters';

export function ClaimsDashboardPage() {
  const { data, loading, error, claims } = useOutletContext();

  if (loading) return <LoadingState />;
  if (error) return <div className="state-card muted">{error}</div>;
  if (!claims) return <EmptyState />;
  if (!claims.monthlySeverity.length) return <EmptyState />;

  const gaugeData = [
    { name: 'Acceptation', value: claims.gauges.acceptanceRate * 100, fill: '#32c48d' },
    { name: 'Fraude', value: claims.gauges.fraudRate * 100, fill: '#ef6c57' },
    { name: 'Remboursement', value: claims.gauges.reimbursementRate * 100, fill: '#1f8ef1' }
  ];

  return (
    <div className="page-stack">
      <SectionHeader
        eyebrow="Dashboard sinistres"
        title="Pilotage fréquence, qualité de traitement et sévérité"
        description="Visuels ciblés pour mesurer l'acceptation, la fraude et la profitabilité produit côté sinistres."
      />

      <FilterPanel options={data?.filterOptions} loading={loading} resetOnMount fields={['years', 'claimStatuses', 'claimTypes', 'products']} />

      <div className="dashboard-grid two-thirds">
        <ChartCard title="Tendance sinistres" subtitle="Graphique combiné recommandé pour volume et coûts remboursés.">
          <ResponsiveContainer width="100%" height={320}>
            <ComposedChart data={claims.monthlySeverity}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="label" minTickGap={24} />
              <YAxis yAxisId="left" />
              <YAxis yAxisId="right" orientation="right" />
              <Tooltip formatter={(value, name) => (name === 'claims' ? value : formatCurrency(value))} />
              <Legend />
              <Bar yAxisId="left" dataKey="claims" fill="#0f4c81" name="Nombre" radius={[6, 6, 0, 0]} />
              <Line yAxisId="right" type="monotone" dataKey="requested" stroke="#f4b400" name="Demandé" />
              <Line yAxisId="right" type="monotone" dataKey="reimbursed" stroke="#ef6c57" name="Remboursé" />
            </ComposedChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Jauges sinistres" subtitle="Indicateurs directeurs pour suivi qualité portefeuille.">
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
        <ChartCard title="Répartition par statut sinistre" subtitle="Camembert utile pour le stock de décisions.">
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={claims.statusBreakdown} dataKey="value" nameKey="name" innerRadius={60} outerRadius={110}>
                {claims.statusBreakdown.map((entry, index) => (
                  <Cell key={entry.name} fill={COLOR_PALETTE[index % COLOR_PALETTE.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Types de sinistres" subtitle="Barres recommandées pour comparer fréquence et coûts par type.">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={claims.typeBreakdown.slice(0, 8)} layout="vertical" margin={{ left: 30 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis type="category" dataKey="type" width={120} />
              <Tooltip formatter={(value, name) => (name === 'count' ? value : formatCurrency(value))} />
              <Legend />
              <Bar dataKey="count" fill="#00a6a6" name="Nombre" radius={[0, 6, 6, 0]} />
              <Bar dataKey="reimbursed" fill="#ef6c57" name="Remboursé" radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <ChartCard title="Loss ratio par produit" subtitle="Barres + ligne pour cibler les produits sous pression en sinistres.">
        <ResponsiveContainer width="100%" height={340}>
          <ComposedChart data={claims.lossRatioByProduct}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="product" angle={-18} textAnchor="end" height={70} />
            <YAxis yAxisId="left" />
            <YAxis yAxisId="right" orientation="right" domain={[0, 1]} tickFormatter={(value) => `${Math.round(value * 100)}%`} />
            <Tooltip formatter={(value, name) => (name === 'lossRatio' ? formatPercent(value) : formatCurrency(value))} />
            <Legend />
            <Bar yAxisId="left" dataKey="reimbursed" fill="#ef6c57" name="Remboursé" radius={[6, 6, 0, 0]} />
            <Line yAxisId="right" type="monotone" dataKey="lossRatio" stroke="#0f4c81" strokeWidth={3} name="Loss ratio" />
          </ComposedChart>
        </ResponsiveContainer>
      </ChartCard>
      <DashboardNavigation previous={{ to: '/commercial', label: 'Dashboard commercial' }} next={{ to: '/paiements', label: 'Dashboard paiements' }} />
    </div>
  );
}
