import { CaretLeftIcon, CaretRightIcon } from '@phosphor-icons/react'
import { Fragment } from 'react'
import { useMediaQuery } from '../utils/useMediaQuery.js'

/* Com muitas páginas, mostra a primeira, a última e as que ficam perto da atual */
function getVisiblePages(page, totalPages, isDesktop) {
  const pages = Array.from({ length: totalPages }, (_, index) => index + 1)
  if (totalPages <= (isDesktop ? 7 : 4)) return pages
  const reach = isDesktop ? 1 : 0
  return pages.filter((n) => n === 1 || n === totalPages || Math.abs(n - page) <= reach)
}

export default function Pagination({ page, totalPages, onChange }) {
  const isDesktop = useMediaQuery('(min-width: 960px)')
  if (totalPages < 2) return null

  const visiblePages = getVisiblePages(page, totalPages, isDesktop)

  return (
    <nav className="pagination" aria-label="Páginas de oportunidades">
      <button type="button" aria-label="Página anterior" disabled={page === 1} onClick={() => onChange(page - 1)}>
        <CaretLeftIcon size={16} weight="bold" aria-hidden="true" />
      </button>
      {visiblePages.map((n, index) => (
        <Fragment key={n}>
          {index > 0 && n - visiblePages[index - 1] > 1 && <span aria-hidden="true">…</span>}
          <button
            type="button"
            aria-label={`Página ${n}`}
            aria-current={n === page ? 'page' : undefined}
            onClick={() => onChange(n)}
          >
            {n}
          </button>
        </Fragment>
      ))}
      <button type="button" aria-label="Próxima página" disabled={page === totalPages} onClick={() => onChange(page + 1)}>
        <CaretRightIcon size={16} weight="bold" aria-hidden="true" />
      </button>
    </nav>
  )
}
