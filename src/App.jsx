import { useState } from 'react'
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import Footer from './components/Footer.jsx'
import Header from './components/Header.jsx'
import HowItWorksPage from './pages/HowItWorksPage.jsx'
import OpportunitiesPage from './pages/OpportunitiesPage.jsx'
import OpportunityPage from './pages/OpportunityPage.jsx'
import PitchPage from './pages/PitchPage.jsx'
import { EMPTY_FILTERS } from './utils/filters.js'

export default function App() {
  /* Ficam aqui para não se perderem ao abrir uma oportunidade e voltar */
  const [search, setSearch] = useState('')
  const [filters, setFilters] = useState(EMPTY_FILTERS)
  const [page, setPage] = useState(1)
  const [lastOpenedLinkId, setLastOpenedLinkId] = useState(null)

  /* Ao buscar, filtrar ou limpar, a lista volta para a página 1 */
  function handleSearchChange(value) {
    setSearch(value)
    setPage(1)
  }

  function handleFiltersChange(value) {
    setFilters(value)
    setPage(1)
  }

  const forgetLastOpened = () => setLastOpenedLinkId(null)

  return (
    <HashRouter>
      <Header onNavigate={forgetLastOpened} />
      <Routes>
        <Route
          path="/"
          element={
            <OpportunitiesPage
              search={search}
              onSearchChange={handleSearchChange}
              filters={filters}
              onFiltersChange={handleFiltersChange}
              page={page}
              onPageChange={setPage}
              lastOpenedLinkId={lastOpenedLinkId}
              onOpen={setLastOpenedLinkId}
            />
          }
        />
        <Route path="/oportunidade/:id" element={<OpportunityPage />} />
        <Route path="/como-funciona" element={<HowItWorksPage />} />
        <Route path="/pitch" element={<PitchPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer onNavigate={forgetLastOpened} />
    </HashRouter>
  )
}
