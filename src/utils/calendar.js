import { getNextDay } from './dates.js'

const toCalendarDate = (date) => date.replaceAll('-', '')

/* Link que abre o Google Agenda já preenchido: com o prazo de inscrição ou,
   se não houver prazo, com a data do evento. A pessoa confirma lá. */
export function getCalendarUrl({ title, deadline, eventStart, eventEnd, link }) {
  const start = deadline || eventStart
  if (!start) return ''

  /* O Google pede o dia seguinte ao último */
  const end = getNextDay(deadline || eventEnd || eventStart)
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: deadline ? `Último dia de inscrição: ${title}` : title,
    dates: `${toCalendarDate(start)}/${toCalendarDate(end)}`,
    details: link ? `Confira no site oficial: ${link}` : 'Confira no canal oficial da oportunidade.',
  })
  return `https://calendar.google.com/calendar/render?${params}`
}
