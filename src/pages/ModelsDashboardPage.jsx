import { useMemo, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { Activity, BrainCircuit, CircleHelp, SlidersHorizontal } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { LoadingState } from '../components/LoadingState';
import { formatCurrency, formatPercent } from '../utils/formatters';
import { trainClaimsModels } from '../utils/insuranceModels';

const currency = (value) => formatCurrency(value);

export function ModelsDashboardPage() {
  const { data, loading, error } = useOutletContext();
  const [form, setForm] = useState({
    MontantDemande: '2500',
    PrimeAnnuelle: '1650',
    productName: '',
    claimType: '',
    governorat: ''
  });
  const model = useMemo(() => (data ? trainClaimsModels(data.claims) : null), [data]);

  if (loading) return <LoadingState />;
  if (error) return <div className="state-card muted">{error}</div>;

  const products = [...new Set(data.claims.map((row) => row.productName).filter(Boolean))].sort();
  const claimTypes = [...new Set(data.claims.map((row) => row.claimType).filter(Boolean))].sort();
  const governorats = [...new Set(data.claims.map((row) => row.governorat).filter(Boolean))].sort();
  const input = {
    MontantDemande: Number(form.MontantDemande) || 0,
    PrimeAnnuelle: Number(form.PrimeAnnuelle) || 0,
    productName: form.productName || products[0] || 'Inconnu',
    claimType: form.claimType || claimTypes[0] || 'Inconnu',
    governorat: form.governorat || governorats[0] || 'Inconnu'
  };
  const highCostRiskScore = model?.predictHighCostRisk(input) ?? 0;
  const reimbursement = model?.predictReimbursement(input) ?? 0;
  const updateField = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }));

  if (!model) {
    return <div className="state-card muted">Historique insuffisant pour entraîner et valider les modèles.</div>;
  }

  return (
    <div className="page-stack">
      <SectionHeader
        eyebrow="Machine learning · Sinistres"
        title="Laboratoire de classification et de prédiction"
        description="Simulez un dossier avec les informations disponibles à la déclaration et comparez les sorties de deux modèles entraînés sur l’historique."
      />

      <div className="ml-status-bar">
        <span><BrainCircuit size={17} /> {model.sampleCount.toLocaleString('fr-FR')} dossiers utilisés</span>
        <span><Activity size={17} /> {model.trainingCount.toLocaleString('fr-FR')} entraînement</span>
        <span><CircleHelp size={17} /> {model.validationCount.toLocaleString('fr-FR')} validation indépendante</span>
      </div>

      <div className="ml-workbench">
        <section className="ml-controls" aria-labelledby="ml-input-title">
          <div className="ml-panel-heading">
            <span className="ml-icon"><SlidersHorizontal size={18} /></span>
            <div>
              <p className="eyebrow">Dossier à simuler</p>
              <h3 id="ml-input-title">Variables d’entrée</h3>
            </div>
          </div>
          <label className="ml-field">
            <span>Montant demandé (TND)</span>
            <input name="MontantDemande" type="number" min="0" step="50" value={form.MontantDemande} onChange={updateField} />
          </label>
          <label className="ml-field">
            <span>Prime annuelle (TND)</span>
            <input name="PrimeAnnuelle" type="number" min="0" step="50" value={form.PrimeAnnuelle} onChange={updateField} />
          </label>
          <label className="ml-field">
            <span>Produit</span>
            <select name="productName" value={input.productName} onChange={updateField}>
              {products.map((product) => <option key={product} value={product}>{product}</option>)}
            </select>
          </label>
          <label className="ml-field">
            <span>Type de sinistre</span>
            <select name="claimType" value={input.claimType} onChange={updateField}>
              {claimTypes.map((type) => <option key={type} value={type}>{type}</option>)}
            </select>
          </label>
          <label className="ml-field">
            <span>Gouvernorat</span>
            <select name="governorat" value={input.governorat} onChange={updateField}>
              {governorats.map((governorat) => <option key={governorat} value={governorat}>{governorat}</option>)}
            </select>
          </label>
          <p className="ml-input-note">Les résultats se recalculent dès qu’une variable change.</p>
        </section>

        <section className="ml-results" aria-label="Résultats des modèles">
          <article className="ml-model-card classification-model">
            <div className="ml-model-topline">
              <span className="ml-index">01</span>
              <span className="ml-model-type">Classification sévérité · régression logistique pondérée</span>
            </div>
            <h3>Sinistre à indemnisation élevée</h3>
            <p className="ml-model-description">Score pondéré pour la classe du quart supérieur des remboursements observés; seuil actuel : {currency(model.highCostThreshold)}.</p>
            <div className="ml-prediction-number">{formatPercent(highCostRiskScore)}</div>
            <div className="ml-probability-track" role="meter" aria-label="Score estimé de sinistre à indemnisation élevée" aria-valuemin="0" aria-valuemax="100" aria-valuenow={Math.round(highCostRiskScore * 100)}>
              <span style={{ width: `${Math.max(0, Math.min(100, highCostRiskScore * 100))}%` }} />
            </div>
            <div className="ml-result-caption">
              <span>Score du modèle (seuil de classe : 50 %)</span>
              <strong>{highCostRiskScore >= 0.5 ? 'Coût élevé' : 'Coût modéré'}</strong>
            </div>
            <div className="ml-metrics">
              <div><span>Exactitude</span><strong>{formatPercent(model.classification.accuracy)}</strong></div>
              <div><span>Précision</span><strong>{formatPercent(model.classification.precision)}</strong></div>
              <div><span>Rappel</span><strong>{formatPercent(model.classification.recall)}</strong></div>
              <div><span>F1</span><strong>{formatPercent(model.classification.f1)}</strong></div>
            </div>
          </article>

          <article className="ml-model-card regression-model">
            <div className="ml-model-topline">
              <span className="ml-index">02</span>
              <span className="ml-model-type">Prédiction · régression linéaire régularisée</span>
            </div>
            <h3>Remboursement estimé</h3>
            <p className="ml-model-description">Montant historique estimé à partir des caractéristiques connues au dépôt du sinistre.</p>
            <div className="ml-prediction-number">{currency(reimbursement)}</div>
            <p className="ml-estimate-label">Montant prédit en TND</p>
            <div className="ml-metrics regression-metrics">
              <div><span>Erreur absolue moyenne</span><strong>{currency(model.regression.mae)}</strong></div>
              <div><span>RMSE</span><strong>{currency(model.regression.rmse)}</strong></div>
              <div><span>R²</span><strong>{model.regression.r2.toFixed(2)}</strong></div>
            </div>
          </article>
        </section>
      </div>

      <aside className="ml-disclaimer">
        <CircleHelp size={18} />
        <p><strong>Prototype d’aide à la décision.</strong> Les fichiers sources contiennent des données synthétiques. Les scores sont calculés sur une validation séparée et ne constituent pas une garantie de performance en production.</p>
      </aside>
    </div>
  );
}