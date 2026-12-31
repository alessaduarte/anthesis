import areaImage from '../assets/bento-area.webp'
import deadlineImage from '../assets/bento-prazos.webp'
import audienceImage from '../assets/bento-publico.webp'
import SuggestCard from '../components/SuggestCard.jsx'
import { useMediaQuery } from '../utils/useMediaQuery.js'
import { usePageTitle } from '../utils/usePageTitle.js'

/* Mesmo estilo dos blocos da página principal (Bento.jsx). As etiquetas são só exemplos:
   o leitor de tela lê apenas o texto. */
function PhotoCard({ image, width, height, text, children }) {
  return (
    <li className="bento-item">
      <img src={image} alt="" width={width} height={height} />
      <div className="bento-tags" aria-hidden="true">{children}</div>
      <p>{text}</p>
    </li>
  )
}

export default function HowItWorksPage() {
  const titleRef = usePageTitle('Como funciona')
  const isDesktop = useMediaQuery('(min-width: 960px)')

  return (
    <main className="container how-page">
      <div className="how-intro">
        <h1 ref={titleRef} tabIndex={-1}>Como funciona</h1>
        <div>
          <h2>Como as oportunidades chegam aqui</h2>
          <p>
            São pesquisadas em canais oficiais ou sugeridas por usuárias. Todas passam por conferência antes de serem
            adicionadas à lista do site. Por precaução, sempre verifique as informações nos canais oficiais.
          </p>
        </div>
      </div>

      <ul className="how-cards" role="list" aria-label="Como são organizadas">
        <PhotoCard
          image={deadlineImage}
          width="1360"
          height="540"
          text="Os prazos mais próximos aparecem primeiro, e as vencidas saem da lista."
        >
          <span className="tag tag-urgent">Faltam 5 dias</span>
          <span className="tag tag-soon">Faltam 12 dias</span>
          <span className="tag tag-open">{isDesktop ? 'Inscrições até 12/02' : 'Até 12/02'}</span>
        </PhotoCard>
        <PhotoCard
          image={audienceImage}
          width="720"
          height="540"
          text="O selo só aparece quando o próprio anúncio informa o público."
        >
          <span className="tag tag-badge">Para mulheres</span>
        </PhotoCard>
        <PhotoCard
          image={areaImage}
          width="720"
          height="540"
          text="Quando o anúncio não deixa uma informação clara, escrevemos “Não informado”."
        >
          <span className="tag tag-neutral">Prazo não informado</span>
        </PhotoCard>
      </ul>

      <SuggestCard />
    </main>
  )
}
