import { formularioSugestao } from '../links.js'

/* Abre o Google Forms. Enquanto o link não existir em links.js, o botão não faz nada. */
export default function SuggestButton({ onClick }) {
  if (!formularioSugestao) {
    return <button type="button" className="button" onClick={onClick}>Sugerir oportunidade</button>
  }

  return (
    <a className="button" href={formularioSugestao} target="_blank" rel="noopener noreferrer" onClick={onClick}>
      Sugerir oportunidade
      <span className="sr-only"> (abre em nova aba)</span>
    </a>
  )
}
