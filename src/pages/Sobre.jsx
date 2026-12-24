import { Link } from 'react-router-dom'

export default function Sobre() {
  return <section className="section page about">
    <div className="page-heading"><h1>Sobre o CineX</h1><p>Conheça o projeto e como ele funciona.</p></div>
    <div className="about-card"><h2>Um catálogo de cinema</h2><p>O CineX é uma aplicação web acadêmica criada para explorar títulos, filtrar gêneros e organizar uma lista de favoritos. Os títulos, capas, avaliações e sinopses são fictícios e servem para demonstrar o funcionamento do catálogo.</p></div>
    <div className="about-card"><h2>Como funciona</h2><ul><li>React e componentes reutilizáveis para construir a interface.</li><li>React Router para navegação entre páginas sem recarregar o site.</li><li>Axios para consultar um arquivo JSON local.</li><li>Hooks para controlar estados, carregamento e erros.</li><li>CSS responsivo, com favoritos salvos no localStorage.</li></ul></div>
    <Link className="btn primary" to="/filmes">Explorar catálogo →</Link>
  </section>
}
