import { Link } from 'react-router-dom'
import logo from '../assets/anthesis-logo.png'
import { portfolio, techSisters } from '../links.js'

/* Sem endereço em links.js, mostra só o texto */
function FooterLink({ href, children }) {
  if (!href) return children

  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="sr-only"> (abre em nova aba)</span>
    </a>
  )
}

export default function Footer({ onNavigate }) {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-about">
          <img src={logo} alt="Anthesis" width="411" height="104" />
          <p>
            Projeto desenvolvido por <FooterLink href={portfolio}>Alessa Duarte</FooterLink> para a edição Tech for
            Women do Hackathon Sisters Build, da comunidade <FooterLink href={techSisters}>Tech Sisters</FooterLink>.
          </p>
        </div>
        <nav className="footer-nav" aria-label="Rodapé">
          <Link to="/" onClick={onNavigate}>Oportunidades</Link>
          <Link to="/como-funciona" onClick={onNavigate}>Como funciona</Link>
          <Link to="/pitch" onClick={onNavigate}>Pitch</Link>
        </nav>
        <p className="footer-credits">
          Fotos do Unsplash: Sydney Moore, David Clode, Gu Dongzhou, Patrick Shaun, Daniel Cosmo e Elijah Hail.
        </p>
      </div>
    </footer>
  )
}
