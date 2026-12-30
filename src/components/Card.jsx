import { AREAS, CAREER_STAGES, CATEGORIES } from '../data/opportunities.js'
import { formatDeadline } from '../utils/dates.js'

const getLabels = (codes, labels) => codes?.map((code) => labels[code]).join('; ')

function InfoRow({ label, value }) {
  return (
    <div>
      <dt>{label}:</dt> <dd>{value || 'Não informado'}</dd>
    </div>
  )
}

export default function Card({ opportunity, today }) {
  const { id, title, organization, category, badge, location, careerStages, areas } = opportunity

  return (
    <article className="card">
      <div className="card-tags">
        <span>{CATEGORIES[category]}</span>
        {badge && <span className="badge">{badge}</span>}
      </div>
      <h2>{title}</h2>
      <p className="card-organization">{organization}</p>
      <p className="card-deadline">{formatDeadline(opportunity, today)}</p>
      <dl>
        <InfoRow label="Local e modalidade" value={location} />
        <InfoRow label="Momento de carreira" value={getLabels(careerStages, CAREER_STAGES)} />
        <InfoRow label="Área" value={getLabels(areas, AREAS)} />
      </dl>
      <a className="button" href={`#/oportunidade/${id}`} aria-label={`Mais detalhes: ${title}`}>
        Mais detalhes
      </a>
    </article>
  )
}
