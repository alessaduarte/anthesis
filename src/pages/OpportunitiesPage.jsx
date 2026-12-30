import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import Card from '../components/Card.jsx'
import EmptyState from '../components/EmptyState.jsx'
import Filters from '../components/Filters.jsx'
import SearchField from '../components/SearchField.jsx'
import { OPPORTUNITIES } from '../data/opportunities.js'
import { compareByDeadline, getToday, isExpired } from '../utils/dates.js'
import { EMPTY_FILTERS, filterOpportunities } from '../utils/filters.js'

function CardList({ opportunities, today, onOpen }) {
  return (
    <ul className="card-list" role="list">
      {opportunities.map((opportunity) => (
        <li key={opportunity.id}>
          <Card opportunity={opportunity} today={today} onOpen={onOpen} />
        </li>
      ))}
    </ul>
  )
}

export default function OpportunitiesPage({ search, onSearchChange, filters, onFiltersChange, lastOpenedId, onOpen }) {
  const [isFiltersOpen, setIsFiltersOpen] = useState(false)
  const titleRef = useRef(null)
  const filterButtonRef = useRef(null)
  const isFirstPage = useLocation().key === 'default'
  const [returnToId] = useState(lastOpenedId)

  /* Ao voltar de uma oportunidade: leva a pessoa para o mesmo cartão */
  useEffect(() => {
    if (isFirstPage && !returnToId) return
    const lastOpened = document.getElementById(`details-${returnToId}`)
    const target = lastOpened ?? titleRef.current
    target.focus({ preventScroll: true })
    target.scrollIntoView({ block: 'center' })
  }, [isFirstPage, returnToId])

  const today = getToday()
  const active = OPPORTUNITIES.filter((o) => !isExpired(o, today)).sort(compareByDeadline)
  const { matches, withoutStage } = filterOpportunities(active, search, filters)
  const total = matches.length + withoutStage.length
  const selectedCount = filters.areas.length + filters.categories.length + filters.careerStages.length

  /* Fecha o painel e leva a pessoa (e o foco do teclado) de volta para a lista */
  function showResults() {
    setIsFiltersOpen(false)
    filterButtonRef.current.focus()
  }

  function clearAll() {
    onSearchChange('')
    onFiltersChange(EMPTY_FILTERS)
    titleRef.current.focus()
  }

  return (
    <main className="container">
      <h1 ref={titleRef} tabIndex={-1}>Oportunidades para mulheres em STEM</h1>
      <p className="description">
        [Texto provisório] Vagas, cursos, pesquisa e eventos reunidos em um só lugar, com os prazos mais próximos
        primeiro.
      </p>

      <div className="opportunities-layout">
        <SearchField value={search} onChange={onSearchChange} />

        <button
          ref={filterButtonRef}
          type="button"
          className="button button-outline filter-button"
          aria-expanded={isFiltersOpen}
          aria-controls="filters"
          onClick={() => setIsFiltersOpen(!isFiltersOpen)}
        >
          Filtrar{selectedCount > 0 && ` (${selectedCount})`}
        </button>
        <Filters
          isOpen={isFiltersOpen}
          filters={filters}
          onChange={onFiltersChange}
          onClear={() => onFiltersChange(EMPTY_FILTERS)}
          onShowResults={showResults}
          total={total}
        />

        <div className="results">
          <p role="status">
            {matches.length} {matches.length === 1 ? 'oportunidade' : 'oportunidades'}
            {withoutStage.length > 0 && `, mais ${withoutStage.length} sem momento de carreira informado`}
          </p>

          {total === 0 && <EmptyState onClear={clearAll} />}
          {matches.length > 0 && <CardList opportunities={matches} today={today} onOpen={onOpen} />}
          {withoutStage.length > 0 && (
            <section className="without-stage" aria-labelledby="without-stage-title">
              <h2 id="without-stage-title">Momento de carreira não informado</h2>
              <p>O anúncio não deixa claro para quem é. Vale conferir.</p>
              <CardList opportunities={withoutStage} today={today} onOpen={onOpen} />
            </section>
          )}
        </div>
      </div>
    </main>
  )
}
