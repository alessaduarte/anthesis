/* Contas com datas. As datas são textos no formato 'AAAA-MM-DD'. */

const twoDigits = (n) => String(n).padStart(2, '0')

/* Dia de hoje no horário local de quem está usando o site */
export function getToday() {
  const d = new Date()
  return `${d.getFullYear()}-${twoDigits(d.getMonth() + 1)}-${twoDigits(d.getDate())}`
}

/* 2027-01-08 vira 08/01/2027 */
export const formatDate = (date) => date.split('-').reverse().join('/')

/* Transforma a data em número, para poder subtrair uma da outra */
function toDayNumber(date) {
  const [year, month, day] = date.split('-').map(Number)
  return Date.UTC(year, month - 1, day) / 86400000
}

export function getNextDay(date) {
  const next = new Date((toDayNumber(date) + 1) * 86400000)
  return `${next.getUTCFullYear()}-${twoDigits(next.getUTCMonth() + 1)}-${twoDigits(next.getUTCDate())}`
}

/* Depois desta data, a oportunidade sai da lista */
const getLastDate = (opportunity) => opportunity.deadline || opportunity.eventEnd

export function isExpired(opportunity, today) {
  const lastDate = getLastDate(opportunity)
  return lastDate ? toDayNumber(lastDate) < toDayNumber(today) : false
}

/* Prazo mais próximo primeiro. Sem prazo de inscrição, vai para o fim. */
export function compareByDeadline(a, b) {
  if (Boolean(a.deadline) !== Boolean(b.deadline)) return a.deadline ? -1 : 1
  return (getLastDate(a) || '9999').localeCompare(getLastDate(b) || '9999')
}

export function formatEventDate({ eventStart, eventEnd }) {
  if (!eventStart) return ''
  if (!eventEnd || eventStart === eventEnd) return formatDate(eventStart)
  return `${formatDate(eventStart)} a ${formatDate(eventEnd)}`
}

/* A urgência aparece escrita, e não só em cor */
export function formatDeadline(opportunity, today) {
  const { deadline, eventStart } = opportunity
  if (!deadline) {
    return eventStart
      ? `Evento: ${formatEventDate(opportunity)}. Prazo de inscrição não informado`
      : 'Prazo de inscrição não informado'
  }
  const days = toDayNumber(deadline) - toDayNumber(today)
  if (days < 0) return `Inscrições encerradas em ${formatDate(deadline)}`

  let remaining = `faltam ${days} dias`
  if (days <= 7) remaining = `últimos ${days} dias`
  if (days === 1) remaining = 'encerra amanhã'
  if (days === 0) remaining = 'encerra hoje'
  return `Até ${formatDate(deadline)}, ${remaining}`
}
