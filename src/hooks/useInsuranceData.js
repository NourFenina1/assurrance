import { useEffect, useMemo, useState } from 'react';
import {
  buildClaimsView,
  buildCommercialView,
  buildExecutiveView,
  buildPaymentsView,
  loadInsuranceData
} from '../utils/insuranceData';
import { useFilters } from '../context/FiltersContext';

export function useInsuranceData() {
  const { filters } = useFilters();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    loadInsuranceData()
      .then((result) => {
        if (active) {
          setData(result);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (active) {
          setError(err.message || 'Erreur de chargement');
          setLoading(false);
        }
      });
    return () => {
      active = false;
    };
  }, []);

  const executive = useMemo(() => (data ? buildExecutiveView(data, filters) : null), [data, filters]);
  const commercial = useMemo(() => (data ? buildCommercialView(data, filters) : null), [data, filters]);
  const claims = useMemo(() => (data ? buildClaimsView(data, filters) : null), [data, filters]);
  const payments = useMemo(() => (data ? buildPaymentsView(data, filters) : null), [data, filters]);

  return { data, loading, error, executive, commercial, claims, payments };
}
