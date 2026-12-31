import { SUGGESTION_FORM_URL } from '../data/opportunities.js'

/* Abre o Google Forms. Enquanto o link não existir em opportunities.js, o botão não faz nada. */
export default function SuggestButton() {
  if (!SUGGESTION_FORM_URL) {
    return <button type="button" className="button">Sugerir oportunidade</button>
  }

  return (
    <a className="button" href={SUGGESTION_FORM_URL} target="_blank" rel="noopener noreferrer">
      Sugerir oportunidade
      <span className="sr-only"> (abre em nova aba)</span>
    </a>
  )
}
