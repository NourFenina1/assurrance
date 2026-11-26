import { useOutletContext } from 'react-router-dom';
import {
  Area,
  AreaChart,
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
import { formatCurrency, formatOneDecimal, formatPercent } from '../utils/formatters';

export function PaymentsDashboardPage() {
  const { data, loading, error, payments } = useOutletContext();

  if (loading) return <LoadingState />;
  if (error) return <div className="state-card muted">{error}</div>;
  if (!payments) return <EmptyState />;
  if (!payments.monthlyCollections.length) return <EmptyState />;

  const gaugeData = [
    { name: 'À temps', value: payments.gauges.onTimeRate * 100, fill: '#32c48d' },
    { name: 'Retard', value: payments.gauges.delayRate * 100, fill: '#ef6c57' },
    { name: 'Renouvellement', value: payments.gauges.renewalRate * 100, fill: '#0f4c81' }
  ];

  return (
    <div className="page-stack">
      <SectionHeader
        eyebrow="Dashboard paiements et fidélisation"
        title="Recouvrement, délais et renouvellements"
        description="Sélection de visuels adaptés au suivi de la trésorerie, du retard et de la fidélisation portefeuille."
      />

      <FilterPanel options={data?.filterOptions} loading={loading} resetOnMount fields={['years', 'paymentModes', 'paymentStatuses', 'governorats']} />

      <div className="dashboard-grid two-thirds">
        <ChartCard title="Encaissements et retards dans le temps" subtitle="Aire + ligne: très lisible pour suivre le cash et le taux de retard.">
          <ResponsiveContainer width="100%" height={320}>
            <ComposedChart data={payments.monthlyCollections}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="label" minTickGap={24} />
              <YAxis yAxisId="left" />
              <YAxis yAxisId="right" orientation="right" domain={[0, 1]} tickFormatter={(value) => `${Math.round(value * 100)}%`} />
              <Tooltip formatter={(value, name) => (name === 'delayRate' ? formatPercent(value) : formatCurrency(value))} />
              <Legend />
              <Area yAxisId="left" type="monotone" dataKey="amount" fill="#1f8ef1" stroke="#1f8ef1" fillOpacity={0.2} name="Montant encaissé" />
              <Line yAxisId="right" type="monotone" dataKey="delayRate" stroke="#ef6c57" strokeWidth={3} name="Taux de retard" />
            </ComposedChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Jauges recouvrement" subtitle="Jauge pertinente pour la tenue des objectifs de collecte et renouvellement.">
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
        <ChartCard title="Mix modes de paiement" subtitle="Camembert recommandé pour arbitrer la digitalisation des encaissements.">
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={payments.paymentModes} dataKey="amount" nameKey="name" innerRadius={60} outerRadius={110}>
                {payments.paymentModes.map((entry, index) => (
                  <Cell key={entry.name} fill={COLOR_PALETTE[index % COLOR_PALETTE.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => formatCurrency(value)} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Gouvernorats à surveiller" subtitle="Barres horizontales pour cibler les zones les plus sensibles au retard.">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={payments.delayByGovernorate} layout="vertical" margin={{ left: 40 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" domain={[0, 1]} tickFormatter={(value) => `${Math.round(value * 100)}%`} />
              <YAxis type="category" dataKey="governorat" width={120} />
              <Tooltip formatter={(value, name) => (name === 'delayRate' ? formatPercent(value) : formatOneDecimal(value))} />
              <Bar dataKey="delayRate" fill="#ef6c57" radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <ChartCard title="Renouvellements dans le temps" subtitle="Barres + ligne pour relier volume, taux de renouvellement et évolution des primes.">
        <ResponsiveContainer width="100%" height={340}>
          <ComposedChart data={payments.renewalTrend}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="label" minTickGap={24} />
            <YAxis yAxisId="left" />
            <YAxis yAxisId="right" orientation="right" domain={[0, 1]} tickFormatter={(value) => `${Math.round(value * 100)}%`} />
            <Tooltip formatter={(value, name) => (name === 'renewalRate' ? formatPercent(value) : value)} />
            <Legend />
            <Bar yAxisId="left" dataKey="total" fill="#0f4c81" name="Renouvellements" radius={[6, 6, 0, 0]} />
            <Line yAxisId="right" type="monotone" dataKey="renewalRate" stroke="#32c48d" strokeWidth={3} name="Taux renouvellement" />
            <Line yAxisId="left" type="monotone" dataKey="primeDelta" stroke="#f4b400" strokeWidth={3} name="Écart prime" />
          </ComposedChart>
        </ResponsiveContainer>
      </ChartCard>
      <DashboardNavigation previous={{ to: '/sinistres', label: 'Dashboard sinistres' }} next={{ to: '/executive', label: 'Dashboard exécutif' }} />
    </div>
  );
}
