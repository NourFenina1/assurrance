export function ChartCard({ title, subtitle, children, footer }) {
  return (
    <section className="chart-card">
      <div className="chart-card-header">
        <div>
          <h3>{title}</h3>
          {subtitle ? <p>{subtitle}</p> : null}
        </div>
      </div>
      <div className="chart-card-body">{children}</div>
      {footer ? <div className="chart-card-footer">{footer}</div> : null}
    </section>
  );
}
