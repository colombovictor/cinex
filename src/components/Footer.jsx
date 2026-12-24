import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="footer">
      <div><Link to="/" className="footer-logo">Cine<span>X</span></Link><p>Um catálogo acadêmico para explorar o universo do cinema.</p></div>
      <p>Projeto de Construção de Sites II · Filmes fictícios</p>
    </footer>
  )
}
