import { useState } from 'react'
import { SUGGESTION_FORM_URL } from '../data/opportunities.js'

/* Abre o Google Forms. Enquanto o link não existir em opportunities.js, mostra um aviso. */
export default function SuggestButton() {
  const [isNoticeVisible, setIsNoticeVisible] = useState(false)

  if (SUGGESTION_FORM_URL) {
    return (
      <a className="button" href={SUGGESTION_FORM_URL} target="_blank" rel="noopener noreferrer">
        Sugerir oportunidade
        <span className="sr-only"> (abre em nova aba)</span>
      </a>
    )
  }

  return (
    <div className="suggest">
      <button type="button" className="button" onClick={() => setIsNoticeVisible(true)}>
        Sugerir oportunidade
      </button>
      <p className="suggest-notice" role="status">
        {isNoticeVisible && 'O formulário de sugestões ainda não está disponível.'}
      </p>
    </div>
  )
}
