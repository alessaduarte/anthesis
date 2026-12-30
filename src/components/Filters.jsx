import { CheckIcon } from '@phosphor-icons/react'
import { AREAS, CAREER_STAGES, CATEGORIES } from '../data/opportunities.js'

function FilterGroup({ title, options, selected, onChange }) {
  const toggle = (code) =>
    onChange(selected.includes(code) ? selected.filter((item) => item !== code) : [...selected, code])

  return (
    <fieldset>
      <legend>{title}</legend>
      {Object.entries(options).map(([code, label]) => (
        <label key={code}>
          <span className="checkbox">
            <input type="checkbox" checked={selected.includes(code)} onChange={() => toggle(code)} />
            <CheckIcon aria-hidden="true" />
          </span>
          {label}
        </label>
      ))}
    </fieldset>
  )
}

/* No celular, abre e fecha pelo botão "Filtrar". No desktop, fica sempre visível (index.css). */
export default function Filters({ isOpen, filters, onChange, onClear, onShowResults, total }) {
  const updateGroup = (group) => (selected) => onChange({ ...filters, [group]: selected })

  return (
    <form
      id="filters"
      className={isOpen ? 'filters is-open' : 'filters'}
      aria-label="Filtros"
      onSubmit={(e) => e.preventDefault()}
    >
      <div className="filters-header">
        <h2>Filtrar</h2>
        <button type="button" className="text-button" onClick={onClear} aria-label="Limpar filtros">
          Limpar
        </button>
      </div>
      <FilterGroup title="Área" options={AREAS} selected={filters.areas} onChange={updateGroup('areas')} />
      <FilterGroup title="Categoria" options={CATEGORIES} selected={filters.categories} onChange={updateGroup('categories')} />
      <FilterGroup title="Momento de carreira" options={CAREER_STAGES} selected={filters.careerStages} onChange={updateGroup('careerStages')} />
      <button type="button" className="button show-results" onClick={onShowResults}>
        Ver resultados ({total})
      </button>
    </form>
  )
}
