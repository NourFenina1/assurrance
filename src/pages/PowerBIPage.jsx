import { useOutletContext } from 'react-router-dom';
import { SectionHeader } from '../components/SectionHeader';
import { LoadingState } from '../components/LoadingState';
import { PowerBIEmbedPanel } from '../components/PowerBIEmbedPanel';

const visualGuide = [
  {
    dashboard: 'Exécutif',
    visuals: ['Cartes KPI', 'Graphique combiné primes / paiements / sinistres', 'Jauge marge technique', 'Camembert statuts contrat', 'Barres top agences'],
    slicers: ['Année', 'Agence', 'Gouvernorat', 'Produit', 'Statut contrat']
  },
  {
    dashboard: 'Commercial',
    visuals: ['Camembert mix canal', 'Barres familles produit', 'Nuage de points agents', 'Barres agences'],
    slicers: ['Année', 'Canal', 'Produit', 'Agence', 'Gouvernorat']
  },
  {
    dashboard: 'Sinistres',
    visuals: ['Jauges acceptation / fraude', 'Graphique combiné volume / coûts', 'Camembert statuts', 'Barres types de sinistres', 'Loss ratio par produit'],
    slicers: ['Année', 'Produit', 'Type sinistre', 'Statut sinistre', 'Agence']
  },
  {
    dashboard: 'Paiements & renouvellements',
    visuals: ['Aire encaissements', 'Jauge retard', 'Camembert modes de paiement', 'Barres gouvernorats à risque', 'Ligne taux de renouvellement'],
    slicers: ['Année', 'Mode de paiement', 'Agence', 'Produit', 'Canal']
  }
];

const daxRecommendations = [
  'Remplacer les mesures de retard basées sur DimStatutPaiement par des mesures utilisant FactPaiements[RetardPaiement] > 0.',
  'Remplacer le taux de conversion agent par un taux d’atteinte objectif annuel; le modèle livré ne contient pas de prospects.',
  'Ajouter ou calculer une DateKey sur FactContrats, FactSinistres et FactRenouvellement pour harmoniser l’intelligence temporelle.',
  'Utiliser FraudeFlag pour le taux de fraude, plutôt que le statut suspect uniquement.',
  'Créer des mesures YTD / YoY sur les dates métier actives et USERELATIONSHIP pour les dates alternatives.'
];

export function PowerBIPage() {
  const { loading, error } = useOutletContext();

  if (loading) return <LoadingState />;
  if (error) return <div className="state-card muted">{error}</div>;

  return (
    <div className="page-stack">
      <SectionHeader
        eyebrow="Power BI"
        title="Guidage visuel + zone d'embarquement des rapports"
        description="Cette page aide à choisir les meilleurs visuels cibles et permet de brancher des rapports Power BI publiés via les variables d'environnement du projet."
      />

      <section className="info-card">
        <h3>Recommandations de visuels et slicers</h3>
        <div className="guide-grid">
          {visualGuide.map((item) => (
            <article key={item.dashboard} className="mini-card">
              <h4>{item.dashboard}</h4>
              <p><strong>Visuels cibles</strong></p>
              <ul>
                {item.visuals.map((visual) => (
                  <li key={visual}>{visual}</li>
                ))}
              </ul>
              <p><strong>Filtres recommandés</strong></p>
              <ul>
                {item.slicers.map((slicer) => (
                  <li key={slicer}>{slicer}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="info-card">
        <h3>Améliorations DAX prioritaires</h3>
        <ul>
          {daxRecommendations.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <div className="dashboard-grid equal">
        <PowerBIEmbedPanel
          title="Rapport Power BI exécutif"
          embedUrl={import.meta.env.VITE_POWERBI_EXECUTIVE_EMBED_URL}
          reportId={import.meta.env.VITE_POWERBI_EXECUTIVE_REPORT_ID}
          accessToken={import.meta.env.VITE_POWERBI_EXECUTIVE_ACCESS_TOKEN}
        />
        <PowerBIEmbedPanel
          title="Rapport Power BI sinistres"
          embedUrl={import.meta.env.VITE_POWERBI_CLAIMS_EMBED_URL}
          reportId={import.meta.env.VITE_POWERBI_CLAIMS_REPORT_ID}
          accessToken={import.meta.env.VITE_POWERBI_CLAIMS_ACCESS_TOKEN}
        />
      </div>

      <PowerBIEmbedPanel
        title="Rapport Power BI paiements & renouvellements"
        embedUrl={import.meta.env.VITE_POWERBI_COLLECTIONS_EMBED_URL}
        reportId={import.meta.env.VITE_POWERBI_COLLECTIONS_REPORT_ID}
        accessToken={import.meta.env.VITE_POWERBI_COLLECTIONS_ACCESS_TOKEN}
      />
    </div>
  );
}
