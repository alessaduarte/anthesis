import { CalendarBlankIcon } from '@phosphor-icons/react'
import { Link } from 'react-router-dom'
import { AREAS, CAREER_STAGES, CATEGORIES } from '../data/opportunities.js'
import { getDeadlineStatus } from '../utils/dates.js'
import { getShortLabels } from '../utils/labels.js'

export default function Card({ opportunity, today, onOpen }) {
  const { id, title, organization, category, badge, location, careerStages, areas } = opportunity
  const { text, tone } = getDeadlineStatus(opportunity, today)

  return (
    <article className="card">
      <p className={`tag tag-deadline tag-${tone}`}>
        <CalendarBlankIcon size={16} aria-hidden="true" />
        {text}
      </p>

      <div className="card-heading">
        <p>{CATEGORIES[category]}</p>
        <h3>{title}</h3>
        <p>{organization}</p>
      </div>

      <dl>
        <div>
          <dt>Local e modalidade</dt>
          <dd>{location || 'Não informado'}</dd>
        </div>
        <div>
          <dt>Momento de carreira</dt>
          <dd>{getShortLabels(careerStages, CAREER_STAGES) || 'Não informado'}</dd>
        </div>
      </dl>

      <div className="card-footer">
        <ul className="card-tags" role="list">
          {badge && <li className="tag tag-badge">{badge}</li>}
          {areas.map((area) => (
            <li key={area} className="tag tag-area">{AREAS[area]}</li>
          ))}
        </ul>
        <Link
          id={`details-${id}`}
          className="button"
          to={`/oportunidade/${id}`}
          aria-label={`Mais detalhes: ${title}`}
          onClick={() => onOpen(id)}
        >
          Mais detalhes
        </Link>
      </div>
    </article>
  )
}
