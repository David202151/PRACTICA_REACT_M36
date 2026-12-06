import { Link, NavLink } from 'react-router-dom'

function Header() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link className="site-header__brand" to="/" aria-label="Encuentro Abierto, inicio">Encuentro Abierto</Link>
        <nav className="site-nav" aria-label="Navegación principal">
          <ul className="site-nav__list">
            <li className="site-nav__item"><Link className="site-nav__link" to="/#sobre">La conferencia</Link></li>
            <li className="site-nav__item"><Link className="site-nav__link" to="/#programa">Programa</Link></li>
            <li className="site-nav__item"><Link className="site-nav__link" to="/#accesibilidad">Accesibilidad</Link></li>
            <li className="site-nav__item"><NavLink className="site-nav__link" to="/contacto">Contacto</NavLink></li>
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Header
