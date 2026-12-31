import suggestImage from '../assets/sugerir.webp'
import SuggestButton from './SuggestButton.jsx'

const STEPS = [
  'Preenchimento e envio do formulário',
  'Conferência das informações da oportunidade',
  'Inclusão na lista, se ainda estiver aberta',
]

export default function SuggestCard() {
  return (
    <section className="suggest-card" aria-labelledby="suggest-title">
      <img src={suggestImage} alt="" width="2576" height="801" loading="lazy" />
      <div className="suggest-text">
        <h2 id="suggest-title">Conhece uma oportunidade que deveria estar aqui?</h2>
        <p>
          Envie pelo formulário o link de onde você a encontrou. A sugestão passará por uma validação e, se a
          oportunidade ainda estiver aberta, entrará na lista do site.
        </p>
        <SuggestButton />
      </div>
      <ol className="suggest-steps" role="list">
        {STEPS.map((step, index) => (
          <li key={step}>
            <span className="step-number">{index + 1}</span>
            <span className="step-text">{step}</span>
          </li>
        ))}
      </ol>
    </section>
  )
}
