import { Link, NavLink } from 'react-router-dom'
import SuggestButton from './SuggestButton.jsx'

export default function Header({ onNavigate }) {
  return (
    <header className="header">
      <div className="container header-content">
        <Link className="brand" to="/" onClick={onNavigate}>[Nome provisório]</Link>
        <nav className="nav" aria-label="Principal">
          <NavLink to="/" end onClick={onNavigate}>Oportunidades</NavLink>
          <NavLink to="/como-funciona" onClick={onNavigate}>Como funciona</NavLink>
        </nav>
        <SuggestButton />
      </div>
    </header>
  )
}
