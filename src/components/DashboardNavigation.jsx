import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export function DashboardNavigation({ previous, next }) {
  return (
    <nav className="dashboard-navigation" aria-label="Navigation entre dashboards">
      <Link className="nav-button secondary" to={previous.to}><ArrowLeft size={17} /> {previous.label}</Link>
      <Link className="nav-button" to={next.to}>{next.label} <ArrowRight size={17} /></Link>
    </nav>
  );
}
