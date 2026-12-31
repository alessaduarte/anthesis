import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { useLocation } from 'react-router-dom'
import Bento from '../components/Bento.jsx'
import Card from '../components/Card.jsx'
import EmptyState from '../components/EmptyState.jsx'
import Filters from '../components/Filters.jsx'
import Hero from '../components/Hero.jsx'
import Pagination from '../components/Pagination.jsx'
import SearchField from '../components/SearchField.jsx'
import SuggestCard from '../components/SuggestCard.jsx'
import { OPPORTUNITIES } from '../data/opportunities.js'
import { compareByDeadline, getToday, isExpired } from '../utils/dates.js'
import { EMPTY_FILTERS, filterOpportunities } from '../utils/filters.js'

const PAGE_SIZE = 6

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

export default function OpportunitiesPage({
  search,
  onSearchChange,
  filters,
  onFiltersChange,
  page,
  onPageChange,
  lastOpenedLinkId,
  onOpen,
}) {
  const [isFiltersOpen, setIsFiltersOpen] = useState(false)
  const titleRef = useRef(null)
  const listRef = useRef(null)
  const countRef = useRef(null)
  const filterButtonRef = useRef(null)
  const { key } = useLocation()
  const [arrival] = useState({ key, linkId: lastOpenedLinkId })

  /* Ao voltar de uma oportunidade: leva a pessoa para o mesmo cartão.
     Ao clicar em "Oportunidades" já estando aqui: volta para o título. */
  useEffect(() => {
    const returnToId = key === arrival.key ? arrival.linkId : null
    if (key === 'default' && !returnToId) return
    const lastOpened = document.getElementById(returnToId)
    const target = lastOpened ?? titleRef.current
    target.focus({ preventScroll: true })
    target.scrollIntoView({ block: 'center' })
  }, [key, arrival])

  const today = getToday()
  const active = OPPORTUNITIES.filter((o) => !isExpired(o, today)).sort(compareByDeadline)
  /* Cartão da hero: a primeira aberta com selo ou, se não houver, a primeira aberta */
  const featured = active.find((o) => o.badge) ?? active[0]
  const matches = filterOpportunities(active, search, filters)
  const total = matches.length
  const totalPages = Math.ceil(total / PAGE_SIZE)
  const currentPage = Math.max(1, Math.min(page, totalPages))
  const pageItems = matches.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE)
  const selectedCount = filters.areas.length + filters.categories.length + filters.careerStages.length

  /* Leva a tela e o foco do teclado para uma parte da página */
  function goTo(ref) {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ref.current.focus({ preventScroll: true })
    ref.current.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' })
  }

  /* flushSync troca os cartões antes de rolar: se a altura da página mudasse
     durante a rolagem, ela pararia no lugar errado */
  function changePage(newPage) {
    flushSync(() => onPageChange(newPage))
    goTo(countRef)
  }

  /* Fecha o painel e leva a pessoa (e o foco do teclado) de volta para a lista */
  function showResults() {
    setIsFiltersOpen(false)
    filterButtonRef.current.focus()
  }

  function clearAll() {
    flushSync(() => {
      onSearchChange('')
      onFiltersChange(EMPTY_FILTERS)
    })
    goTo(listRef)
  }

  return (
    <main className="container opportunities-page">
      <Hero titleRef={titleRef} featured={featured} today={today} onOpen={onOpen} onShowList={() => goTo(listRef)} />
      <Bento />

      <section ref={listRef} className="opportunities-layout" aria-label="Lista de oportunidades" tabIndex={-1}>
        <SearchField value={search} onChange={onSearchChange} />

        <button
          ref={filterButtonRef}
          type="button"
          className="button filter-button"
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
          <p ref={countRef} className="results-count" role="status" tabIndex={-1}>
            {total} {total === 1 ? 'oportunidade' : 'oportunidades'}
          </p>

          {total === 0 && <EmptyState onClear={clearAll} />}
          {total > 0 && <CardList opportunities={pageItems} today={today} onOpen={onOpen} />}
          <Pagination page={currentPage} totalPages={totalPages} onChange={changePage} />
        </div>
      </section>

      <SuggestCard />
    </main>
  )
}
