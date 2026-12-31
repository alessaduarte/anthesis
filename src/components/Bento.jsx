import { CheckIcon } from '@phosphor-icons/react'
import areaImage from '../assets/bento-area.webp'
import careerImage from '../assets/bento-momento.webp'
import deadlineImage from '../assets/bento-prazos.webp'
import audienceImage from '../assets/bento-publico.webp'
import { AREAS, CAREER_STAGES } from '../data/opportunities.js'
import { useMediaQuery } from '../utils/useMediaQuery.js'

function BentoItem({ variant, image, width, height, text, children }) {
  return (
    <li className={`bento-item bento-${variant}`}>
      <img src={image} alt="" width={width} height={height} loading="lazy" />
      {children}
      <p>{text}</p>
    </li>
  )
}

/* É só ilustração: nada aqui é clicável, e o leitor de tela lê apenas os textos dos blocos */
export default function Bento() {
  const isDesktop = useMediaQuery('(min-width: 960px)')

  return (
    <ul className="bento" role="list">
      <BentoItem
        variant="career"
        image={careerImage}
        width="1360"
        height="1040"
        text="Oportunidades de acordo com seu momento de carreira"
      >
        <div className="bento-panel" aria-hidden="true">
          <strong>Momento de carreira</strong>
          {Object.entries(CAREER_STAGES).map(([code, label]) => (
            <span key={code} className={code === 'junior' ? 'is-checked' : undefined}>
              <i>{code === 'junior' && <CheckIcon size={12} weight="bold" />}</i>
              {label}
            </span>
          ))}
        </div>
      </BentoItem>

      <BentoItem variant="deadline" image={deadlineImage} width="1360" height="540" text="Prazos mais próximos primeiro">
        <div className="bento-tags" aria-hidden="true">
          <span className="tag tag-urgent">Faltam 5 dias</span>
          <span className="tag tag-soon">Faltam 12 dias</span>
          <span className="tag tag-open">{isDesktop ? 'Inscrições até 12/02' : 'Até 12/02'}</span>
        </div>
      </BentoItem>

      <BentoItem variant="audience" image={audienceImage} width="720" height="540" text="Veja quais são voltadas para mulheres">
        <div className="bento-tags" aria-hidden="true">
          <span className="tag tag-badge">Para mulheres</span>
        </div>
      </BentoItem>

      <BentoItem variant="area" image={areaImage} width="720" height="540" text="Explore por área">
        <div className="bento-tags" aria-hidden="true">
          {Object.entries(AREAS).map(([code, label]) => (
            <span key={code} className="tag">{label}</span>
          ))}
        </div>
      </BentoItem>
    </ul>
  )
}
