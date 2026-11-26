export function LoadingState({ label = 'Chargement des données analytiques...' }) {
  return (
    <div className="state-card">
      <div className="spinner" />
      <p>{label}</p>
    </div>
  );
}
