import { useState } from 'react'
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import Footer from './components/Footer.jsx'
import Header from './components/Header.jsx'
import HowItWorksPage from './pages/HowItWorksPage.jsx'
import OpportunitiesPage from './pages/OpportunitiesPage.jsx'
import OpportunityPage from './pages/OpportunityPage.jsx'
import { EMPTY_FILTERS } from './utils/filters.js'

export default function App() {
  /* Ficam aqui para não se perderem ao abrir uma oportunidade e voltar */
  const [search, setSearch] = useState('')
  const [filters, setFilters] = useState(EMPTY_FILTERS)
  const [lastOpenedId, setLastOpenedId] = useState(null)

  return (
    <HashRouter>
      <Header onNavigate={() => setLastOpenedId(null)} />
      <Routes>
        <Route
          path="/"
          element={
            <OpportunitiesPage
              search={search}
              onSearchChange={setSearch}
              filters={filters}
              onFiltersChange={setFilters}
              lastOpenedId={lastOpenedId}
              onOpen={setLastOpenedId}
            />
          }
        />
        <Route path="/oportunidade/:id" element={<OpportunityPage />} />
        <Route path="/como-funciona" element={<HowItWorksPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
    </HashRouter>
  )
}
