import { Link } from 'react-router-dom'
import { AREAS, CAREER_STAGES } from '../data/opportunities.js'
import { formatDeadline } from '../utils/dates.js'
import { getLabels } from '../utils/labels.js'
import InfoRow from './InfoRow.jsx'
import Tags from './Tags.jsx'

export default function Card({ opportunity, today, onOpen }) {
  const { id, title, organization, category, badge, location, careerStages, areas } = opportunity

  return (
    <article className="card">
      <Tags category={category} badge={badge} />
      <h2>{title}</h2>
      <p className="organization">{organization}</p>
      <p className="deadline">{formatDeadline(opportunity, today)}</p>
      <dl>
        <InfoRow label="Local e modalidade" value={location} />
        <InfoRow label="Momento de carreira" value={getLabels(careerStages, CAREER_STAGES)} />
        <InfoRow label="Área" value={getLabels(areas, AREAS)} />
      </dl>
      <Link
        id={`details-${id}`}
        className="button"
        to={`/oportunidade/${id}`}
        aria-label={`Mais detalhes: ${title}`}
        onClick={() => onOpen(id)}
      >
        Mais detalhes
      </Link>
    </article>
  )
}
