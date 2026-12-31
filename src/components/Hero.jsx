import heroImage from '../assets/hero.webp'
import { useMediaQuery } from '../utils/useMediaQuery.js'
import Card from './Card.jsx'

export default function Hero({ titleRef, featured, today, onOpen, onShowList }) {
  /* No celular a foto e o cartão nem entram na página, para a foto não ser baixada */
  const isDesktop = useMediaQuery('(min-width: 960px)')

  return (
    <div className="hero">
      <div className="hero-text">
        <h1 ref={titleRef} tabIndex={-1}>Oportunidades para mulheres em STEM</h1>
        <p>
          Vagas, cursos, pesquisa e eventos reunidos em um só lugar, com os prazos mais próximos
          primeiro.
        </p>
        <button type="button" className="button button-primary" onClick={onShowList}>
          Ver oportunidades
        </button>
      </div>

      {isDesktop && (
        <div className="hero-media">
          <img src={heroImage} alt="" width="1360" height="1040" />
          {featured && (
            <Card
              opportunity={featured}
              today={today}
              onOpen={onOpen}
              linkId={`featured-${featured.id}`}
              titleAs="h2"
            />
          )}
        </div>
      )}
    </div>
  )
}
