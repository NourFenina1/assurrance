import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { BrainCircuit, Database, LayoutDashboard, ShieldCheck } from 'lucide-react';
import { NAV_ITEMS } from '../utils/constants';
import { useInsuranceData } from '../hooks/useInsuranceData';

export function AppShell() {
  const { data, loading, error, executive, commercial, claims, payments } = useInsuranceData();
  const { pathname } = useLocation();
  const isDedicatedDashboard = ['/executive', '/commercial', '/sinistres', '/paiements'].includes(pathname);
  const outletContext = { data, loading, error, executive, commercial, claims, payments };

  if (isDedicatedDashboard) {
    return (
      <main className="dashboard-page-shell">
        <header className="dashboard-topbar">
          <Link className="dashboard-brand" to="/">
            <span className="brand-icon"><ShieldCheck size={18} /></span>
            <span>Tunisia Insurance <strong>Analytics Hub</strong></span>
          </Link>
          <Link className="topbar-home-link" to="/">Accueil</Link>
        </header>
        <section className="dashboard-page-content">
          <Outlet context={outletContext} />
        </section>
      </main>
    );
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">
            <ShieldCheck size={22} />
          </div>
          <div>
            <p className="eyebrow">Tunisia Insurance</p>
            <h1>Analytics Hub</h1>
          </div>
        </div>

        <nav className="nav-links">
          {NAV_ITEMS.map((item) => (
            <NavLink key={item.to} to={item.to} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              {item.to === '/modeles' ? <BrainCircuit size={16} /> : <LayoutDashboard size={16} />}
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <section className="sidebar-card sidebar-data-status">
          <div className="sidebar-card-title">
            <Database size={16} />
            <span>Données analytiques</span>
          </div>
          <p>{loading ? 'Chargement des sources…' : `${data?.datasetProfile.contracts?.toLocaleString('fr-FR') || 0} contrats disponibles`}</p>
          {error && <p className="error-text">{error}</p>}
        </section>
      </aside>

      <main className="content-area">
        <Outlet context={outletContext} />
      </main>
    </div>
  );
}
