/* Regras da busca e dos filtros */
import { AREAS, CAREER_STAGES, CATEGORIES } from '../data/opportunities.js'

export const EMPTY_FILTERS = { areas: [], categories: [], careerStages: [] }

/* Tira acentos e maiúsculas e separa o texto em palavras */
export const getWords = (text) =>
  text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean)

const getLabels = (codes, labels) => (codes ?? []).map((code) => labels[code]).join(' ')

/* Compara com o começo das palavras, para "IA" não encontrar "engenharIA" */
function matchesSearch(o, terms) {
  const words = getWords(
    [
      o.title, o.organization, o.summary, o.keywords, o.location, o.requirement, o.badge,
      CATEGORIES[o.category], getLabels(o.areas, AREAS), getLabels(o.careerStages, CAREER_STAGES),
    ].join(' '),
  )
  return terms.every((term) => words.some((word) => word.startsWith(term)))
}

/* No mesmo grupo vale "ou"; entre grupos vale "e".
   Com filtro de momento, saem as que não informam o momento. */
export function filterOpportunities(opportunities, search, filters) {
  const terms = getWords(search)
  return opportunities
    .filter((o) => matchesSearch(o, terms))
    .filter((o) => !filters.areas.length || o.areas.some((area) => filters.areas.includes(area)))
    .filter((o) => !filters.categories.length || filters.categories.includes(o.category))
    .filter((o) => !filters.careerStages.length || o.careerStages?.some((stage) => filters.careerStages.includes(stage)))
}
