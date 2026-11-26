import { useOutletContext } from 'react-router-dom';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
  ZAxis,
  Legend
} from 'recharts';
import { SectionHeader } from '../components/SectionHeader';
import { LoadingState } from '../components/LoadingState';
import { EmptyState } from '../components/EmptyState';
import { ChartCard } from '../components/ChartCard';
import { FilterPanel } from '../components/FilterPanel';
import { DashboardNavigation } from '../components/DashboardNavigation';
import { COLOR_PALETTE } from '../utils/constants';
import { formatCurrency, formatPercent } from '../utils/formatters';

export function CommercialDashboardPage() {
  const { data, loading, error, commercial } = useOutletContext();

  if (loading) return <LoadingState />;
  if (error) return <div className="state-card muted">{error}</div>;
  if (!commercial) return <EmptyState />;
  if (!commercial.agencies.length) return <EmptyState />;

  return (
    <div className="page-stack">
      <SectionHeader
        eyebrow="Dashboard commercial"
        title="Production, canaux et performance force de vente"
        description="Sélection de visuels orientés pilotage commercial: mix canal, produits, agences et atteinte des objectifs agents."
      />

      <FilterPanel options={data?.filterOptions} loading={loading} resetOnMount fields={['years', 'channels', 'agents', 'families']} />

      <div className="dashboard-grid equal">
        <ChartCard title="Mix des canaux de vente" subtitle="Camembert conseillé pour la part de chaque canal dans la production.">
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={commercial.channelMix} dataKey="prime" nameKey="name" innerRadius={60} outerRadius={110}>
                {commercial.channelMix.map((entry, index) => (
                  <Cell key={entry.name} fill={COLOR_PALETTE[index % COLOR_PALETTE.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => formatCurrency(value)} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Primes par famille produit" subtitle="Barres horizontales pour mettre en avant les familles les plus contributrices.">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={commercial.familyMix} layout="vertical" margin={{ left: 40 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis type="category" dataKey="family" width={120} />
              <Tooltip formatter={(value) => formatCurrency(value)} />
              <Bar dataKey="prime" fill="#0f4c81" radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <ChartCard title="Top agences" subtitle="Comparaison agence par agence avec un graphique à barres pour la prime totale.">
        <ResponsiveContainer width="100%" height={340}>
          <BarChart data={commercial.agencies.slice(0, 10)}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="agency" angle={-20} textAnchor="end" height={70} />
            <YAxis />
            <Tooltip formatter={(value) => formatCurrency(value)} />
            <Bar dataKey="prime" fill="#1f8ef1" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard title="Performance agents" subtitle="Nuage de points recommandé pour croiser prime, volume de contrats et atteinte objectif.">
        <ResponsiveContainer width="100%" height={360}>
          <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
            <CartesianGrid />
            <XAxis type="number" dataKey="contracts" name="Contrats" />
            <YAxis type="number" dataKey="prime" name="Prime" tickFormatter={(value) => `${Math.round(value / 1000)}k`} />
            <ZAxis type="number" dataKey="attainment" range={[80, 300]} name="Atteinte" />
            <Tooltip
              cursor={{ strokeDasharray: '3 3' }}
              formatter={(value, name) => {
                if (name === 'prime') return formatCurrency(value);
                if (name === 'attainment') return formatPercent(value);
                return value;
              }}
              labelFormatter={(_, payload) => payload?.[0]?.payload?.agent || ''}
            />
            <Legend />
            <Scatter name="Agents" data={commercial.topAgents} fill="#00a6a6" />
          </ScatterChart>
        </ResponsiveContainer>
      </ChartCard>
      <DashboardNavigation previous={{ to: '/executive', label: 'Dashboard exécutif' }} next={{ to: '/sinistres', label: 'Dashboard sinistres' }} />
    </div>
  );
}
