import SuggestButton from '../components/SuggestButton.jsx'
import { usePageTitle } from '../utils/usePageTitle.js'

export default function HowItWorksPage() {
  const titleRef = usePageTitle('Como funciona')

  return (
    <main className="container">
      <div className="text-page">
        <h1 ref={titleRef} tabIndex={-1}>Como funciona</h1>
        <p>[Texto provisório]</p>

        <h2>Como as oportunidades chegam aqui</h2>
        <p>
          São pesquisadas em canais oficiais ou sugeridas por usuárias. Todas passam por conferência humana antes de
          entrar.
        </p>

        <h2>Como são organizadas</h2>
        <ul>
          <li>Os prazos mais próximos aparecem primeiro, e as vencidas saem da lista.</li>
          <li>O selo só aparece quando o próprio anúncio informa o público.</li>
          <li>Quando o anúncio não deixa uma informação clara, escrevemos “Não informado”.</li>
        </ul>

        <h2>Antes de se inscrever</h2>
        <p>Prazos e regras podem mudar. Confira sempre no canal oficial da oportunidade.</p>

        <h2>Conhece uma oportunidade que falta aqui?</h2>
        <p>Envie pelo formulário. Ela será conferida antes de aparecer na lista.</p>
        <SuggestButton />
      </div>
    </main>
  )
}
