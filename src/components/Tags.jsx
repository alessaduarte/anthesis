import { CalendarBlankIcon } from '@phosphor-icons/react'
import { getDeadlineStatus } from '../utils/dates.js'

/* Prazo e selo, no topo da página da oportunidade */
export default function Tags({ opportunity, today }) {
  const { text, tone } = getDeadlineStatus(opportunity, today)

  return (
    <div className="tags">
      <p className={`tag tag-deadline tag-${tone}`}>
        <CalendarBlankIcon size={16} aria-hidden="true" />
        {text}
      </p>
      {opportunity.badge && <p className="tag tag-badge">{opportunity.badge}</p>}
    </div>
  )
}
