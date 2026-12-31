import { ListIcon, XIcon } from '@phosphor-icons/react'
import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import logo from '../assets/Anthesis Logo.svg'
import { useMediaQuery } from '../utils/useMediaQuery.js'
import SuggestButton from './SuggestButton.jsx'

export default function Header({ onNavigate }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const menuButtonRef = useRef(null)
  const isHome = useLocation().pathname === '/'

  /* A partir de 768px o menu fica sempre à vista, sem abrir e fechar (index.css) */
  const isWide = useMediaQuery('(min-width: 768px)')
  if (isWide && isMenuOpen) setIsMenuOpen(false)

  function closeMenu() {
    if (!isMenuOpen) return
    setIsMenuOpen(false)
    menuButtonRef.current.focus()
  }

  function handleNavigate() {
    closeMenu()
    onNavigate()
  }

  /* Ao sair do menu com Tab, ele fecha: senão o foco iria para trás do painel */
  function handleBlur(e) {
    if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setIsMenuOpen(false)
  }

  useEffect(() => {
    if (!isMenuOpen) return
    function handleKeyDown(e) {
      if (e.key !== 'Escape') return
      setIsMenuOpen(false)
      menuButtonRef.current.focus()
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isMenuOpen])

  return (
    <>
      <header className={isHome ? 'header' : 'header has-border'} onBlur={handleBlur}>
        <div className="container header-content">
          <Link className="header-logo" to="/" onClick={handleNavigate}>
            <img src={logo} alt="Anthesis" width="411" height="104" />
          </Link>

          <button
            ref={menuButtonRef}
            type="button"
            className="menu-button"
            aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={isMenuOpen}
            aria-controls="menu"
            onClick={() => (isMenuOpen ? closeMenu() : setIsMenuOpen(true))}
          >
            {isMenuOpen ? <XIcon size={24} aria-hidden="true" /> : <ListIcon size={24} aria-hidden="true" />}
          </button>

          <div id="menu" className={isMenuOpen ? 'menu is-open' : 'menu'}>
            <nav className="nav" aria-label="Principal">
              <NavLink to="/" end onClick={handleNavigate}>Oportunidades</NavLink>
              <NavLink to="/como-funciona" onClick={handleNavigate}>Como funciona</NavLink>
            </nav>
            <SuggestButton onClick={closeMenu} />
          </div>
        </div>
      </header>
      {isMenuOpen && <div className="menu-backdrop" onClick={() => setIsMenuOpen(false)} />}
    </>
  )
}
