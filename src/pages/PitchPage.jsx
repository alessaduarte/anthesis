import visualImage from '../assets/hero.webp'
import { github } from '../links.js'
import { usePageTitle } from '../utils/usePageTitle.js'

/* Código do vídeo no YouTube: é o que vem depois de "v=" no endereço do vídeo.
   Exemplo: em youtube.com/watch?v=ABC123, cole só ABC123 entre as aspas.
   Enquanto estiver vazio, a página mostra "Vídeo em breve". */
const YOUTUBE_ID = 'Iy7dkM-e5r8'

/* As cores ficam em styles/variables.css */
const COLORS = [
  { name: 'Íris, azul', color: 'var(--color-iris)' },
  { name: 'Orquídea, rosa', color: 'var(--color-orchid)' },
  { name: 'Áster, vermelho', color: 'var(--color-aster)' },
  { name: 'Girassol, laranja', color: 'var(--color-sunflower)' },
  { name: 'Folhas, verde', color: 'var(--color-leaves)' },
]

export default function PitchPage() {
  const titleRef = usePageTitle('Pitch')

  return (
    <main className="container how-page">
      <div className="how-intro">
        <h1 ref={titleRef} tabIndex={-1}>Pitch</h1>
        <div>
          <h2>Plataforma de oportunidades profissionais para mulheres</h2>
          <p>
            A Anthesis reúne vagas, cursos, pesquisa e eventos em STEM, com os prazos mais próximos primeiro. No vídeo,
            Alessa Duarte apresenta o problema, a solução e o desenvolvimento do projeto.
          </p>
        </div>
      </div>

      <div className="pitch-grid">
        {YOUTUBE_ID ? (
          <>
            <iframe
              className="pitch-video"
              src={`https://www.youtube-nocookie.com/embed/${YOUTUBE_ID}`}
              title="Vídeo do pitch da Anthesis"
              allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
            <a
              className="pitch-link"
              href={`https://www.youtube.com/watch?v=${YOUTUBE_ID}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Assistir no YouTube
              <span className="sr-only"> (abre em nova aba)</span>
            </a>
          </>
        ) : (
          <p className="pitch-video">Vídeo em breve</p>
        )}

        <section className="card pitch-idea" aria-labelledby="idea-title">
          <h2 id="idea-title" className="card-title">De onde veio a ideia</h2>
          <div className="pitch-idea-text">
            <p>
              A ideia surgiu da minha dificuldade para encontrar oportunidades e administrar os prazos e requisitos de
              cada uma. Para não perder nenhuma, faço listas, salvo publicações, tiro prints e crio lembretes. Mesmo
              assim, algumas se perdem na correria, e outras só aparecem para mim depois de encerradas.
            </p>
            <p>
              A proposta é reunir em um só lugar oportunidades que apoiem o desenvolvimento profissional e acadêmico de
              mulheres em STEM.
            </p>
          </div>
        </section>
      </div>

      <section className="suggest-card pitch-visual" aria-labelledby="visual-title">
        <img src={visualImage} alt="" width="1360" height="1040" loading="lazy" />
        <div className="suggest-text">
          <h2 id="visual-title">Nome e direção visual</h2>
          <p>
            Anthesis é um termo de origem grega. Na botânica, nomeia o florescimento: o período em que a flor está
            aberta.
          </p>
          <p>
            Novos começos, recomeços, florescer, desabrochar e desenvolvimento foram as palavras que orientaram o
            visual.
          </p>
        </div>
        <div className="suggest-steps">
          <h3>Cores inspiradas em</h3>
          <ul role="list">
            {COLORS.map(({ name, color }) => (
              <li key={name}>
                <span className="color-swatch" style={{ background: color }} />
                <span className="step-text">{name}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="pitch-code">
        <p>O código do projeto está disponível no GitHub.</p>
        <a className="button" href={github} target="_blank" rel="noopener noreferrer">
          Ver no GitHub
          <span className="sr-only"> (abre em nova aba)</span>
        </a>
      </div>
    </main>
  )
}
