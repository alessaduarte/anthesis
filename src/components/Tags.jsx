import { CATEGORIES } from '../data/opportunities.js'

export default function Tags({ category, badge }) {
  return (
    <div className="tags">
      <span>{CATEGORIES[category]}</span>
      {badge && <span className="badge">{badge}</span>}
    </div>
  )
}
