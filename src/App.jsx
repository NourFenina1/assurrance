import { Navigate, Route, Routes } from 'react-router-dom';
import { FiltersProvider } from './context/FiltersContext';
import { AppShell } from './components/AppShell';
import { HomePage } from './pages/HomePage';
import { ExecutiveDashboardPage } from './pages/ExecutiveDashboardPage';
import { CommercialDashboardPage } from './pages/CommercialDashboardPage';
import { ClaimsDashboardPage } from './pages/ClaimsDashboardPage';
import { PaymentsDashboardPage } from './pages/PaymentsDashboardPage';
import { ModelsDashboardPage } from './pages/ModelsDashboardPage';
import { PowerBIPage } from './pages/PowerBIPage';

export default function App() {
  return (
    <FiltersProvider>
      <Routes>
        <Route element={<AppShell />}>
          <Route index element={<HomePage />} />
          <Route path="/executive" element={<ExecutiveDashboardPage />} />
          <Route path="/commercial" element={<CommercialDashboardPage />} />
          <Route path="/sinistres" element={<ClaimsDashboardPage />} />
          <Route path="/paiements" element={<PaymentsDashboardPage />} />
          <Route path="/modeles" element={<ModelsDashboardPage />} />
          <Route path="/power-bi" element={<PowerBIPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </FiltersProvider>
  );
}
