import { createContext, useContext, useMemo, useState } from 'react';

const defaultFilters = {
  years: [],
  governorats: [],
  agencies: [],
  agents: [],
  families: [],
  products: [],
  channels: [],
  contractStatuses: [],
  claimStatuses: [],
  claimTypes: [],
  paymentModes: [],
  paymentStatuses: []
};

const FiltersContext = createContext({
  filters: defaultFilters,
  setFilter: () => {},
  resetFilters: () => {}
});

export function FiltersProvider({ children }) {
  const [filters, setFilters] = useState(defaultFilters);

  const value = useMemo(
    () => ({
      filters,
      setFilter: (key, values) => setFilters((prev) => ({ ...prev, [key]: values })),
      resetFilters: () => setFilters(defaultFilters)
    }),
    [filters]
  );

  return <FiltersContext.Provider value={value}>{children}</FiltersContext.Provider>;
}

export function useFilters() {
  return useContext(FiltersContext);
}
