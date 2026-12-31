import { useParams } from 'react-router-dom'
import heroImage from '../assets/hero.webp'
import InfoRow from '../components/InfoRow.jsx'
import Tags from '../components/Tags.jsx'
import { AREAS, CAREER_STAGES, CATEGORIES, OPPORTUNITIES } from '../data/opportunities.js'
import { getCalendarUrl } from '../utils/calendar.js'
import { formatEventDate, getToday, isExpired } from '../utils/dates.js'
import { getLabels } from '../utils/labels.js'
import { usePageTitle } from '../utils/usePageTitle.js'

const MAX_REQUIREMENTS = 5

function ExternalLink({ href, className, children }) {
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="sr-only"> (abre em nova aba)</span>
    </a>
  )
}

function OpportunityDetails({ opportunity, titleRef }) {
  const today = getToday()
  const { title, summary, link, deadline, eventStart, requirement } = opportunity
  const calendarUrl = isExpired(opportunity, today) ? '' : getCalendarUrl(opportunity)
  /* Só encurta a lista se houver link oficial, onde a pessoa pode ver o restante */
  const hasMoreRequirements = Boolean(link) && Array.isArray(requirement) && requirement.length > MAX_REQUIREMENTS

  return (
    <article className="opportunity">
      <div className="opportunity-text">
        <Tags opportunity={opportunity} today={today} />
        <p className="category">{CATEGORIES[opportunity.category]}</p>
        <h1 ref={titleRef} tabIndex={-1}>{title}</h1>
        <p className="organization">{opportunity.organization}</p>
        {summary && <p className="summary">{summary}</p>}

        {(link || calendarUrl) && (
          <div className="actions">
            {link && (
              <ExternalLink className="button button-primary" href={link}>
                Ver no site oficial
              </ExternalLink>
            )}
            {calendarUrl && (
              <ExternalLink className="button" href={calendarUrl}>
                Salvar {deadline ? 'prazo' : 'evento'} no Google Agenda
              </ExternalLink>
            )}
          </div>
        )}
      </div>

      <div className="hero-media opportunity-media">
        <img src={heroImage} alt="" width="1360" height="1040" />
        <dl className="details">
          {eventStart && <InfoRow label="Data do evento" value={formatEventDate(opportunity)} />}
          <InfoRow label="Local e modalidade" value={opportunity.location} />
          <InfoRow label={opportunity.amountLabel || 'Salário, bolsa ou custo'} value={opportunity.amount} />
          <InfoRow
            label="Requisitos"
            value={hasMoreRequirements ? requirement.slice(0, MAX_REQUIREMENTS) : requirement}
            note={hasMoreRequirements && 'Veja todos os requisitos no canal oficial.'}
          />
          <InfoRow label="Momento de carreira" value={getLabels(opportunity.careerStages, CAREER_STAGES)} />
          <InfoRow label="Área" value={getLabels(opportunity.areas, AREAS)} />
          {!link && <InfoRow label="Link oficial" />}
        </dl>
      </div>
    </article>
  )
}

export default function OpportunityPage() {
  const { id } = useParams()
  const opportunity = OPPORTUNITIES.find((o) => o.id === id)
  const title = opportunity?.title ?? 'Oportunidade não encontrada'
  const titleRef = usePageTitle(title)

  return (
    <main className="container opportunity-page">
      {opportunity ? (
        <OpportunityDetails opportunity={opportunity} titleRef={titleRef} />
      ) : (
        <>
          <h1 ref={titleRef} tabIndex={-1}>{title}</h1>
          <p className="summary">Ela pode ter saído do site.</p>
        </>
      )}
    </main>
  )
}
