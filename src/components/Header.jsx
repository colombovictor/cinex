import { NavLink, Link } from 'react-router-dom'

export default function Header({ quantidade }) {
  return (
    <header className="header">
      <div className="header-inner">
        <Link to="/" className="logo" aria-label="CineX - início">
          <span className="logo-icon" aria-hidden="true"></span>
          Cine<span>X</span>
        </Link>
        <nav aria-label="Menu principal">
          <NavLink to="/" end>Início</NavLink>
          <NavLink to="/filmes">Filmes</NavLink>
          <NavLink to="/generos">Gêneros</NavLink>
          <NavLink to="/favoritos">Favoritos{quantidade > 0 && <span className="nav-count">{quantidade}</span>}</NavLink>
          <NavLink to="/sobre">Sobre</NavLink>
        </nav>
      </div>
    </header>
  )
}
