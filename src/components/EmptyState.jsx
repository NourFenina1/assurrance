export function EmptyState({ label = 'Aucune donnée disponible pour ce filtre.' }) {
  return (
    <div className="state-card muted">
      <p>{label}</p>
    </div>
  );
}
