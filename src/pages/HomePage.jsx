import { useOutletContext } from 'react-router-dom';
import { ArrowRight, Database, LayoutPanelTop, LineChart, Shield } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { LoadingState } from '../components/LoadingState';
import { KpiCard } from '../components/KpiCard';
import { formatNumber } from '../utils/formatters';

export function HomePage() {
  const { data, loading, error } = useOutletContext();

  if (loading) return <LoadingState />;
  if (error) return <div className="state-card muted">{error}</div>;

  const profile = data.datasetProfile;

  return (
    <div className="page-stack">
      <SectionHeader
        eyebrow="Projet livré"
        title="Plateforme analytique assurance Tunisie"
        description="Application React professionnelle basée sur vos fichiers Markdown, vos tables du schéma en étoile et vos mesures DAX. Elle propose une page d'accueil, des dashboards métier, des filtres globaux et une page prête pour l'embarquement Power BI."
      />

      <section className="hero-grid">
        <article className="hero-card gradient">
          <div className="hero-content">
            <p className="eyebrow">Objectif</p>
            <h3>Accélérer l'analyse contrats, paiements, sinistres et renouvellements</h3>
            <p>
              Le projet exploite le dataset fourni, applique des visuels ciblés par cas d'usage et prépare une structure propre pour la publication Power BI.
            </p>
            <div className="hero-badges">
              <span><Database size={16} /> Schéma en étoile</span>
              <span><LineChart size={16} /> Dashboards métier</span>
              <span><Shield size={16} /> Recommandations DAX</span>
            </div>
          </div>
        </article>

        <article className="hero-card">
          <p className="eyebrow">Couverture des données</p>
          <div className="kpi-grid compact">
            <KpiCard label="Clients" value={formatNumber(profile.clients)} />
            <KpiCard label="Contrats" value={formatNumber(profile.contracts)} />
            <KpiCard label="Paiements" value={formatNumber(profile.payments)} />
            <KpiCard label="Sinistres" value={formatNumber(profile.claims)} />
            <KpiCard label="Renouvellements" value={formatNumber(profile.renewals)} />
            <KpiCard label="Période" value={profile.yearsCovered} />
          </div>
        </article>
      </section>

      <section className="insight-grid">
        <article className="info-card">
          <div className="info-card-title">
            <LayoutPanelTop size={18} />
            <h3>Dashboards intégrés</h3>
          </div>
          <ul>
            <li>Exécutif: KPI, tendances, marge technique, rentabilité produit.</li>
            <li>Commercial: agences, produits, canaux, performance agents.</li>
            <li>Sinistres: acceptation, fraude, sévérité, loss ratio.</li>
            <li>Paiements & renouvellements: recouvrement, retards, modes de paiement, fidélisation.</li>
          </ul>
        </article>

        <article className="info-card">
          <div className="info-card-title">
            <ArrowRight size={18} />
            <h3>Améliorations DAX identifiées</h3>
          </div>
          <ul>
            <li>Les paiements en retard doivent être calculés via <code>RetardPaiement &gt; 0</code>, pas via le statut seul.</li>
            <li>Le taux de conversion agent n'est pas fiable sans table prospects/leads.</li>
            <li>Les mesures temporelles gagnent en robustesse avec une clé <code>DateKey</code> uniforme sur tous les faits.</li>
            <li>Le taux de fraude peut exploiter directement <code>FraudeFlag</code>.</li>
          </ul>
        </article>
      </section>
    </div>
  );
}
