import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, RotateCcw, Search, SlidersHorizontal, X } from 'lucide-react';
import { useFilters } from '../context/FiltersContext';

const FILTERS = [
  ['years', 'Années', 'years'],
  ['governorats', 'Gouvernorats', 'governorats'],
  ['agencies', 'Agences', 'agencies'],
  ['agents', 'Conseillers', 'agents'],
  ['families', 'Familles produit', 'families'],
  ['products', 'Produits', 'products'],
  ['channels', 'Canaux', 'channels'],
  ['contractStatuses', 'Statuts contrat', 'contractStatuses'],
  ['claimStatuses', 'Statuts sinistre', 'claimStatuses'],
  ['claimTypes', 'Types de sinistre', 'claimTypes'],
  ['paymentModes', 'Modes de paiement', 'paymentModes'],
  ['paymentStatuses', 'Statuts de paiement', 'paymentStatuses']
];

function FilterDropdown({ label, options = [], values = [], onChange, loading }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const ref = useRef(null);
  const filteredOptions = options.filter((option) => option.toLowerCase().includes(query.toLowerCase()));
  const selectionLabel = values.length === 0 ? 'Toutes les valeurs' : `${values.length} sélectionnée${values.length > 1 ? 's' : ''}`;

  useEffect(() => {
    const close = (event) => {
      if (!ref.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, []);

  const toggleOption = (option) => {
    onChange(values.includes(option) ? values.filter((value) => value !== option) : [...values, option]);
  };

  return (
    <div className="filter-dropdown" ref={ref}>
      <span className="filter-label">{label}</span>
      <button className={`filter-trigger ${open ? 'is-open' : ''}`} type="button" onClick={() => setOpen((current) => !current)} disabled={loading}>
        <span>{selectionLabel}</span>
        <ChevronDown size={17} />
      </button>
      {open && (
        <div className="filter-menu">
          <div className="filter-menu-header">
            <strong>{label}</strong>
            {values.length > 0 && <button type="button" onClick={() => onChange([])}><X size={14} /> Effacer</button>}
          </div>
          {options.length > 6 && (
            <label className="filter-search">
              <Search size={15} />
              <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Rechercher…" autoFocus />
            </label>
          )}
          <div className="filter-options">
            {filteredOptions.map((option) => {
              const selected = values.includes(option);
              return (
                <button className={`filter-option ${selected ? 'selected' : ''}`} type="button" key={option} onClick={() => toggleOption(option)}>
                  <span className="option-check">{selected && <Check size={14} />}</span>
                  <span>{option}</span>
                </button>
              );
            })}
            {filteredOptions.length === 0 && <p className="filter-empty">Aucun résultat</p>}
          </div>
        </div>
      )}
    </div>
  );
}

export function FilterPanel({ options, loading, fields = FILTERS.map(([key]) => key), resetOnMount = false }) {
  const { filters, setFilter, resetFilters } = useFilters();

  useEffect(() => {
    if (resetOnMount) resetFilters();
  }, []);

  return (
    <section className="dashboard-filters">
      <div className="dashboard-filters-title"><SlidersHorizontal size={17} /> Filtres du dashboard</div>
      <div className="filter-panel">
        {FILTERS.filter(([key]) => fields.includes(key)).map(([key, label, optionKey]) => (
          <FilterDropdown key={key} label={label} options={options?.[optionKey]} values={filters[key]} onChange={(values) => setFilter(key, values)} loading={loading} />
        ))}
      </div>
      <button className="ghost-button" onClick={resetFilters} type="button"><RotateCcw size={15} /> Réinitialiser les filtres</button>
    </section>
  );
}
