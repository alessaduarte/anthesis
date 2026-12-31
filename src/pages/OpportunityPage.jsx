import { ArrowLeftIcon, ArrowSquareOutIcon, CalendarPlusIcon } from '@phosphor-icons/react'
import { Link, useParams } from 'react-router-dom'
import InfoRow from '../components/InfoRow.jsx'
import Tags from '../components/Tags.jsx'
import { AREAS, CAREER_STAGES, OPPORTUNITIES } from '../data/opportunities.js'
import { getCalendarUrl } from '../utils/calendar.js'
import { formatDate, formatEventDate, getDeadlineStatus, getToday, isExpired } from '../utils/dates.js'
import { getLabels } from '../utils/labels.js'
import { usePageTitle } from '../utils/usePageTitle.js'

function ExternalLink({ href, className, icon: Icon, children }) {
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer">
      <Icon size={20} aria-hidden="true" />
      {children}
      <span className="sr-only"> (abre em nova aba)</span>
    </a>
  )
}

function OpportunityDetails({ opportunity, titleRef }) {
  const today = getToday()
  const { title, summary, link, deadline, eventStart, verifiedAt } = opportunity
  const calendarUrl = isExpired(opportunity, today) ? '' : getCalendarUrl(opportunity)

  return (
    <article>
      <Tags category={opportunity.category} badge={opportunity.badge} />
      <h1 ref={titleRef} tabIndex={-1}>{title}</h1>
      <p className="organization">{opportunity.organization}</p>
      <p className="deadline">{getDeadlineStatus(opportunity, today).text}</p>
      {summary && <p className="summary">{summary}</p>}

      <dl className="details">
        {eventStart && <InfoRow label="Data do evento" value={formatEventDate(opportunity)} />}
        <InfoRow label="Local e modalidade" value={opportunity.location} />
        <InfoRow label={opportunity.amountLabel || 'Salário, bolsa ou custo'} value={opportunity.amount} />
        <InfoRow label="Requisito principal" value={opportunity.requirement} />
        <InfoRow label="Momento de carreira" value={getLabels(opportunity.careerStages, CAREER_STAGES)} />
        <InfoRow label="Área" value={getLabels(opportunity.areas, AREAS)} />
        {!link && <InfoRow label="Link oficial" />}
      </dl>

      <div className="actions">
        {link && (
          <ExternalLink className="button" href={link} icon={ArrowSquareOutIcon}>
            Ver no site oficial
          </ExternalLink>
        )}
        {calendarUrl && (
          <ExternalLink className="button button-outline" href={calendarUrl} icon={CalendarPlusIcon}>
            Salvar {deadline ? 'prazo' : 'evento'} no Google Agenda
          </ExternalLink>
        )}
      </div>
      <p className="verified">Verificada em: {verifiedAt ? formatDate(verifiedAt) : 'Não informado'}</p>
    </article>
  )
}

export default function OpportunityPage() {
  const { id } = useParams()
  const opportunity = OPPORTUNITIES.find((o) => o.id === id)
  const title = opportunity?.title ?? 'Oportunidade não encontrada'
  const titleRef = usePageTitle(title)

  return (
    <main className="container">
      <div className="opportunity-page">
        <Link className="back-link" to="/">
          <ArrowLeftIcon size={20} aria-hidden="true" />
          Voltar para a lista
        </Link>
        {opportunity ? (
          <OpportunityDetails opportunity={opportunity} titleRef={titleRef} />
        ) : (
          <>
            <h1 ref={titleRef} tabIndex={-1}>{title}</h1>
            <p className="summary">Ela pode ter saído do site.</p>
          </>
        )}
      </div>
    </main>
  )
}
